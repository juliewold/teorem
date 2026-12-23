// Innholdet i lagrede eksamenssett, og ren logikk for det. Ingen React og ingen nettverkskall, så alt kan testes direkte.
// Innholdet ligger i databasen (exam_set_tasks). scripts/exam-sets/exam_set_sql.py kontrollerer det før det lastes inn.

export type Block =
  /** Tekst med `kode`, **utheving** og [lenke](adresse). */
  | { type: "text"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "code"; code: string; title?: string }
  /** Utskrift på skjermen eller innholdet i en fil. */
  | { type: "output"; text: string; title?: string }
  /** Tabell med ett kryss per rad. Svaret er nummeret på kolonnen. */
  | { type: "match"; rows: { field: string; label: string }[]; columns: string[]; plain?: boolean }
  | { type: "choice"; field: string; prompt?: string; code?: string; options: string[]; plain?: boolean }
  /** Kode med felt, skrevet {{felt}}. Feltet er en nedtrekksliste (options), en plass for en kodelinje (pool) eller tekst. */
  | { type: "gaps"; template: string; options?: Record<string, string[]>; pool?: string[] }
  /** Linjer som skal settes i riktig rekkefølge. */
  | { type: "order"; fields: string[]; pool: string[] }
  | { type: "editor"; field: string }
  | { type: "grid"; rows: string[][]; marked?: [number, number][]; index?: boolean; negative?: boolean; caption?: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  /** Koden kjørt linje for linje, med verdiene etter hver linje. */
  | { type: "trace"; code: string; head: string[]; rows: { line: number; cells: string[] }[] }
  | { type: "plot"; series: { label: string; points: [number, number][] }[]; marks?: [number, number][]; caption?: string };

export type ExamSetSection = { key: string; title: string; aid?: boolean; blocks: Block[] };

export type ExamSetField = { key: string; kind: "choice" | "short" | "code"; points: number };

export type ExamSetTask = {
  key: string;
  label: string;
  title: string;
  section: string | null;
  content: { blocks: Block[] };
  fields: ExamSetField[];
};

export type ExamSet = {
  ref: string;
  subjectId: string;
  title: string;
  durationMinutes: number;
  origin: "university" | "teorem";
  sections: ExamSetSection[];
  tasks: ExamSetTask[];
};

export type Criterion = { text: string; points: number };

export type TaskSolution = {
  solution: {
    read: Block[];
    steps: { title: string; blocks: Block[] }[];
    code?: string;
    mistakes: { wrong: string; why: string }[];
    links: { label: string; href: string }[];
  };
  fields: Record<string, { accepted: string[]; criteria: Criterion[] }>;
};

const numbers = new Intl.NumberFormat("nb-NO", { maximumFractionDigits: 2 });
export const formatPoints = (points: number): string => numbers.format(points);

// ---------------------------------------------------------------- Poeng

type Scored = { kind: string; points?: number | null; awarded?: number | null };

/** Poengene i forsøket. Kode uten egenvurdering er ikke med i det som er oppnådd. */
export function scoreOf(tasks: Scored[]): { auto: number; autoMax: number; code: number; codeMax: number; codeAssessed: number; codeCount: number } {
  const sum = (list: Scored[], value: (task: Scored) => number) => Math.round(list.reduce((total, task) => total + value(task), 0) * 1000) / 1000;
  const code = tasks.filter(task => task.kind === "code");
  const auto = tasks.filter(task => task.kind !== "code");
  return {
    auto: sum(auto, task => task.awarded ?? 0),
    autoMax: sum(auto, task => task.points ?? 0),
    code: sum(code, task => task.awarded ?? 0),
    codeMax: sum(code, task => task.points ?? 0),
    codeAssessed: code.filter(task => task.awarded !== null && task.awarded !== undefined).length,
    codeCount: code.length,
  };
}

// ---------------------------------------------------------------- Tekst og kode med felt

export type Inline = { kind: "text" | "code" | "strong"; text: string } | { kind: "link"; text: string; href: string };

/** Bare adresser i appen og https godtas som lenker. */
export function parseInline(text: string): Inline[] {
  const parts: Inline[] = [];
  let last = 0;
  for (const match of text.matchAll(/`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(((?:https:\/\/|\/fag\/)[^\s)]+)\)/g)) {
    if (match.index > last) parts.push({ kind: "text", text: text.slice(last, match.index) });
    if (match[1] !== undefined) parts.push({ kind: "code", text: match[1] });
    else if (match[2] !== undefined) parts.push({ kind: "strong", text: match[2] });
    else parts.push({ kind: "link", text: match[3], href: match[4] });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ kind: "text", text: text.slice(last) });
  return parts;
}

const FIRST_GAP = 0xe000;
export const GAP_PATTERN = /[\ue000-\uf8ff]/;
export const gapNumber = (character: string): number => character.charCodeAt(0) - FIRST_GAP;

/** Hvert felt blir ett tegn som ikke finnes i vanlig tekst. Da kan koden fargelegges før feltene settes inn. */
export function splitTemplate(template: string): { code: string; fields: string[] } {
  const fields: string[] = [];
  const code = template.replace(/\{\{([a-z0-9-]+)\}\}/g, (_, field: string) => String.fromCharCode(FIRST_GAP + fields.push(field) - 1));
  return { code, fields };
}

// ---------------------------------------------------------------- Kodefeltet

export const INDENT = "    ";
export type Edit = { from: number; to: number; text: string; start: number; end: number };

const lineStart = (value: string, position: number) => value.lastIndexOf("\n", position - 1) + 1;

/** Enter: samme innrykk som linjen over, og ett til etter kolon. */
export function newLineEdit(value: string, start: number, end: number): Edit {
  const line = value.slice(lineStart(value, start), start);
  const indent = (line.match(/^ */)?.[0] ?? "") + (/:\s*(#.*)?$/.test(line) ? INDENT : "");
  const position = start + 1 + indent.length;
  return { from: start, to: end, text: `\n${indent}`, start: position, end: position };
}

/** Tab: rykk inn til neste stopp, eller rykk inn alle de markerte linjene. Shift+Tab rykker ut. */
export function tabEdit(value: string, start: number, end: number, out: boolean): Edit {
  if (!out && start === end) {
    const text = " ".repeat(INDENT.length - ((start - lineStart(value, start)) % INDENT.length));
    return { from: start, to: end, text, start: start + text.length, end: start + text.length };
  }
  const from = lineStart(value, start);
  const next = value.indexOf("\n", Math.max(start, end > start && value[end - 1] === "\n" ? end - 1 : end));
  const to = next === -1 ? value.length : next;
  const lines = value.slice(from, to).split("\n");
  const changed = lines.map(line => out ? line.replace(/^ {1,4}/, "") : line && INDENT + line);
  const text = changed.join("\n");
  const first = changed[0].length - lines[0].length;
  return { from, to, text, start: Math.max(from, start + first), end: Math.max(from, end + text.length - (to - from)) };
}

/** Slett bakover i innrykket: ett helt innrykk om gangen. Null når vanlig sletting skal brukes. */
export function backspaceEdit(value: string, start: number, end: number): Edit | null {
  if (start !== end) return null;
  const from = lineStart(value, start);
  const before = value.slice(from, start);
  if (!before || /[^ ]/.test(before)) return null;
  const count = before.length % INDENT.length || INDENT.length;
  return { from: start - count, to: start, text: "", start: start - count, end: start - count };
}
