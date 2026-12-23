import { bool, elementer, INGEN, int, like, PythonFeil, repr, TYPE_TEKST, type Mengde, type Ordbok, type Verdi } from "./python.ts";

// Ordbøker, mengder og JSON i Python-tolken.

export const ORDBOKMETODER = new Set(["get", "keys", "values", "items", "pop", "copy", "clear", "update", "fromkeys"]);
export const MENGDEMETODER = new Set(["add", "remove", "discard", "union", "intersection", "difference", "symmetric_difference", "issubset", "issuperset", "update", "copy", "clear"]);

/** Bare verdier som ikke kan endres, kan være nøkler og elementer i en mengde. */
export function hashbar(v: Verdi): boolean {
  return v.type === "tuple" ? v.v.every(hashbar) : !["list", "dict", "set", "ndarray"].includes(v.type);
}
export function krevHashbar(v: Verdi, hva: "nøkkel" | "element"): void {
  if (hashbar(v)) return;
  const type = v.type === "tuple" ? (v.v.find(e => !hashbar(e)) as Verdi).type : v.type;
  throw new PythonFeil("TypeError", `unhashable type: '${type === "ndarray" ? "numpy.ndarray" : type}'`,
    `${hva === "nøkkel" ? "En nøkkel" : "Et element i en mengde"} må være en verdi som ikke kan endres. Det kan ${TYPE_TEKST[type]}.`);
}

export function lagOrdbok(par: [Verdi, Verdi][]): Ordbok {
  const d: Ordbok = { type: "dict", v: [] };
  for (const [n, v] of par) settNokkel(d, n, v);
  return d;
}
export function lagMengde(verdier: Verdi[]): Mengde {
  const ut: Mengde = { type: "set", v: [] };
  for (const v of verdier) leggTil(ut, v);
  return ut;
}
function leggTil(m: Mengde, v: Verdi) {
  krevHashbar(v, "element");
  if (!m.v.some(e => like(e, v))) m.v.push(v);
}

export function finnNokkel(d: Ordbok, nokkel: Verdi): number {
  krevHashbar(nokkel, "nøkkel");
  return d.v.findIndex(([n]) => like(n, nokkel));
}
export function settNokkel(d: Ordbok, nokkel: Verdi, verdi: Verdi) {
  const i = finnNokkel(d, nokkel);
  if (i < 0) d.v.push([nokkel, verdi]); else d.v[i] = [d.v[i][0], verdi];
}
const nokkelfeil = (nokkel: Verdi, hvor = "ordboken") => new PythonFeil("KeyError", repr(nokkel), `${repr(nokkel)} finnes ikke i ${hvor}.`);
export function slaOppNokkel(d: Ordbok, nokkel: Verdi): Verdi {
  const i = finnNokkel(d, nokkel);
  if (i < 0) throw nokkelfeil(nokkel);
  return d.v[i][1];
}
export function slettNokkel(d: Ordbok, nokkel: Verdi) {
  const i = finnNokkel(d, nokkel);
  if (i < 0) throw nokkelfeil(nokkel);
  d.v.splice(i, 1);
}

const antall = (navn: string, args: Verdi[], fra: number, til = fra) => {
  if (args.length < fra || args.length > til) throw new PythonFeil("TypeError", `${navn} expected ${fra} arguments, got ${args.length}`, `Antallet verdier i parentesen til ${navn}() er feil.`);
};

export function ordbokmetode(d: Ordbok, navn: string, args: Verdi[]): Verdi {
  switch (navn) {
    case "get": antall(navn, args, 1, 2); return d.v[finnNokkel(d, args[0])]?.[1] ?? args[1] ?? INGEN;
    case "keys": antall(navn, args, 0); return { type: "dict_keys", v: d.v.map(([n]) => n), kilde: d };
    case "values": antall(navn, args, 0); return { type: "dict_values", v: d.v.map(([, v]) => v), kilde: d };
    case "items": antall(navn, args, 0); return { type: "dict_items", v: d.v.map(par => ({ type: "tuple", v: [...par] })), kilde: d };
    case "copy": antall(navn, args, 0); return { type: "dict", v: d.v.map(([n, v]) => [n, v]) };
    case "clear": antall(navn, args, 0); d.v.length = 0; return INGEN;
    case "update":
      antall(navn, args, 1);
      if (args[0].type !== "dict") throw new PythonFeil("Vises ikke", navn, "update() vises bare med en annen ordbok.");
      for (const [n, v] of args[0].v) settNokkel(d, n, v);
      return INGEN;
    case "pop": {
      antall(navn, args, 1, 2);
      const i = finnNokkel(d, args[0]);
      if (i < 0 && args.length === 1) throw nokkelfeil(args[0]);
      return i < 0 ? args[1] : d.v.splice(i, 1)[0][1];
    }
    default: throw new PythonFeil("Vises ikke", navn, "fromkeys() kalles på dict, ikke på en ordbok.");
  }
}

/** dict.fromkeys(nøkler, startverdi). Alle nøklene får den samme verdien. */
export function fraNokler(args: Verdi[]): Verdi {
  antall("fromkeys", args, 1, 2);
  return lagOrdbok(elementer(args[0]).map(n => [n, args[1] ?? INGEN]));
}

const har = (m: Verdi[], v: Verdi) => m.some(e => like(e, v));
export function regnMengder(op: "|" | "&" | "-" | "^", a: Verdi[], b: Verdi[]): Mengde {
  const bareA = a.filter(v => !har(b, v));
  switch (op) {
    case "|": return lagMengde([...a, ...b]);
    case "&": return lagMengde(a.filter(v => har(b, v)));
    case "-": return lagMengde(bareA);
    case "^": return lagMengde([...bareA, ...b.filter(v => !har(a, v))]);
  }
}
export const delmengde = (a: Verdi[], b: Verdi[]) => a.every(v => har(b, v));

const MENGDEOP = { union: "|", intersection: "&", difference: "-", symmetric_difference: "^" } as const;

export function mengdemetode(m: Mengde, navn: string, args: Verdi[]): Verdi {
  antall(navn, args, navn === "copy" || navn === "clear" ? 0 : 1);
  const [a] = args;
  switch (navn) {
    case "add": leggTil(m, a); return INGEN;
    case "remove": case "discard": {
      krevHashbar(a, "element");
      const i = m.v.findIndex(e => like(e, a));
      if (i < 0 && navn === "remove") throw nokkelfeil(a, "mengden");
      if (i >= 0) m.v.splice(i, 1);
      return INGEN;
    }
    case "update": for (const v of elementer(a)) leggTil(m, v); return INGEN;
    case "copy": return lagMengde(m.v);
    case "clear": m.v.length = 0; return INGEN;
    case "issubset": return bool(delmengde(m.v, elementer(a)));
    case "issuperset": return bool(delmengde(elementer(a), m.v));
    default: return regnMengder(MENGDEOP[navn as keyof typeof MENGDEOP], m.v, elementer(a));
  }
}

// ---------- JSON ----------

const jsonTekst = (t: string, ascii: boolean) => {
  const ut = JSON.stringify(t);
  return ascii ? ut.replace(/[\u007f-\uffff]/g, c => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`) : ut;
};

/** Teksten json.dumps() lager. */
export function tilJson(verdi: Verdi, valg: { indent?: number; ascii: boolean }, niva = 0): string {
  const under = (v: Verdi) => tilJson(v, valg, niva + 1);
  const samle = (foran: string, deler: string[], bak: string) => {
    if (deler.length === 0) return foran + bak;
    if (valg.indent === undefined) return foran + deler.join(", ") + bak;
    const linje = (n: number) => `\n${" ".repeat((valg.indent as number) * n)}`;
    return foran + linje(niva + 1) + deler.join(`,${linje(niva + 1)}`) + linje(niva) + bak;
  };
  if (!("np" in verdi && verdi.np)) {
    switch (verdi.type) {
      case "str": return jsonTekst(verdi.v, valg.ascii);
      case "int": case "float": return repr(verdi);
      case "bool": return verdi.v ? "true" : "false";
      case "NoneType": return "null";
      case "list": case "tuple": return samle("[", verdi.v.map(under), "]");
      case "dict": return samle("{", verdi.v.map(([n, v]) => {
        if (!["str", "int", "float", "bool", "NoneType"].includes(n.type)) throw new PythonFeil("TypeError", `keys must be str, int, float, bool or None, not ${n.type}`, `JSON kan ikke ha ${TYPE_TEKST[n.type]} som nøkkel.`);
        return `${n.type === "str" ? jsonTekst(n.v, valg.ascii) : `"${tilJson(n, valg)}"`}: ${under(v)}`;
      }), "}");
    }
  }
  const type = "np" in verdi && verdi.np ? `${verdi.type}64` : verdi.type;
  throw new PythonFeil("TypeError", `Object of type ${type} is not JSON serializable`, `JSON har ingen skrivemåte for ${verdi.type === "set" ? "en mengde. Gjør den om til en liste først" : verdi.type === "ndarray" ? "en array. Bruk tolist() først" : "denne typen"}.`);
}

/** Leser JSON slik json.loads() gjør. Heltall blir int, tall med punktum blir float. */
export function fraJson(tekst: string): Verdi {
  let i = 0;
  const feil = (melding: string, forklaring: string, ved = i) => {
    const foran = tekst.slice(0, ved).split("\n");
    return new PythonFeil("JSONDecodeError", `${melding}: line ${foran.length} column ${foran[foran.length - 1].length + 1} (char ${ved})`, forklaring);
  };
  const luft = () => { while (/\s/.test(tekst[i] ?? "")) i++; };
  const streng = (): string => {
    const m = /^"(?:[^"\\\n]|\\.)*"/.exec(tekst.slice(i));
    if (!m) throw feil("Unterminated string starting at", "En tekst mangler anførselstegnet på slutten.");
    i += m[0].length;
    return JSON.parse(m[0]) as string;
  };
  const verdi = (): Verdi => {
    luft();
    const c = tekst[i];
    if (c === '"') return { type: "str", v: streng() };
    if (c === "[") {
      const v: Verdi[] = [];
      i++; luft();
      if (tekst[i] === "]") { i++; return { type: "list", v }; }
      for (;;) {
        v.push(verdi()); luft();
        if (tekst[i] === "]") { i++; return { type: "list", v }; }
        if (tekst[i] !== ",") throw feil("Expecting ',' delimiter", "Det mangler et komma mellom to verdier.");
        i++;
      }
    }
    if (c === "{") {
      const d: Ordbok = { type: "dict", v: [] };
      i++; luft();
      if (tekst[i] === "}") { i++; return d; }
      for (;;) {
        luft();
        if (tekst[i] !== '"') throw feil("Expecting property name enclosed in double quotes", "Nøkler i JSON må ha doble anførselstegn.");
        const n = streng(); luft();
        if (tekst[i] !== ":") throw feil("Expecting ':' delimiter", "Det mangler kolon mellom nøkkel og verdi.");
        i++;
        settNokkel(d, { type: "str", v: n }, verdi()); luft();
        if (tekst[i] === "}") { i++; return d; }
        if (tekst[i] !== ",") throw feil("Expecting ',' delimiter", "Det mangler et komma mellom to nøkler.");
        i++;
      }
    }
    const ord = /^(?:true|false|null|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(tekst.slice(i))?.[0];
    if (!ord) throw feil("Expecting value", c === "'" ? "JSON bruker bare doble anførselstegn." : "Her skulle det stått en verdi i JSON-format.");
    i += ord.length;
    if (ord === "null") return INGEN;
    if (ord === "true" || ord === "false") return bool(ord === "true");
    return /[.eE]/.test(ord) ? { type: "float", v: Number(ord) } : int(BigInt(ord));
  };
  const svar = verdi();
  luft();
  if (i < tekst.length) throw feil("Extra data", "Det står noe etter at JSON-verdien er ferdig.");
  return svar;
}
