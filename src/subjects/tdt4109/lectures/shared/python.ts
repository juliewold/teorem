// En liten Python-tolk for undervisningen i TDT4109. Den regner ut uttrykk ett steg om gangen, i samme rekkefølge som
// Python, slik at figurene viser det Python faktisk gjør. Utskrift, typer og feil i forelesningen kommer herfra og
// skrives ikke for hånd. tests/tdt4109-python.test.mjs sammenligner svarene med ekte Python.
//
// Støtter tall, tekst, sannhetsverdier, operatorer, tilordning, print, input, f-strenger, if, egne funksjoner og et utvalg
// ferdige funksjoner. Alt annet gir en tydelig feil i stedet for et svar som kan være galt.

export type TypeNavn = "int" | "float" | "str" | "bool" | "NoneType";
export type Verdi =
  | { type: "int"; v: bigint }
  | { type: "float"; v: number }
  | { type: "str"; v: string }
  | { type: "bool"; v: boolean }
  | { type: "NoneType"; v: null }
  | { type: "type"; v: TypeNavn };

// «Vises ikke» er ingen Python-feil. Den brukes når Python gir et svar tolken bevisst ikke dekker.
export type FeilNavn = "SyntaxError" | "IndentationError" | "NameError" | "UnboundLocalError" | "IndexError" | "TypeError" | "ValueError" | "ZeroDivisionError" | "Vises ikke";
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
    case "NoneType": return "None";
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
  int: "et heltall", float: "et flyttall", str: "tekst", bool: "en sannhetsverdi", type: "en type", NoneType: "None",
};
export const INGEN: Verdi = { type: "NoneType", v: null };

/** Det Python regner som sant i en betingelse. Bare 0, tom tekst, None og False er usant. */
export const erSann = (v: Verdi): boolean =>
  v.type === "NoneType" ? false : v.type === "type" ? true : v.type === "str" ? v.v !== "" : somFloat(v) !== 0;

// ---------- Tokens ----------

export type Token = { slag: "tall" | "tekst" | "navn" | "op" | "kommentar" | "mellomrom" | "ukjent"; tekst: string };
const MONSTRE: [Token["slag"], RegExp][] = [
  ["mellomrom", /^\s+/],
  ["kommentar", /^#.*/],
  ["tall", /^(?:\d[\d_]*\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/],
  ["tekst", /^(?:""".*?"""|[fF]?'(?:\\.|[^'\\])*'|[fF]?"(?:\\.|[^"\\])*")/],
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

type BinOp = "+" | "-" | "*" | "/" | "//" | "%" | "**" | "==" | "!=" | "<" | "<=" | ">" | ">=" | "in" | "not in";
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
  | { slag: "metode"; obj: Node; navn: string; args: Node[] }
  | { slag: "kall"; navn: string; args: Node[] };

/** Delene av en node, i den rekkefølgen Python regner dem ut. */
function barn(node: Node): Node[] {
  switch (node.slag) {
    case "verdi": case "navn": return [];
    case "par": return [node.indre];
    case "minus": case "ikke": return [node.arg];
    case "logisk": case "bin": return [node.v, node.h];
    case "kjede": return node.ledd;
    case "valg": return [node.betingelse, node.ja, node.nei];
    case "fstreng": return node.uttrykk;
    case "indeks": return [node.obj, node.i];
    case "metode": return [node.obj, ...node.args];
    case "kall": return node.args;
  }
}

const NIVA: Record<BinOp, number> = {
  in: 1, "not in": 1, "==": 1, "!=": 1, "<": 1, "<=": 1, ">": 1, ">=": 1, "+": 2, "-": 2, "*": 3, "/": 3, "//": 3, "%": 3, "**": 5,
};
const FUNKSJONER = new Set(["int", "float", "str", "bool", "type", "round", "abs", "len", "min", "max", "ord", "chr"]);
const METODER = new Set(["lower", "upper", "strip", "startswith", "endswith", "isdigit", "isalpha", "count"]);
const RESERVERT = new Set(["and", "or", "not", "if", "elif", "else", "def", "return", "in", "is", "import", "from", "pass", "for", "while", "class"]);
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
    const node = this.uttrykk();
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

  uttrykk(): Node {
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
    if (t === "is") throw new PythonFeil("Vises ikke", "is", "is sammenligner objekter, ikke verdier, og er ikke tatt med her.");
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
        const i = this.uttrykk();
        if (this.se() === ":") throw new PythonFeil("Vises ikke", "slicing", "Slicing kommer i en senere forelesning.");
        this.ta("]");
        node = { slag: "indeks", obj: node, i };
      } else if (this.se() === ".") {
        this.ta();
        const navn = this.ta().tekst;
        if (node.slag === "navn" && node.navn === "math") {
          node = this.se() === "(" ? { slag: "kall", navn: `math.${navn}`, args: this.argumenter() } : { slag: "navn", navn: `math.${navn}` };
        } else node = { slag: "metode", obj: node, navn, args: this.argumenter() };
      } else return node;
    }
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
      const n = token.tekst.startsWith('"""') ? 3 : 1;
      return { slag: "verdi", kilde: token.tekst, verdi: { type: "str", v: avkod(token.tekst.slice(n, -n)) } };
    }
    if (token.slag === "navn") {
      if (token.tekst === "True" || token.tekst === "False") return { slag: "verdi", verdi: bool(token.tekst === "True") };
      if (token.tekst === "None") return { slag: "verdi", verdi: INGEN };
      if (RESERVERT.has(token.tekst)) throw syntaksfeil(`${token.tekst} kan ikke stå her.`);
      if (this.se() === "(") return { slag: "kall", navn: token.tekst, args: this.argumenter() };
      return { slag: "navn", navn: token.tekst };
    }
    if (token.tekst === "(") {
      const indre = this.uttrykk();
      this.ta(")");
      return forenkle({ slag: "par", indre });
    }
    if (token.tekst === "'" || token.tekst === '"') throw syntaksfeil("Teksten mangler et anførselstegn i slutten.");
    throw syntaksfeil(`${token.tekst} kan ikke stå her.`);
  }
}

const avkod = (t: string) => t.replace(/\\(.)/g, (hele, c: string) => ({ n: "\n", t: "\t", "\\": "\\", "'": "'", '"': '"' })[c] ?? hele);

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

export function lesUttrykk(kilde: string): Node {
  if (!kilde.trim()) throw syntaksfeil("Skriv et uttrykk.");
  return new Parser(kilde).alt();
}

// ---------- Utregning av én operasjon ----------

function regn(op: BinOp, a: Verdi, b: Verdi): Verdi {
  if (op === "in" || op === "not in") {
    if (b.type !== "str") throw new PythonFeil("TypeError", `argument of type '${b.type}' is not iterable`, `${op} leter i en tekst eller en samling, ikke i ${TYPE_TEKST[b.type]}.`);
    if (a.type !== "str") throw new PythonFeil("TypeError", `'in <string>' requires string as left operand, not ${a.type}`, "Bare tekst kan finnes inne i en tekst.");
    return bool(b.v.includes(a.v) === (op === "in"));
  }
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

function formater(verdi: Verdi, spek: string): string {
  if (!spek) return tekst(verdi);
  const m = /^(?:(.)?([<>^]))?([+])?(0)?(\d+)?([,_])?(?:\.(\d+))?([dfes%])?$/u.exec(spek);
  if (!m) throw new PythonFeil("ValueError", `Invalid format specifier '${spek}'`, `Formatkoden ${spek} er ikke gyldig.`);
  const [, fyll, justering, pluss, null0, bredde, skille, desimaler, kode] = m;
  let ut: string;
  if (verdi.type === "str" || verdi.type === "NoneType" || verdi.type === "type") {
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

function metode(obj: Verdi, navn: string, args: Verdi[]): Verdi {
  if (obj.type !== "str") throw new PythonFeil("Vises ikke", navn, `.${navn}() er bare tatt med for tekst.`);
  if (!METODER.has(navn)) throw new PythonFeil("Vises ikke", navn, `Metoden ${navn} er ikke tatt med her.`);
  const arg = args[0]?.type === "str" ? args[0].v : "";
  switch (navn) {
    case "lower": return { type: "str", v: obj.v.toLowerCase() };
    case "upper": return { type: "str", v: obj.v.toUpperCase() };
    case "strip": return { type: "str", v: obj.v.trim() };
    case "startswith": return bool(obj.v.startsWith(arg));
    case "endswith": return bool(obj.v.endsWith(arg));
    case "isdigit": return bool(/^\d+$/.test(obj.v));
    case "isalpha": return bool(/^\p{L}+$/u.test(obj.v));
    default: return int(BigInt(arg ? obj.v.split(arg).length - 1 : obj.v.length + 1));
  }
}

function indekser(obj: Verdi, i: Verdi): Verdi {
  if (obj.type !== "str") throw new PythonFeil("TypeError", `'${obj.type}' object is not subscriptable`, `${TYPE_TEKST[obj.type]} har ingen plasser å hente fra.`);
  if (i.type !== "int" && i.type !== "bool") throw new PythonFeil("TypeError", `string indices must be integers, not '${i.type}'`, "Plassnummeret må være et heltall.");
  const n = Number(somInt(i));
  const tegn = obj.v[n < 0 ? n + obj.v.length : n];
  if (tegn === undefined) throw new PythonFeil("IndexError", "string index out of range", `Teksten har ${obj.v.length} tegn, så plass ${n} finnes ikke.`);
  return { type: "str", v: tegn };
}

const MATH_VERDIER: Record<string, number> = { "math.pi": Math.PI, "math.e": Math.E };

function mathKall(navn: string, args: Verdi[]): Verdi {
  const [a] = args;
  if (args.length !== 1 || !erTall(a)) throw new PythonFeil("TypeError", "must be real number", `${navn}() trenger ett tall.`);
  const x = somFloat(a);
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

function kall(navn: string, args: Verdi[]): Verdi {
  if (!FUNKSJONER.has(navn)) throw new PythonFeil("NameError", `name '${navn}' is not defined`, `Python kjenner ikke navnet ${navn}.`);
  if (navn === "min" || navn === "max") {
    if (args.length < 2) throw new PythonFeil("TypeError", `${navn} expected more arguments`, `${navn}() trenger minst to verdier når du ikke gir en liste.`);
    return args.reduce((best, ny) => ((sammenlign(navn === "min" ? "<" : ">", ny, best).v) ? ny : best));
  }
  const maks = navn === "round" ? 2 : 1;
  if (args.length < 1 || args.length > maks) {
    throw new PythonFeil("TypeError", `${navn}() got ${args.length} arguments`, `${navn}() skal ha ${maks === 1 ? "én verdi" : "én eller to verdier"} i parentesen.`);
  }
  const [a] = args;
  switch (navn) {
    case "type": return { type: "type", v: a.type as TypeNavn };
    case "str": return { type: "str", v: tekst(a) };
    case "bool": return bool(erSann(a));
    case "len":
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
      if (!erTall(a)) throw new PythonFeil("TypeError", `bad operand type for ${navn}(): '${a.type}'`, `${navn}() trenger et tall.`);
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
    case "verdi": return node;
    case "navn": return typeof mal === "function" ? somNode(mal(node.navn) as Verdi) : node;
    case "par": return forenkle({ ...node, indre: b(node.indre) });
    case "minus": return forenkle({ ...node, arg: b(node.arg) });
    case "ikke": return { ...node, arg: b(node.arg) };
    case "logisk": return { ...node, v: b(node.v), h: b(node.h) };
    case "kjede": return { ...node, ledd: node.ledd.map(b) };
    case "valg": return { ...node, ja: b(node.ja), betingelse: b(node.betingelse), nei: b(node.nei) };
    case "fstreng": return { ...node, uttrykk: node.uttrykk.map(u => utenPar(b(u))) };
    case "indeks": return { ...node, obj: b(node.obj), i: utenPar(b(node.i)) };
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

function skriv(node: Node, mal: Node | null, aktiv = false): Bit[] {
  const pa = aktiv || node === mal;
  const ord = (t: string): Bit => ({ tekst: t, aktiv: pa });
  const liste = (args: Node[]) => args.flatMap((a, i) => [...(i ? [ord(", ")] : []), ...skriv(a, mal, pa)]);
  switch (node.slag) {
    case "verdi": {
      const bit: Bit = { tekst: node.kilde ?? repr(node.verdi), aktiv: pa, type: node.verdi.type };
      return node.par ? [ord("("), bit, ord(")")] : [bit];
    }
    case "navn": return [{ ...ord(node.navn), navn: true }];
    case "ikke": return [ord("not "), ...skriv(node.arg, mal, pa)];
    case "logisk": return [...skriv(node.v, mal, pa), ord(` ${node.op} `), ...skriv(node.h, mal, pa)];
    case "kjede": return node.ledd.flatMap((l, i) => [...(i ? [ord(` ${node.ops[i - 1]} `)] : []), ...skriv(l, mal, pa)]);
    case "valg": return [...skriv(node.ja, mal, pa), ord(" if "), ...skriv(node.betingelse, mal, pa), ord(" else "), ...skriv(node.nei, mal, pa)];
    case "indeks": return [...skriv(node.obj, mal, pa), ord("["), ...skriv(node.i, mal, pa), ord("]")];
    case "metode": return [...skriv(node.obj, mal, pa), ord(`.${node.navn}(`), ...liste(node.args), ord(")")];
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
    case "kall": return [ord(`${node.navn}(`), ...liste(node.args), ord(")")];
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
  if (op === "in" || op === "not in") return "in spør om teksten til venstre finnes i teksten til høyre.";
  if (NIVA[op] === 1) {
    if (typer[0] === "str" && typer[1] === "str" && op !== "==" && op !== "!=") return "Tekst sammenlignes tegn for tegn.";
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
  if (navn === "len") return "len() teller tegnene.";
  if (navn === "min") return "min() gir den minste verdien.";
  if (navn === "max") return "max() gir den største verdien.";
  if (navn === "math.sqrt") return "Kvadratroten er alltid float.";
  if (navn === "input") return "input() gir teksten brukeren skriver.";
  return `${navn}() gir en ny verdi.`;
}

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
  if (mal.slag === "fstreng") return "Verdiene settes inn i teksten.";
  if (mal.slag === "indeks") return "Hent tegnet på denne plassen.";
  if (mal.slag === "metode") return `.${mal.navn}() gir en ny verdi.`;
  if (mal.slag === "kall") return far?.node.slag === "kall" ? "Innerste funksjon først." : kallGrunn(mal);
  if (!far) return mal.slag === "bin" ? sisteOperasjon(mal) : "Siste operasjon.";
  if (far.node.slag === "par") return "Parentesen først.";
  if (far.node.slag === "kall") return "Det som står i parentesen til funksjonen, regnes ut først.";
  if (far.node.slag === "logisk") return `Sammenligning går før ${far.node.op}.`;
  if (far.node.slag === "ikke") return "Sammenligning går før not.";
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
  moduler?: ReadonlySet<string>;
  /** Kaller en egen funksjon, input eller print. Gir undefined når navnet ikke er en av dem. */
  kall?: (navn: string, args: Verdi[]) => Verdi | undefined;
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

/** Regner ut et uttrykk og gir hvert steg. Syntaksfeil kastes, andre feil ligger i det siste steget. */
export function regnUt(kilde: string | Node, minne: Minne = new Map(), miljo: Miljo = {}): Utregning {
  let node = typeof kilde === "string" ? lesUttrykk(kilde) : kilde;
  node = utenPar(node);
  const steg: Steg[] = [];
  const slaOpp: Oppslag = navn => minne.get(navn) ?? (miljo.moduler?.has("math") && navn in MATH_VERDIER ? float(MATH_VERDIER[navn]) : undefined);
  const navn = [...new Set(navnI(node))];
  // Verdiene til variablene settes inn i ett steg, så utregningen blir kort å følge.
  if (navn.length > 0 && navn.every(n => slaOpp(n))) {
    const bits = skriv(node, null).map(bit => ({ ...bit, aktiv: Boolean(bit.navn) }));
    const bare = node.slag === "navn";
    node = utenPar(bytt(node, slaOpp));
    steg.push({ bits, grunn: "Bytt ut navnene med verdiene.", operasjon: navn.map(n => `${n} er ${repr(slaOpp(n) as Verdi)}`).join(", "),
      resultat: bare && node.slag === "verdi" ? node.verdi : undefined });
  }
  for (;;) {
    const mal = neste(node);
    if (!mal) break;
    const grunnlag = { bits: skriv(node, mal), operasjon: klartekst(mal) };
    try {
      const kjent = mal.slag === "navn" ? slaOpp(mal.navn) : undefined;
      if (mal.slag === "navn" && !kjent) throw new PythonFeil("NameError", `name '${mal.navn}' is not defined`, `Navnet ${mal.navn} har ikke fått en verdi.`);
      const resultat = kjent ?? utfor(mal, miljo);
      steg.push({ ...grunnlag, grunn: kjent ? "Bytt ut navnet med verdien." : begrunn(node, mal), resultat });
      node = utenPar(bytt(node, mal, somNode(resultat)));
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
    return verdi ? (svar === "type" ? verdi.type : repr(verdi)) : "Error";
  } catch (e) {
    if (e instanceof PythonFeil) return "Error";
    throw e;
  }
}

function utfor(node: Node, miljo: Miljo): Verdi {
  const verdi = (n: Node) => (n as Extract<Node, { slag: "verdi" }>).verdi;
  if (node.slag === "bin") return regn(node.op, verdi(node.v), verdi(node.h));
  if (node.slag === "kall") {
    const args = node.args.map(verdi);
    const egen = miljo.kall?.(node.navn, args);
    if (egen) return egen;
    if (!node.navn.startsWith("math.")) return kall(node.navn, args);
    if (!miljo.moduler?.has("math")) throw new PythonFeil("NameError", "name 'math' is not defined", "Modulen math må importeres først.");
    return mathKall(node.navn, args);
  }
  if (node.slag === "logisk") return erSann(verdi(node.v)) === (node.op === "or") ? verdi(node.v) : verdi(node.h);
  if (node.slag === "ikke") return bool(!erSann(verdi(node.arg)));
  if (node.slag === "kjede") return bool(node.ops.every((_, i) => holder(node, i)));
  if (node.slag === "valg") {
    const gren = regnUt(erSann(verdi(node.betingelse)) ? node.ja : node.nei, new Map(), miljo);
    if (!gren.svar) throw new PythonFeil((gren.feil as Feil).navn, (gren.feil as Feil).melding, (gren.feil as Feil).forklaring);
    return gren.svar;
  }
  if (node.slag === "indeks") return indekser(verdi(node.obj), verdi(node.i));
  if (node.slag === "metode") return metode(verdi(node.obj), node.navn, node.args.map(verdi));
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

type Setning =
  | { slag: "tilordning"; linje: number; navn: string; uttrykk: Node; op?: string }
  | { slag: "print"; linje: number; args: Node[]; sep?: Node; end?: Node }
  | { slag: "uttrykk"; linje: number; uttrykk: Node }
  | { slag: "hvis"; linje: number; grener: { linje: number; ord: string; betingelse?: Node; kropp: Setning[] }[] }
  | { slag: "def"; linje: number; navn: string; param: string[]; kropp: Setning[] }
  | { slag: "retur"; linje: number; uttrykk?: Node }
  | { slag: "import"; linje: number; modul: string; navn?: string[] }
  | { slag: "pass"; linje: number };

export type MinneRad = { navn: string; verdi: Verdi; endret: boolean; gammel?: Verdi };
export type ProgramSteg = {
  linje: number;
  slag: "tilordning" | "print" | "uttrykk" | "betingelse" | "def" | "kall" | "retur" | "import";
  /** Variabelen som får en verdi, eller funksjonen som defineres, kalles eller returnerer. */
  navn?: string;
  /** Funksjonen steget skjer i. Mangler i hovedprogrammet. */
  ramme?: string;
  dybde: number;
  utregninger: Utregning[];
  /** Variablene der steget skjer. Inne i en funksjon er det bare de lokale. */
  minne: MinneRad[];
  args?: Verdi[];
  svar?: Verdi;
  /** Linjen Python går til etter en betingelse. Mangler når ingenting er igjen å gå til. */
  videre?: number;
  /** Alt som er skrevet ut til og med dette steget. Det brukeren skriver, står mellom INN og UT. */
  utskrift: string[];
  /** Det steget selv skrev ut, uten linjeskiftet til slutt. */
  skrevet?: string;
  feil?: Feil;
};
export type Kjoring = { steg: ProgramSteg[]; utskrift: string[]; raa: string; feil?: Feil & { linje: number } };

/** Merker rundt det brukeren skriver i utskriften. */
export const INN = "\u0002";
export const UT = "\u0003";

type Linje = { nr: number; innrykk: number; kilde: string };
class Lesefeil extends Error {
  readonly feil: Feil & { linje: number };
  constructor(feil: Feil, linje: number) {
    super(feil.melding);
    this.feil = { ...feil, linje };
  }
}
const innrykksfeil = (melding: string, forklaring: string, linje: number) => new Lesefeil({ navn: "IndentationError", melding, forklaring }, linje);

/** Leser et program til setninger. Innrykket bestemmer hvilke linjer som hører til en blokk. */
class Programleser {
  private i = 0;
  private readonly linjer: Linje[];
  constructor(kilde: string) {
    this.linjer = kilde.split("\n").map((l, i) => ({ nr: i + 1, innrykk: l.length - l.trimStart().length, kilde: l.trim() }))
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
      if (ord === "def") {
        const m = /^def\s+([\p{L}_][\p{L}\p{N}_]*)\s*\(([^)]*)\)\s*(.*)$/u.exec(l.kilde);
        if (!m) throw syntaksfeil("Etter def må det stå et navn og en parentes.");
        const param = m[2].split(",").map(p => p.trim()).filter(Boolean);
        return { slag: "def", linje: l.nr, navn: m[1], param, kropp: this.kropp(l, m[3], "function definition") };
      }
      this.i++;
      return lesSetning(l.kilde, l.nr);
    } catch (e) {
      throw e instanceof PythonFeil ? new Lesefeil(e.feil, l.nr) : e;
    }
  }

  private gren(l: Linje, ord: string) {
    const rest = l.kilde.slice(ord.length);
    // Kolonet som avslutter betingelsen, er det første utenfor tekst og parenteser.
    let dybde = 0;
    let pos = 0;
    let kolon = -1;
    for (const t of tokens(rest)) {
      if ("([{".includes(t.tekst)) dybde++;
      if (")]}".includes(t.tekst)) dybde--;
      if (t.tekst === ":" && dybde === 0 && kolon < 0) kolon = pos;
      pos += t.tekst.length;
    }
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

function lesSetning(kilde: string, linje: number): Setning {
  const t = tokens(kilde).filter(x => x.slag !== "mellomrom" && x.slag !== "kommentar");
  const forst = t[0].tekst;
  if (forst === "pass") return { slag: "pass", linje };
  if (forst === "return") return { slag: "retur", linje, uttrykk: t.length > 1 ? lesUttrykk(kilde.slice(6)) : undefined };
  if (forst === "import" || forst === "from") {
    const m = /^(?:import (\w+)|from (\w+) import ([\w, ]+))$/.exec(kilde.replace(/\s*#.*$/, ""));
    if (!m) throw new PythonFeil("Vises ikke", "import", "Denne formen for import er ikke tatt med her.");
    return { slag: "import", linje, modul: m[1] ?? m[2], navn: m[3]?.split(",").map(n => n.trim()) };
  }
  const likhet = t.findIndex(x => /^(=|\+=|-=|\*=|\/=|\/\/=|%=|\*\*=)$/.test(x.tekst));
  if (likhet >= 0 && forst !== "print") {
    if (likhet !== 1 || t[0].slag !== "navn" || forst === "True" || forst === "False") {
      throw syntaksfeil("Til venstre for = må det stå et variabelnavn.");
    }
    const tegn = t[1].tekst;
    const hoyre = lesUttrykk(kilde.slice(kilde.indexOf(tegn) + tegn.length));
    if (tegn === "=") return { slag: "tilordning", linje, navn: forst, uttrykk: hoyre };
    const op = tegn.slice(0, -1) as BinOp;
    return { slag: "tilordning", linje, navn: forst, op: tegn,
      uttrykk: { slag: "bin", op, v: { slag: "navn", navn: forst }, h: hoyre.slag === "bin" ? { slag: "par", indre: hoyre } : hoyre } };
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
type Ramme = { navn?: string; dybde: number; minne: Map<string, Verdi>; lokale: Set<string> };

const tildelte = (kropp: Setning[]): string[] => kropp.flatMap(s =>
  s.slag === "tilordning" ? [s.navn] : s.slag === "hvis" ? s.grener.flatMap(g => tildelte(g.kropp)) : []);

class Kjorer {
  readonly steg: ProgramSteg[] = [];
  raa = "";
  private readonly globale: Ramme = { dybde: 0, minne: new Map(), lokale: new Set() };
  private readonly funksjoner = new Map<string, Funksjon>();
  private readonly moduler = new Set<string>();
  private readonly alias = new Map<string, string>();
  private readonly svar: string[];
  constructor(svar: string[]) {
    this.svar = [...svar];
  }

  start(program: Setning[]) {
    this.blokk(program, this.globale, undefined);
  }

  linjer(): string[] {
    const l = this.raa.split("\n");
    if (l.at(-1) === "") l.pop();
    return l;
  }

  private logg(ramme: Ramme, steg: Partial<ProgramSteg> & Pick<ProgramSteg, "linje" | "slag">, endret?: string[], gammel?: Verdi) {
    this.steg.push({
      ramme: ramme.navn, dybde: ramme.dybde, utregninger: [], utskrift: this.linjer(), ...steg,
      minne: [...ramme.minne].map(([navn, verdi]) => ({ navn, verdi, endret: Boolean(endret?.includes(navn)), gammel: endret?.includes(navn) ? gammel : undefined })),
    });
  }

  /** Regner ut et uttrykk der linjen står. En feil logges med linjen den skjedde på, og stopper programmet. */
  private regn(uttrykk: Node, ramme: Ramme, linje: number, slag: ProgramSteg["slag"], tidligere: Utregning[] = []): Utregning {
    const minne = ramme === this.globale ? ramme.minne
      : new Map([...[...this.globale.minne].filter(([n]) => !ramme.lokale.has(n)), ...ramme.minne]);
    const u = regnUt(uttrykk, minne, { moduler: this.moduler, kall: (navn, args) => this.kall(navn, args, ramme, linje) });
    if (!u.feil) return u;
    const lokal = u.feil.navn === "NameError" && [...ramme.lokale].find(n => (u.feil as Feil).melding === `name '${n}' is not defined`);
    const feil: Feil = lokal ? { navn: "UnboundLocalError", melding: `cannot access local variable '${lokal}' where it is not associated with a value`,
      forklaring: `${lokal} er en lokal variabel i funksjonen, og den har ikke fått en verdi ennå.` } : u.feil;
    this.logg(ramme, { linje, slag, utregninger: [...tidligere, u], feil });
    throw new Stopp({ ...feil, linje });
  }

  private kall(navn: string, args: Verdi[], ramme: Ramme, linje: number): Verdi | undefined {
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
    if (modul) return mathKall(modul, args);
    const f = this.funksjoner.get(navn);
    if (!f) return undefined;
    if (args.length !== f.param.length) {
      const mangler = f.param.slice(args.length).map(p => `'${p}'`);
      throw new PythonFeil("TypeError", mangler.length ? `${navn}() missing ${mangler.length} required positional argument${mangler.length > 1 ? "s" : ""}: ${mangler.join(" and ")}`
        : `${navn}() takes ${f.param.length} positional argument${f.param.length === 1 ? "" : "s"} but ${args.length} ${args.length === 1 ? "was" : "were"} given`,
      `${navn} har ${f.param.length} ${f.param.length === 1 ? "parameter" : "parametre"}, men kallet gir ${args.length} ${args.length === 1 ? "argument" : "argumenter"}.`);
    }
    if (ramme.dybde > 100) throw new PythonFeil("Vises ikke", navn, "Funksjonen kaller seg selv for mange ganger.");
    this.logg(ramme, { linje, slag: "kall", navn, args });
    const ny: Ramme = { navn, dybde: ramme.dybde + 1, minne: new Map(f.param.map((p, i) => [p, args[i]])), lokale: new Set([...f.param, ...tildelte(f.kropp)]) };
    const retur = this.blokk(f.kropp, ny, undefined);
    if (!retur) this.logg(ny, { linje: siste(f.kropp), slag: "retur", navn, svar: INGEN });
    return retur ?? INGEN;
  }

  /** Kjører en blokk. Gir returverdien når blokken inneholder en return som ble kjørt. `etter` er linjen etter blokken. */
  private blokk(kropp: Setning[], ramme: Ramme, etter: number | undefined): Verdi | undefined {
    for (const [i, s] of kropp.entries()) {
      const videre = kropp[i + 1]?.linje ?? etter;
      switch (s.slag) {
        case "pass": break;
        case "import":
          if (s.modul !== "math") throw new Stopp({ navn: "Vises ikke", melding: s.modul, forklaring: `Modulen ${s.modul} er ikke tatt med her.`, linje: s.linje });
          if (s.navn) s.navn.forEach(n => (`math.${n}` in MATH_VERDIER ? ramme.minne.set(n, float(MATH_VERDIER[`math.${n}`])) : this.alias.set(n, `math.${n}`)));
          else this.moduler.add(s.modul);
          this.logg(ramme, { linje: s.linje, slag: "import", navn: s.modul });
          break;
        case "def":
          this.funksjoner.set(s.navn, s);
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
          return svar;
        }
        case "tilordning": {
          const u = this.regn(s.uttrykk, ramme, s.linje, "tilordning");
          const gammel = ramme.minne.get(s.navn);
          ramme.minne.set(s.navn, u.svar as Verdi);
          this.logg(ramme, { linje: s.linje, slag: "tilordning", navn: s.navn, utregninger: [u] }, [s.navn], gammel);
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

  private hvis(s: Extract<Setning, { slag: "hvis" }>, ramme: Ramme, etter: number | undefined): Verdi | undefined {
    for (const [i, gren] of s.grener.entries()) {
      if (!gren.betingelse) return this.blokk(gren.kropp, ramme, etter);
      const u = this.regn(gren.betingelse, ramme, gren.linje, "betingelse");
      const ja = erSann(u.svar as Verdi);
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

/** Kjører et program. `svar` er det brukeren skriver til hver input(). En syntaksfeil oppdages før noe kjøres, slik som i Python. */
export function kjorProgram(kilde: string, svar: string[] = []): Kjoring {
  let program: Setning[];
  try {
    program = new Programleser(kilde).alt();
  } catch (e) {
    if (!(e instanceof Lesefeil)) throw e;
    return { steg: [], utskrift: [], raa: "", feil: e.feil };
  }
  const kjorer = new Kjorer(svar);
  try {
    kjorer.start(program);
  } catch (e) {
    if (!(e instanceof Stopp)) throw e;
    return { steg: kjorer.steg, utskrift: kjorer.linjer(), raa: kjorer.raa, feil: e.feil };
  }
  return { steg: kjorer.steg, utskrift: kjorer.linjer(), raa: kjorer.raa };
}
