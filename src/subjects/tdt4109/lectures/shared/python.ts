// En liten Python-tolk for undervisningen i TDT4109. Den regner ut uttrykk ett steg om gangen, i samme rekkefølge som
// Python, slik at figurene viser det Python faktisk gjør. Utskrift, typer og feil i forelesningen kommer herfra og
// skrives ikke for hånd. tests/tdt4109-python.test.mjs sammenligner svarene med ekte Python.
//
// Støtter tall, tekst, sannhetsverdier, lister, tupler, operatorer, tilordning, print, input, f-strenger, if, løkker, egne
// funksjoner og et utvalg ferdige funksjoner og metoder. Alt annet gir en tydelig feil i stedet for et svar som kan være galt.

export type TypeNavn = "int" | "float" | "str" | "bool" | "NoneType" | "list" | "tuple" | "range";
export type Verdi =
  | { type: "int"; v: bigint }
  | { type: "float"; v: number }
  | { type: "str"; v: string }
  | { type: "bool"; v: boolean }
  | { type: "NoneType"; v: null }
  | { type: "type"; v: TypeNavn }
  | Liste
  | { type: "tuple"; v: Verdi[] }
  | { type: "range"; v: [fra: number, til: number, steg: number] }
  | { type: "enumerate"; v: Verdi[] };
/** En liste er det eneste her som kan endres. Alle navn som viser til den samme listen, deler det samme objektet. */
export type Liste = { type: "list"; v: Verdi[] };

// «Vises ikke» er ingen Python-feil. Den brukes når Python gir et svar tolken bevisst ikke dekker.
export type FeilNavn = "SyntaxError" | "IndentationError" | "NameError" | "UnboundLocalError" | "AttributeError" | "IndexError" | "TypeError" | "ValueError" | "ZeroDivisionError" | "Vises ikke";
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
    case "list": return `[${verdi.v.map(repr).join(", ")}]`;
    case "tuple": return verdi.v.length === 1 ? `(${repr(verdi.v[0])},)` : `(${verdi.v.map(repr).join(", ")})`;
    case "range": return `range(${verdi.v[2] === 1 ? verdi.v.slice(0, 2).join(", ") : verdi.v.join(", ")})`;
    case "enumerate": return "<enumerate object>";
  }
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
  if (verdi.type !== "list" && verdi.type !== "tuple") return verdi;
  const kopi: Verdi = { type: verdi.type, v: verdi.v.map(bilde) };
  nummer.set(kopi, objektnummer(verdi));
  return kopi;
}

const liste = (v: Verdi[]): Liste => ({ type: "list", v });
const erSekvens = (v: Verdi): v is Extract<Verdi, { type: "list" | "tuple" }> => v.type === "list" || v.type === "tuple";

/** Verdiene en løkke, list() eller sum() går gjennom. */
export function elementer(verdi: Verdi): Verdi[] {
  switch (verdi.type) {
    case "str": return [...verdi.v].map(v => ({ type: "str", v }));
    case "list": case "tuple": case "enumerate": return verdi.v;
    case "range": {
      const [fra, til, steg] = verdi.v;
      return Array.from({ length: Math.max(0, Math.ceil((til - fra) / steg)) }, (_, i) => int(BigInt(fra + i * steg)));
    }
    default: throw new PythonFeil("TypeError", `'${verdi.type}' object is not iterable`, `Python kan ikke gå gjennom ${TYPE_TEKST[verdi.type]}, for det er ikke en samling av verdier.`);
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
  list: "en liste", tuple: "et tuppel", range: "en range", enumerate: "en enumerate",
};
export const INGEN: Verdi = { type: "NoneType", v: null };

/** Det Python regner som sant i en betingelse. Bare 0, tom tekst, tomme samlinger, None og False er usant. */
export const erSann = (v: Verdi): boolean =>
  v.type === "NoneType" ? false : v.type === "type" || v.type === "enumerate" ? true : v.type === "str" ? v.v !== ""
    : v.type === "range" ? elementer(v).length > 0 : erSekvens(v) ? v.v.length > 0 : somFloat(v) !== 0;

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

type BinOp = "+" | "-" | "*" | "/" | "//" | "%" | "**" | "==" | "!=" | "<" | "<=" | ">" | ">=" | "in" | "not in" | "is" | "is not";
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
  | { slag: "samling"; type: "list" | "tuple"; ledd: Node[]; /** Et tuppel uten parentes, som i return a, b. */ bar?: boolean }
  | { slag: "bygg"; uttrykk: Node; navn: string[]; iter: Node; hvis?: Node; kilde: string }
  | { slag: "metode"; obj: Node; navn: string; args: Node[]; nokler: string[] }
  /** De siste argumentene kan ha navn, som i sorted(x, reverse=True). `nokler` er navnene på dem. */
  | { slag: "kall"; navn: string; args: Node[]; nokler: string[] };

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
    case "snitt": return [node.obj, ...node.deler.filter(d => d !== undefined)];
    case "samling": return node.ledd;
    // Resten av en list comprehension regnes ut én gang per verdi, og har sine egne navn.
    case "bygg": return [node.iter];
    case "metode": return [node.obj, ...node.args];
    case "kall": return node.args;
  }
}

const NIVA: Record<BinOp, number> = {
  in: 1, "not in": 1, is: 1, "is not": 1, "==": 1, "!=": 1, "<": 1, "<=": 1, ">": 1, ">=": 1, "+": 2, "-": 2, "*": 3, "/": 3, "//": 3, "%": 3, "**": 5,
};
const FUNKSJONER = new Set(["int", "float", "str", "bool", "type", "round", "abs", "len", "min", "max", "ord", "chr", "range", "list", "tuple", "sum", "sorted", "enumerate"]);
const TYPER = new Set(["int", "float", "str", "bool", "list", "tuple", "range"]);
const METODER = new Set(["lower", "upper", "strip", "startswith", "endswith", "isdigit", "isalpha", "count"]);
const LISTEMETODER = new Set(["append", "extend", "insert", "pop", "remove", "sort", "reverse", "index", "count", "copy", "clear"]);
const RESERVERT = new Set(["and", "or", "not", "if", "elif", "else", "def", "return", "in", "is", "import", "from", "pass", "for", "while", "class", "break", "continue", "global", "del"]);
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
        const deler: [Node?, Node?, Node?] = [];
        let kolon = 0;
        while (this.se() !== "]" && !this.ferdig()) {
          if (this.se() === ":" && kolon < 2) { this.ta(); kolon++; } else if (deler[kolon]) break; else deler[kolon] = this.uttrykk();
        }
        if (kolon === 0 && !deler[0] && this.se() === "]") throw syntaksfeil("Det må stå en indeks mellom hakeparentesene.");
        this.ta("]");
        node = kolon ? { slag: "snitt", obj: node, deler: [deler[0], deler[1], deler[2]], kolon } : { slag: "indeks", obj: node, i: deler[0] as Node };
      } else if (this.se() === ".") {
        this.ta();
        const navn = this.ta().tekst;
        if (node.slag === "navn" && node.navn === "math") {
          node = this.se() === "(" ? { slag: "kall", navn: `math.${navn}`, ...this.kallargumenter() } : { slag: "navn", navn: `math.${navn}` };
        } else node = { slag: "metode", obj: node, navn, ...this.kallargumenter() };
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
      if (this.se() === "(") return { slag: "kall", navn: token.tekst, ...this.kallargumenter() };
      return { slag: "navn", navn: token.tekst };
    }
    if (token.tekst === "[") return this.liste();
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

export function lesUttrykk(kilde: string, flere = false): Node {
  if (!kilde.trim()) throw syntaksfeil("Skriv et uttrykk.");
  return new Parser(kilde).alt(flere);
}

// ---------- Utregning av én operasjon ----------

function regn(op: BinOp, a: Verdi, b: Verdi): Verdi {
  if (op === "is" || op === "is not") return bool((a.type === b.type) === (op === "is"));
  if (op === "in" || op === "not in") {
    if (erSekvens(b) || b.type === "range") return bool(elementer(b).some(e => like(a, e)) === (op === "in"));
    if (b.type !== "str") throw new PythonFeil("TypeError", `argument of type '${b.type}' is not iterable`, `${op} leter i en tekst eller en samling, ikke i ${TYPE_TEKST[b.type]}.`);
    if (a.type !== "str") throw new PythonFeil("TypeError", `'in <string>' requires string as left operand, not ${a.type}`, "Bare tekst kan finnes inne i en tekst.");
    return bool(b.v.includes(a.v) === (op === "in"));
  }
  if (NIVA[op] === 1) return sammenlign(op, a, b);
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

function like(a: Verdi, b: Verdi): boolean {
  if (erTall(a) && erTall(b)) return somFloat(a) === somFloat(b);
  if (erSekvens(a) && a.type === b.type) return a.v.length === (b.v as Verdi[]).length && a.v.every((x, i) => like(x, (b.v as Verdi[])[i]));
  if (a.type === "range" || b.type === "range") throw new PythonFeil("Vises ikke", "range", "Sammenligning av range er ikke tatt med her.");
  return a.type === b.type && a.v === b.v;
}

function sammenlign(op: BinOp, a: Verdi, b: Verdi): Verdi {
  const tall = erTall(a) && erTall(b);
  if (op === "==" || op === "!=") return bool(like(a, b) === (op === "=="));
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
const plass = (i: number, lengde: number) => (i < 0 ? i + lengde : i);

function sorter(verdier: Verdi[], omvendt: boolean): Verdi[] {
  return [...verdier].sort((a, b) => {
    const [x, y] = omvendt ? [b, a] : [a, b];
    return sammenlign("<", x, y).v ? -1 : sammenlign("<", y, x).v ? 1 : 0;
  });
}

/** Tillater bare de navngitte argumentene funksjonen har. */
function navngitt(navn: string, args: Verdi[], nokler: string[], lov: string[]): { args: Verdi[]; valg: Map<string, Verdi> } {
  const ukjent = nokler.find(n => !lov.includes(n));
  if (ukjent === "key") throw new PythonFeil("Vises ikke", "key", "key trenger en funksjon som argument, og det kommer i forelesning 11.");
  if (ukjent) throw new PythonFeil("TypeError", `${navn}() got an unexpected keyword argument '${ukjent}'`, `${navn}() har ingen parameter som heter ${ukjent}.`);
  const forste = args.length - nokler.length;
  return { args: args.slice(0, forste), valg: new Map(nokler.map((n, i) => [n, args[forste + i]])) };
}

function listemetode(obj: Extract<Verdi, { type: "list" | "tuple" }>, navn: string, alle: Verdi[], nokler: string[]): Verdi {
  const { args, valg } = navngitt(navn, alle, nokler, navn === "sort" ? ["reverse"] : []);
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
    case "sort": krev(0); obj.v.splice(0, obj.v.length, ...sorter(obj.v, Boolean(valg.get("reverse") && erSann(valg.get("reverse") as Verdi)))); return INGEN;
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
  if (obj.type !== "str" || (LISTEMETODER.has(navn) && !METODER.has(navn) && navn !== "index")) {
    if (!METODER.has(navn) && !LISTEMETODER.has(navn)) throw new PythonFeil("Vises ikke", navn, `Metoden ${navn} er ikke tatt med her.`);
    throw new PythonFeil("AttributeError", `'${obj.type}' object has no attribute '${navn}'`,
      obj.type === "NoneType" ? `Verdien er None, og None har ingen metode som heter ${navn}.` : `${TYPE_TEKST[obj.type][0].toUpperCase()}${TYPE_TEKST[obj.type].slice(1)} har ingen metode som heter ${navn}.`);
  }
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

/** Plassene et utdrag dekker, i den rekkefølgen de hentes. Samme regler som i Python. */
function snittplasser(lengde: number, deler: (Verdi | undefined)[]): number[] {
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
  if (!erSekvens(obj)) throw new PythonFeil("TypeError", `'${obj.type}' object is not subscriptable`, `${TYPE_TEKST[obj.type]} har ingen plasser å hente fra.`);
  return { type: obj.type, v: snittplasser(obj.v.length, deler).map(i => obj.v[i]) };
}

function indekser(obj: Verdi, i: Verdi): Verdi {
  if (erSekvens(obj)) return obj.v[gyldigPlass(obj, i)];
  if (obj.type !== "str") throw new PythonFeil("TypeError", `'${obj.type}' object is not subscriptable`, `${TYPE_TEKST[obj.type]} har ingen plasser å hente fra.`);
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

/** Python 3.12 og nyere tar vare på avrundingsfeilen underveis når sum() legger sammen flyttall. */
function summer(verdier: Verdi[], start: Verdi): Verdi {
  if (!verdier.some(v => v.type === "float") || ![start, ...verdier].every(erTall)) return verdier.reduce((s, v) => regn("+", s, v), start);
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
  if ((navn === "list" || navn === "tuple") && args.length === 0) return { type: navn, v: [] };
  if (args.length !== 1 && !(navn === "sum" && args.length === 2)) throw antallFeil(navn, args.length);
  switch (navn) {
    case "list": return liste([...elementer(a)]);
    case "tuple": return { type: "tuple", v: [...elementer(a)] };
    case "sorted": return liste(sorter(elementer(a), Boolean(valg.get("reverse") && erSann(valg.get("reverse") as Verdi))));
    case "enumerate": return { type: "enumerate", v: elementer(a).map((v, i) => ({ type: "tuple", v: [int(BigInt(i)), v] })) };
    default: return summer(elementer(a), args[1] ?? int(0n));
  }
}

function kall(navn: string, alle: Verdi[], nokler: string[]): Verdi {
  if (!FUNKSJONER.has(navn)) throw new PythonFeil("NameError", `name '${navn}' is not defined`, `Python kjenner ikke navnet ${navn}.`);
  const { args, valg } = navngitt(navn, alle, nokler, navn === "sorted" ? ["reverse"] : []);
  if (["range", "list", "tuple", "sum", "sorted", "enumerate"].includes(navn)) return sekvensfunksjon(navn, args, valg);
  if (navn === "min" || navn === "max") {
    if (args.length === 0) throw antallFeil(navn, 0);
    const verdier = args.length === 1 ? elementer(args[0]) : args;
    if (verdier.length === 0) throw new PythonFeil("ValueError", `${navn}() iterable argument is empty`, `Det er ingen verdier, så ${navn}() har ikke noe å velge.`);
    return verdier.reduce((best, ny) => ((sammenlign(navn === "min" ? "<" : ">", ny, best).v) ? ny : best));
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
      if (erSekvens(a) || a.type === "range") return int(BigInt(elementer(a).length));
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
    case "snitt": return { ...node, obj: b(node.obj), deler: node.deler.map(d => d && utenPar(b(d))) as typeof node.deler };
    case "samling": return { ...node, ledd: node.ledd.map(l => utenPar(b(l))) };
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

/** En liste der alle verdiene er regnet ut, er ferdig. Den lages på nytt hver gang linjen kjøres. */
function samle(node: Node): Node {
  const s = (n: Node): Node => samle(n);
  switch (node.slag) {
    case "samling": {
      const ledd = node.ledd.map(s);
      return ledd.every(l => l.slag === "verdi") ? somNode({ type: node.type, v: ledd.map(l => ferdig(l) as Verdi) }) : { ...node, ledd };
    }
    case "verdi": case "navn": return node;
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
      const bit: Bit = { tekst: node.kilde ?? (node.verdi.type === "type" ? node.verdi.v : repr(node.verdi)), aktiv: pa, type: node.verdi.type };
      return node.par ? [ord("("), bit, ord(")")] : [bit];
    }
    case "navn": return [{ ...ord(node.navn), navn: true }];
    case "ikke": return [ord("not "), ...skriv(node.arg, mal, pa)];
    case "logisk": return [...skriv(node.v, mal, pa), ord(` ${node.op} `), ...skriv(node.h, mal, pa)];
    case "kjede": return node.ledd.flatMap((l, i) => [...(i ? [ord(` ${node.ops[i - 1]} `)] : []), ...skriv(l, mal, pa)]);
    case "valg": return [...skriv(node.ja, mal, pa), ord(" if "), ...skriv(node.betingelse, mal, pa), ord(" else "), ...skriv(node.nei, mal, pa)];
    case "indeks": return [...skriv(node.obj, mal, pa), ord("["), ...skriv(node.i, mal, pa), ord("]")];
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
    return typer[1] === "str" ? "in spør om teksten til venstre finnes i teksten til høyre." : `in spør om verdien finnes i ${typer[1] === "list" ? "listen" : "samlingen"}.`;
  }
  if (NIVA[op] === 1) {
    if (typer[0] === "str" && typer[1] === "str" && op !== "==" && op !== "!=") return "Tekst sammenlignes tegn for tegn.";
    return typer.includes("str") && typer[0] !== typer[1] ? "Tekst og tall er aldri like." : "En sammenligning gir alltid True eller False.";
  }
  if (typer.includes("list")) return op === "+" ? "+ skjøter listene til en ny liste." : "* gjentar innholdet i en ny liste.";
  if (typer.includes("tuple")) return op === "+" ? "+ skjøter tuplene til et nytt tuppel." : "* gjentar innholdet i et nytt tuppel.";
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
  if (navn === "len") return fra === "str" ? "len() teller tegnene." : "len() teller elementene.";
  if (navn === "range") return "range() lager en rekke av heltall.";
  if (navn === "list") return "list() lager en ny liste med de samme verdiene.";
  if (navn === "tuple") return "tuple() lager et tuppel med de samme verdiene.";
  if (navn === "sum") return "sum() legger sammen verdiene.";
  if (navn === "sorted") return "sorted() gir en ny, sortert liste.";
  if (navn === "min") return "min() gir den minste verdien.";
  if (navn === "max") return "max() gir den største verdien.";
  if (navn === "math.sqrt") return "Kvadratroten er alltid float.";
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
  if (mal.slag === "indeks") return ferdig(mal.obj)?.type === "str" ? "Hent tegnet på denne plassen." : "Hent verdien på denne plassen.";
  if (mal.slag === "snitt") return "Hent utdraget. Plassen etter kolonet er ikke med.";
  if (mal.slag === "bygg") return "Regn ut uttrykket én gang for hver verdi, og samle svarene i en ny liste.";
  if (mal.slag === "metode" && ferdig(mal.obj)?.type === "list" && METODEGRUNN[mal.navn]) return METODEGRUNN[mal.navn];
  if (mal.slag === "metode") return `.${mal.navn}() gir en ny verdi.`;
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
  moduler?: ReadonlySet<string>;
  /** Kaller en egen funksjon, input eller print. Gir undefined når navnet ikke er en av dem. */
  kall?: (navn: string, args: Verdi[], nokler: string[]) => Verdi | undefined;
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
  let node = typeof kilde === "string" ? lesUttrykk(kilde, true) : kilde;
  node = samle(utenPar(node));
  const steg: Steg[] = [];
  const slaOpp: Oppslag = navn => minne.get(navn) ?? (miljo.moduler?.has("math") && navn in MATH_VERDIER ? float(MATH_VERDIER[navn])
    : TYPER.has(navn) ? { type: "type", v: navn as TypeNavn } : undefined);
  const navn = [...new Set(navnI(node))];
  // Verdiene til variablene settes inn i ett steg, så utregningen blir kort å følge.
  if (navn.length > 0 && navn.every(n => slaOpp(n))) {
    const bits = skriv(node, null).map(bit => ({ ...bit, aktiv: Boolean(bit.navn) }));
    const bare = node.slag === "navn";
    node = samle(utenPar(bytt(node, slaOpp)));
    steg.push({ bits, grunn: "Bytt ut navnene med verdiene.", operasjon: navn.map(n => `${n} er ${repr(slaOpp(n) as Verdi)}`).join(", "),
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
    return verdi ? (svar === "type" ? verdi.type : repr(verdi)) : "Error";
  } catch (e) {
    if (e instanceof PythonFeil) return "Error";
    throw e;
  }
}

/** Pakker ut verdier til navn, som i a, b = verdi. */
function pakkUt(verdi: Verdi, antall: number): Verdi[] {
  if (!erSekvens(verdi) && verdi.type !== "str" && verdi.type !== "range") {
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
    const egen = miljo.kall?.(node.navn, args, node.nokler);
    if (egen) return egen;
    if (!node.navn.startsWith("math.")) return kall(node.navn, args, node.nokler);
    if (!miljo.moduler?.has("math")) throw new PythonFeil("NameError", "name 'math' is not defined", "Modulen math må importeres først.");
    return mathKall(node.navn, args);
  }
  if (node.slag === "logisk") return erSann(verdi(node.v)) === (node.op === "or") ? verdi(node.v) : verdi(node.h);
  if (node.slag === "ikke") return bool(!erSann(verdi(node.arg)));
  if (node.slag === "kjede") return bool(node.ops.every((_, i) => holder(node, i)));
  if (node.slag === "valg") {
    return delsvar(erSann(verdi(node.betingelse)) ? node.ja : node.nei, minne, miljo);
  }
  if (node.slag === "indeks") return indekser(verdi(node.obj), verdi(node.i));
  if (node.slag === "snitt") return utdrag(verdi(node.obj), node.deler.map(d => d && verdi(d)));
  if (node.slag === "bygg") {
    return liste(elementer(verdi(node.iter)).flatMap(v => {
      const inni = new Map([...minne, ...(node.navn.length === 1 ? [[node.navn[0], v] as const] : pakkUt(v, node.navn.length).map((x, i) => [node.navn[i], x] as const))]);
      return node.hvis && !erSann(delsvar(node.hvis, inni, miljo)) ? [] : [delsvar(node.uttrykk, inni, miljo)];
    }));
  }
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
  | { slag: "import"; linje: number; modul: string; navn?: string[] }
  | { slag: "pass"; linje: number };

export type MinneRad = { navn: string; verdi: Verdi; endret: boolean };
export type ProgramSteg = {
  linje: number;
  slag: "tilordning" | "print" | "uttrykk" | "betingelse" | "def" | "kall" | "retur" | "import" | "for" | "hopp" | "del";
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

/** En linje med en åpen parentes fortsetter på de neste linjene. */
function samleLinjer(linjer: Linje[]): Linje[] {
  const ut: Linje[] = [];
  for (let i = 0; i < linjer.length; i++) {
    let kilde = linjer[i].kilde;
    let j = i;
    while (dybde(kilde) > 0 && j + 1 < linjer.length) kilde += ` ${linjer[++j].kilde}`;
    // Blir parentesen aldri lukket, er det en feil på linjen den ble åpnet.
    const lukket = dybde(kilde) <= 0;
    ut.push(lukket ? { ...linjer[i], kilde } : linjer[i]);
    if (lukket) i = j;
  }
  return ut;
}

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
    this.linjer = samleLinjer(kilde.split("\n").map((l, i) => ({ nr: i + 1, innrykk: l.length - l.trimStart().length, kilde: l.trim() })))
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
        const param = m[2].split(",").map(p => p.trim()).filter(Boolean).map(p => {
          const [navn, standard] = p.split("=").map(x => x.trim());
          return { navn, standard: standard === undefined ? undefined : lesUttrykk(standard) };
        });
        if (param.some((p, i) => !p.standard && param[i - 1]?.standard)) throw syntaksfeil("Parametre med standardverdi må stå sist.", "parameter without a default follows parameter with a default");
        return { slag: "def", linje: l.nr, navn: m[1], param, kropp: this.kropp(l, m[3], "function definition") };
      }
      if (ord === "while") {
        const { betingelse, kropp } = this.gren(l, "while");
        return { slag: "while", linje: l.nr, betingelse: betingelse as Node, kropp };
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
  if (forst === "break" || forst === "continue") return { slag: "hopp", linje, ord: forst };
  if (forst === "global") return { slag: "global", linje, navn: t.slice(1).filter(x => x.slag === "navn").map(x => x.tekst) };
  if (forst === "del") return { slag: "del", linje, mal: somMal(lesUttrykk(kilde.slice(3))) };
  if (forst === "import" || forst === "from") {
    const m = /^(?:import (\w+)|from (\w+) import ([\w, ]+))$/.exec(kilde.replace(/\s*#.*$/, ""));
    if (!m) throw new PythonFeil("Vises ikke", "import", "Denne formen for import er ikke tatt med her.");
    return { slag: "import", linje, modul: m[1] ?? m[2], navn: m[3]?.split(",").map(n => n.trim()) };
  }
  const { pos, tekst: tegn } = finnUtenfor(kilde, x => /^(=|\+=|-=|\*=|\/=|\/\/=|%=|\*\*=)$/.test(x.tekst));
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
    case "hvis": return s.grener.flatMap(g => tildelte(g.kropp));
    default: return [];
  }
});
const globaleI = (kropp: Setning[]): string[] => kropp.flatMap(s => (s.slag === "global" ? s.navn : []));

const nyRamme = (del: Partial<Ramme> = {}): Ramme => ({ dybde: 0, minne: new Map(), lokale: new Set(), hentet: new Set(), forrige: new Map(), ...del });

/** Så mange steg kan et program ha. En løkke som aldri stopper, ville ellers låst siden. */
const MAKS_STEG = 5000;

class Kjorer {
  readonly steg: ProgramSteg[] = [];
  raa = "";
  private readonly globale = nyRamme();
  private readonly funksjoner = new Map<string, Funksjon & { verdier: Map<string, Verdi> }>();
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

  private logg(ramme: Ramme, steg: Partial<ProgramSteg> & Pick<ProgramSteg, "linje" | "slag">, endret?: string[]) {
    if (this.steg.length >= MAKS_STEG) throw new Stopp({ navn: "Vises ikke", melding: "løkke", forklaring: "Programmet stopper ikke av seg selv.", linje: steg.linje });
    const rader = [...ramme.minne, ...[...ramme.hentet].flatMap(n => (this.globale.minne.has(n) ? [[`${n} (global)`, this.globale.minne.get(n) as Verdi] as const] : []))];
    this.steg.push({
      ramme: ramme.navn, dybde: ramme.dybde, utskrift: this.linjer(), ...steg,
      utregninger: (steg.utregninger ?? []).map(u => (u.svar ? { ...u, svar: bilde(u.svar) } : u)),
      ...(steg.svar && { svar: bilde(steg.svar) }), ...(steg.args && { args: steg.args.map(bilde) }),
      minne: rader.map(([navn, verdi]) => {
        const for_ = ramme.forrige.get(navn);
        return { navn, verdi: bilde(verdi), endret: Boolean(endret?.includes(navn)) || (for_ !== undefined && for_ !== repr(verdi)) };
      }),
    });
    ramme.forrige = new Map(rader.map(([navn, verdi]) => [navn, repr(verdi)]));
  }

  private miljo(ramme: Ramme, linje: number): { minne: Minne; miljo: Miljo } {
    return {
      minne: ramme === this.globale ? ramme.minne : new Map([...[...this.globale.minne].filter(([n]) => !ramme.lokale.has(n)), ...ramme.minne]),
      miljo: { moduler: this.moduler, kall: (navn, args, nokler) => this.kall(navn, args, nokler, ramme, linje) },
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
    if (o.type !== "list") throw new PythonFeil("TypeError", `'${o.type}' object does not support item assignment`, `${TYPE_TEKST[o.type][0].toUpperCase()}${TYPE_TEKST[o.type].slice(1)} kan ikke endres etter at den er laget.`);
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
    if (modul) return mathKall(modul, args);
    const f = this.funksjoner.get(navn);
    if (!f) return undefined;
    const minne = this.parametre(f, args, nokler);
    if (ramme.dybde > 100) throw new PythonFeil("Vises ikke", navn, "Funksjonen kaller seg selv for mange ganger.");
    this.logg(ramme, { linje, slag: "kall", navn, args });
    const hentet = new Set(globaleI(f.kropp));
    const lokale = new Set([...f.param.map(p => p.navn), ...tildelte(f.kropp)].filter(n => !hentet.has(n)));
    const ny = nyRamme({ navn, dybde: ramme.dybde + 1, minne, lokale, hentet });
    const slutt = this.blokk(f.kropp, ny, undefined);
    if (slutt && typeof slutt === "object") return slutt.retur;
    this.logg(ny, { linje: siste(f.kropp), slag: "retur", navn, svar: INGEN });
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
          if (s.modul !== "math") throw new Stopp({ navn: "Vises ikke", melding: s.modul, forklaring: `Modulen ${s.modul} er ikke tatt med her.`, linje: s.linje });
          if (s.navn) s.navn.forEach(n => (`math.${n}` in MATH_VERDIER ? ramme.minne.set(n, float(MATH_VERDIER[`math.${n}`])) : this.alias.set(n, `math.${n}`)));
          else this.moduler.add(s.modul);
          this.logg(ramme, { linje: s.linje, slag: "import", navn: s.modul });
          break;
        case "def":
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

  private forLokke(s: Extract<Setning, { slag: "for" }>, ramme: Ramme, etter: number | undefined): Slutt | undefined {
    const u = this.regn(s.iter, ramme, s.linje, "for");
    // Listen leses mens løkken går, så endringer i den merkes. De andre samlingene kan ikke endres.
    const verdier = this.prov(ramme, s.linje, "for", [u], () => elementer(u.svar as Verdi));
    const navn = s.navn.join(", ");
    for (let i = 0; i < verdier.length; i++) {
      const deler = this.prov(ramme, s.linje, "for", [], () => (s.navn.length === 1 ? [verdier[i]] : pakkUt(verdier[i], s.navn.length)));
      s.navn.forEach((n, k) => (ramme.hentet.has(n) ? this.globale : ramme).minne.set(n, deler[k]));
      this.logg(ramme, { linje: s.linje, slag: "for", navn, utregninger: i ? [] : [u], svar: verdier[i], runde: i + 1, videre: s.kropp[0].linje }, s.navn);
      const slutt = this.blokk(s.kropp, ramme, s.linje);
      if (slutt === "break") return undefined;
      if (typeof slutt === "object") return slutt;
    }
    this.logg(ramme, { linje: s.linje, slag: "for", navn, utregninger: verdier.length ? [] : [u], videre: etter });
    return undefined;
  }

  private whileLokke(s: Extract<Setning, { slag: "while" }>, ramme: Ramme, etter: number | undefined): Slutt | undefined {
    for (let runde = 1; ; runde++) {
      const u = this.regn(s.betingelse, ramme, s.linje, "betingelse");
      const ja = erSann(u.svar as Verdi);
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
