// En liten Python-tolk for undervisningen i TDT4109. Den regner ut uttrykk ett steg om gangen, i samme rekkefølge som
// Python, slik at figurene viser det Python faktisk gjør. Utskrift, typer og feil i forelesningen kommer herfra og
// skrives ikke for hånd. tests/tdt4109-python.test.mjs sammenligner svarene med ekte Python.
//
// Støtter tall, tekst, sannhetsverdier, regneoperatorer, sammenligninger, tilordning, print og konvertering.

export type TypeNavn = "int" | "float" | "str" | "bool";
export type Verdi =
  | { type: "int"; v: bigint }
  | { type: "float"; v: number }
  | { type: "str"; v: string }
  | { type: "bool"; v: boolean }
  | { type: "type"; v: TypeNavn };

// «Vises ikke» er ingen Python-feil. Den brukes når Python gir et svar tolken bevisst ikke dekker.
export type FeilNavn = "SyntaxError" | "NameError" | "TypeError" | "ValueError" | "ZeroDivisionError" | "Vises ikke";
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

function floatTekst(x: number): string {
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
  if (verdi.type !== "str") return tekst(verdi);
  const fnutt = verdi.v.includes("'") && !verdi.v.includes('"') ? '"' : "'";
  const innhold = verdi.v.replace(/\\/g, "\\\\").replace(/\n/g, "\\n");
  return fnutt + (fnutt === "'" ? innhold.replace(/'/g, "\\'") : innhold) + fnutt;
}

/** Slik verdien vises av print: tekst har ikke fnutter. */
export function tekst(verdi: Verdi): string {
  switch (verdi.type) {
    case "int": return String(verdi.v);
    case "float": return floatTekst(verdi.v);
    case "str": return verdi.v;
    case "bool": return verdi.v ? "True" : "False";
    case "type": return `<class '${verdi.v}'>`;
  }
}

const erTall = (v: Verdi): v is Extract<Verdi, { type: "int" | "float" | "bool" }> =>
  v.type === "int" || v.type === "float" || v.type === "bool";
const somInt = (v: Verdi): bigint => (v.type === "bool" ? (v.v ? 1n : 0n) : (v.v as bigint));
const somFloat = (v: Verdi): number => (v.type === "float" ? v.v : Number(somInt(v)));
const int = (v: bigint): Verdi => ({ type: "int", v });
const float = (v: number): Verdi => ({ type: "float", v });
const bool = (v: boolean): Verdi => ({ type: "bool", v });

const TYPE_TEKST: Record<Verdi["type"], string> = {
  int: "et heltall", float: "et flyttall", str: "tekst", bool: "en sannhetsverdi", type: "en type",
};

// ---------- Tokens ----------

export type Token = { slag: "tall" | "tekst" | "navn" | "op" | "kommentar" | "mellomrom" | "ukjent"; tekst: string };
const MONSTRE: [Token["slag"], RegExp][] = [
  ["mellomrom", /^\s+/],
  ["kommentar", /^#.*/],
  ["tall", /^(?:\d[\d_]*\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/],
  ["tekst", /^(?:'[^']*'|"[^"]*")/],
  ["navn", /^[\p{L}_][\p{L}\p{N}_]*/u],
  ["op", /^(?:\*\*=|\/\/=|\*\*|\/\/|==|!=|<=|>=|\+=|-=|\*=|\/=|%=|[-+*/%<>=(),:[\]{}.])/],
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

type BinOp = "+" | "-" | "*" | "/" | "//" | "%" | "**" | "==" | "!=" | "<" | "<=" | ">" | ">=";
export type Node =
  | { slag: "verdi"; verdi: Verdi; kilde?: string; par?: boolean }
  | { slag: "navn"; navn: string }
  | { slag: "par"; indre: Node }
  | { slag: "minus"; arg: Node }
  | { slag: "bin"; op: BinOp; v: Node; h: Node }
  | { slag: "kall"; navn: string; args: Node[] };

const NIVA: Record<BinOp, number> = {
  "==": 1, "!=": 1, "<": 1, "<=": 1, ">": 1, ">=": 1, "+": 2, "-": 2, "*": 3, "/": 3, "//": 3, "%": 3, "**": 5,
};
const FUNKSJONER = new Set(["int", "float", "str", "bool", "type", "round", "abs"]);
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
      throw ventet === ")" && !token ? syntaksfeil("En parentes er åpnet, men ikke lukket.", "'(' was never closed") : syntaksfeil("Uttrykket er ikke ferdig skrevet.");
    }
    this.i++;
    return token;
  }

  alt(): Node {
    const node = this.binar(1);
    const rest = this.t[this.i];
    if (rest) {
      if (rest.tekst === "=") throw syntaksfeil("Ett likhetstegn er tilordning og kan ikke stå i et uttrykk. Sammenligning skrives ==.");
      if (rest.tekst === ")") throw syntaksfeil("En parentes er lukket uten å være åpnet.");
      throw syntaksfeil(`Python forventet en operator før ${rest.tekst}.`);
    }
    return node;
  }

  /** Argumentene i et kall som er lest fram til den første parentesen. */
  argumenter(): Node[] {
    this.ta("(");
    const args: Node[] = [];
    while (this.se() !== ")") {
      args.push(this.binar(1));
      if (this.se() === ",") this.ta(); else break;
    }
    this.ta(")");
    return args;
  }

  ferdig = () => this.i >= this.t.length;

  private binar(niva: number): Node {
    if (niva > 3) return this.fortegn();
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
    const grunntall = this.atom();
    if (this.se() !== "**") return grunntall;
    this.ta();
    return { slag: "bin", op: "**", v: grunntall, h: this.fortegn() };
  }

  private atom(): Node {
    const token = this.ta();
    if (token.slag === "tall") {
      const rent = token.tekst.replace(/_/g, "");
      if (/^0\d/.test(rent) && !/[.eE]/.test(rent)) throw syntaksfeil("Et heltall kan ikke starte med 0.");
      return { slag: "verdi", kilde: token.tekst, verdi: /[.eE]/.test(rent) ? float(Number(rent)) : int(BigInt(rent)) };
    }
    if (token.slag === "tekst") return { slag: "verdi", kilde: token.tekst, verdi: { type: "str", v: token.tekst.slice(1, -1) } };
    if (token.slag === "navn") {
      if (token.tekst === "True" || token.tekst === "False") return { slag: "verdi", verdi: bool(token.tekst === "True") };
      if (this.se() === "(") return { slag: "kall", navn: token.tekst, args: this.argumenter() };
      return { slag: "navn", navn: token.tekst };
    }
    if (token.tekst === "(") {
      const indre = this.binar(1);
      this.ta(")");
      return forenkle({ slag: "par", indre });
    }
    if (token.tekst === "'" || token.tekst === '"') throw syntaksfeil("Teksten mangler et anførselstegn i slutten.");
    throw syntaksfeil(`${token.tekst} kan ikke stå her.`);
  }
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

export function lesUttrykk(kilde: string): Node {
  if (!kilde.trim()) throw syntaksfeil("Skriv et uttrykk.");
  return new Parser(kilde).alt();
}

// ---------- Utregning av én operasjon ----------

function regn(op: BinOp, a: Verdi, b: Verdi): Verdi {
  if (NIVA[op] === 1) return sammenlign(op, a, b);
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

function sammenlign(op: BinOp, a: Verdi, b: Verdi): Verdi {
  const tall = erTall(a) && erTall(b);
  if (op === "==" || op === "!=") {
    const like = tall ? somFloat(a) === somFloat(b) : a.type === b.type && a.v === b.v;
    return bool(like === (op === "=="));
  }
  if (!tall && !(a.type === "str" && b.type === "str")) {
    throw new PythonFeil("TypeError", `'${op}' not supported between instances of '${a.type}' and '${b.type}'`,
      `${op} kan ikke sammenligne ${TYPE_TEKST[a.type]} med ${TYPE_TEKST[b.type]}.`);
  }
  const x = tall ? somFloat(a) : a.v;
  const y = tall ? somFloat(b) : b.v;
  return bool(op === "<" ? x < y : op === "<=" ? x <= y : op === ">" ? x > y : x >= y);
}

/** round() velger partallet når tallet ligger nøyaktig midt mellom to. */
function rund(x: number, desimaler: number): number {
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

function kall(navn: string, args: Verdi[]): Verdi {
  if (!FUNKSJONER.has(navn)) throw new PythonFeil("NameError", `name '${navn}' is not defined`, `Python kjenner ikke navnet ${navn}.`);
  const maks = navn === "round" ? 2 : 1;
  if (args.length < 1 || args.length > maks) {
    throw new PythonFeil("TypeError", `${navn}() got ${args.length} arguments`, `${navn}() skal ha ${maks === 1 ? "én verdi" : "én eller to verdier"} i parentesen.`);
  }
  const [a] = args;
  switch (navn) {
    case "type": return { type: "type", v: a.type as TypeNavn };
    case "str": return { type: "str", v: tekst(a) };
    case "bool": return bool(a.type === "str" ? a.v !== "" : a.type === "type" ? true : somFloat(a) !== 0);
    case "int":
      if (a.type === "str") {
        if (/^\s*[+-]?\d+(_\d+)*\s*$/.test(a.v)) {
          const rent = a.v.trim().replace(/_/g, "");
          return int(rent.startsWith("-") ? -BigInt(rent.slice(1)) : BigInt(rent.replace("+", "")));
        }
        throw new PythonFeil("ValueError", `invalid literal for int() with base 10: ${repr(a)}`,
          a.v.trim() === "" ? "Teksten er tom, så det er ikke noe heltall å lese." : `Teksten ${repr(a)} er ikke skrevet som et heltall.`);
      }
      return a.type === "float" ? int(BigInt(Math.trunc(a.v))) : int(somInt(a));
    case "float":
      if (a.type === "str") {
        if (/^\s*[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?\s*$/.test(a.v)) return float(Number(a.v));
        throw new PythonFeil("ValueError", `could not convert string to float: ${repr(a)}`,
          a.v.includes(",") ? "Desimaltall må ha punktum, ikke komma." : `Teksten ${repr(a)} er ikke skrevet som et tall.`);
      }
      return float(somFloat(a));
    default: {
      if (!erTall(a)) throw new PythonFeil("TypeError", `bad operand type for ${navn}(): '${a.type}'`, `${navn}() trenger et tall.`);
      if (navn === "abs") return a.type === "float" ? float(Math.abs(a.v)) : int(somInt(a) < 0n ? -somInt(a) : somInt(a));
      if (args.length === 1) return a.type === "float" ? int(BigInt(rund(a.v, 0))) : int(somInt(a));
      return a.type === "float" ? float(rund(a.v, Number(somInt(args[1])))) : int(somInt(a));
    }
  }
}

// ---------- Stegvis utregning ----------

/** En bit av uttrykket. `aktiv` er delen som regnes ut i dette steget. */
export type Bit = { tekst: string; aktiv: boolean; type?: Verdi["type"] };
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

function neste(node: Node): Node | null {
  switch (node.slag) {
    case "verdi": return null;
    case "navn": return node;
    case "par": return neste(node.indre);
    case "minus": return neste(node.arg) ?? node;
    case "bin": return neste(node.v) ?? neste(node.h) ?? node;
    case "kall": return node.args.map(neste).find(Boolean) ?? node;
  }
}

function bytt(node: Node, mal: Node | "navn", minne: Minne, ny?: Node): Node {
  if (node === mal) return ny as Node;
  switch (node.slag) {
    case "verdi": return node;
    case "navn": return mal === "navn" ? somNode(minne.get(node.navn) as Verdi) : node;
    case "par": return forenkle({ ...node, indre: bytt(node.indre, mal, minne, ny) });
    case "minus": return forenkle({ ...node, arg: bytt(node.arg, mal, minne, ny) });
    case "bin": {
      const v = bytt(node.v, mal, minne, ny);
      // Et negativt tall foran ** må ha parentes for å bety det samme.
      const negativ = node.op === "**" && v !== node.v && v.slag === "verdi" && (v.verdi.type === "int" || v.verdi.type === "float") && v.verdi.v < 0;
      return { ...node, v: negativ ? { ...v, par: true } : v, h: bytt(node.h, mal, minne, ny) };
    }
    case "kall": return { ...node, args: node.args.map(a => utenPar(bytt(a, mal, minne, ny))) };
  }
}

const utenPar = (node: Node): Node => (node.slag === "verdi" && node.par ? { ...node, par: false } : node);
const somNode = (verdi: Verdi): Node => ({ slag: "verdi", verdi });

function skriv(node: Node, mal: Node | null, aktiv = false): Bit[] {
  const pa = aktiv || node === mal;
  const ord = (t: string): Bit => ({ tekst: t, aktiv: pa });
  switch (node.slag) {
    case "verdi": {
      const bit: Bit = { tekst: node.kilde ?? repr(node.verdi), aktiv: pa, type: node.verdi.type };
      return node.par ? [ord("("), bit, ord(")")] : [bit];
    }
    case "navn": return [ord(node.navn)];
    case "par": {
      const hele = pa || node.indre === mal;
      return [{ tekst: "(", aktiv: hele }, ...skriv(node.indre, mal, pa), { tekst: ")", aktiv: hele }];
    }
    case "minus": return [ord("-"), ...skriv(node.arg, mal, pa)];
    case "bin": return [...skriv(node.v, mal, pa), ord(` ${node.op} `), ...skriv(node.h, mal, pa)];
    case "kall": return [ord(`${node.navn}(`), ...node.args.flatMap((a, i) => [...(i ? [ord(", ")] : []), ...skriv(a, mal, pa)]), ord(")")];
  }
}

const klartekst = (node: Node) => skriv(node, null).map(bit => bit.tekst).join("");

/** Forelderen til målet, og om målet er venstre side. Brukes til å begrunne rekkefølgen. */
function forelder(node: Node, mal: Node): { node: Node; venstre: boolean } | null {
  const barn = node.slag === "par" ? [node.indre] : node.slag === "minus" ? [node.arg]
    : node.slag === "bin" ? [node.v, node.h] : node.slag === "kall" ? node.args : [];
  for (const [i, b] of barn.entries()) {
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
  if (NIVA[op] === 1) {
    return typer.includes("str") && typer[0] !== typer[1] ? "Tekst og tall er aldri like." : "En sammenligning gir alltid True eller False.";
  }
  if (typer.includes("str")) return op === "+" ? "+ skjøter tekstene." : "* gjentar teksten.";
  if (op === "/") return "/ gir alltid float.";
  if (op === "**" && !typer.includes("float") && somFloat(h.verdi) < 0) return "Negativ eksponent gir float.";
  if (typer.includes("float")) return "Minst ett tall er float, så svaret er float.";
  if (typer.includes("bool")) return "True teller som 1, og False teller som 0.";
  if (op === "//") return "Hvor mange hele ganger det går opp.";
  if (op === "%") return "Resten som blir til overs.";
  return "To heltall gir et heltall.";
}

function kallGrunn({ navn, args }: Extract<Node, { slag: "kall" }>): string {
  const fra = args[0]?.slag === "verdi" ? args[0].verdi.type : undefined;
  if (navn === "int") return fra === "float" ? "int() kutter desimalene." : "int() lager et heltall.";
  if (navn === "float") return "float() lager et flyttall.";
  if (navn === "str") return "str() lager tekst med de samme tegnene.";
  if (navn === "bool") return "bool() gir False for null og tom tekst, ellers True.";
  if (navn === "round") return "round() runder av til nærmeste.";
  return `${navn}() gir en ny verdi.`;
}

function begrunn(rot: Node, mal: Node): string {
  const far = forelder(rot, mal);
  if (mal.slag === "kall") return far?.node.slag === "kall" ? "Innerste funksjon først." : kallGrunn(mal);
  if (!far) return mal.slag === "bin" ? sisteOperasjon(mal) : "Siste operasjon.";
  if (far.node.slag === "par") return "Parentesen først.";
  if (far.node.slag === "kall") return "Det som står i parentesen til funksjonen, regnes ut først.";
  if (far.node.slag === "minus") return "** går før minustegnet foran.";
  if (far.node.slag === "bin" && mal.slag === "bin") {
    if (NIVA[mal.op] === NIVA[far.node.op]) return mal.op === "**" ? "Flere ** på rad regnes fra høyre." : "Samme nivå: fra venstre mot høyre.";
    return NIVA[far.node.op] === 1 ? "Regning går før sammenligning." : `${mal.op} går før ${far.node.op}.`;
  }
  return "Denne delen er klar til å regnes ut.";
}

function navnI(node: Node): string[] {
  switch (node.slag) {
    case "verdi": return [];
    case "navn": return [node.navn];
    case "par": return navnI(node.indre);
    case "minus": return navnI(node.arg);
    case "bin": return [...navnI(node.v), ...navnI(node.h)];
    case "kall": return node.args.flatMap(navnI);
  }
}

/** Regner ut et uttrykk og gir hvert steg. Syntaksfeil kastes, andre feil ligger i det siste steget. */
export function regnUt(kilde: string | Node, minne: Minne = new Map()): Utregning {
  let node = typeof kilde === "string" ? lesUttrykk(kilde) : kilde;
  node = utenPar(node);
  const steg: Steg[] = [];
  const navn = [...new Set(navnI(node))];
  // Verdiene til variablene settes inn i ett steg, så utregningen blir kort å følge.
  if (navn.length > 0 && navn.every(n => minne.has(n))) {
    const bits = skriv(node, null).map(bit => ({ ...bit, aktiv: navn.includes(bit.tekst) }));
    const bare = node.slag === "navn";
    node = utenPar(bytt(node, "navn", minne));
    steg.push({ bits, grunn: "Bytt ut navnene med verdiene.", operasjon: navn.map(n => `${n} er ${repr(minne.get(n) as Verdi)}`).join(", "),
      resultat: bare && node.slag === "verdi" ? node.verdi : undefined });
  }
  for (;;) {
    const mal = neste(node);
    if (!mal) break;
    const grunnlag = { bits: skriv(node, mal), operasjon: klartekst(mal) };
    try {
      if (mal.slag === "navn") throw new PythonFeil("NameError", `name '${mal.navn}' is not defined`, `Navnet ${mal.navn} har ikke fått en verdi.`);
      const resultat = utfor(mal);
      steg.push({ ...grunnlag, grunn: begrunn(node, mal), resultat });
      node = utenPar(bytt(node, mal, minne, somNode(resultat)));
    } catch (e) {
      if (!(e instanceof PythonFeil)) throw e;
      steg.push({ ...grunnlag, grunn: "Her stopper Python.", feil: e.feil });
      return { steg, feil: e.feil };
    }
  }
  return { steg, svar: (node as Extract<Node, { slag: "verdi" }>).verdi };
}

/** Riktig kryss i en oppgave der hvert uttrykk har én verdi, én type eller gir feil. */
export function fasit(uttrykk: string, svar: "verdi" | "type"): string {
  const { svar: verdi } = regnUt(uttrykk);
  return verdi ? (svar === "type" ? verdi.type : repr(verdi)) : "Error";
}

function utfor(node: Node): Verdi {
  const verdi = (n: Node) => (n as Extract<Node, { slag: "verdi" }>).verdi;
  if (node.slag === "bin") return regn(node.op, verdi(node.v), verdi(node.h));
  if (node.slag === "kall") return kall(node.navn, node.args.map(verdi));
  if (node.slag === "minus") {
    const v = verdi(node.arg);
    if (v.type === "bool") return int(-somInt(v));
    throw new PythonFeil("TypeError", `bad operand type for unary -: '${v.type}'`, `Minustegn foran ${TYPE_TEKST[v.type]} er ikke lov.`);
  }
  throw new Error("Ingen operasjon å utføre.");
}

// ---------- Programmer ----------

type Setning =
  | { slag: "tilordning"; linje: number; navn: string; uttrykk: Node; op?: string }
  | { slag: "print"; linje: number; args: Node[] }
  | { slag: "uttrykk"; linje: number; uttrykk: Node };

export type MinneRad = { navn: string; verdi: Verdi; endret: boolean; gammel?: Verdi };
export type ProgramSteg = {
  linje: number;
  slag: Setning["slag"];
  navn?: string;
  utregninger: Utregning[];
  minne: MinneRad[];
  /** Alt som er skrevet ut til og med dette steget. */
  utskrift: string[];
  skrev: boolean;
  feil?: Feil;
};
export type Kjoring = { steg: ProgramSteg[]; utskrift: string[]; feil?: Feil & { linje: number } };

function lesSetning(kilde: string, linje: number): Setning | null {
  const t = tokens(kilde).filter(x => x.slag !== "mellomrom" && x.slag !== "kommentar");
  if (t.length === 0) return null;
  const likhet = t.findIndex(x => /^(=|\+=|-=|\*=|\/=|\/\/=|%=|\*\*=)$/.test(x.tekst));
  if (likhet >= 0 && t[0].tekst !== "print") {
    if (likhet !== 1 || t[0].slag !== "navn" || t[0].tekst === "True" || t[0].tekst === "False") {
      throw syntaksfeil("Til venstre for = må det stå et variabelnavn.");
    }
    const tegn = t[1].tekst;
    const hoyre = lesUttrykk(kilde.replace(/#.*$/, "").slice(kilde.indexOf(tegn) + tegn.length));
    if (tegn === "=") return { slag: "tilordning", linje, navn: t[0].tekst, uttrykk: hoyre };
    const op = tegn.slice(0, -1) as BinOp;
    return { slag: "tilordning", linje, navn: t[0].tekst, op: tegn,
      uttrykk: { slag: "bin", op, v: { slag: "navn", navn: t[0].tekst }, h: hoyre.slag === "bin" ? { slag: "par", indre: hoyre } : hoyre } };
  }
  if (t[0].tekst === "print" && t[1]?.tekst === "(") {
    const parser = new Parser(kilde.slice(kilde.indexOf("(")));
    const args = parser.argumenter();
    if (!parser.ferdig()) throw syntaksfeil("Det står noe etter parentesen til print.");
    return { slag: "print", linje, args };
  }
  return { slag: "uttrykk", linje, uttrykk: lesUttrykk(kilde) };
}

/** Kjører et program linje for linje. En syntaksfeil oppdages før noe kjøres, slik som i Python. */
export function kjorProgram(kilde: string): Kjoring {
  const setninger: Setning[] = [];
  for (const [i, linje] of kilde.split("\n").entries()) {
    try {
      const setning = lesSetning(linje, i + 1);
      if (setning) setninger.push(setning);
    } catch (e) {
      if (!(e instanceof PythonFeil)) throw e;
      return { steg: [], utskrift: [], feil: { ...e.feil, linje: i + 1 } };
    }
  }
  const minne = new Map<string, Verdi>();
  const steg: ProgramSteg[] = [];
  let utskrift: string[] = [];
  for (const setning of setninger) {
    const uttrykk = setning.slag === "print" ? setning.args : [setning.uttrykk];
    const utregninger: Utregning[] = [];
    for (const u of uttrykk) {
      utregninger.push(regnUt(u, minne));
      if (utregninger.at(-1)?.feil) break;
    }
    const feil = utregninger.at(-1)?.feil;
    const navn = setning.slag === "tilordning" ? setning.navn : undefined;
    const gammel = navn ? minne.get(navn) : undefined;
    if (!feil && navn) minne.set(navn, utregninger[0].svar as Verdi);
    if (!feil && setning.slag === "print") utskrift = [...utskrift, utregninger.map(u => tekst(u.svar as Verdi)).join(" ")];
    steg.push({
      linje: setning.linje, slag: setning.slag, navn, utregninger, utskrift, skrev: !feil && setning.slag === "print", feil,
      minne: [...minne].map(([n, verdi]) => ({ navn: n, verdi, endret: !feil && n === navn, gammel: !feil && n === navn ? gammel : undefined })),
    });
    if (feil) return { steg, utskrift, feil: { ...feil, linje: setning.linje } };
  }
  return { steg, utskrift };
}
