// En liten Python-tolk for undervisningen i TDT4109. Den regner ut uttrykk ett steg om gangen, i samme rekkefølge som
// Python, slik at figurene viser det Python faktisk gjør. Utskrift, typer og feil i forelesningen kommer herfra og
// skrives ikke for hånd. tests/tdt4109-python.test.mjs sammenligner svarene med ekte Python.
//
// Støtter tall, tekst, sannhetsverdier, lister, tupler, ordbøker, mengder, operatorer, tilordning, print, input, f-strenger,
// if, løkker, egne funksjoner, unntak, filer og et utvalg ferdige funksjoner og metoder. Tekstmetodene, ordbøker med JSON,
// NumPy, requests og random ligger i hver sin fil ved siden av. Alt annet gir en tydelig feil i stedet for et svar som kan være galt.

import { ARRAYATTRIBUTTER, arrayattributt, arrayelementer, arraylengde, arraymetode, ARRAYMETODER, arraytekst, endreArray, hentFraArray, npKall, regnArrays, settIArray, tilArray, utenNp, type Array_ } from "./python-array.ts";
import { delmengde, fraJson, fraNokler, hashbar, krevHashbar, lagMengde, lagOrdbok, MENGDEMETODER, mengdemetode, ORDBOKMETODER, ordbokmetode, regnMengder, settNokkel, slaOppNokkel, slettNokkel, tilJson } from "./python-ordbok.ts";
import { erAdresse, hent, svardel, SVARDELER, svarmetode, SVARMETODER, type Nettsvar } from "./python-nett.ts";
import { tekstmetode, TEKSTMETODER } from "./python-tekst.ts";
import { Tilfeldig } from "./python-tilfeldig.ts";

export type TypeNavn = "int" | "float" | "str" | "bool" | "NoneType" | "list" | "tuple" | "range" | "dict" | "set" | "ndarray";
export type Verdi =
  /** `np` betyr at tallet kommer fra en NumPy-array. Det regner likt, men har en annen type. */
  | { type: "int"; v: bigint; np?: boolean }
  | { type: "float"; v: number; np?: boolean }
  | { type: "str"; v: string }
  | { type: "bool"; v: boolean; np?: boolean }
  | { type: "NoneType"; v: null }
  | { type: "type"; v: string }
  | Liste
  | Ordbok
  | Mengde
  /** Det keys(), values() og items() gir. */
  | { type: "dict_keys" | "dict_values" | "dict_items"; v: Verdi[]; kilde: Ordbok }
  | Array_
  | { type: "dtype"; v: string }
  /** Et utdrag inne i en indeks, som 1:3 i a[1:3, 0]. */
  | { type: "slice"; v: (Verdi | undefined)[] }
  | Fil
  | Nettsvar
  | Funksjonsverdi
  /** Et unntak som er fanget med as. `v` er meldingen. */
  | { type: "unntak"; v: string; navn: FeilNavn }
  | { type: "tuple"; v: Verdi[] }
  | { type: "range"; v: [fra: number, til: number, steg: number] }
  | { type: "enumerate" | "map"; v: Verdi[] };
/** Lister, ordbøker, mengder og arrays kan endres. Alle navn som viser til den samme, deler det samme objektet. */
export type Liste = { type: "list"; v: Verdi[] };
export type Ordbok = { type: "dict"; v: [Verdi, Verdi][] };
export type Mengde = { type: "set"; v: Verdi[] };
/** `rest` gir det som ikke er lest ennå, og flytter seg til slutten av filen. */
type Fil = { type: "TextIOWrapper"; v: { navn: string; modus: string; plass: number; lukket: boolean; rest: () => string } };
/** En funksjon brukt som verdi. `v` er navnet, eller hele uttrykket for lambda. */
export type Funksjonsverdi = { type: "function" | "builtin_function_or_method"; v: string; kjor: (args: Verdi[], nokler: string[]) => Verdi };

// «Vises ikke» er ingen Python-feil. Den brukes når Python gir et svar tolken bevisst ikke dekker.
export type FeilNavn = "SyntaxError" | "IndentationError" | "NameError" | "UnboundLocalError" | "AttributeError" | "IndexError" | "TypeError" | "ValueError" | "ZeroDivisionError" | "KeyError" | "RuntimeError" | "JSONDecodeError" | "FileNotFoundError" | "UnsupportedOperation" | "RecursionError" | "ConnectionError" | "Timeout" | "HTTPError" | "Vises ikke";
/** Unntakene et program kan lage selv med raise. */
const UNNTAK = new Set<string>(["Exception", "ValueError", "TypeError", "RuntimeError", "KeyError", "IndexError", "ZeroDivisionError", "NameError", "AttributeError", "FileNotFoundError"]);
/** Mer generelle unntak som også fanger feilen. Exception fanger alle. */
const FANGES_AV: Partial<Record<FeilNavn, string[]>> = {
  JSONDecodeError: ["json.JSONDecodeError", "ValueError"], FileNotFoundError: ["OSError"], UnsupportedOperation: ["OSError", "ValueError"],
  UnboundLocalError: ["NameError"], RecursionError: ["RuntimeError"], KeyError: ["LookupError"], IndexError: ["LookupError"], ZeroDivisionError: ["ArithmeticError"],
  ConnectionError: ["requests.exceptions.ConnectionError", "requests.exceptions.RequestException"], Timeout: ["requests.exceptions.Timeout", "requests.exceptions.RequestException"],
  HTTPError: ["requests.exceptions.HTTPError", "requests.exceptions.RequestException"],
};
const FRA_MODUL = new Set<FeilNavn>(["JSONDecodeError", "ConnectionError", "Timeout", "HTTPError"]);
const fanger = (type: string, navn: FeilNavn) => type === "Exception" || (type === navn && !FRA_MODUL.has(navn)) || Boolean(FANGES_AV[navn]?.includes(type));
export type Feil = { navn: FeilNavn; melding: string; forklaring: string };
export type Minne = ReadonlyMap<string, Verdi>;

export class PythonFeil extends Error {
  readonly feil: Feil;
  constructor(navn: FeilNavn, melding: string, forklaring: string) {
    super(`${navn}: ${melding}`);
    this.feil = { navn, melding, forklaring };
  }
}

// ---------- Verdier ----------

export function floatTekst(x: number): string {
  if (Number.isNaN(x)) return "nan";
  if (!Number.isFinite(x)) return x > 0 ? "inf" : "-inf";
  if (Object.is(x, -0)) return "-0.0";
  if (x === 0) return "0.0";
  const [siffer, potens] = x.toExponential().split("e");
  const e = Number(potens);
  // Python bruker vitenskapelig notasjon for svært store og svært små tall.
  if (e < -4 || e >= 16) return `${siffer}e${e < 0 ? "-" : "+"}${String(Math.abs(e)).padStart(2, "0")}`;
  const tekst = String(x);
  if (tekst.includes("e")) return x.toFixed(Math.max(0, siffer.replace(/[-.]/g, "").length - 1 - e));
  return tekst.includes(".") ? tekst : `${tekst}.0`;
}

/** Slik verdien skrives i kode: tekst har fnutter. */
export function repr(verdi: Verdi): string {
  if (verdi.type === "ndarray") return arraytekst(verdi.v, true);
  if ("np" in verdi && verdi.np) return `np.${verdi.type === "bool" ? `${tekst(verdi)}_` : `${verdi.type}64(${tekst(verdi)})`}`;
  if (verdi.type === "dtype") return `dtype('${verdi.v}')`;
  if (verdi.type === "function" || verdi.type === "builtin_function_or_method") return verdi.v;
  if (verdi.type === "unntak") return `${verdi.navn}(${verdi.v ? repr({ type: "str", v: verdi.v }) : ""})`;
  if (verdi.type !== "str") return tekst(verdi);
  const fnutt = verdi.v.includes("'") && !verdi.v.includes('"') ? '"' : "'";
  const innhold = verdi.v.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/\t/g, "\\t");
  return fnutt + (fnutt === "'" ? innhold.replace(/'/g, "\\'") : innhold) + fnutt;
}

/** Slik verdien vises i figurene. Et tall fra en array vises som et vanlig tall. */
export const vis = (verdi: Verdi): string => ("np" in verdi && verdi.np ? tekst(verdi) : repr(verdi));

/** Brukes for å se om en variabel er endret. Lange arrays har ingen utskrift her, så de sammenlignes tall for tall. */
const kjennetegn = (verdi: Verdi) => (verdi.type === "ndarray" ? `${verdi.v.form}|${verdi.v.idx.map(i => verdi.v.buf[i])}` : repr(verdi));

/** Slik verdien vises av print: tekst har ikke fnutter. */
export function tekst(verdi: Verdi): string {
  switch (verdi.type) {
    case "int": return String(verdi.v);
    case "float": return floatTekst(verdi.v);
    case "str": return verdi.v;
    case "bool": return verdi.v ? "True" : "False";
    case "NoneType": return "None";
    case "type": return `<class '${verdi.v === "ndarray" ? "numpy.ndarray" : ["int64", "float64"].includes(verdi.v) ? `numpy.${verdi.v}` : verdi.v}'>`;
    case "dict": return `{${verdi.v.map(([n, v]) => `${repr(n)}: ${repr(v)}`).join(", ")}}`;
    case "set": return verdi.v.length ? `{${ordnet(verdi).map(repr).join(", ")}}` : "set()";
    case "dict_keys": case "dict_values": case "dict_items": return `${verdi.type}([${verdi.v.map(repr).join(", ")}])`;
    case "ndarray": return arraytekst(verdi.v, false);
    case "dtype": return verdi.v;
    case "slice": return `${verdi.v[0] ? repr(verdi.v[0]) : ""}:${verdi.v[1] ? repr(verdi.v[1]) : ""}${verdi.v[2] ? `:${repr(verdi.v[2])}` : ""}`;
    case "TextIOWrapper": return `<_io.TextIOWrapper name='${verdi.v.navn}' mode='${verdi.v.modus}' encoding='UTF-8'>`;
    case "list": return `[${verdi.v.map(repr).join(", ")}]`;
    case "tuple": return verdi.v.length === 1 ? `(${repr(verdi.v[0])},)` : `(${verdi.v.map(repr).join(", ")})`;
    case "range": return `range(${verdi.v[2] === 1 ? verdi.v.slice(0, 2).join(", ") : verdi.v.join(", ")})`;
    case "enumerate": case "map": return `<${verdi.type} object>`;
    case "Response": return `<Response [${verdi.v.status}]>`;
    case "unntak": return verdi.v;
    // Python skriver også en minneadresse, som er ny hver gang programmet kjører.
    case "function": case "builtin_function_or_method": throw new PythonFeil("Vises ikke", verdi.v, "Dette er selve funksjonen. Mangler det parenteser for å kalle den?");
  }
}

/** En mengde har ingen fast rekkefølge i Python. Her vises den alltid sortert, slik Python viser små heltall. */
function ordnet(m: Mengde): Verdi[] {
  const tall = m.v.every(erTall);
  if (!tall && !m.v.every(v => v.type === "str")) return m.v;
  return [...m.v].sort((a, b) => (tall ? somFloat(a) - somFloat(b) : (a.v as string) < (b.v as string) ? -1 : 1));
}

// Hver liste har et nummer. Kopien som lagres for en figur, beholder nummeret, slik at figuren kan vise at to navn viser
// til den samme listen selv om listen er endret senere.
const nummer = new WeakMap<Verdi, number>();
let sisteNummer = 0;
export function objektnummer(verdi: Verdi): number {
  if (!nummer.has(verdi)) nummer.set(verdi, ++sisteNummer);
  return nummer.get(verdi) as number;
}

/** Verdien slik den er nå. Senere endringer i en liste endrer ikke bildet. */
function bilde(verdi: Verdi): Verdi {
  let kopi: Verdi;
  switch (verdi.type) {
    case "list": case "tuple": case "set": kopi = { type: verdi.type, v: verdi.v.map(bilde) }; break;
    case "dict": kopi = { type: "dict", v: verdi.v.map(([n, v]) => [n, bilde(v)]) }; break;
    case "ndarray": kopi = tilArray(verdi); break;
    default: return verdi;
  }
  nummer.set(kopi, objektnummer(verdi));
  return kopi;
}

export const liste = (v: Verdi[]): Liste => ({ type: "list", v });
const ERSAMLING = new Set<Verdi["type"]>(["str", "list", "tuple", "range", "enumerate", "map", "dict", "set", "dict_keys", "dict_values", "dict_items", "ndarray", "TextIOWrapper"]);
const erSekvens = (v: Verdi): v is Extract<Verdi, { type: "list" | "tuple" }> => v.type === "list" || v.type === "tuple";

/** Verdiene en løkke, list() eller sum() går gjennom. */
export function elementer(verdi: Verdi): Verdi[] {
  switch (verdi.type) {
    case "str": return [...verdi.v].map(v => ({ type: "str", v }));
    case "list": case "tuple": case "enumerate": case "map": case "dict_keys": case "dict_values": case "dict_items": return verdi.v;
    case "dict": return verdi.v.map(([n]) => n);
    case "set": return ordnet(verdi);
    case "ndarray": return arrayelementer(verdi);
    case "range": {
      const [fra, til, steg] = verdi.v;
      return Array.from({ length: Math.max(0, Math.ceil((til - fra) / steg)) }, (_, i) => int(BigInt(fra + i * steg)));
    }
    case "TextIOWrapper": return linjerI(verdi.v.rest());
    default: throw new PythonFeil("TypeError", `'${verdi.type}' object is not iterable`, `Python kan ikke gå gjennom ${TYPE_TEKST[verdi.type]}, for det er ikke en samling av verdier.`);
  }
}

/** Linjene i en tekst fra en fil. Linjeskiftet er med på slutten av hver linje. */
const linjerI = (innhold: string): Verdi[] => (innhold.match(/[^\n]*\n|[^\n]+$/g) ?? []).map(v => ({ type: "str", v }));

export const erTall = (v: Verdi): v is Extract<Verdi, { type: "int" | "float" | "bool" }> =>
  v.type === "int" || v.type === "float" || v.type === "bool";
export const somInt = (v: Verdi): bigint => (v.type === "bool" ? (v.v ? 1n : 0n) : (v.v as bigint));
export const somFloat = (v: Verdi): number => (v.type === "float" ? v.v : Number(somInt(v)));
export const int = (v: bigint): Verdi => ({ type: "int", v });
export const float = (v: number): Verdi => ({ type: "float", v });
export const bool = (v: boolean): Verdi => ({ type: "bool", v });

export const TYPE_TEKST: Record<Verdi["type"], string> = {
  int: "et heltall", float: "et flyttall", str: "tekst", bool: "en sannhetsverdi", type: "en type", NoneType: "None",
  list: "en liste", tuple: "et tuppel", range: "en range", enumerate: "en enumerate", map: "en map", dict: "en ordbok", set: "en mengde", ndarray: "en array", dtype: "en datatype",
  dict_keys: "nøklene i en ordbok", dict_values: "verdiene i en ordbok", dict_items: "parene i en ordbok", slice: "et utdrag", TextIOWrapper: "en fil",
  Response: "et svar fra en tjener", function: "en funksjon", builtin_function_or_method: "en funksjon", unntak: "et unntak",
};
export const INGEN: Verdi = { type: "NoneType", v: null };

/** Det Python regner som sant i en betingelse. Bare 0, tom tekst, tomme samlinger, None og False er usant. */
export const erSann = (v: Verdi): boolean =>
  v.type === "NoneType" ? false : ["type", "enumerate", "map", "dtype", "slice", "TextIOWrapper", "function", "builtin_function_or_method", "unntak"].includes(v.type) ? true : v.type === "Response" ? v.v.status < 400 : v.type === "str" ? v.v !== ""
    : v.type === "ndarray" ? arraySann(v) : erTall(v) ? somFloat(v) !== 0 : elementer(v).length > 0;

function arraySann(a: Array_): boolean {
  if (a.v.idx.length === 1) return Boolean(a.v.buf[a.v.idx[0]]);
  throw new PythonFeil("ValueError", "The truth value of an array with more than one element is ambiguous. Use a.any() or a.all()", "En sammenligning med en array gir mange svar, og if trenger bare ett.");
}

// ---------- Tokens ----------

export type Token = { slag: "tall" | "tekst" | "navn" | "op" | "kommentar" | "mellomrom" | "ukjent"; tekst: string };
const MONSTRE: [Token["slag"], RegExp][] = [
  ["mellomrom", /^\s+/],
  ["kommentar", /^#.*/],
  ["tall", /^(?:\d[\d_]*\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/],
  ["tekst", /^(?:"""[\s\S]*?"""|'''[\s\S]*?'''|[fFrR]?'(?:\\.|[^'\\])*'|[fFrR]?"(?:\\.|[^"\\])*")/],
  ["navn", /^[\p{L}_][\p{L}\p{N}_]*/u],
  ["op", /^(?:\*\*=|\/\/=|\*\*|\/\/|==|!=|<=|>=|\+=|-=|\*=|\/=|%=|\|=|&=|[-+*/%<>=(),:[\]{}.|&^])/],
];

/** Deler én kodelinje i tokens. Alt er med, slik at tokenene satt sammen gir linjen tilbake. */
export function tokens(linje: string): Token[] {
  const ut: Token[] = [];
  let rest = linje;
  while (rest) {
    const treff = MONSTRE.map(([slag, m]) => [slag, m.exec(rest)?.[0]] as const).find(([, t]) => t);
    const [slag, t] = treff ? [treff[0], treff[1] as string] : ["ukjent" as const, rest[0]];
    ut.push({ slag, tekst: t });
    rest = rest.slice(t.length);
  }
  return ut;
}

// ---------- Uttrykkstre ----------

export type BinOp = "|" | "&" | "^" | "+" | "-" | "*" | "/" | "//" | "%" | "**" | "==" | "!=" | "<" | "<=" | ">" | ">=" | "in" | "not in" | "is" | "is not";
/** En bit av en f-streng: fast tekst, eller et uttrykk med valgfri formatering. */
type FBit = string | { spek: string };
export type Node =
  | { slag: "verdi"; verdi: Verdi; kilde?: string; par?: boolean }
  | { slag: "navn"; navn: string }
  | { slag: "par"; indre: Node }
  | { slag: "minus"; arg: Node }
  | { slag: "ikke"; arg: Node }
  | { slag: "logisk"; op: "and" | "or"; v: Node; h: Node }
  | { slag: "kjede"; ledd: Node[]; ops: BinOp[] }
  | { slag: "valg"; ja: Node; betingelse: Node; nei: Node }
  | { slag: "bin"; op: BinOp; v: Node; h: Node }
  | { slag: "fstreng"; fnutt: string; bits: FBit[]; uttrykk: Node[] }
  | { slag: "indeks"; obj: Node; i: Node }
  | { slag: "snitt"; obj: Node; deler: [Node | undefined, Node | undefined, Node | undefined]; kolon: number }
  /** Et av utdragene i en indeks med flere deler, som : i a[:, 0]. */
  | { slag: "omrade"; deler: (Node | undefined)[] }
  /** Innholdet i {}. I en ordbok står nøkkel og verdi annenhver gang. */
  | { slag: "krolle"; type: "dict" | "set"; ledd: Node[] }
  | { slag: "attributt"; obj: Node; navn: string }
  | { slag: "samling"; type: "list" | "tuple"; ledd: Node[]; /** Et tuppel uten parentes, som i return a, b. */ bar?: boolean }
  | { slag: "bygg"; uttrykk: Node; navn: string[]; iter: Node; hvis?: Node; kilde: string }
  | { slag: "lambda"; param: string[]; uttrykk: Node; kilde: string }
  | { slag: "metode"; obj: Node; navn: string; args: Node[]; nokler: string[] }
  /** De siste argumentene kan ha navn, som i sorted(x, reverse=True). `nokler` er navnene på dem. */
  | { slag: "kall"; navn: string; args: Node[]; nokler: string[] };

/** Delene av en node, i den rekkefølgen Python regner dem ut. */
function barn(node: Node): Node[] {
  switch (node.slag) {
    case "verdi": case "navn": case "lambda": return [];
    case "par": return [node.indre];
    case "minus": case "ikke": return [node.arg];
    case "logisk": case "bin": return [node.v, node.h];
    case "kjede": return node.ledd;
    case "valg": return [node.betingelse, node.ja, node.nei];
    case "fstreng": return node.uttrykk;
    case "indeks": return [node.obj, node.i];
    case "snitt": return [node.obj, ...node.deler.filter(d => d !== undefined)];
    case "omrade": return node.deler.filter(d => d !== undefined);
    case "attributt": return [node.obj];
    case "samling": case "krolle": return node.ledd;
    // Resten av en list comprehension regnes ut én gang per verdi, og har sine egne navn.
    case "bygg": return [node.iter];
    case "metode": return [node.obj, ...node.args];
    case "kall": return node.args;
  }
}

const NIVA: Record<BinOp, number> = {
  in: 1, "not in": 1, is: 1, "is not": 1, "==": 1, "!=": 1, "<": 1, "<=": 1, ">": 1, ">=": 1,
  "|": 2, "^": 3, "&": 4, "+": 5, "-": 5, "*": 6, "/": 6, "//": 6, "%": 6, "**": 8,
};
const FUNKSJONER = new Set(["int", "float", "str", "bool", "type", "round", "abs", "len", "min", "max", "ord", "chr", "range", "list", "tuple", "sum", "sorted", "enumerate", "map", "dict", "set", "isinstance"]);
const TYPER = new Set(["int", "float", "str", "bool", "list", "tuple", "range", "dict", "set"]);
/** Moduler som skrives med punktum: math.sqrt, np.array. */
const MODULER = new Set(["math", "np", "json", "copy", "requests", "random"]);
const LISTEMETODER = new Set(["append", "extend", "insert", "pop", "remove", "sort", "reverse", "index", "count", "copy", "clear"]);
const RESERVERT = new Set(["and", "or", "not", "if", "elif", "else", "def", "return", "in", "is", "import", "from", "pass", "for", "while", "class", "break", "continue", "global", "del", "with", "as", "try", "except", "finally", "raise", "lambda"]);
const METODER = new Set([...TEKSTMETODER, ...LISTEMETODER, ...ORDBOKMETODER, ...MENGDEMETODER, ...ARRAYMETODER, "read", "readline", "readlines", "write", "writelines", "close", ...SVARMETODER]);
const syntaksfeil = (forklaring: string, melding = "invalid syntax") => new PythonFeil("SyntaxError", melding, forklaring);

class Parser {
  private i = 0;
  private readonly t: Token[];
  constructor(kilde: string) {
    this.t = tokens(kilde).filter(token => token.slag !== "mellomrom" && token.slag !== "kommentar");
  }

  private se = () => this.t[this.i]?.tekst;
  private ta(ventet?: string): Token {
    const token = this.t[this.i];
    if (!token || (ventet && token.tekst !== ventet)) {
      if (ventet === "}") throw syntaksfeil(token ? `Python forventet et komma eller } før ${token.tekst}. Mangler det et komma?` : "En krøllparentes er åpnet, men ikke lukket.", token ? "invalid syntax" : "'{' was never closed");
      if (ventet === "]" && !token) throw syntaksfeil("En hakeparentes er åpnet, men ikke lukket.", "'[' was never closed");
      if ((ventet === ")" || ventet === "]") && token) throw syntaksfeil(`Python forventet et komma eller ${ventet} før ${token.tekst}. Mangler det et komma?`);
      throw ventet === ")" && !token ? syntaksfeil("En parentes er åpnet, men ikke lukket.", "'(' was never closed") : syntaksfeil("Uttrykket er ikke ferdig skrevet.");
    }
    this.i++;
    return token;
  }

  /** `flere` tillater et tuppel uten parentes, som i return a, b. */
  alt(flere = false): Node {
    const node = flere ? this.flere() : this.uttrykk();
    const rest = this.t[this.i];
    if (rest) {
      if (rest.tekst === "=" && /^[<>]/.test(this.t[this.i + 1]?.tekst ?? "")) throw syntaksfeil("Likhetstegnet skal stå sist: <= og >=.");
      if (rest.tekst === "=") throw syntaksfeil("Ett likhetstegn er tilordning og kan ikke stå i et uttrykk. Sammenligning skrives ==.");
      if (rest.tekst === ")") throw syntaksfeil("En parentes er lukket uten å være åpnet.");
      throw syntaksfeil(`Python forventet en operator før ${rest.tekst}.`);
    }
    return node;
  }

  /** Argumentene i et kall som er lest fram til den første parentesen. sep og end til print legges i `navngitte`. */
  argumenter(navngitte?: Map<string, Node>): Node[] {
    this.ta("(");
    const args: Node[] = [];
    while (this.se() !== ")") {
      if (navngitte && this.t[this.i]?.slag === "navn" && this.t[this.i + 1]?.tekst === "=") {
        const navn = this.ta().tekst;
        this.ta("=");
        navngitte.set(navn, this.uttrykk());
      } else args.push(this.uttrykk());
      if (this.se() === ",") this.ta(); else break;
    }
    this.ta(")");
    return args;
  }

  ferdig = () => this.i >= this.t.length;

  private flere(): Node {
    const ledd = [this.uttrykk()];
    if (this.se() !== ",") return ledd[0];
    while (this.se() === ",") {
      this.ta();
      if (this.ferdig()) break;
      ledd.push(this.uttrykk());
    }
    return { slag: "samling", type: "tuple", ledd, bar: true };
  }

  /** Argumentene til en funksjon eller metode, med navnene på dem som har det. */
  private kallargumenter(): { args: Node[]; nokler: string[] } {
    const navngitte = new Map<string, Node>();
    const args = this.argumenter(navngitte);
    return { args: [...args, ...navngitte.values()], nokler: [...navngitte.keys()] };
  }

  /** Leser resten av en ordbok eller en mengde etter {. */
  private krolle(): Node {
    const ledd: Node[] = [];
    let type: "dict" | "set" = "dict";
    while (this.se() !== "}") {
      ledd.push(this.uttrykk());
      if (ledd.length === 1) type = this.se() === ":" ? "dict" : "set";
      if (type === "dict") {
        if (this.se() !== ":") throw syntaksfeil("Hver nøkkel i en ordbok skal ha kolon og en verdi.", "':' expected after dictionary key");
        this.ta();
        ledd.push(this.uttrykk());
      }
      if (this.se() === "for") throw new PythonFeil("Vises ikke", "for", "for inne i en ordbok eller en mengde er ikke tatt med her.");
      if (this.se() === ",") this.ta(); else break;
    }
    this.ta("}");
    return { slag: "krolle", type, ledd };
  }

  /** Leser resten av en liste etter [, som verdier med komma mellom eller som en list comprehension. */
  private liste(): Node {
    const start = this.i;
    if (this.se() === "]") { this.ta(); return { slag: "samling", type: "list", ledd: [] }; }
    const forste = this.uttrykk();
    if (this.se() === "for") {
      this.ta();
      const navn = [this.ta().tekst];
      while (this.se() === ",") { this.ta(); navn.push(this.ta().tekst); }
      this.ta("in");
      const iter = this.eller();
      const hvis = this.se() === "if" ? (this.ta(), this.eller()) : undefined;
      if (this.se() === "for") throw new PythonFeil("Vises ikke", "for", "To for etter hverandre inne i en liste er ikke tatt med her.");
      this.ta("]");
      const kilde = this.t.slice(start, this.i - 1);
      return { slag: "bygg", uttrykk: forste, navn, iter, hvis, kilde: skrivTokens(kilde) };
    }
    const ledd = [forste];
    while (this.se() === ",") {
      this.ta();
      if (this.se() === "]") break;
      ledd.push(this.uttrykk());
    }
    this.ta("]");
    return { slag: "samling", type: "list", ledd };
  }

  /** lambda x, y: x + y */
  private lambda(): Node {
    const start = this.i;
    this.ta("lambda");
    const param: string[] = [];
    while (this.se() !== ":") { param.push(this.ta().tekst); if (this.se() === ",") this.ta(); }
    this.ta(":");
    const uttrykk = this.uttrykk();
    return { slag: "lambda", param, uttrykk, kilde: skrivTokens(this.t.slice(start, this.i)).replace(" :", ":") };
  }

  uttrykk(): Node {
    if (this.se() === "lambda") return this.lambda();
    const ja = this.eller();
    if (this.se() !== "if") return ja;
    this.ta();
    const betingelse = this.eller();
    this.ta("else");
    return { slag: "valg", ja, betingelse, nei: this.uttrykk() };
  }

  private eller(): Node {
    let v = this.og();
    while (this.se() === "or") { this.ta(); v = { slag: "logisk", op: "or", v, h: this.og() }; }
    return v;
  }

  private og(): Node {
    let v = this.ikke();
    while (this.se() === "and") { this.ta(); v = { slag: "logisk", op: "and", v, h: this.ikke() }; }
    return v;
  }

  private ikke(): Node {
    if (this.se() !== "not") return this.sammenligning();
    this.ta();
    return { slag: "ikke", arg: this.ikke() };
  }

  private sammenlignOp(): BinOp | null {
    const t = this.se();
    if (t === "not" && this.t[this.i + 1]?.tekst === "in") { this.ta(); this.ta(); return "not in"; }
    if (t === "is") {
      this.ta();
      const ikke = this.se() === "not";
      if (ikke) this.ta();
      if (this.se() !== "None") throw new PythonFeil("Vises ikke", "is", "is brukes her bare sammen med None. Verdier sammenlignes med ==.");
      return ikke ? "is not" : "is";
    }
    if (!t || NIVA[t as BinOp] !== 1) return null;
    this.ta();
    return t as BinOp;
  }

  private sammenligning(): Node {
    const ledd = [this.binar(2)];
    const ops: BinOp[] = [];
    for (let op = this.sammenlignOp(); op; op = this.sammenlignOp()) {
      if (this.se() === "=") throw syntaksfeil(`${op} og = må stå uten mellomrom.`);
      ops.push(op);
      ledd.push(this.binar(2));
    }
    if (ops.length === 0) return ledd[0];
    return ops.length === 1 ? { slag: "bin", op: ops[0], v: ledd[0], h: ledd[1] } : { slag: "kjede", ledd, ops };
  }

  private binar(niva: number): Node {
    if (niva > 6) return this.fortegn();
    let v = this.binar(niva + 1);
    while (this.se() && NIVA[this.se() as BinOp] === niva) {
      const op = this.ta().tekst as BinOp;
      v = { slag: "bin", op, v, h: this.binar(niva + 1) };
    }
    return v;
  }

  // Fortegnet binder svakere enn ** på høyre side av seg: -3 ** 2 er -(3 ** 2).
  private fortegn(): Node {
    if (this.se() === "-") {
      this.ta();
      return forenkle({ slag: "minus", arg: this.fortegn() });
    }
    if (this.se() === "+") {
      this.ta();
      if (this.t[this.i] && this.t[this.i].slag !== "tall") throw new PythonFeil("Vises ikke", "+", "Pluss foran noe annet enn et tall er ikke tatt med her.");
      return this.fortegn();
    }
    const grunntall = this.etterledd();
    if (this.se() !== "**") return grunntall;
    this.ta();
    return { slag: "bin", op: "**", v: grunntall, h: this.fortegn() };
  }

  // Indeks og metode binder sterkest: tekst[0], tekst.lower().
  private etterledd(): Node {
    let node = this.atom();
    for (;;) {
      if (this.se() === "[") {
        this.ta();
        const ledd: Node[] = [];
        for (;;) {
          const { deler, kolon } = this.utdrag();
          if (kolon === 0 && !deler[0]) {
            if (ledd.length === 0 && this.se() === "]") throw syntaksfeil("Det må stå en indeks mellom hakeparentesene.");
            break;
          }
          if (ledd.length === 0 && this.se() !== ",") {
            this.ta("]");
            node = kolon ? { slag: "snitt", obj: node, deler: [deler[0], deler[1], deler[2]], kolon } : { slag: "indeks", obj: node, i: deler[0] as Node };
            break;
          }
          ledd.push(kolon ? { slag: "omrade", deler } : deler[0] as Node);
          if (this.se() === ",") this.ta();
        }
        if (ledd.length) {
          this.ta("]");
          node = { slag: "indeks", obj: node, i: { slag: "samling", type: "tuple", ledd, bar: true } };
        }
      } else if (this.se() === ".") {
        this.ta();
        const navn = this.ta().tekst;
        if (node.slag === "navn" && MODULER.has(node.navn)) {
          const fullt = `${node.navn}.${navn}`;
          node = this.se() === "(" ? { slag: "kall", navn: fullt, ...this.kallargumenter() } : { slag: "navn", navn: fullt };
        } else if (this.se() !== "(") node = { slag: "attributt", obj: node, navn };
        else node = { slag: "metode", obj: node, navn, ...this.kallargumenter() };
      } else if (this.se() === "(") {
        throw new PythonFeil("Vises ikke", "(", "Kall funksjonen gjennom et navn. Denne formen er ikke tatt med her.");
      } else return node;
    }
  }

  /** Én del av en indeks: et uttrykk, eller et utdrag med kolon. */
  private utdrag() {
    const deler: [Node?, Node?, Node?] = [];
    let kolon = 0;
    while (this.se() !== "]" && this.se() !== "," && !this.ferdig()) {
      if (this.se() === ":" && kolon < 2) { this.ta(); kolon++; } else if (deler[kolon]) break; else deler[kolon] = this.uttrykk();
    }
    return { deler: [deler[0], deler[1], deler[2]], kolon };
  }

  private atom(): Node {
    const token = this.ta();
    if (token.slag === "tall") {
      const rent = token.tekst.replace(/_/g, "");
      if (/^0\d/.test(rent) && !/[.eE]/.test(rent)) throw syntaksfeil("Et heltall kan ikke starte med 0.");
      return { slag: "verdi", kilde: token.tekst, verdi: /[.eE]/.test(rent) ? float(Number(rent)) : int(BigInt(rent)) };
    }
    if (token.slag === "tekst") {
      if (/^f/i.test(token.tekst)) return lesFstreng(token.tekst);
      if (/^r/i.test(token.tekst)) return { slag: "verdi", kilde: token.tekst, verdi: { type: "str", v: token.tekst.slice(2, -1) } };
      const n = /^("""|''')/.test(token.tekst) ? 3 : 1;
      return { slag: "verdi", kilde: token.tekst, verdi: { type: "str", v: avkod(token.tekst.slice(n, -n)) } };
    }
    if (token.slag === "navn") {
      if (token.tekst === "True" || token.tekst === "False") return { slag: "verdi", verdi: bool(token.tekst === "True") };
      if (token.tekst === "None") return { slag: "verdi", verdi: INGEN };
      if (RESERVERT.has(token.tekst)) throw syntaksfeil(`${token.tekst} kan ikke stå her.`);
      if (this.se() === "(") return { slag: "kall", navn: token.tekst, ...this.kallargumenter() };
      return { slag: "navn", navn: token.tekst };
    }
    if (token.tekst === "[") return this.liste();
    if (token.tekst === "{") return this.krolle();
    if (token.tekst === "(") {
      if (this.se() === ")") { this.ta(); return { slag: "samling", type: "tuple", ledd: [] }; }
      const indre = this.uttrykk();
      if (this.se() === ",") {
        const ledd = [indre];
        while (this.se() === ",") {
          this.ta();
          if (this.se() === ")") break;
          ledd.push(this.uttrykk());
        }
        this.ta(")");
        return { slag: "samling", type: "tuple", ledd };
      }
      this.ta(")");
      return forenkle({ slag: "par", indre });
    }
    if (token.tekst === "'" || token.tekst === '"') throw syntaksfeil("Teksten mangler et anførselstegn i slutten.");
    throw syntaksfeil(`${token.tekst} kan ikke stå her.`);
  }
}

/** Tokens skrevet med vanlige mellomrom. */
const skrivTokens = (t: Token[]) => t.reduce((ut, { slag, tekst: ord }, i) => {
  const forrige = t[i - 1];
  const ordForan = forrige?.slag === "navn" || forrige?.slag === "tall" || forrige?.slag === "tekst" || forrige?.tekst === ")" || forrige?.tekst === "]";
  const tett = !forrige || "([.".includes(forrige.tekst) || ")],.:".includes(ord) || ("([".includes(ord) && forrige.slag === "navn" && !RESERVERT.has(forrige.tekst))
    || (forrige.tekst === "-" && !(["navn", "tall", "tekst"].includes(t[i - 2]?.slag) && !RESERVERT.has(t[i - 2].tekst)) && t[i - 2]?.tekst !== ")" && t[i - 2]?.tekst !== "]");
  return ut + (tett || (slag === "op" && ord === "[" && ordForan && !RESERVERT.has(forrige.tekst)) ? "" : " ") + ord;
}, "");

const avkod = (t: string) => t.replace(/\\(?:u([0-9a-f]{4})|(.))/gi, (hele, kode: string | undefined, c: string) => kode ? String.fromCharCode(parseInt(kode, 16)) : ({ n: "\n", t: "\t", "\\": "\\", "'": "'", '"': '"' })[c] ?? hele);

function lesFstreng(kilde: string): Node {
  const kropp = kilde.slice(2, -1);
  const bits: FBit[] = [];
  const uttrykk: Node[] = [];
  let fast = "";
  for (let i = 0; i < kropp.length; i++) {
    const c = kropp[i];
    if ((c === "{" || c === "}") && kropp[i + 1] === c) { fast += c; i++; continue; }
    if (c === "}") throw syntaksfeil("En krøllparentes er lukket uten å være åpnet.", "f-string: single '}' is not allowed");
    if (c !== "{") { fast += c; continue; }
    const slutt = kropp.indexOf("}", i);
    if (slutt < 0) throw syntaksfeil("En krøllparentes er åpnet, men ikke lukket.", "'{' was never closed");
    const indre = kropp.slice(i + 1, slutt);
    // Det første kolonet utenfor anførselstegn skiller uttrykket fra formateringen.
    const kolon = tokens(indre).reduce<{ pos: number; funnet: number }>((s, t) => ({ pos: s.pos + t.tekst.length, funnet: s.funnet < 0 && t.tekst === ":" ? s.pos : s.funnet }), { pos: 0, funnet: -1 }).funnet;
    if (fast) bits.push(avkod(fast));
    fast = "";
    bits.push({ spek: kolon < 0 ? "" : indre.slice(kolon + 1) });
    uttrykk.push(lesUttrykk(kolon < 0 ? indre : indre.slice(0, kolon)));
    i = slutt;
  }
  if (fast) bits.push(avkod(fast));
  return { slag: "fstreng", fnutt: kilde[1], bits, uttrykk };
}

/** Parentes rundt en ferdig verdi forsvinner. Et negativt tall beholder den, så 2 * (-3) fortsatt er lett å lese. */
function forenkle(node: Node): Node {
  if (node.slag === "par" && node.indre.slag === "verdi") {
    const { verdi } = node.indre;
    return { ...node.indre, par: (verdi.type === "int" || verdi.type === "float") && verdi.v < 0 };
  }
  if (node.slag === "minus" && node.arg.slag === "verdi" && (node.arg.verdi.type === "int" || node.arg.verdi.type === "float")) {
    const { verdi, kilde } = node.arg;
    return {
      slag: "verdi",
      kilde: kilde && !node.arg.par ? `-${kilde}` : undefined,
      verdi: verdi.type === "int" ? int(-verdi.v) : float(-(verdi.v as number)),
    };
  }
  return node;
}

export function lesUttrykk(kilde: string, flere = false): Node {
  if (!kilde.trim()) throw syntaksfeil("Skriv et uttrykk.");
  return new Parser(kilde).alt(flere);
}

// ---------- Utregning av én operasjon ----------

/** Regning med et tall fra en array gir et tall av NumPys type. */
export function regn(op: BinOp, a: Verdi, b: Verdi): Verdi {
  if (!op.includes("i") && (a.type === "ndarray" || b.type === "ndarray")) return regnArrays(op, a, b);
  const svar = regnEnkelt(op, a, b);
  return erTall(svar) && !op.includes("i") && (("np" in a && a.np) || ("np" in b && b.np)) ? { ...svar, np: true } : svar;
}

function regnEnkelt(op: BinOp, a: Verdi, b: Verdi): Verdi {
  if (op === "is" || op === "is not") return bool((a.type === b.type) === (op === "is"));
  if (op === "in" || op === "not in") {
    if (b.type === "dict" || b.type === "set") krevHashbar(a, b.type === "dict" ? "nøkkel" : "element");
    if (b.type !== "str" && ERSAMLING.has(b.type)) return bool((b.type === "ndarray" ? elementer(arraymetode(b, "flatten", [])) : elementer(b)).some(e => like(a, e)) === (op === "in"));
    if (b.type !== "str") throw new PythonFeil("TypeError", `argument of type '${b.type}' is not iterable`, `${op} leter i en tekst eller en samling, ikke i ${TYPE_TEKST[b.type]}.`);
    if (a.type !== "str") throw new PythonFeil("TypeError", `'in <string>' requires string as left operand, not ${a.type}`, "Bare tekst kan finnes inne i en tekst.");
    return bool(b.v.includes(a.v) === (op === "in"));
  }
  if (NIVA[op] === 1) return sammenlign(op, a, b);
  if (a.type === "set" && b.type === "set" && (op === "|" || op === "&" || op === "-" || op === "^")) return regnMengder(op, a.v, b.v);
  if ((op === "|" || op === "&" || op === "^") && erTall(a) && erTall(b)) throw new PythonFeil("Vises ikke", op, `${op} mellom tall er ikke tatt med her.`);
  if (op === "|" && a.type === "dict" && b.type === "dict") throw new PythonFeil("Vises ikke", op, "| mellom to ordbøker er ikke tatt med her.");
  if (op === "+" && erSekvens(a) && a.type === b.type) return { type: a.type, v: [...a.v, ...(b.v as Verdi[])] };
  if (op === "+" && erSekvens(a)) {
    throw new PythonFeil("TypeError", `can only concatenate ${a.type} (not "${b.type}") to ${a.type}`,
      `+ skjøter ${TYPE_TEKST[a.type]} bare med ${TYPE_TEKST[a.type]}, ikke med ${TYPE_TEKST[b.type]}.`);
  }
  if (op === "*" && (erSekvens(a) || erSekvens(b)) && [a, b].some(x => x.type === "int" || x.type === "bool")) {
    const [s, n] = erSekvens(a) ? [a, b] : [b as Liste, a];
    return { type: s.type, v: Array.from({ length: Math.max(0, Number(somInt(n))) }, () => s.v).flat() };
  }
  if (op === "+" && a.type === "str" && b.type === "str") return { type: "str", v: a.v + b.v };
  if (op === "*" && (a.type === "str" || b.type === "str")) {
    const [s, n] = a.type === "str" ? [a, b] : [b as Extract<Verdi, { type: "str" }>, a];
    if (n.type === "int" || n.type === "bool") return { type: "str", v: s.v.repeat(Math.max(0, Number(somInt(n)))) };
    throw new PythonFeil("TypeError", `can't multiply sequence by non-int of type '${n.type}'`,
      `Tekst kan bare ganges med et heltall, ikke med ${TYPE_TEKST[n.type]}.`);
  }
  if (!erTall(a) || !erTall(b)) {
    if (op === "%" && a.type === "str") {
      throw new PythonFeil("TypeError", "not all arguments converted during string formatting", "% regner ut en rest, og det går ikke med tekst.");
    }
    if (op === "+" && a.type === "str") {
      throw new PythonFeil("TypeError", `can only concatenate str (not "${b.type}") to str`,
        `+ kan ikke sette sammen tekst og ${TYPE_TEKST[b.type]}. Gjør om den ene først.`);
    }
    throw new PythonFeil("TypeError", `unsupported operand type(s) for ${op === "**" ? "** or pow()" : op}: '${a.type}' and '${b.type}'`,
      op === "+" ? `+ kan ikke legge sammen ${TYPE_TEKST[a.type]} og ${TYPE_TEKST[b.type]}. Gjør om den ene først.`
        : `${op} virker ikke mellom ${TYPE_TEKST[a.type]} og ${TYPE_TEKST[b.type]}.`);
  }
  if ((op === "/" || op === "//" || op === "%") && somFloat(b) === 0) {
    throw new PythonFeil("ZeroDivisionError", "division by zero", "Python kan ikke dele på 0. Det gjelder /, // og %.");
  }
  if (op === "**" && somFloat(a) === 0 && somFloat(b) < 0) {
    throw new PythonFeil("ZeroDivisionError", "zero to a negative power", "0 opphøyd i et negativt tall betyr å dele på 0.");
  }
  if (op === "**" && somFloat(a) < 0 && !Number.isInteger(somFloat(b))) {
    throw new PythonFeil("Vises ikke", "komplekst tall", "Python gir et komplekst tall her. Det er ikke pensum og vises ikke.");
  }
  if (a.type === "float" || b.type === "float" || op === "/" || (op === "**" && somInt(b) < 0n)) {
    const x = somFloat(a);
    const y = somFloat(b);
    switch (op) {
      case "+": return float(x + y);
      case "-": return float(x - y);
      case "*": return float(x * y);
      case "/": return float(x / y);
      case "**": return float(x ** y);
      default: {
        // Samme framgangsmåte som Python: resten får fortegnet til tallet det deles på.
        let rest = x % y;
        let hele = (x - rest) / y;
        if (rest === 0) rest = y < 0 ? -0 : 0;
        else if ((y < 0) !== (rest < 0)) { rest += y; hele -= 1; }
        if (hele === 0) return float(op === "%" ? rest : 0 * (x / y));
        return float(op === "%" ? rest : Math.round(hele));
      }
    }
  }
  const x = somInt(a);
  const y = somInt(b);
  switch (op) {
    case "+": return int(x + y);
    case "-": return int(x - y);
    case "*": return int(x * y);
    case "**":
      if (y > 2000n) throw new PythonFeil("Vises ikke", "for stort tall", "Python kan regne ut dette, men tallet er for stort til å vises her.");
      return int(x ** y);
    default: {
      let hele = x / y;
      let rest = x % y;
      if (rest !== 0n && (rest < 0n) !== (y < 0n)) { rest += y; hele -= 1n; }
      return int(op === "%" ? rest : hele);
    }
  }
}

export function like(a: Verdi, b: Verdi): boolean {
  if (a.type === "ndarray" || b.type === "ndarray") throw new PythonFeil("Vises ikke", "==", "Sammenligning av arrays inne i en samling er ikke tatt med her.");
  if (a.type === "dict" && b.type === "dict") return a.v.length === b.v.length && a.v.every(([n, v]) => b.v.some(([m, w]) => like(n, m) && like(v, w)));
  if (a.type === "set" && b.type === "set") return a.v.length === b.v.length && delmengde(a.v, b.v);
  if (erTall(a) && erTall(b)) return somFloat(a) === somFloat(b);
  if (erSekvens(a) && a.type === b.type) return a.v.length === (b.v as Verdi[]).length && a.v.every((x, i) => like(x, (b.v as Verdi[])[i]));
  if (a.type === "range" || b.type === "range") throw new PythonFeil("Vises ikke", "range", "Sammenligning av range er ikke tatt med her.");
  return a.type === b.type && a.v === b.v;
}

function sammenlign(op: BinOp, a: Verdi, b: Verdi): Verdi {
  const tall = erTall(a) && erTall(b);
  if (op === "==" || op === "!=") return bool(like(a, b) === (op === "=="));
  if (a.type === "set" && b.type === "set") {
    const [liten, stor] = op.startsWith("<") ? [a.v, b.v] : [b.v, a.v];
    return bool(delmengde(liten, stor) && (op.length === 2 || liten.length < stor.length));
  }
  // Lister og tupler sammenlignes verdi for verdi. Den første forskjellen avgjør.
  if (erSekvens(a) && a.type === b.type) {
    const y = b.v as Verdi[];
    const i = a.v.findIndex((x, k) => k < y.length && !like(x, y[k]));
    return i < 0 ? sammenlign(op, int(BigInt(a.v.length)), int(BigInt(y.length))) : sammenlign(op, a.v[i], y[i]);
  }
  if (!tall && !(a.type === "str" && b.type === "str")) {
    throw new PythonFeil("TypeError", `'${op}' not supported between instances of '${a.type}' and '${b.type}'`,
      `${op} kan ikke sammenligne ${TYPE_TEKST[a.type]} med ${TYPE_TEKST[b.type]}.`);
  }
  const x = tall ? somFloat(a) : a.v as string;
  const y = tall ? somFloat(b) : b.v as string;
  return bool(op === "<" ? x < y : op === "<=" ? x <= y : op === ">" ? x > y : x >= y);
}

function formater(verdi: Verdi, spek: string): string {
  if (!spek) return tekst(verdi);
  const m = /^(?:(.)?([<>^]))?([+])?(0)?(\d+)?([,_])?(?:\.(\d+))?([dfes%])?$/u.exec(spek);
  if (!m) throw new PythonFeil("ValueError", `Invalid format specifier '${spek}'`, `Formatkoden ${spek} er ikke gyldig.`);
  const [, fyll, justering, pluss, null0, bredde, skille, desimaler, kode] = m;
  let ut: string;
  if (!erTall(verdi)) {
    if (kode && kode !== "s") {
      throw new PythonFeil("ValueError", `Unknown format code '${kode}' for object of type '${verdi.type}'`, `Koden ${kode} er for tall, men verdien er ${TYPE_TEKST[verdi.type]}.`);
    }
    if (skille || pluss || verdi.type !== "str") throw new PythonFeil("Vises ikke", spek, "Denne formateringen er ikke tatt med her.");
    ut = desimaler ? verdi.v.slice(0, Number(desimaler)) : verdi.v;
  } else {
    if (kode === "s" || (kode === "d" && verdi.type === "float")) {
      throw new PythonFeil("ValueError", `Unknown format code '${kode}' for object of type '${verdi.type}'`, `Koden ${kode} passer ikke til ${TYPE_TEKST[verdi.type]}.`);
    }
    if (!kode && desimaler) throw new PythonFeil("Vises ikke", spek, "Skriv f etter antall desimaler.");
    const n = Number(desimaler ?? 6);
    const x = somFloat(verdi);
    if (kode === "f") ut = rund(x, n).toFixed(n);
    else if (kode === "%") ut = `${rund(x * 100, n).toFixed(n)}%`;
    else if (kode === "e") ut = x.toExponential(n).replace(/e([+-])(\d)$/, "e$10$2");
    else ut = verdi.type === "float" ? floatTekst(x) : String(somInt(verdi));
    if (skille) ut = ut.replace(/^-?\d+/, hele => hele.replace(/\B(?=(\d{3})+$)/g, skille));
    if (pluss && !ut.startsWith("-")) ut = `+${ut}`;
  }
  const mangler = Number(bredde ?? 0) - [...ut].length;
  if (mangler <= 0) return ut;
  const hvor = justering ?? (verdi.type === "str" ? "<" : null0 ? "=" : ">");
  const tegn = fyll ?? (null0 ? "0" : " ");
  if (hvor === "=") return ut.replace(/^([+-]?)/, `$1${tegn.repeat(mangler)}`);
  const foran = hvor === "<" ? 0 : hvor === ">" ? mangler : Math.floor(mangler / 2);
  return tegn.repeat(foran) + ut + tegn.repeat(mangler - foran);
}

const antallFeil = (navn: string, antall: number) => new PythonFeil("TypeError", `${navn}() got ${antall} arguments`, `Antallet verdier i parentesen til ${navn}() er feil.`);

/** Plassen et tall peker på. Negative tall teller bakfra. */
export const plass = (i: number, lengde: number) => (i < 0 ? i + lengde : i);

/** Verdien hvert element sammenlignes med. Uten key er det elementet selv. */
const nokkelverdi = (key: Verdi | undefined, v: Verdi): Verdi => (!key || key.type === "NoneType" ? v : kallVerdi(key, [v], []));

function sorter(verdier: Verdi[], valg: Map<string, Verdi>): Verdi[] {
  const omvendt = Boolean(valg.get("reverse") && erSann(valg.get("reverse") as Verdi));
  return verdier.map(v => [nokkelverdi(valg.get("key"), v), v]).sort(([a], [b]) => {
    const [x, y] = omvendt ? [b, a] : [a, b];
    return sammenlign("<", x, y).v ? -1 : sammenlign("<", y, x).v ? 1 : 0;
  }).map(([, v]) => v);
}

function kallVerdi(f: Verdi, args: Verdi[], nokler: string[]): Verdi {
  if (f.type === "function" || f.type === "builtin_function_or_method") return f.kjor(args, nokler);
  if (f.type === "type") return kall(f.v, args, nokler);
  throw new PythonFeil("TypeError", `'${f.type}' object is not callable`, `Parentesen kaller en funksjon, men verdien er ${TYPE_TEKST[f.type]}.`);
}

/** Tillater bare de navngitte argumentene funksjonen har. */
function navngitt(navn: string, args: Verdi[], nokler: string[], lov: string[]): { args: Verdi[]; valg: Map<string, Verdi> } {
  const ukjent = nokler.find(n => !lov.includes(n));
  if (ukjent) throw new PythonFeil("TypeError", `${navn}() got an unexpected keyword argument '${ukjent}'`, `${navn}() har ingen parameter som heter ${ukjent}.`);
  const forste = args.length - nokler.length;
  return { args: args.slice(0, forste), valg: new Map(nokler.map((n, i) => [n, args[forste + i]])) };
}

function listemetode(obj: Extract<Verdi, { type: "list" | "tuple" }>, navn: string, alle: Verdi[], nokler: string[]): Verdi {
  const { args, valg } = navngitt(navn, alle, nokler, navn === "sort" ? ["reverse", "key"] : []);
  const [a, b] = args;
  const krev = (...antall: number[]) => {
    if (antall.includes(args.length)) return;
    if (antall.length === 1 && antall[0] === 1) throw new PythonFeil("TypeError", `list.${navn}() takes exactly one argument (${args.length} given)`, `${navn}() skal ha én verdi i parentesen, men får ${args.length}.`);
    throw antallFeil(navn, args.length);
  };
  const finn = () => {
    const i = obj.v.findIndex(e => like(e, a));
    if (i < 0) throw new PythonFeil("ValueError", navn === "index" ? `${repr(a)} is not in ${obj.type}` : `${obj.type}.${navn}(x): x not in ${obj.type}`, `${repr(a)} finnes ikke i ${obj.type === "list" ? "listen" : "tuppelet"}.`);
    return i;
  };
  const heltall = (v: Verdi) => {
    if (v.type !== "int" && v.type !== "bool") throw new PythonFeil("TypeError", `'${v.type}' object cannot be interpreted as an integer`, "Plassnummeret må være et heltall.");
    return Number(somInt(v));
  };
  switch (navn) {
    case "append": krev(1); obj.v.push(a); return INGEN;
    case "extend": krev(1); obj.v.push(...elementer(a)); return INGEN;
    case "insert": krev(2); obj.v.splice(heltall(a), 0, b); return INGEN;
    case "remove": krev(1); obj.v.splice(finn(), 1); return INGEN;
    case "sort": krev(0); obj.v.splice(0, obj.v.length, ...sorter(obj.v, valg)); return INGEN;
    case "reverse": krev(0); obj.v.reverse(); return INGEN;
    case "clear": krev(0); obj.v.length = 0; return INGEN;
    case "copy": krev(0); return liste([...obj.v]);
    case "index": krev(1); return int(BigInt(finn()));
    case "count": krev(1); return int(BigInt(obj.v.filter(e => like(e, a)).length));
    default: {
      krev(0, 1);
      if (obj.v.length === 0) throw new PythonFeil("IndexError", "pop from empty list", "Listen er tom, så det er ingenting å ta ut.");
      const i = plass(a ? heltall(a) : -1, obj.v.length);
      if (i < 0 || i >= obj.v.length) throw new PythonFeil("IndexError", "pop index out of range", `Listen har ${obj.v.length} elementer, så plassen finnes ikke.`);
      return obj.v.splice(i, 1)[0];
    }
  }
}

function metode(obj: Verdi, navn: string, args: Verdi[], nokler: string[]): Verdi {
  if (obj.type === "list" && LISTEMETODER.has(navn)) return listemetode(obj, navn, args, nokler);
  if (obj.type === "tuple" && (navn === "index" || navn === "count")) return listemetode(obj, navn, args, nokler);
  if (nokler.length) throw new PythonFeil("Vises ikke", navn, `${navn}() med navn på argumentene er ikke tatt med her.`);
  if (obj.type === "str" && TEKSTMETODER.has(navn)) return tekstmetode(obj.v, navn, args);
  if (obj.type === "dict" && ORDBOKMETODER.has(navn)) return ordbokmetode(obj, navn, args);
  if (obj.type === "set" && MENGDEMETODER.has(navn)) return mengdemetode(obj, navn, args);
  if (obj.type === "ndarray" && ARRAYMETODER.has(navn)) return arraymetode(obj, navn, args);
  if (obj.type === "type" && obj.v === "dict" && navn === "fromkeys") return fraNokler(args);
  if (!METODER.has(navn) || obj.type === "type" || ("np" in obj && obj.np)) throw new PythonFeil("Vises ikke", navn, `Metoden ${navn} er ikke tatt med her.`);
  throw new PythonFeil("AttributeError", `'${obj.type === "ndarray" ? "numpy.ndarray" : obj.type}' object has no attribute '${navn}'`,
    obj.type === "NoneType" ? `Verdien er None, og None har ingen metode som heter ${navn}.` : `${stor(TYPE_TEKST[obj.type])} har ingen metode som heter ${navn}.`);
}

const stor = (t: string) => t[0].toUpperCase() + t.slice(1);

/** Plassene et utdrag dekker, i den rekkefølgen de hentes. Samme regler som i Python. */
export function snittplasser(lengde: number, deler: (Verdi | undefined)[]): number[] {
  const [fra, til, steg] = deler.map(d => {
    if (!d || d.type === "NoneType") return undefined;
    if (d.type !== "int" && d.type !== "bool") throw new PythonFeil("TypeError", "slice indices must be integers or None", "Tallene i et utdrag må være heltall.");
    return Number(somInt(d));
  });
  const s = steg ?? 1;
  if (s === 0) throw new PythonFeil("ValueError", "slice step cannot be zero", "Steget kan ikke være 0.");
  const klipp = (n: number) => Math.min(Math.max(n < 0 ? n + lengde : n, s > 0 ? 0 : -1), s > 0 ? lengde : lengde - 1);
  const start = fra === undefined ? (s > 0 ? 0 : lengde - 1) : klipp(fra);
  const stopp = til === undefined ? (s > 0 ? lengde : -1) : klipp(til);
  return Array.from({ length: Math.max(0, Math.ceil((stopp - start) / s)) }, (_, i) => start + i * s);
}

function utdrag(obj: Verdi, deler: (Verdi | undefined)[]): Verdi {
  if (obj.type === "str") {
    const tegn = obj.v;
    return { type: "str", v: snittplasser(tegn.length, deler).map(i => tegn[i]).join("") };
  }
  if (obj.type === "ndarray") return hentFraArray(obj, [{ type: "slice", v: deler }]);
  if (obj.type === "dict") throw new PythonFeil("KeyError", "slice(None, None, None)", "En ordbok har ingen plasser, så den kan ikke deles opp med kolon.");
  if (!erSekvens(obj)) throw new PythonFeil("TypeError", `'${obj.type}' object is not subscriptable`, `${stor(TYPE_TEKST[obj.type])} har ingen plasser å hente fra.`);
  return { type: obj.type, v: snittplasser(obj.v.length, deler).map(i => obj.v[i]) };
}

/** Delene av en indeks. a[1, 2] har to, og a[1] har én. */
const indeksdeler = (i: Verdi): Verdi[] => (i.type === "tuple" ? i.v : [i]);

function indekser(obj: Verdi, i: Verdi): Verdi {
  if (obj.type === "dict") return slaOppNokkel(obj, i);
  if (obj.type === "ndarray") return hentFraArray(obj, indeksdeler(i));
  if (erSekvens(obj)) return obj.v[gyldigPlass(obj, i)];
  if (obj.type !== "str") throw new PythonFeil("TypeError", `'${obj.type}' object is not subscriptable`, `${stor(TYPE_TEKST[obj.type])} har ingen plasser å hente fra.`);
  if (i.type !== "int" && i.type !== "bool") throw new PythonFeil("TypeError", `string indices must be integers, not '${i.type}'`, "Plassnummeret må være et heltall.");
  const n = Number(somInt(i));
  const tegn = obj.v[n < 0 ? n + obj.v.length : n];
  if (tegn === undefined) throw new PythonFeil("IndexError", "string index out of range", `Teksten har ${obj.v.length} tegn, så plass ${n} finnes ikke.`);
  return { type: "str", v: tegn };
}

function gyldigPlass(obj: Extract<Verdi, { type: "list" | "tuple" }>, i: Verdi): number {
  const hva = obj.type === "list" ? "Listen" : "Tuppelet";
  if (i.type !== "int" && i.type !== "bool") throw new PythonFeil("TypeError", `${obj.type} indices must be integers or slices, not ${i.type}`, "Plassnummeret må være et heltall.");
  const n = Number(somInt(i));
  const p = plass(n, obj.v.length);
  if (p < 0 || p >= obj.v.length) throw new PythonFeil("IndexError", `${obj.type} index out of range`, `${hva} har ${obj.v.length} ${obj.v.length === 1 ? "element" : "elementer"}, så plass ${n} finnes ikke.`);
  return p;
}

const MATH_VERDIER: Record<string, number> = { "math.pi": Math.PI, "math.e": Math.E, "np.pi": Math.PI, "np.e": Math.E };

function mathKall(navn: string, args: Verdi[]): Verdi {
  const [a] = args;
  if (a?.type === "ndarray") throw new PythonFeil("TypeError", "only length-1 arrays can be converted to Python scalars", `${navn}() tar bare ett tall. Bruk np.${navn}() på en array.`);
  if (args.length !== 1 || !erTall(a)) throw new PythonFeil("TypeError", "must be real number", `${navn}() trenger ett tall.`);
  const x = somFloat(a);
  if (navn === "math.sin" || navn === "math.cos") return float(navn === "math.sin" ? Math.sin(x) : Math.cos(x));
  if (navn === "math.floor") return int(BigInt(Math.floor(x)));
  if (navn === "math.ceil") return int(BigInt(Math.ceil(x)));
  if (navn === "math.sqrt") {
    if (x < 0) throw new PythonFeil("ValueError", "math domain error", "Kvadratroten av et negativt tall finnes ikke blant de vanlige tallene.");
    return float(Math.sqrt(x));
  }
  throw new PythonFeil("Vises ikke", navn, `${navn} er ikke tatt med her.`);
}

/** round() velger partallet når tallet ligger nøyaktig midt mellom to. */
function rund(x: number, desimaler: number): number {
  if (desimaler < 0) {
    const skala = 10 ** -desimaler;
    return rund(x / skala, 0) * skala;
  }
  const skala = 10 ** desimaler;
  const midt = x * skala * 2;
  const naermest = Number(x.toFixed(desimaler));
  // Tallet er lagret i totallsystemet. Det ligger bare nøyaktig midt mellom når x ganger 2 ** (desimaler + 1) er et heltall.
  if (Number.isInteger(midt) && midt % 2 !== 0 && Number.isInteger(x * 2 ** (desimaler + 1))) {
    const ned = Math.floor(midt / 2);
    return (ned % 2 === 0 ? ned : ned + 1) / skala;
  }
  return naermest;
}

/** Python 3.12 og nyere tar vare på avrundingsfeilen underveis når sum() legger sammen flyttall. */
function summer(verdier: Verdi[], start: Verdi): Verdi {
  if (verdier.some(v => "np" in v && v.np) || !verdier.some(v => v.type === "float") || ![start, ...verdier].every(erTall)) return verdier.reduce((s, v) => regn("+", s, v), start);
  let sum = somFloat(start);
  let rest = 0;
  for (const v of verdier) {
    const x = somFloat(v);
    const ny = sum + x;
    rest += Math.abs(sum) >= Math.abs(x) ? (sum - ny) + x : (x - ny) + sum;
    sum = ny;
  }
  return float(sum + rest);
}

function sekvensfunksjon(navn: string, args: Verdi[], valg: Map<string, Verdi>): Verdi {
  const [a] = args;
  if (navn === "range") {
    if (args.length < 1 || args.length > 3) throw new PythonFeil("TypeError", `range expected 1 to 3 arguments, got ${args.length}`, "range() skal ha ett, to eller tre tall.");
    const feil = args.find(x => x.type !== "int" && x.type !== "bool");
    if (feil) throw new PythonFeil("TypeError", `'${feil.type}' object cannot be interpreted as an integer`, `range() trenger heltall, ikke ${TYPE_TEKST[feil.type]}.`);
    const n = args.map(x => Number(somInt(x)));
    if (n[2] === 0) throw new PythonFeil("ValueError", "range() arg 3 must not be zero", "Steget kan ikke være 0.");
    return { type: "range", v: n.length === 1 ? [0, n[0], 1] : [n[0], n[1], n[2] ?? 1] };
  }
  if (navn === "map" && args.length === 2) return { type: "map", v: elementer(args[1]).map(v => kallVerdi(a, [v], [])) };
  if ((navn === "list" || navn === "tuple") && args.length === 0) return { type: navn, v: [] };
  if ((navn === "dict" || navn === "set") && args.length === 0) return navn === "dict" ? lagOrdbok([]) : lagMengde([]);
  if (args.length !== 1 && !(navn === "sum" && args.length === 2)) throw antallFeil(navn, args.length);
  switch (navn) {
    case "set": return lagMengde(elementer(a));
    case "dict": return a.type === "dict" ? ordbokmetode(a, "copy", []) : lagOrdbok(elementer(a).map(par => pakkUt(par, 2) as [Verdi, Verdi]));
    case "list": return liste([...elementer(a)]);
    case "tuple": return { type: "tuple", v: [...elementer(a)] };
    case "sorted": return liste(sorter(elementer(a), valg));
    case "enumerate": return { type: "enumerate", v: elementer(a).map((v, i) => ({ type: "tuple", v: [int(BigInt(i)), v] })) };
    default: return summer(elementer(a), args[1] ?? int(0n));
  }
}

function kall(navn: string, alle: Verdi[], nokler: string[]): Verdi {
  if (!FUNKSJONER.has(navn)) throw new PythonFeil("NameError", `name '${navn}' is not defined`, `Python kjenner ikke navnet ${navn}.`);
  const { args, valg } = navngitt(navn, alle, nokler, navn === "sorted" ? ["reverse", "key"] : navn === "min" || navn === "max" ? ["key"] : []);
  if (["range", "list", "tuple", "sum", "sorted", "enumerate", "map", "dict", "set"].includes(navn)) return sekvensfunksjon(navn, args, valg);
  if (navn === "min" || navn === "max") {
    if (args.length === 0) throw antallFeil(navn, 0);
    const verdier = args.length === 1 ? elementer(args[0]) : args;
    if (verdier.length === 0) throw new PythonFeil("ValueError", `${navn}() iterable argument is empty`, `Det er ingen verdier, så ${navn}() har ikke noe å velge.`);
    const key = valg.get("key");
    return verdier.map(v => [nokkelverdi(key, v), v]).reduce((best, ny) => (sammenlign(navn === "min" ? "<" : ">", ny[0], best[0]).v ? ny : best))[1];
  }
  if (navn === "isinstance") {
    const typer = args[1]?.type === "tuple" ? args[1].v : [args[1]];
    if (args.length !== 2 || typer.some(t => t.type !== "type")) throw new PythonFeil("TypeError", "isinstance() arg 2 must be a type, a tuple of types, or a union", "Etter kommaet må det stå en type, for eksempel list.");
    // True og False er en egen slags heltall i Python.
    return bool(typer.some(t => t.v === args[0].type || (t.v === "int" && args[0].type === "bool")));
  }
  const maks = navn === "round" ? 2 : 1;
  if (args.length < 1 || args.length > maks) {
    throw new PythonFeil("TypeError", `${navn}() got ${args.length} arguments`, `${navn}() skal ha ${maks === 1 ? "én verdi" : "én eller to verdier"} i parentesen.`);
  }
  const [a] = args;
  switch (navn) {
    case "type": return { type: "type", v: a.type === "unntak" ? a.navn : "np" in a && a.np ? `${a.type}64` : a.type };
    case "str": return { type: "str", v: tekst(a) };
    case "bool": return bool(erSann(a));
    case "len":
      if (a.type === "ndarray") return int(BigInt(arraylengde(a)));
      if (a.type !== "str" && a.type !== "enumerate" && a.type !== "map" && ERSAMLING.has(a.type)) return int(BigInt(elementer(a).length));
      if (a.type !== "str") throw new PythonFeil("TypeError", `object of type '${a.type}' has no len()`, `len() teller tegn i en tekst, og ${TYPE_TEKST[a.type]} har ingen lengde.`);
      return int(BigInt(a.v.length));
    case "ord":
      if (a.type !== "str" || a.v.length !== 1) throw new PythonFeil("TypeError", "ord() expected a character", "ord() trenger nøyaktig ett tegn.");
      return int(BigInt(a.v.charCodeAt(0)));
    case "chr":
      if (a.type !== "int") throw new PythonFeil("TypeError", "an integer is required", "chr() trenger et heltall.");
      return { type: "str", v: String.fromCharCode(Number(a.v)) };
    case "int":
      if (a.type === "str") {
        if (/^\s*[+-]?\d+(_\d+)*\s*$/.test(a.v)) {
          const rent = a.v.trim().replace(/_/g, "");
          return int(rent.startsWith("-") ? -BigInt(rent.slice(1)) : BigInt(rent.replace("+", "")));
        }
        throw new PythonFeil("ValueError", `invalid literal for int() with base 10: ${repr(a)}`,
          a.v.trim() === "" ? "Teksten er tom, så det er ikke noe heltall å lese." : `Teksten ${repr(a)} er ikke skrevet som et heltall.`);
      }
      if (!erTall(a)) throw new PythonFeil("TypeError", `int() argument must be a string or a real number, not '${a.type}'`, `int() kan ikke lage et tall av ${TYPE_TEKST[a.type]}.`);
      return a.type === "float" ? int(BigInt(Math.trunc(a.v))) : int(somInt(a));
    case "float":
      if (a.type === "str") {
        if (/^\s*[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?\s*$/.test(a.v)) return float(Number(a.v));
        throw new PythonFeil("ValueError", `could not convert string to float: ${repr(a)}`,
          a.v.includes(",") ? "Desimaltall må ha punktum, ikke komma." : `Teksten ${repr(a)} er ikke skrevet som et tall.`);
      }
      if (!erTall(a)) throw new PythonFeil("TypeError", `float() argument must be a string or a real number, not '${a.type}'`, `float() kan ikke lage et tall av ${TYPE_TEKST[a.type]}.`);
      return float(somFloat(a));
    default: {
      if (a.type === "ndarray" && navn === "abs") return npKall("abs", [a], new Map(), ingenFiler);
      if (!erTall(a)) throw new PythonFeil("TypeError", `bad operand type for ${navn}(): '${a.type}'`, `${navn}() trenger et tall.`);
      if ("np" in a && a.np && (navn === "abs" || args.length === 2)) return { ...kall(navn, [utenNp(a), ...args.slice(1)], nokler), np: true } as Verdi;
      if (navn === "abs") return a.type === "float" ? float(Math.abs(a.v)) : int(somInt(a) < 0n ? -somInt(a) : somInt(a));
      if (args.length === 1) return a.type === "float" ? int(BigInt(rund(a.v, 0))) : int(somInt(a));
      if (args[1].type !== "int" && args[1].type !== "bool") {
        throw new PythonFeil("TypeError", `'${args[1].type}' object cannot be interpreted as an integer`, "Antall desimaler må være et heltall.");
      }
      if (a.type === "float") return float(rund(a.v, Number(somInt(args[1]))));
      return somInt(args[1]) < 0n ? int(BigInt(rund(Number(somInt(a)), Number(somInt(args[1]))))) : int(somInt(a));
    }
  }
}

const ingenFiler = (navn: Verdi): string => {
  throw new PythonFeil("FileNotFoundError", `[Errno 2] No such file or directory: ${repr(navn)}`, `Filen ${repr(navn)} finnes ikke i mappen programmet kjøres fra.`);
};

/** Verdier som er like, men uten noe felles. Brukes av copy.deepcopy(). */
function dypKopi(v: Verdi): Verdi {
  switch (v.type) {
    case "list": case "tuple": case "set": return { type: v.type, v: v.v.map(dypKopi) };
    case "dict": return { type: "dict", v: v.v.map(([n, x]) => [n, dypKopi(x)]) };
    case "ndarray": return tilArray(v);
    default: return v;
  }
}

/** Funksjonene i math, np, json og copy. Filer finnes bare inne i et program. */
function modulkall(navn: string, alle: Verdi[], nokler: string[], lesFil: (navn: Verdi) => string): Verdi {
  const [modul, funksjon] = navn.split(".");
  if (modul === "math") return mathKall(navn, alle);
  const forste = alle.length - nokler.length;
  const args = alle.slice(0, forste);
  const valg = new Map(nokler.map((n, i) => [n, alle[forste + i]]));
  if (modul === "np") return npKall(funksjon, args, valg, lesFil);
  if (navn === "copy.deepcopy" || navn === "copy.copy") return funksjon === "copy" ? metode(args[0], "copy", [], []) : dypKopi(args[0]);
  if (navn === "json.dumps") {
    const indent = valg.get("indent");
    return { type: "str", v: tilJson(args[0], { indent: indent && indent.type !== "NoneType" ? Number(somInt(indent)) : undefined, ascii: !valg.has("ensure_ascii") || erSann(valg.get("ensure_ascii") as Verdi) }) };
  }
  if (navn === "json.loads") {
    if (args[0]?.type !== "str") throw new PythonFeil("TypeError", `the JSON object must be str, bytes or bytearray, not ${args[0]?.type}`, "json.loads() leser tekst. Verdien er allerede noe annet.");
    return fraJson(args[0].v);
  }
  throw new PythonFeil("Vises ikke", navn, `${navn} er ikke tatt med her.`);
}

// ---------- Stegvis utregning ----------

/** En bit av uttrykket. `aktiv` er delen som regnes ut i dette steget. */
export type Bit = { tekst: string; aktiv: boolean; type?: Verdi["type"]; navn?: boolean };
export type Steg = {
  bits: Bit[];
  /** Hvorfor akkurat denne delen er neste. */
  grunn: string;
  /** Det som regnes ut, for eksempel «3 * 4». */
  operasjon: string;
  resultat?: Verdi;
  feil?: Feil;
};
export type Utregning = { steg: Steg[]; svar?: Verdi; feil?: Feil };

const ferdig = (node: Node): Verdi | undefined => (node.slag === "verdi" ? node.verdi : undefined);

/** Delen som regnes ut nå. and, or, kjeder og a if b else c stopper så snart svaret er avgjort, slik som i Python. */
function neste(node: Node): Node | null {
  switch (node.slag) {
    case "verdi": return null;
    case "navn": return node;
    case "par": return neste(node.indre);
    case "logisk": {
      const v = ferdig(node.v);
      if (!v) return neste(node.v);
      if (v.type === "ndarray") return node;
      return erSann(v) === (node.op === "or") ? node : neste(node.h) ?? node;
    }
    case "kjede":
      for (const [i, ledd] of node.ledd.entries()) {
        const n = neste(ledd);
        if (n) return n;
        if (i > 0 && !holder(node, i - 1)) return node;
      }
      return node;
    case "valg": return neste(node.betingelse) ?? node;
    default: return barn(node).map(neste).find(Boolean) ?? node;
  }
}

function holder({ ledd, ops }: Extract<Node, { slag: "kjede" }>, i: number): boolean {
  return erSann(regn(ops[i], ferdig(ledd[i]) as Verdi, ferdig(ledd[i + 1]) as Verdi));
}

type Oppslag = (navn: string) => Verdi | undefined;

function bytt(node: Node, mal: Node | Oppslag, ny?: Node): Node {
  if (node === mal) return ny as Node;
  const b = (n: Node) => bytt(n, mal, ny);
  switch (node.slag) {
    case "verdi": case "lambda": return node;
    case "navn": {
      const verdi = typeof mal === "function" ? mal(node.navn) : undefined;
      return verdi ? somNode(verdi) : node;
    }
    case "par": return forenkle({ ...node, indre: b(node.indre) });
    case "minus": return forenkle({ ...node, arg: b(node.arg) });
    case "ikke": return { ...node, arg: b(node.arg) };
    case "logisk": return { ...node, v: b(node.v), h: b(node.h) };
    case "kjede": return { ...node, ledd: node.ledd.map(b) };
    case "valg": return { ...node, ja: b(node.ja), betingelse: b(node.betingelse), nei: b(node.nei) };
    case "fstreng": return { ...node, uttrykk: node.uttrykk.map(u => utenPar(b(u))) };
    case "indeks": return { ...node, obj: b(node.obj), i: utenPar(b(node.i)) };
    case "snitt": return { ...node, obj: b(node.obj), deler: node.deler.map(d => d && utenPar(b(d))) as typeof node.deler };
    case "omrade": return { ...node, deler: node.deler.map(d => d && utenPar(b(d))) };
    case "attributt": return { ...node, obj: b(node.obj) };
    case "samling": case "krolle": return { ...node, ledd: node.ledd.map(l => utenPar(b(l))) };
    case "bygg": return { ...node, iter: b(node.iter) };
    case "metode": return { ...node, obj: b(node.obj), args: node.args.map(a => utenPar(b(a))) };
    case "bin": {
      const v = b(node.v);
      // Et negativt tall foran ** må ha parentes for å bety det samme.
      const negativ = node.op === "**" && v !== node.v && v.slag === "verdi" && (v.verdi.type === "int" || v.verdi.type === "float") && v.verdi.v < 0;
      return { ...node, v: negativ ? { ...v, par: true } : v, h: b(node.h) };
    }
    case "kall": return { ...node, args: node.args.map(a => utenPar(b(a))) };
  }
}

const utenPar = (node: Node): Node => (node.slag === "verdi" && node.par ? { ...node, par: false } : node);
const somNode = (verdi: Verdi): Node => ({ slag: "verdi", verdi });

function krolleverdi({ type, ledd }: Extract<Node, { slag: "krolle" }>): Verdi {
  const v = ledd.map(l => ferdig(l) as Verdi);
  return type === "set" ? lagMengde(v) : lagOrdbok(v.flatMap((n, i) => (i % 2 ? [] : [[n, v[i + 1]] as [Verdi, Verdi]])));
}

/** En liste der alle verdiene er regnet ut, er ferdig. Den lages på nytt hver gang linjen kjøres. */
function samle(node: Node): Node {
  const s = (n: Node): Node => samle(n);
  switch (node.slag) {
    case "samling": {
      const ledd = node.ledd.map(s);
      return ledd.every(l => l.slag === "verdi") ? somNode({ type: node.type, v: ledd.map(l => ferdig(l) as Verdi) }) : { ...node, ledd };
    }
    case "krolle": {
      const ledd = node.ledd.map(s);
      // En nøkkel som kan endres, er en feil. Den oppdages når ordboken lages, i et eget steg.
      const klar = ledd.every(l => l.slag === "verdi") && ledd.every((l, i) => (node.type === "dict" && i % 2 === 1) || hashbar(ferdig(l) as Verdi));
      return klar ? somNode(krolleverdi({ ...node, ledd })) : { ...node, ledd };
    }
    case "omrade": {
      const deler = node.deler.map(d => d && s(d));
      return deler.every(d => !d || d.slag === "verdi") ? somNode({ type: "slice", v: deler.map(d => d && ferdig(d)) }) : { ...node, deler };
    }
    case "attributt": return { ...node, obj: s(node.obj) };
    case "verdi": case "navn": case "lambda": return node;
    case "par": return { ...node, indre: s(node.indre) };
    case "minus": case "ikke": return { ...node, arg: s(node.arg) };
    case "logisk": case "bin": return { ...node, v: s(node.v), h: s(node.h) };
    case "kjede": return { ...node, ledd: node.ledd.map(s) };
    case "valg": return { ...node, ja: s(node.ja), betingelse: s(node.betingelse), nei: s(node.nei) };
    case "fstreng": return { ...node, uttrykk: node.uttrykk.map(s) };
    case "indeks": return { ...node, obj: s(node.obj), i: s(node.i) };
    case "snitt": return { ...node, obj: s(node.obj), deler: node.deler.map(d => d && s(d)) as typeof node.deler };
    case "bygg": return { ...node, iter: s(node.iter) };
    case "metode": return { ...node, obj: s(node.obj), args: node.args.map(s) };
    case "kall": return { ...node, args: node.args.map(s) };
  }
}

function skriv(node: Node, mal: Node | null, aktiv = false): Bit[] {
  const pa = aktiv || node === mal;
  const ord = (t: string): Bit => ({ tekst: t, aktiv: pa });
  const rekke = (args: Node[], nokler: string[] = []) => args.flatMap((a, i) => [
    ...(i ? [ord(", ")] : []), ...(i >= args.length - nokler.length ? [ord(`${nokler[i - args.length + nokler.length]}=`)] : []), ...skriv(a, mal, pa)]);
  switch (node.slag) {
    case "verdi": {
      const bit: Bit = { tekst: node.kilde ?? (node.verdi.type === "type" ? node.verdi.v : vis(node.verdi)), aktiv: pa, type: node.verdi.type };
      return node.par ? [ord("("), bit, ord(")")] : [bit];
    }
    case "lambda": return [ord(node.kilde)];
    case "navn": return [{ ...ord(node.navn), navn: true }];
    case "ikke": return [ord("not "), ...skriv(node.arg, mal, pa)];
    case "logisk": return [...skriv(node.v, mal, pa), ord(` ${node.op} `), ...skriv(node.h, mal, pa)];
    case "kjede": return node.ledd.flatMap((l, i) => [...(i ? [ord(` ${node.ops[i - 1]} `)] : []), ...skriv(l, mal, pa)]);
    case "valg": return [...skriv(node.ja, mal, pa), ord(" if "), ...skriv(node.betingelse, mal, pa), ord(" else "), ...skriv(node.nei, mal, pa)];
    case "indeks": {
      // a[0, 1] skrives uten parentes rundt tuppelet når det er en array.
      const deler = node.i.slag === "verdi" && node.i.verdi.type === "tuple" && ferdig(node.obj)?.type !== "dict" ? [ord(node.i.verdi.v.map(repr).join(", "))] : skriv(node.i, mal, pa);
      return [...skriv(node.obj, mal, pa), ord("["), ...deler, ord("]")];
    }
    case "omrade": return node.deler.flatMap((d, i) => [...(i === 1 || (i === 2 && d) ? [ord(":")] : []), ...(d ? skriv(d, mal, pa) : [])]);
    case "attributt": return [...skriv(node.obj, mal, pa), ord(`.${node.navn}`)];
    case "krolle": return [ord("{"), ...node.ledd.flatMap((l, i) => [...(i ? [ord(node.type === "dict" && i % 2 ? ": " : ", ")] : []), ...skriv(l, mal, pa)]), ord("}")];
    case "metode": return [...skriv(node.obj, mal, pa), ord(`.${node.navn}(`), ...rekke(node.args, node.nokler), ord(")")];
    case "snitt": return [...skriv(node.obj, mal, pa), ord("["),
      ...node.deler.flatMap((d, i) => [...(i > 0 && i <= node.kolon ? [ord(":")] : []), ...(d ? skriv(d, mal, pa) : [])]), ord("]")];
    case "samling": {
      const [a, b] = node.type === "list" ? ["[", "]"] : node.bar ? ["", ""] : ["(", node.ledd.length === 1 ? ",)" : ")"];
      return [...(a ? [ord(a)] : []), ...rekke(node.ledd), ...(b ? [ord(b)] : [])];
    }
    case "bygg": {
      const [foran, bak] = [node.kilde.slice(0, node.kilde.indexOf(" in ") + 4), node.hvis ? node.kilde.slice(node.kilde.lastIndexOf(" if ")) : ""];
      return [ord(`[${foran}`), ...skriv(node.iter, mal, pa), ord(`${bak}]`)];
    }
    case "fstreng": {
      let nr = 0;
      const fast = (t: string) => ord(t.replace(/\n/g, "\\n").replace(/[{}]/g, "$&$&"));
      const inni = (bits: Bit[]) => bits.map(bit => (bit.type === "str" && bit.tekst.startsWith(node.fnutt)
        ? { ...bit, tekst: bit.tekst.replaceAll(node.fnutt, node.fnutt === '"' ? "'" : '"') } : bit));
      return [ord(`f${node.fnutt}`), ...node.bits.flatMap(bit => typeof bit === "string" ? [fast(bit)]
        : [ord("{"), ...inni(skriv(node.uttrykk[nr++], mal, pa)), ord(bit.spek ? `:${bit.spek}}` : "}")]), ord(node.fnutt)];
    }
    case "par": {
      const hele = pa || node.indre === mal;
      return [{ tekst: "(", aktiv: hele }, ...skriv(node.indre, mal, pa), { tekst: ")", aktiv: hele }];
    }
    case "minus": return [ord("-"), ...skriv(node.arg, mal, pa)];
    case "bin": return [...skriv(node.v, mal, pa), ord(` ${node.op} `), ...skriv(node.h, mal, pa)];
    case "kall": return [ord(`${node.navn}(`), ...rekke(node.args, node.nokler), ord(")")];
  }
}

const klartekst = (node: Node) => skriv(node, null).map(bit => bit.tekst).join("");

/** Forelderen til målet, og om målet er venstre side. Brukes til å begrunne rekkefølgen. */
function forelder(node: Node, mal: Node): { node: Node; venstre: boolean } | null {
  for (const [i, b] of barn(node).entries()) {
    if (b === mal) return { node, venstre: i === 0 };
    const funnet = forelder(b, mal);
    if (funnet) return funnet;
  }
  return null;
}

/** Den siste operasjonen bestemmer typen til svaret, så begrunnelsen sier hva operatoren gjør med akkurat disse typene. */
function sisteOperasjon({ op, v, h }: Extract<Node, { slag: "bin" }>): string {
  if (v.slag !== "verdi" || h.slag !== "verdi") return "Siste operasjon.";
  const typer = [v.verdi.type, h.verdi.type];
  if (op === "is" || op === "is not") return "is None spør om verdien er None.";
  if (op === "in" || op === "not in") {
    return typer[1] === "str" ? "in spør om teksten til venstre finnes i teksten til høyre." : typer[1] === "dict" ? "in leter bare blant nøklene i ordboken." : `in spør om verdien finnes i ${typer[1] === "list" ? "listen" : typer[1] === "set" ? "mengden" : "samlingen"}.`;
  }
  if (NIVA[op] === 1 && !typer.includes("ndarray")) {
    if (typer[0] === "str" && typer[1] === "str" && op !== "==" && op !== "!=") return "Tekst sammenlignes tegn for tegn.";
    return typer.includes("str") && typer[0] !== typer[1] ? "Tekst og tall er aldri like." : "En sammenligning gir alltid True eller False.";
  }
  if (typer.includes("ndarray")) return NIVA[op] === 1 ? "Sammenligningen gjøres for hvert element." : `${op} gjøres for hvert element i arrayen.`;
  if (typer.includes("set")) return ({ "|": "| gir alt som er i minst én av mengdene.", "&": "& gir det som er i begge.", "-": "- gir det som bare er i den første.", "^": "^ gir det som er i nøyaktig én av dem." } as Record<string, string>)[op] ?? "Siste operasjon.";
  if (typer.includes("list")) return op === "+" ? "+ skjøter listene til en ny liste." : "* gjentar innholdet i en ny liste.";
  if (typer.includes("tuple")) return op === "+" ? "+ skjøter tuplene til et nytt tuppel." : "* gjentar innholdet i et nytt tuppel.";
  if (typer.includes("str")) return op === "+" ? "+ skjøter tekstene." : "* gjentar teksten.";
  if (op === "/") return "/ gir alltid float.";
  if (op === "**" && !typer.includes("float") && somFloat(h.verdi) < 0) return "Negativ eksponent gir float.";
  if (typer.includes("float")) return "Minst ett tall er float, så svaret er float.";
  if (typer.includes("bool")) return "True teller som 1, og False teller som 0.";
  if (op === "//") return "Hvor mange hele ganger det går opp.";
  if (op === "%") return "Resten som blir til overs.";
  return "Begge tallene er heltall, så svaret er et heltall.";
}

function kallGrunn({ navn, args }: Extract<Node, { slag: "kall" }>): string {
  const fra = args[0]?.slag === "verdi" ? args[0].verdi.type : undefined;
  if (navn === "int") return fra === "float" ? "int() kutter desimalene." : "int() lager et heltall.";
  if (navn === "float") return "float() lager et flyttall.";
  if (navn === "str") return "str() lager tekst med de samme tegnene.";
  if (navn === "bool") return "bool() gir False for null og tom tekst, ellers True.";
  if (navn === "round") return "round() runder av til nærmeste.";
  if (navn === "len") return fra === "str" ? "len() teller tegnene." : "len() teller elementene.";
  if (navn === "range") return "range() lager en rekke av heltall.";
  if (navn === "list") return "list() lager en ny liste med de samme verdiene.";
  if (navn === "tuple") return "tuple() lager et tuppel med de samme verdiene.";
  if (navn === "set") return "set() lager en mengde uten gjentakelser.";
  if (navn === "np.array") return "Lager en array med de samme verdiene.";
  if (navn === "json.dumps") return "Lager tekst i JSON-format.";
  if (navn === "json.loads") return "Leser JSON-tekst og lager Python-verdier.";
  if (navn === "sum") return "sum() legger sammen verdiene.";
  if (navn === "sorted") return "sorted() gir en ny, sortert liste.";
  if (navn === "map") return "map() bruker funksjonen på hver verdi.";
  if (navn === "min") return "min() gir den minste verdien.";
  if (navn === "max") return "max() gir den største verdien.";
  if (navn === "math.sqrt") return "Kvadratroten er alltid float.";
  if (navn === "isinstance") return "isinstance() spør om verdien har denne typen.";
  if (navn === "requests.get") return "Sender en forespørsel til adressen og venter på svaret.";
  if (navn === "input") return "input() gir teksten brukeren skriver.";
  return `${navn}() gir en ny verdi.`;
}

const METODEGRUNN: Record<string, string> = {
  append: "append() legger verdien bakerst i listen og gir None.", extend: "extend() legger alle verdiene bakerst og gir None.",
  insert: "insert() setter verdien inn på plassen og gir None.", remove: "remove() fjerner den første like verdien og gir None.",
  sort: "sort() sorterer selve listen og gir None.", reverse: "reverse() snur selve listen og gir None.", clear: "clear() tømmer listen og gir None.",
  pop: "pop() fjerner verdien fra listen og gir den tilbake.", index: "index() gir plassen til den første like verdien.",
  copy: "copy() gir en ny liste med det samme innholdet.",
};

const TEKSTGRUNN: Record<string, string> = {
  split: "split() deler teksten og gir en liste.", join: "join() setter tekstene sammen med skilletegnet mellom.", replace: "replace() gir en ny tekst med byttene.",
  strip: "strip() gir teksten uten tegnene i endene.", upper: "upper() gir en ny tekst med store bokstaver.", lower: "lower() gir en ny tekst med små bokstaver.",
  find: "find() gir plassen til det første treffet, eller −1.", count: "count() teller treffene.",
};

function begrunn(rot: Node, mal: Node): string {
  const far = forelder(rot, mal);
  if (mal.slag === "logisk") {
    const v = ferdig(mal.v) as Verdi;
    if (erSann(v) === (mal.op === "or")) return `Venstre side avgjør ${mal.op}. Høyre side blir ikke regnet ut.`;
    if (mal.op === "or" && far?.node.slag !== "par") return "or er sant når minst én side er sann.";
    if (far?.node.slag === "logisk" && far.node.op !== mal.op) return "and går før or.";
    if (far?.node.slag === "par") return "Parentesen først.";
    return mal.op === "and" ? "and er sant bare når begge sidene er sanne." : "or er sant når minst én side er sann.";
  }
  if (mal.slag === "ikke") return far?.node.slag === "logisk" ? `not går før ${far.node.op}.` : "not snur sannhetsverdien.";
  if (mal.slag === "kjede") return "Alle sammenligningene i kjeden må være sanne.";
  if (mal.slag === "valg") return "Betingelsen velger hvilken av de to verdiene det blir.";
  if (mal.slag === "lambda") return "lambda lager en funksjon.";
  if (mal.slag === "fstreng") return "Verdiene settes inn i teksten.";
  if (mal.slag === "indeks") return ferdig(mal.obj)?.type === "str" ? "Hent tegnet på denne plassen." : ferdig(mal.obj)?.type === "dict" ? "Slå opp nøkkelen og hent verdien." : "Hent verdien på denne plassen.";
  if (mal.slag === "snitt") return "Hent utdraget. Plassen etter kolonet er ikke med.";
  if (mal.slag === "bygg") return "Regn ut uttrykket én gang for hver verdi, og samle svarene i en ny liste.";
  if (mal.slag === "metode" && ferdig(mal.obj)?.type === "list" && METODEGRUNN[mal.navn]) return METODEGRUNN[mal.navn];
  if (mal.slag === "metode") {
    const type = ferdig(mal.obj)?.type;
    if (type === "str" && TEKSTGRUNN[mal.navn]) return TEKSTGRUNN[mal.navn];
    if (type === "dict" && mal.navn === "get") return "get() gir verdien, eller reserveverdien når nøkkelen mangler.";
    return `.${mal.navn}() gir en ny verdi.`;
  }
  if (mal.slag === "attributt" && SVARDELER.has(mal.navn)) return `.${mal.navn} er en del av svaret fra tjeneren.`;
  if (mal.slag === "attributt") return mal.navn === "shape" ? "shape gir antall rader og kolonner." : `.${mal.navn} er en opplysning om arrayen.`;
  if (mal.slag === "kall") return far?.node.slag === "kall" ? "Innerste funksjon først." : kallGrunn(mal);
  if (!far) return mal.slag === "bin" ? sisteOperasjon(mal) : "Siste operasjon.";
  if (far.node.slag === "par") return "Parentesen først.";
  if (far.node.slag === "kall") return "Det som står i parentesen til funksjonen, regnes ut først.";
  if (far.node.slag === "logisk") return `Sammenligning går før ${far.node.op}.`;
  if (far.node.slag === "ikke") return "Sammenligning går før not.";
  if (far.node.slag === "indeks" || far.node.slag === "snitt") return "Regn ut plassen først.";
  if (far.node.slag === "fstreng") return "Regn ut det som står i krøllparentesen.";
  if (far.node.slag === "minus") return "** går før minustegnet foran.";
  if (far.node.slag === "bin" && mal.slag === "bin") {
    if (NIVA[mal.op] === NIVA[far.node.op]) return mal.op === "**" ? "Flere ** på rad regnes fra høyre." : "Samme nivå: fra venstre mot høyre.";
    return NIVA[far.node.op] === 1 ? "Regning går før sammenligning." : `${mal.op} går før ${far.node.op}.`;
  }
  return "Denne delen er klar til å regnes ut.";
}

const navnI = (node: Node): string[] => (node.slag === "navn" ? [node.navn] : barn(node).flatMap(navnI));

/** Det et uttrykk kan bruke i tillegg til variablene: egne funksjoner, importerte moduler og inndata. */
export type Miljo = {
  /** Uten en liste over moduler er alle bortsett fra math tilgjengelige. */
  moduler?: ReadonlySet<string>;
  /** Kaller en egen funksjon, input eller print. Gir undefined når navnet ikke er en av dem. */
  kall?: (navn: string, args: Verdi[], nokler: string[]) => Verdi | undefined;
  /** Innholdet i en fil programmet har tilgang til. */
  lesFil?: (navn: Verdi) => string;
  filmetode?: (fil: Fil, navn: string, args: Verdi[]) => Verdi;
  /** En egen funksjon brukt som verdi, uten parenteser. */
  funksjon?: (navn: string) => Verdi | undefined;
};

/** Leser «x = 5; navn = "Ada"» til variabler. Brukes av figurer som regner ut et uttrykk med variabler. */
export function minneFra(kilde?: string): Minne {
  const minne = new Map<string, Verdi>();
  for (const del of kilde?.split("; ") ?? []) {
    const i = del.indexOf("=");
    minne.set(del.slice(0, i).trim(), regnUt(del.slice(i + 1), minne).svar as Verdi);
  }
  return minne;
}

/** De ferdige funksjonene kan også brukes som verdier, for eksempel key=len. */
const ferdigFunksjon = (navn: string): Verdi | undefined =>
  FUNKSJONER.has(navn) ? { type: "builtin_function_or_method", v: navn, kjor: (args, nokler) => kall(navn, args, nokler) }
    : /^math\.(sqrt|sin|cos|floor|ceil)$/.test(navn) ? { type: "builtin_function_or_method", v: navn, kjor: args => mathKall(navn, args) } : undefined;

const harModul = (navn: string, miljo: Miljo) => miljo.moduler?.has(navn.split(".")[0]) ?? !navn.startsWith("math.");

/** Regner ut et uttrykk og gir hvert steg. Syntaksfeil kastes, andre feil ligger i det siste steget. */
export function regnUt(kilde: string | Node, minne: Minne = new Map(), miljo: Miljo = {}): Utregning {
  let node = typeof kilde === "string" ? lesUttrykk(kilde, true) : kilde;
  node = samle(utenPar(node));
  const steg: Steg[] = [];
  const slaOpp: Oppslag = navn => minne.get(navn) ?? (navn in MATH_VERDIER && harModul(navn, miljo) ? float(MATH_VERDIER[navn])
    : TYPER.has(navn) || UNNTAK.has(navn) ? { type: "type", v: navn } : miljo.funksjon?.(navn) ?? (navn.includes(".") && !harModul(navn, miljo) ? undefined : ferdigFunksjon(navn)));
  // Navnet på en funksjon står som det er i utregningen. Det er allerede verdien.
  node = samle(utenPar(bytt(node, n => { const v = slaOpp(n); return v && (v.type === "function" || v.type === "builtin_function_or_method") && v.v === n ? v : undefined; })));
  const navn = [...new Set(navnI(node))];
  // Verdiene til variablene settes inn i ett steg, så utregningen blir kort å følge.
  if (navn.length > 0 && navn.every(n => slaOpp(n))) {
    const bits = skriv(node, null).map(bit => ({ ...bit, aktiv: Boolean(bit.navn) }));
    const bare = node.slag === "navn";
    node = samle(utenPar(bytt(node, slaOpp)));
    steg.push({ bits, grunn: "Bytt ut navnene med verdiene.", operasjon: navn.map(n => `${n} er ${vis(slaOpp(n) as Verdi)}`).join(", "),
      resultat: bare && node.slag === "verdi" ? bilde(node.verdi) : undefined });
  }
  for (;;) {
    const mal = neste(node);
    if (!mal) break;
    const grunnlag = { bits: skriv(node, mal), operasjon: klartekst(mal) };
    try {
      const kjent = mal.slag === "navn" ? slaOpp(mal.navn) : undefined;
      if (mal.slag === "navn" && !kjent) throw new PythonFeil("NameError", `name '${mal.navn}' is not defined`, `Navnet ${mal.navn} har ikke fått en verdi.`);
      const grunn = kjent ? "Bytt ut navnet med verdien." : begrunn(node, mal);
      const resultat = kjent ?? utfor(mal, minne, miljo);
      steg.push({ ...grunnlag, grunn, resultat: bilde(resultat) });
      node = samle(utenPar(bytt(node, mal, somNode(resultat))));
    } catch (e) {
      if (!(e instanceof PythonFeil)) throw e;
      steg.push({ ...grunnlag, grunn: "Her stopper Python.", feil: e.feil });
      return { steg, feil: e.feil };
    }
  }
  return { steg, svar: (node as Extract<Node, { slag: "verdi" }>).verdi };
}

/** Riktig kryss i en oppgave der hvert uttrykk har én verdi, én type eller gir feil. */
export function fasit(uttrykk: string, svar: "verdi" | "type", med?: string): string {
  try {
    const { svar: verdi } = regnUt(uttrykk, minneFra(med));
    return verdi ? (svar === "type" ? verdi.type : vis(verdi)) : "Error";
  } catch (e) {
    if (e instanceof PythonFeil) return "Error";
    throw e;
  }
}

/** Pakker ut verdier til navn, som i a, b = verdi. */
function pakkUt(verdi: Verdi, antall: number): Verdi[] {
  if (!ERSAMLING.has(verdi.type)) {
    throw new PythonFeil("TypeError", `cannot unpack non-iterable ${verdi.type} object`, `Det er ${antall} navn til venstre, men bare én verdi til høyre.`);
  }
  const verdier = [...elementer(verdi)];
  if (verdier.length !== antall) {
    throw new PythonFeil("ValueError", verdier.length < antall ? `not enough values to unpack (expected ${antall}, got ${verdier.length})` : `too many values to unpack (expected ${antall})`,
      `Det er ${antall} navn, men ${verdier.length} ${verdier.length === 1 ? "verdi" : "verdier"}. Antallet må være likt.`);
  }
  return verdier;
}

/** Svaret på en del av et uttrykk som regnes ut for seg. En feil sendes videre. */
function delsvar(node: Node, minne: Minne, miljo: Miljo): Verdi {
  const { svar, feil } = regnUt(node, minne, miljo);
  if (!svar) throw new PythonFeil((feil as Feil).navn, (feil as Feil).melding, (feil as Feil).forklaring);
  return svar;
}

function utfor(node: Node, minne: Minne, miljo: Miljo): Verdi {
  const verdi = (n: Node) => (n as Extract<Node, { slag: "verdi" }>).verdi;
  if (node.slag === "bin") return regn(node.op, verdi(node.v), verdi(node.h));
  if (node.slag === "kall") {
    const args = node.args.map(verdi);
    const lagret = minne.get(node.navn);
    if (lagret) return kallVerdi(lagret, args, node.nokler);
    if (UNNTAK.has(node.navn)) return { type: "unntak", v: node.navn === "KeyError" && args[0] ? repr(args[0]) : args.map(tekst).join(", "), navn: node.navn as FeilNavn };
    const egen = miljo.kall?.(node.navn, args, node.nokler);
    if (egen) return egen;
    if (!node.navn.includes(".")) return kall(node.navn, args, node.nokler);
    const [modul] = node.navn.split(".");
    if (!harModul(node.navn, miljo)) throw new PythonFeil("NameError", `name '${modul}' is not defined`, `Modulen ${modul} må importeres først.`);
    return modulkall(node.navn, args, node.nokler, miljo.lesFil ?? ingenFiler);
  }
  if (node.slag === "logisk") return erSann(verdi(node.v)) === (node.op === "or") ? verdi(node.v) : verdi(node.h);
  if (node.slag === "ikke") return bool(!erSann(verdi(node.arg)));
  if (node.slag === "kjede") return bool(node.ops.every((_, i) => holder(node, i)));
  if (node.slag === "valg") {
    return delsvar(erSann(verdi(node.betingelse)) ? node.ja : node.nei, minne, miljo);
  }
  if (node.slag === "indeks") return indekser(verdi(node.obj), verdi(node.i));
  if (node.slag === "snitt") return utdrag(verdi(node.obj), node.deler.map(d => d && verdi(d)));
  if (node.slag === "krolle") {
    node.ledd.forEach((l, i) => { if (node.type === "set" || i % 2 === 0) krevHashbar(verdi(l), node.type === "set" ? "element" : "nøkkel"); });
    return krolleverdi(node);
  }
  if (node.slag === "lambda") {
    const { param, uttrykk, kilde } = node;
    return { type: "function", v: kilde, kjor: args => {
      if (args.length !== param.length) throw new PythonFeil("TypeError", `<lambda>() takes ${param.length} positional arguments but ${args.length} were given`, `Funksjonen har ${param.length} parametre, men får ${args.length} argumenter.`);
      return delsvar(uttrykk, new Map([...minne, ...param.map((p, i) => [p, args[i]] as const)]), miljo);
    } };
  }
  if (node.slag === "attributt") {
    const obj = verdi(node.obj);
    if (obj.type === "Response" && SVARDELER.has(node.navn)) return svardel(obj, node.navn);
    if (obj.type === "Response" && !SVARMETODER.has(node.navn)) throw new PythonFeil("AttributeError", `'Response' object has no attribute '${node.navn}'`, `Svaret har ingenting som heter ${node.navn}.`);
    if (obj.type === "ndarray" && ARRAYATTRIBUTTER.has(node.navn)) return arrayattributt(obj, node.navn);
    if (ARRAYATTRIBUTTER.has(node.navn) && !("np" in obj && obj.np)) throw new PythonFeil("AttributeError", `'${obj.type}' object has no attribute '${node.navn}'`, `${stor(TYPE_TEKST[obj.type])} har ikke ${node.navn}. Det har bare arrays.`);
    if (METODER.has(node.navn)) throw new PythonFeil("Vises ikke", node.navn, `Mangler det parenteser etter ${node.navn}?`);
    throw new PythonFeil("AttributeError", `'${obj.type}' object has no attribute '${node.navn}'`, obj.type === "dict" ? "Verdiene i en ordbok hentes med nøkkelen i hakeparenteser." : `${stor(TYPE_TEKST[obj.type])} har ingenting som heter ${node.navn}.`);
  }
  if (node.slag === "bygg") {
    return liste(elementer(verdi(node.iter)).flatMap(v => {
      const inni = new Map([...minne, ...(node.navn.length === 1 ? [[node.navn[0], v] as const] : pakkUt(v, node.navn.length).map((x, i) => [node.navn[i], x] as const))]);
      return node.hvis && !erSann(delsvar(node.hvis, inni, miljo)) ? [] : [delsvar(node.uttrykk, inni, miljo)];
    }));
  }
  if (node.slag === "metode" && verdi(node.obj).type === "TextIOWrapper" && miljo.filmetode) return miljo.filmetode(verdi(node.obj) as Fil, node.navn, node.args.map(verdi));
  if (node.slag === "metode" && verdi(node.obj).type === "Response" && SVARMETODER.has(node.navn)) return svarmetode(verdi(node.obj) as Nettsvar, node.navn);
  if (node.slag === "metode") return metode(verdi(node.obj), node.navn, node.args.map(verdi), node.nokler);
  if (node.slag === "fstreng") {
    let nr = 0;
    return { type: "str", v: node.bits.map(bit => (typeof bit === "string" ? bit : formater(verdi(node.uttrykk[nr++]), bit.spek))).join("") };
  }
  if (node.slag === "minus") {
    const v = verdi(node.arg);
    if (v.type === "bool") return int(-somInt(v));
    throw new PythonFeil("TypeError", `bad operand type for unary -: '${v.type}'`, `Minustegn foran ${TYPE_TEKST[v.type]} er ikke lov.`);
  }
  throw new Error("Ingen operasjon å utføre.");
}

// ---------- Programmer ----------

type Mal = Extract<Node, { slag: "navn" | "indeks" | "snitt" }>;
type Setning =
  /** Målet er et navn, en plass som x[0], et utdrag som x[1:3], eller flere mål når verdien pakkes ut. */
  | { slag: "tilordning"; linje: number; mal: Mal[]; uttrykk: Node; op?: string }
  | { slag: "for"; linje: number; navn: string[]; iter: Node; kropp: Setning[] }
  | { slag: "while"; linje: number; betingelse: Node; kropp: Setning[] }
  | { slag: "hopp"; linje: number; ord: "break" | "continue" }
  | { slag: "global"; linje: number; navn: string[] }
  | { slag: "del"; linje: number; mal: Mal }
  | { slag: "print"; linje: number; args: Node[]; sep?: Node; end?: Node }
  | { slag: "uttrykk"; linje: number; uttrykk: Node }
  | { slag: "hvis"; linje: number; grener: { linje: number; ord: string; betingelse?: Node; kropp: Setning[] }[] }
  | { slag: "def"; linje: number; navn: string; param: { navn: string; standard?: Node }[]; kropp: Setning[] }
  | { slag: "retur"; linje: number; uttrykk?: Node }
  | { slag: "import"; linje: number; modul: string; navn?: string[]; som?: string }
  | { slag: "med"; linje: number; uttrykk: Node; navn: string; kropp: Setning[] }
  | { slag: "prov"; linje: number; kropp: Setning[]; unntak: { linje: number; typer?: string[]; navn?: string; kropp: Setning[] }[]; ellers?: Setning[]; tilSlutt?: Setning[] }
  | { slag: "raise"; linje: number; uttrykk: Node }
  | { slag: "pass"; linje: number };

export type MinneRad = { navn: string; verdi: Verdi; endret: boolean };
export type ProgramSteg = {
  linje: number;
  slag: "tilordning" | "print" | "uttrykk" | "betingelse" | "def" | "kall" | "retur" | "import" | "for" | "hopp" | "del" | "unntak" | "raise";
  /** Funksjonen som defineres, kalles eller returnerer, ordet foran en betingelse, eller variabelen i en for-løkke. */
  navn?: string;
  /** Det en tilordning ga verdi til, for eksempel x eller x[0]. */
  tildelt?: { mal: string; verdi: Verdi }[];
  /** Funksjonen steget skjer i. Mangler i hovedprogrammet. */
  ramme?: string;
  dybde: number;
  utregninger: Utregning[];
  /** Variablene der steget skjer. Inne i en funksjon er det bare de lokale. */
  minne: MinneRad[];
  args?: Verdi[];
  svar?: Verdi;
  /** Hvilken runde i løkken steget starter. */
  runde?: number;
  /** Linjen Python går til etter en betingelse. Mangler når ingenting er igjen å gå til. */
  videre?: number;
  /** Alt som er skrevet ut til og med dette steget. Det brukeren skriver, står mellom INN og UT. */
  utskrift: string[];
  /** Det steget selv skrev ut, uten linjeskiftet til slutt. */
  skrevet?: string;
  feil?: Feil;
};
export type Kjoring = { steg: ProgramSteg[]; utskrift: string[]; raa: string; feil?: Feil & { linje: number }; /** Filene slik de er når programmet er ferdig. */ filer?: Record<string, string> };

/** Merker rundt det brukeren skriver i utskriften. */
export const INN = "\u0002";
export const UT = "\u0003";

/** `raa` er linjen slik den står i programmet. Den trengs inne i en tekst med tre anførselstegn, der innrykket er en del av teksten. */
type Linje = { nr: number; innrykk: number; kilde: string; raa?: string };
class Lesefeil extends Error {
  readonly feil: Feil & { linje: number };
  constructor(feil: Feil, linje: number) {
    super(feil.melding);
    this.feil = { ...feil, linje };
  }
}
const innrykksfeil = (melding: string, forklaring: string, linje: number) => new Lesefeil({ navn: "IndentationError", melding, forklaring }, linje);

/** En linje med en åpen parentes fortsetter på de neste linjene. */
function samleLinjer(linjer: Linje[]): Linje[] {
  const ut: Linje[] = [];
  for (let i = 0; i < linjer.length; i++) {
    let kilde = linjer[i].kilde;
    let j = i;
    // Inne i en tekst med tre anførselstegn er linjeskiftet en del av teksten, og innrykket står i den rå linjen.
    while ((dybde(kilde) > 0 || aapenTrippel(kilde)) && j + 1 < linjer.length) {
      const neste = linjer[++j];
      kilde += aapenTrippel(kilde) ? `\n${neste.raa ?? neste.kilde}` : ` ${neste.kilde}`;
    }
    // Blir parentesen eller teksten aldri lukket, er det en feil på linjen den ble åpnet.
    const lukket = dybde(kilde) <= 0 && !aapenTrippel(kilde);
    ut.push(lukket ? { ...linjer[i], kilde } : linjer[i]);
    if (lukket) i = j;
  }
  return ut;
}

/** Er det en tekst med tre anførselstegn som ikke er lukket ennå? Antall forekomster er oddetall når den er åpen. */
const aapenTrippel = (kilde: string) => ['"""', "'''"].some(q => kilde.split(q).length % 2 === 0);

const dybde = (kilde: string) => tokens(kilde).reduce((d, t) => d + (t.slag !== "op" ? 0 : "([{".includes(t.tekst) ? 1 : ")]}".includes(t.tekst) ? -1 : 0), 0);

/** Plassen til det første tegnet utenfor parenteser som passer. Gir -1 når det ikke finnes. */
function finnUtenfor(kilde: string, passer: (t: Token) => boolean): { pos: number; tekst: string } {
  let d = 0;
  let pos = 0;
  for (const t of tokens(kilde)) {
    if (t.slag === "op" && "([{".includes(t.tekst)) d++;
    if (t.slag === "op" && ")]}".includes(t.tekst)) d--;
    if (d === 0 && passer(t)) return { pos, tekst: t.tekst };
    pos += t.tekst.length;
  }
  return { pos: -1, tekst: "" };
}

/** Leser et program til setninger. Innrykket bestemmer hvilke linjer som hører til en blokk. */
class Programleser {
  private i = 0;
  private readonly linjer: Linje[];
  constructor(kilde: string) {
    this.linjer = samleLinjer(kilde.split("\n").map((l, i) => ({ nr: i + 1, innrykk: l.length - l.trimStart().length, kilde: l.trim(), raa: l })))
      .filter(l => tokens(l.kilde).some(t => t.slag !== "mellomrom" && t.slag !== "kommentar"));
  }

  alt(): Setning[] {
    const setninger = this.blokk(0);
    if (this.i < this.linjer.length) throw innrykksfeil("unindent does not match any outer indentation level", "Innrykket passer ikke med linjene over.", this.linjer[this.i].nr);
    return setninger;
  }

  private blokk(innrykk: number): Setning[] {
    const ut: Setning[] = [];
    for (let l = this.linjer[this.i]; l && l.innrykk >= innrykk; l = this.linjer[this.i]) {
      if (l.innrykk > innrykk) throw innrykksfeil("unexpected indent", "Linjen er rykket inn uten at linjen over åpner en blokk.", l.nr);
      ut.push(this.setning(l));
    }
    return ut;
  }

  private setning(l: Linje): Setning {
    try {
      const ord = tokens(l.kilde)[0].tekst;
      if (ord === "elif" || ord === "else") throw syntaksfeil(`${ord} må stå rett etter en if-blokk, på samme innrykk som if.`);
      if (ord === "if") {
        const grener = [this.gren(l, "if")];
        for (let n = this.linjer[this.i]; n?.innrykk === l.innrykk && /^(elif|else)\b/.test(n.kilde) && grener.at(-1)?.ord !== "else"; n = this.linjer[this.i]) {
          grener.push(this.gren(n, n.kilde.startsWith("elif") ? "elif" : "else"));
        }
        return { slag: "hvis", linje: l.nr, grener };
      }
      if (ord === "except" || ord === "finally") throw syntaksfeil(`${ord} må stå rett etter en try-blokk, på samme innrykk som try.`);
      if (ord === "try") return this.prov(l);
      if (ord === "def") {
        // Typene i def f(x: int) -> str er bare til hjelp for den som leser. Python bruker dem ikke.
        const m = /^def\s+([\p{L}_][\p{L}\p{N}_]*)\s*\(([^)]*)\)\s*(?:->[^:]+)?(.*)$/u.exec(l.kilde);
        if (!m) throw syntaksfeil("Etter def må det stå et navn og en parentes.");
        const param = m[2].split(",").map(p => p.trim()).filter(Boolean).map(p => {
          const [navn, standard] = p.split("=").map(x => x.trim());
          return { navn: navn.split(":")[0].trim(), standard: standard === undefined ? undefined : lesUttrykk(standard) };
        });
        if (param.some((p, i) => !p.standard && param[i - 1]?.standard)) throw syntaksfeil("Parametre med standardverdi må stå sist.", "parameter without a default follows parameter with a default");
        return { slag: "def", linje: l.nr, navn: m[1], param, kropp: this.kropp(l, m[3], "function definition") };
      }
      if (ord === "while") {
        const { betingelse, kropp } = this.gren(l, "while");
        return { slag: "while", linje: l.nr, betingelse: betingelse as Node, kropp };
      }
      if (ord === "with") {
        const m = /^with\s+(.+)\s+as\s+([\p{L}_][\p{L}\p{N}_]*)\s*(:.*)?$/u.exec(l.kilde);
        if (!m) throw syntaksfeil("Skriv with open(filnavn) as navn, med kolon til slutt.");
        return { slag: "med", linje: l.nr, uttrykk: lesUttrykk(m[1]), navn: m[2], kropp: this.kropp(l, m[3] ?? "", "'with' statement") };
      }
      if (ord === "for") {
        const rest = l.kilde.slice(3);
        const { pos: ordIn } = finnUtenfor(rest, t => t.tekst === "in");
        const { pos: kolon } = finnUtenfor(rest, t => t.tekst === ":");
        if (ordIn < 0) throw syntaksfeil("En for-løkke skrives for navn in samling, med kolon til slutt.");
        const navn = rest.slice(0, ordIn).split(",").map(n => n.trim());
        if (navn.some(n => !/^[\p{L}_][\p{L}\p{N}_]*$/u.test(n) || RESERVERT.has(n))) throw syntaksfeil("Mellom for og in må det stå et variabelnavn.");
        const iter = lesUttrykk(kolon < 0 ? rest.slice(ordIn + 2).replace(/#.*$/, "") : rest.slice(ordIn + 2, kolon), true);
        return { slag: "for", linje: l.nr, navn, iter, kropp: this.kropp(l, kolon < 0 ? "" : rest.slice(kolon), "'for' statement") };
      }
      this.i++;
      return lesSetning(l.kilde, l.nr);
    } catch (e) {
      throw e instanceof PythonFeil ? new Lesefeil(e.feil, l.nr) : e;
    }
  }

  private prov(l: Linje): Setning {
    const del = (n: Linje, ord: string) => this.kropp(n, n.kilde.slice(ord.length).trim(), `'${ord}' statement`);
    const kropp = del(l, "try");
    const neste = (ord: string) => {
      const n = this.linjer[this.i];
      return n?.innrykk === l.innrykk && new RegExp(`^${ord}\\b`).test(n.kilde) ? n : undefined;
    };
    const unntak: Extract<Setning, { slag: "prov" }>["unntak"] = [];
    for (let n = neste("except"); n; n = neste("except")) {
      const m = /^except\s*(?:\(([^)]*)\)|([\w.]+))?\s*(?:as\s+([\p{L}_][\p{L}\p{N}_]*))?\s*(:.*)?$/u.exec(n.kilde);
      if (!m) throw syntaksfeil("Skriv except og navnet på feilen, med kolon til slutt.", "expected ':'");
      const typer = (m[1] ?? m[2])?.split(",").map(t => t.trim()).filter(Boolean).map(t => t.replace(/^requests\.(?=[A-Z])/, "requests.exceptions."));
      unntak.push({ linje: n.nr, typer, navn: m[3], kropp: this.kropp(n, m[4] ?? "", "'except' statement") });
    }
    const e = neste("else");
    if (e && !unntak.length) throw syntaksfeil("else må stå etter en except-blokk.");
    const ellers = e && del(e, "else");
    const f = neste("finally");
    const tilSlutt = f && del(f, "finally");
    if (!unntak.length && !tilSlutt) throw syntaksfeil("En try-blokk må ha except eller finally etter seg.", "expected 'except' or 'finally' block");
    return { slag: "prov", linje: l.nr, kropp, unntak, ellers, tilSlutt };
  }

  private gren(l: Linje, ord: string) {
    const rest = l.kilde.slice(ord.length);
    // Kolonet som avslutter betingelsen, er det første utenfor tekst og parenteser.
    const { pos: kolon } = finnUtenfor(rest, t => t.tekst === ":");
    try {
      const betingelse = ord === "else" ? undefined : lesUttrykk(kolon < 0 ? rest.replace(/#.*$/, "") : rest.slice(0, kolon));
      if (ord === "else" && kolon > 0 && rest.slice(0, kolon).trim()) throw syntaksfeil("else har ingen betingelse.", "expected ':'");
      return { linje: l.nr, ord, betingelse, kropp: this.kropp(l, kolon < 0 ? "" : rest.slice(kolon), `'${ord}' statement`) };
    } catch (e) {
      throw e instanceof PythonFeil ? new Lesefeil(e.feil, l.nr) : e;
    }
  }

  private kropp(l: Linje, etter: string, hva: string): Setning[] {
    if (!etter.startsWith(":")) throw syntaksfeil("Linjen må slutte med kolon.", "expected ':'");
    this.i++;
    if (tokens(etter.slice(1)).some(t => t.slag !== "mellomrom" && t.slag !== "kommentar")) return [lesSetning(etter.slice(1).trim(), l.nr)];
    const neste = this.linjer[this.i];
    if (!neste || neste.innrykk <= l.innrykk) {
      throw innrykksfeil(`expected an indented block after ${hva} on line ${l.nr}`, "Etter kolonet må minst én linje være rykket inn.", neste?.nr ?? l.nr);
    }
    return this.blokk(neste.innrykk);
  }
}

/** Venstre side av =: et navn, en plass eller et utdrag. */
function somMal(node: Node): Mal {
  if (node.slag !== "navn" && node.slag !== "indeks" && node.slag !== "snitt") throw syntaksfeil("Til venstre for = må det stå et variabelnavn.");
  return node;
}

function lesSetning(kilde: string, linje: number): Setning {
  const t = tokens(kilde).filter(x => x.slag !== "mellomrom" && x.slag !== "kommentar");
  const forst = t[0].tekst;
  if (forst === "pass") return { slag: "pass", linje };
  if (forst === "return") return { slag: "retur", linje, uttrykk: t.length > 1 ? lesUttrykk(kilde.slice(6), true) : undefined };
  if (forst === "raise") {
    if (t.length === 1) throw new PythonFeil("Vises ikke", "raise", "raise uten noe etter er ikke tatt med her.");
    return { slag: "raise", linje, uttrykk: lesUttrykk(kilde.slice(5)) };
  }
  if (forst === "break" || forst === "continue") return { slag: "hopp", linje, ord: forst };
  if (forst === "global") return { slag: "global", linje, navn: t.slice(1).filter(x => x.slag === "navn").map(x => x.tekst) };
  if (forst === "del") return { slag: "del", linje, mal: somMal(lesUttrykk(kilde.slice(3))) };
  if (forst === "import" || forst === "from") {
    const m = /^(?:import (\w+)(?: as (\w+))?|from (\w+) import ([\w, ]+))$/.exec(kilde.replace(/\s*#.*$/, ""));
    if (!m) throw new PythonFeil("Vises ikke", "import", "Denne formen for import er ikke tatt med her.");
    return { slag: "import", linje, modul: m[1] ?? m[3], som: m[2], navn: m[4]?.split(",").map(n => n.trim()) };
  }
  const { pos, tekst: tegn } = finnUtenfor(kilde, x => /^(=|\+=|-=|\*=|\/=|\/\/=|%=|\*\*=|\|=|&=)$/.test(x.tekst));
  if (pos >= 0 && forst !== "print") {
    if (!kilde.slice(0, pos).trim()) throw syntaksfeil("Til venstre for = må det stå et variabelnavn.");
    let venstre: Node;
    try {
      venstre = lesUttrykk(kilde.slice(0, pos), true);
    } catch {
      throw syntaksfeil("Til venstre for = må det stå et variabelnavn.");
    }
    const mal = (venstre.slag === "samling" && venstre.type === "tuple" ? venstre.ledd : [venstre]).map(somMal);
    const kildeHoyre = kilde.slice(pos + tegn.length);
    if (tegn === "=" && finnUtenfor(kildeHoyre, x => x.tekst === "=").pos >= 0) throw new PythonFeil("Vises ikke", "=", "Flere = på samme linje er ikke tatt med her.");
    const hoyre = lesUttrykk(kildeHoyre, true);
    if (tegn === "=") return { slag: "tilordning", linje, mal, uttrykk: hoyre };
    const op = tegn.slice(0, -1) as BinOp;
    return { slag: "tilordning", linje, mal, op: tegn,
      uttrykk: { slag: "bin", op, v: mal[0], h: ["bin", "minus", "valg"].includes(hoyre.slag) ? { slag: "par", indre: hoyre } : hoyre } };
  }
  if (forst === "print" && t[1]?.tekst === "(") {
    const parser = new Parser(kilde.slice(kilde.indexOf("(")));
    const navngitte = new Map<string, Node>();
    const args = parser.argumenter(navngitte);
    if (!parser.ferdig()) throw syntaksfeil("Det står noe etter parentesen til print.");
    return { slag: "print", linje, args, sep: navngitte.get("sep"), end: navngitte.get("end") };
  }
  return { slag: "uttrykk", linje, uttrykk: lesUttrykk(kilde) };
}

/** Kastes når programmet stopper inne i en funksjon, slik at feilen får riktig linje. */
class Stopp extends Error {
  readonly feil: Feil & { linje: number };
  constructor(feil: Feil & { linje: number }) {
    super(feil.melding);
    this.feil = feil;
  }
}

type Funksjon = Extract<Setning, { slag: "def" }>;
type Ramme = {
  navn?: string; dybde: number; minne: Map<string, Verdi>; lokale: Set<string>;
  /** Navn funksjonen har hentet med global. */
  hentet: Set<string>;
  /** Verdiene slik de var i forrige steg. En liste kan endres av en metode, så endringer finnes ved å sammenligne. */
  forrige: Map<string, string>;
};
/** Hvordan en blokk sluttet, når den ikke gikk til siste linje. */
type Slutt = { retur: Verdi } | "break" | "continue";

const tildelte = (kropp: Setning[]): string[] => kropp.flatMap(s => {
  switch (s.slag) {
    case "tilordning": return s.mal.flatMap(m => (m.slag === "navn" ? [m.navn] : []));
    case "for": return [...s.navn, ...tildelte(s.kropp)];
    case "while": return tildelte(s.kropp);
    case "med": return [s.navn, ...tildelte(s.kropp)];
    case "hvis": return s.grener.flatMap(g => tildelte(g.kropp));
    case "prov": return [...s.kropp, ...s.unntak.flatMap(u => u.kropp), ...s.ellers ?? [], ...s.tilSlutt ?? []].flatMap(x => tildelte([x])).concat(s.unntak.flatMap(u => u.navn ?? []));
    default: return [];
  }
});
const globaleI = (kropp: Setning[]): string[] => kropp.flatMap(s => (s.slag === "global" ? s.navn : []));

const nyRamme = (del: Partial<Ramme> = {}): Ramme => ({ dybde: 0, minne: new Map(), lokale: new Set(), hentet: new Set(), forrige: new Map(), ...del });

/** Så mange steg kan et program ha. En løkke som aldri stopper, ville ellers låst siden. */
const MAKS_STEG = 5000;
/** Python stopper etter omtrent tusen kall inni hverandre. Her stopper det før, så siden ikke går tregt. */
const MAKS_DYBDE = 150;

class Kjorer {
  readonly steg: ProgramSteg[] = [];
  raa = "";
  private readonly globale = nyRamme();
  private readonly funksjoner = new Map<string, Funksjon & { verdier: Map<string, Verdi> }>();
  private readonly moduler = new Set<string>();
  private readonly alias = new Map<string, string>();
  private readonly svar: string[];
  /** Der programmet er nå. Brukes når en funksjon kalles som verdi, for eksempel fra sorted(x, key=f). */
  private na: { ramme: Ramme; linje: number } = { ramme: this.globale, linje: 1 };
  private readonly tilfeldig = new Tilfeldig();
  readonly filer: Map<string, string>;
  constructor(svar: string[], filer: Record<string, string>) {
    this.svar = [...svar];
    this.filer = new Map(Object.entries(filer));
  }

  start(program: Setning[]) {
    this.blokk(program, this.globale, undefined);
  }

  linjer(): string[] {
    const l = this.raa.split("\n");
    if (l.at(-1) === "") l.pop();
    return l;
  }

  private logg(ramme: Ramme, steg: Partial<ProgramSteg> & Pick<ProgramSteg, "linje" | "slag">, endret?: string[]) {
    if (this.steg.length >= MAKS_STEG) throw new Stopp({ navn: "Vises ikke", melding: "løkke", forklaring: "Programmet stopper ikke av seg selv.", linje: steg.linje });
    const rader = [...ramme.minne, ...[...ramme.hentet].flatMap(n => (this.globale.minne.has(n) ? [[`${n} (global)`, this.globale.minne.get(n) as Verdi] as const] : []))];
    this.steg.push({
      ramme: ramme.navn, dybde: ramme.dybde, utskrift: this.linjer(), ...steg,
      utregninger: (steg.utregninger ?? []).map(u => (u.svar ? { ...u, svar: bilde(u.svar) } : u)),
      ...(steg.svar && { svar: bilde(steg.svar) }), ...(steg.args && { args: steg.args.map(bilde) }),
      minne: rader.map(([navn, verdi]) => {
        const for_ = ramme.forrige.get(navn);
        return { navn, verdi: bilde(verdi), endret: Boolean(endret?.includes(navn)) || (for_ !== undefined && for_ !== kjennetegn(verdi)) };
      }),
    });
    ramme.forrige = new Map(rader.map(([navn, verdi]) => [navn, kjennetegn(verdi)]));
  }

  private miljo(ramme: Ramme, linje: number): { minne: Minne; miljo: Miljo } {
    this.na = { ramme, linje };
    return {
      minne: ramme === this.globale ? ramme.minne : new Map([...[...this.globale.minne].filter(([n]) => !ramme.lokale.has(n)), ...ramme.minne]),
      miljo: { moduler: this.moduler, kall: (navn, args, nokler) => this.kall(navn, args, nokler, ramme, linje), lesFil: navn => this.filer.get(tekst(navn)) ?? ingenFiler(navn), filmetode: (fil, navn, args) => this.filmetode(fil, navn, args),
        funksjon: navn => (this.funksjoner.has(navn) ? { type: "function", v: navn, kjor: (args, nokler) => this.kall(navn, args, nokler, this.na.ramme, this.na.linje) as Verdi }
          : this.alias.has(navn) ? ferdigFunksjon(this.alias.get(navn) as string) : undefined) },
    };
  }

  /** Gjør noe som kan feile, og stopper programmet på denne linjen hvis det skjer. */
  private prov<T>(ramme: Ramme, linje: number, slag: ProgramSteg["slag"], utregninger: Utregning[], gjor: () => T): T {
    try {
      return gjor();
    } catch (e) {
      if (!(e instanceof PythonFeil)) throw e;
      this.logg(ramme, { linje, slag, utregninger, feil: e.feil });
      throw new Stopp({ ...e.feil, linje });
    }
  }

  /** Gir et navn, en plass eller et utdrag en ny verdi. Gir navnet på variabelen som ble berørt. */
  private sett(mal: Mal, verdi: Verdi, ramme: Ramme, linje: number): string | undefined {
    if (mal.slag === "navn") {
      const hentet = ramme.hentet.has(mal.navn);
      (hentet ? this.globale : ramme).minne.set(mal.navn, verdi);
      return hentet ? `${mal.navn} (global)` : mal.navn;
    }
    const { minne, miljo } = this.miljo(ramme, linje);
    const o = delsvar(mal.obj, minne, miljo);
    if (o.type === "dict" && mal.slag === "indeks") { settNokkel(o, delsvar(mal.i, minne, miljo), verdi); return undefined; }
    if (o.type === "ndarray") {
      settIArray(o, mal.slag === "indeks" ? indeksdeler(delsvar(mal.i, minne, miljo)) : [{ type: "slice", v: mal.deler.map(d => d && delsvar(d, minne, miljo)) }], verdi);
      return undefined;
    }
    if (o.type !== "list") throw new PythonFeil("TypeError", `'${o.type}' object does not support item assignment`, o.type === "set" ? "En mengde har ingen plasser. Bruk add()." : `${stor(TYPE_TEKST[o.type])} kan ikke endres etter at den er laget.`);
    if (mal.slag === "indeks") {
      o.v[gyldigPlass(o, delsvar(mal.i, minne, miljo))] = verdi;
      return undefined;
    }
    const grenser = mal.deler.map(d => d && delsvar(d, minne, miljo));
    const plasser = snittplasser(o.v.length, grenser);
    const nye = [...elementer(verdi)];
    if (!mal.deler[2]) {
      const fra = plasser[0] ?? snittplasser(o.v.length, [grenser[0], undefined, undefined])[0] ?? o.v.length;
      o.v.splice(fra, plasser.length, ...nye);
    } else {
      if (nye.length !== plasser.length) throw new PythonFeil("ValueError", `attempt to assign sequence of size ${nye.length} to extended slice of size ${plasser.length}`, "Med steg må det være like mange verdier på begge sider.");
      plasser.forEach((p, n) => { o.v[p] = nye[n]; });
    }
    return undefined;
  }

  private slett(mal: Mal, ramme: Ramme, linje: number) {
    if (mal.slag === "navn") {
      if (!ramme.minne.delete(mal.navn)) throw new PythonFeil("NameError", `name '${mal.navn}' is not defined`, `Navnet ${mal.navn} har ikke fått en verdi.`);
      return;
    }
    const { minne, miljo } = this.miljo(ramme, linje);
    const o = delsvar(mal.obj, minne, miljo);
    if (o.type === "dict" && mal.slag === "indeks") return slettNokkel(o, delsvar(mal.i, minne, miljo));
    if (o.type === "ndarray") throw new PythonFeil("ValueError", "cannot delete array elements", "En array har fast størrelse, så ingenting kan fjernes.");
    if (o.type !== "list") throw new PythonFeil("TypeError", `'${o.type}' object doesn't support item deletion`, `Du kan ikke fjerne noe fra ${TYPE_TEKST[o.type]}.`);
    const bort = new Set(mal.slag === "indeks" ? [gyldigPlass(o, delsvar(mal.i, minne, miljo))] : snittplasser(o.v.length, mal.deler.map(d => d && delsvar(d, minne, miljo))));
    o.v.splice(0, o.v.length, ...o.v.filter((_, n) => !bort.has(n)));
  }

  /** Regner ut et uttrykk der linjen står. En feil logges med linjen den skjedde på, og stopper programmet. */
  private regn(uttrykk: Node, ramme: Ramme, linje: number, slag: ProgramSteg["slag"], tidligere: Utregning[] = []): Utregning {
    const { minne, miljo } = this.miljo(ramme, linje);
    const u = regnUt(uttrykk, minne, miljo);
    if (!u.feil) return u;
    const lokal = u.feil.navn === "NameError" && [...ramme.lokale].find(n => (u.feil as Feil).melding === `name '${n}' is not defined`);
    const feil: Feil = lokal ? { navn: "UnboundLocalError", melding: `cannot access local variable '${lokal}' where it is not associated with a value`,
      forklaring: `${lokal} er en lokal variabel i funksjonen, og den har ikke fått en verdi ennå.` } : u.feil;
    this.logg(ramme, { linje, slag, utregninger: [...tidligere, u], feil });
    throw new Stopp({ ...feil, linje });
  }

  /** Kobler argumentene til parametrene: først etter plass, så etter navn, og til slutt standardverdiene. */
  private parametre(f: Funksjon & { verdier: Map<string, Verdi> }, args: Verdi[], nokler: string[]): Map<string, Verdi> {
    const navn = f.param.map(p => p.navn);
    const etterPlass = args.length - nokler.length;
    const uten = navn.length - f.verdier.size;
    if (etterPlass > navn.length) {
      throw new PythonFeil("TypeError", `${f.navn}() takes ${uten < navn.length ? `from ${uten} to ${navn.length}` : navn.length} positional argument${navn.length === 1 ? "" : "s"} but ${etterPlass} ${etterPlass === 1 ? "was" : "were"} given`,
        `${f.navn} har ${navn.length} ${navn.length === 1 ? "parameter" : "parametre"}, men kallet gir ${etterPlass} ${etterPlass === 1 ? "argument" : "argumenter"}.`);
    }
    const gitt = new Map(navn.slice(0, etterPlass).map((n, i) => [n, args[i]]));
    nokler.forEach((n, i) => {
      if (!navn.includes(n)) throw new PythonFeil("TypeError", `${f.navn}() got an unexpected keyword argument '${n}'`, `${f.navn} har ingen parameter som heter ${n}.`);
      if (gitt.has(n)) throw new PythonFeil("TypeError", `${f.navn}() got multiple values for argument '${n}'`, `${n} får verdi to ganger, både etter plass og med navn.`);
      gitt.set(n, args[etterPlass + i]);
    });
    const mangler = navn.filter(n => !gitt.has(n) && !f.verdier.has(n)).map(n => `'${n}'`);
    if (mangler.length) {
      throw new PythonFeil("TypeError", `${f.navn}() missing ${mangler.length} required positional argument${mangler.length > 1 ? "s" : ""}: ${mangler.join(" and ")}`,
        `${f.navn} har ${navn.length} ${navn.length === 1 ? "parameter" : "parametre"}, men kallet gir ${args.length} ${args.length === 1 ? "argument" : "argumenter"}.`);
    }
    return new Map(navn.map(n => [n, gitt.get(n) ?? f.verdier.get(n) as Verdi]));
  }

  private kall(navn: string, args: Verdi[], nokler: string[], ramme: Ramme, linje: number): Verdi | undefined {
    if (navn === "print") {
      this.raa += `${args.map(tekst).join(" ")}\n`;
      return INGEN;
    }
    if (navn === "input") {
      if (args.length > 1) throw new PythonFeil("TypeError", `input expected at most 1 argument, got ${args.length}`, "input() tar bare imot én ledetekst.");
      const svar = this.svar.shift();
      if (svar === undefined) throw new PythonFeil("Vises ikke", "input", "Programmet venter på at brukeren skriver noe.");
      this.raa += `${args.map(tekst).join("")}${INN}${svar}${UT}\n`;
      return { type: "str", v: svar };
    }
    const modul = this.alias.get(navn);
    if (modul?.startsWith("random.")) return this.tilfeldig.kall(modul.slice(7), args);
    if (navn.startsWith("random.") && this.moduler.has("random")) return this.tilfeldig.kall(navn.slice(7), args);
    if (modul) return modulkall(modul, args, nokler, ingenFiler);
    if (navn === "open") return this.apne(args.slice(0, args.length - nokler.length));
    if (navn === "requests.get") {
      if (!this.moduler.has("requests")) throw new PythonFeil("NameError", "name 'requests' is not defined", "Biblioteket requests må importeres først.");
      const forste = args.length - nokler.length;
      return hent(args.slice(0, forste), new Map(nokler.map((n, i) => [n, args[forste + i]])), new Map([...this.filer].filter(([n]) => erAdresse(n))));
    }
    if (navn === "json.dump" || navn === "json.load") return this.jsonFil(navn, args, nokler);
    const f = this.funksjoner.get(navn);
    if (!f) return undefined;
    const minne = this.parametre(f, args, nokler);
    if (ramme.dybde > MAKS_DYBDE) throw new PythonFeil("RecursionError", "maximum recursion depth exceeded", "Funksjonen kaller seg selv uten å stoppe.");
    this.logg(ramme, { linje, slag: "kall", navn, args });
    const hentet = new Set(globaleI(f.kropp));
    const lokale = new Set([...f.param.map(p => p.navn), ...tildelte(f.kropp)].filter(n => !hentet.has(n)));
    const ny = nyRamme({ navn, dybde: ramme.dybde + 1, minne, lokale, hentet });
    try {
      const slutt = this.blokk(f.kropp, ny, undefined);
      if (slutt && typeof slutt === "object") return slutt.retur;
      this.logg(ny, { linje: siste(f.kropp), slag: "retur", navn, svar: INGEN });
      return INGEN;
    } finally {
      this.na = { ramme, linje };
    }
  }

  private importer({ modul, navn, som, linje }: Extract<Setning, { slag: "import" }>) {
    const kjent = modul === "numpy" ? som === "np" : modul === "math" || modul === "json" || modul === "copy" || modul === "requests" || modul === "random";
    if (!kjent) throw new Stopp({ navn: "Vises ikke", melding: modul, forklaring: `Modulen ${modul} er ikke tatt med her.`, linje });
    if (navn) navn.forEach(n => this.alias.set(n, `${modul}.${n}`)); else this.moduler.add(som ?? modul);
  }

  /** open(navn, modus). Filene finnes bare i minnet mens programmet kjører. */
  private apne(args: Verdi[]): Verdi {
    const navn = tekst(args[0]);
    const modus = args[1] ? tekst(args[1]) : "r";
    if (!["r", "w", "a"].includes(modus)) throw new PythonFeil("Vises ikke", modus, "Bare r, w og a er tatt med her.");
    if (modus === "r" && !this.filer.has(navn)) ingenFiler(args[0]);
    if (modus !== "r") this.filer.set(navn, modus === "a" ? this.filer.get(navn) ?? "" : "");
    const v = { navn, modus, plass: 0, lukket: false, rest: (): string => {
      if (v.lukket) throw new PythonFeil("ValueError", "I/O operation on closed file.", "Filen er lukket. Les den inne i with-blokken.");
      if (modus !== "r") throw new PythonFeil("UnsupportedOperation", "not readable", "Filen er åpnet for skriving, så den kan ikke leses.");
      const innhold = this.filer.get(navn) ?? "";
      const rest = innhold.slice(v.plass);
      v.plass = innhold.length;
      return rest;
    } };
    return { type: "TextIOWrapper", v };
  }

  private jsonFil(navn: string, args: Verdi[], nokler: string[]): Verdi {
    if (!this.moduler.has("json")) throw new PythonFeil("NameError", "name 'json' is not defined", "Modulen json må importeres først.");
    const skriver = navn === "json.dump";
    const fil = args[skriver ? 1 : 0];
    if (fil?.type === "str") throw new PythonFeil("AttributeError", `'str' object has no attribute '${skriver ? "write" : "read"}'`, `${navn}() trenger en åpen fil, ikke filnavnet.`);
    if (fil?.type !== "TextIOWrapper") throw new PythonFeil("TypeError", `${navn.slice(5)}() missing 1 required positional argument`, `${navn}() trenger en åpen fil.`);
    if (!skriver) return fraJson(fil.v.rest());
    const { v } = modulkall("json.dumps", [args[0], ...args.slice(2)], nokler, ingenFiler);
    return this.skriv(fil, v as string);
  }

  private filmetode(fil: Fil, navn: string, args: Verdi[]): Verdi {
    if (navn === "read") return { type: "str", v: fil.v.rest() };
    if (navn === "readlines") return liste(linjerI(fil.v.rest()));
    if (navn === "readline") {
      const start = fil.v.plass;
      const linje = tekst(linjerI(fil.v.rest())[0] ?? { type: "str", v: "" });
      fil.v.plass = start + linje.length;
      return { type: "str", v: linje };
    }
    if (navn === "writelines") { for (const v of elementer(args[0])) this.filmetode(fil, "write", [v]); return INGEN; }
    if (navn === "close") { fil.v.lukket = true; return INGEN; }
    if (navn !== "write") throw new PythonFeil("Vises ikke", navn, `Metoden ${navn} er ikke tatt med her.`);
    if (args[0]?.type !== "str") throw new PythonFeil("TypeError", `write() argument must be str, not ${args[0]?.type}`, "Bare tekst kan skrives til en fil.");
    this.skriv(fil, args[0].v);
    return int(BigInt(args[0].v.length));
  }

  private skriv(fil: Fil, innhold: string): Verdi {
    if (fil.v.lukket) throw new PythonFeil("ValueError", "I/O operation on closed file.", "Filen er lukket. Skriv til den inne i with-blokken.");
    if (fil.v.modus === "r") throw new PythonFeil("UnsupportedOperation", "not writable", "Filen er åpnet for lesing. Bruk \"w\" eller \"a\" for å skrive.");
    this.filer.set(fil.v.navn, (this.filer.get(fil.v.navn) ?? "") + innhold);
    return INGEN;
  }

  /** Kjører en blokk. Gir beskjed når den sluttet med return, break eller continue. `etter` er linjen etter blokken. */
  private blokk(kropp: Setning[], ramme: Ramme, etter: number | undefined): Slutt | undefined {
    for (const [i, s] of kropp.entries()) {
      const videre = kropp[i + 1]?.linje ?? etter;
      switch (s.slag) {
        case "pass": case "global": break;
        case "hopp":
          this.logg(ramme, { linje: s.linje, slag: "hopp", navn: s.ord });
          return s.ord;
        case "for": case "while": {
          const slutt = s.slag === "for" ? this.forLokke(s, ramme, videre) : this.whileLokke(s, ramme, videre);
          if (slutt) return slutt;
          break;
        }
        case "del":
          this.prov(ramme, s.linje, "del", [], () => this.slett(s.mal, ramme, s.linje));
          this.logg(ramme, { linje: s.linje, slag: "del", navn: klartekst(s.mal) });
          break;
        case "import":
          this.importer(s);
          for (const n of s.navn ?? []) if (`${s.modul}.${n}` in MATH_VERDIER) ramme.minne.set(n, float(MATH_VERDIER[`${s.modul}.${n}`]));
          this.logg(ramme, { linje: s.linje, slag: "import", navn: s.modul });
          break;
        case "med": {
          const u = this.regn(s.uttrykk, ramme, s.linje, "tilordning");
          const fil = u.svar as Fil;
          ramme.minne.set(s.navn, fil);
          this.logg(ramme, { linje: s.linje, slag: "tilordning", utregninger: [u], tildelt: [{ mal: s.navn, verdi: fil }] });
          let slutt: Slutt | undefined;
          try {
            slutt = this.blokk(s.kropp, ramme, videre);
          } finally {
            fil.v.lukket = true;
          }
          if (slutt) return slutt;
          break;
        }
        case "raise": {
          const u = this.regn(s.uttrykk, ramme, s.linje, "raise");
          const v = u.svar as Verdi;
          this.prov(ramme, s.linje, "raise", [], () => {
            if (v.type === "unntak") throw new PythonFeil(v.navn, v.v, v.v || "Funksjonen sier fra om en feil.");
            if (v.type === "type" && UNNTAK.has(v.v)) throw new PythonFeil(v.v as FeilNavn, "", "Funksjonen sier fra om en feil.");
            throw new PythonFeil("TypeError", "exceptions must derive from BaseException", "Etter raise må det stå et unntak, for eksempel ValueError(\"…\").");
          });
          break;
        }
        case "prov": {
          const slutt = this.provSetning(s, ramme, videre);
          if (slutt) return slutt;
          break;
        }
        case "def":
          ramme.minne.delete(s.navn);
          this.funksjoner.set(s.navn, { ...s, verdier: new Map(s.param.flatMap(p => (p.standard ? [[p.navn, this.regn(p.standard, ramme, s.linje, "def").svar as Verdi] as const] : []))) });
          this.logg(ramme, { linje: s.linje, slag: "def", navn: s.navn });
          break;
        case "hvis": {
          const svar = this.hvis(s, ramme, videre);
          if (svar) return svar;
          break;
        }
        case "retur": {
          const u = s.uttrykk && this.regn(s.uttrykk, ramme, s.linje, "retur");
          const svar = u?.svar ?? INGEN;
          this.logg(ramme, { linje: s.linje, slag: "retur", navn: ramme.navn, utregninger: u ? [u] : [], svar });
          return { retur: svar };
        }
        case "tilordning": {
          const { minne, miljo } = this.miljo(ramme, s.linje);
          const gammel = s.op ? this.prov(ramme, s.linje, "tilordning", [], () => (s.mal[0].slag === "navn" ? minne.get(s.mal[0].navn) : delsvar(s.mal[0], minne, miljo))) : undefined;
          if (gammel?.type === "list" && s.op === "+=") {
            // += på en liste legger verdiene inn i den samme listen, slik extend() gjør.
            const hoyre = (s.uttrykk as Extract<Node, { slag: "bin" }>).h;
            const u = this.regn(hoyre, ramme, s.linje, "tilordning");
            this.prov(ramme, s.linje, "tilordning", [u], () => gammel.v.push(...elementer(u.svar as Verdi)));
            this.logg(ramme, { linje: s.linje, slag: "tilordning", utregninger: [u], tildelt: [{ mal: klartekst(s.mal[0]), verdi: bilde(gammel) }] });
            break;
          }
          const u = this.regn(s.uttrykk, ramme, s.linje, "tilordning");
          if (gammel?.type === "ndarray" && s.mal[0].slag === "navn") {
            // += på en array endrer tallene i den samme arrayen.
            this.prov(ramme, s.linje, "tilordning", [u], () => endreArray(gammel, u.svar as Verdi));
            this.logg(ramme, { linje: s.linje, slag: "tilordning", utregninger: [u], tildelt: [{ mal: klartekst(s.mal[0]), verdi: bilde(gammel) }] });
            break;
          }
          const verdier = this.prov(ramme, s.linje, "tilordning", [u], () => (s.mal.length === 1 ? [u.svar as Verdi] : pakkUt(u.svar as Verdi, s.mal.length)));
          const berort = this.prov(ramme, s.linje, "tilordning", [u], () => s.mal.map((m, n) => this.sett(m, verdier[n], ramme, s.linje)));
          this.logg(ramme, { linje: s.linje, slag: "tilordning", utregninger: [u], tildelt: s.mal.map((m, n) => ({ mal: klartekst(m), verdi: bilde(verdier[n]) })) }, berort.filter(n => n !== undefined));
          break;
        }
        case "uttrykk": {
          if (s.uttrykk.slag === "verdi" && s.uttrykk.verdi.type === "str" && kropp.length > 1) break; // Dokumentasjonstekst.
          const u = this.regn(s.uttrykk, ramme, s.linje, "uttrykk");
          this.logg(ramme, { linje: s.linje, slag: "uttrykk", utregninger: [u], svar: u.svar });
          break;
        }
        case "print": {
          const u: Utregning[] = [];
          for (const a of s.args) u.push(this.regn(a, ramme, s.linje, "print", u));
          const valg = (n: Node | undefined, standard: string) => (n ? tekst(this.regn(n, ramme, s.linje, "print", u).svar as Verdi) : standard);
          const skrevet = u.map(x => tekst(x.svar as Verdi)).join(valg(s.sep, " "));
          this.raa += skrevet + valg(s.end, "\n");
          this.logg(ramme, { linje: s.linje, slag: "print", utregninger: u, skrevet });
          break;
        }
      }
    }
    return undefined;
  }

  private provSetning(s: Extract<Setning, { slag: "prov" }>, ramme: Ramme, etter: number | undefined): Slutt | undefined {
    let slutt: Slutt | undefined;
    try {
      let feil: Feil | undefined;
      try {
        slutt = this.blokk(s.kropp, ramme, etter);
      } catch (e) {
        if (!(e instanceof Stopp) || e.feil.navn === "Vises ikke") throw e;
        const fanget = s.unntak.find(u => {
          const passer = !u.typer || u.typer.some(t => fanger(t, e.feil.navn));
          this.logg(ramme, { linje: u.linje, slag: "unntak", navn: u.typer?.join(" eller "), svar: bool(passer) });
          return passer;
        });
        if (!fanget) throw e;
        feil = e.feil;
        if (fanget.navn) ramme.minne.set(fanget.navn, { type: "unntak", v: feil.melding, navn: feil.navn });
        slutt = this.blokk(fanget.kropp, ramme, etter);
        if (fanget.navn) ramme.minne.delete(fanget.navn);
      }
      if (!feil && !slutt && s.ellers) slutt = this.blokk(s.ellers, ramme, etter);
    } finally {
      // finally kjøres uansett, også når blokken over slutter med return eller en feil.
      const siste = s.tilSlutt && this.blokk(s.tilSlutt, ramme, etter);
      if (siste) slutt = siste;
    }
    return slutt;
  }

  private forLokke(s: Extract<Setning, { slag: "for" }>, ramme: Ramme, etter: number | undefined): Slutt | undefined {
    const u = this.regn(s.iter, ramme, s.linje, "for");
    // Listen leses mens løkken går, så endringer i den merkes. De andre samlingene kan ikke endres.
    const verdier = this.prov(ramme, s.linje, "for", [u], () => elementer(u.svar as Verdi));
    const navn = s.navn.join(", ");
    // En ordbok eller en mengde kan ikke få flere eller færre nøkler mens løkken går gjennom den.
    const samling = u.svar as Verdi;
    const vokter = samling.type === "dict" || samling.type === "set" ? samling : "kilde" in samling ? samling.kilde : undefined;
    const antall = vokter?.v.length;
    const uendret = () => this.prov(ramme, s.linje, "for", [], () => {
      if (vokter && vokter.v.length !== antall) throw new PythonFeil("RuntimeError", `${vokter.type === "set" ? "Set" : "dictionary"} changed size during iteration`, `Du kan ikke legge til eller fjerne noe i ${vokter.type === "set" ? "mengden" : "ordboken"} mens løkken går gjennom den.`);
    });
    for (let i = 0; i < verdier.length; i++) {
      uendret();
      const deler = this.prov(ramme, s.linje, "for", [], () => (s.navn.length === 1 ? [verdier[i]] : pakkUt(verdier[i], s.navn.length)));
      s.navn.forEach((n, k) => (ramme.hentet.has(n) ? this.globale : ramme).minne.set(n, deler[k]));
      this.logg(ramme, { linje: s.linje, slag: "for", navn, utregninger: i ? [] : [u], svar: verdier[i], runde: i + 1, videre: s.kropp[0].linje }, s.navn);
      const slutt = this.blokk(s.kropp, ramme, s.linje);
      if (slutt === "break") return undefined;
      if (typeof slutt === "object") return slutt;
    }
    uendret();
    this.logg(ramme, { linje: s.linje, slag: "for", navn, utregninger: verdier.length ? [] : [u], videre: etter });
    return undefined;
  }

  private whileLokke(s: Extract<Setning, { slag: "while" }>, ramme: Ramme, etter: number | undefined): Slutt | undefined {
    for (let runde = 1; ; runde++) {
      const u = this.regn(s.betingelse, ramme, s.linje, "betingelse");
      const ja = this.prov(ramme, s.linje, "betingelse", [u], () => erSann(u.svar as Verdi));
      this.logg(ramme, { linje: s.linje, slag: "betingelse", navn: "while", utregninger: [u], svar: bool(ja), runde: ja ? runde : undefined, videre: ja ? s.kropp[0].linje : etter });
      if (!ja) return undefined;
      const slutt = this.blokk(s.kropp, ramme, s.linje);
      if (slutt === "break") return undefined;
      if (typeof slutt === "object") return slutt;
    }
  }

  private hvis(s: Extract<Setning, { slag: "hvis" }>, ramme: Ramme, etter: number | undefined): Slutt | undefined {
    for (const [i, gren] of s.grener.entries()) {
      if (!gren.betingelse) return this.blokk(gren.kropp, ramme, etter);
      const u = this.regn(gren.betingelse, ramme, gren.linje, "betingelse");
      const ja = this.prov(ramme, gren.linje, "betingelse", [u], () => erSann(u.svar as Verdi));
      const neste = s.grener[i + 1];
      const videre = ja ? gren.kropp[0].linje : neste ? (neste.betingelse ? neste.linje : neste.kropp[0].linje) : etter;
      this.logg(ramme, { linje: gren.linje, slag: "betingelse", navn: gren.ord, utregninger: [u], svar: bool(ja), videre });
      if (ja) return this.blokk(gren.kropp, ramme, etter);
    }
    return undefined;
  }
}

const siste = (kropp: Setning[]): number => {
  const s = kropp[kropp.length - 1];
  return s.slag === "hvis" ? siste(s.grener[s.grener.length - 1].kropp) : s.linje;
};

/** Kjører et program. `svar` er det brukeren skriver til hver input(), og `filer` er filene programmet kan lese. En syntaksfeil oppdages før noe kjøres, slik som i Python. */
export function kjorProgram(kilde: string, svar: string[] = [], filer: Record<string, string> = {}): Kjoring {
  let program: Setning[];
  try {
    program = new Programleser(kilde).alt();
  } catch (e) {
    if (!(e instanceof Lesefeil)) throw e;
    return { steg: [], utskrift: [], raa: "", feil: e.feil };
  }
  const kjorer = new Kjorer(svar, filer);
  try {
    kjorer.start(program);
  } catch (e) {
    if (!(e instanceof Stopp)) throw e;
    return { steg: kjorer.steg, utskrift: kjorer.linjer(), raa: kjorer.raa, feil: e.feil, filer: Object.fromEntries(kjorer.filer) };
  }
  return { steg: kjorer.steg, utskrift: kjorer.linjer(), raa: kjorer.raa, filer: Object.fromEntries(kjorer.filer) };
}

/** Linjene som er forskjellige i to versjoner av et program, talt fra 1. Brukes til å markere retting i koden. */
export function endretLinjer(foer: string, etter: string): number[] {
  const a = foer.split("\n"), b = etter.split("\n");
  return a.map((linje, i) => (linje !== b[i] ? i + 1 : 0)).filter(Boolean);
}
