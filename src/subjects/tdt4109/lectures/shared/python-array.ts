import { bool, elementer, erSann, erTall, float, floatTekst, INGEN, int, liste, plass, PythonFeil, regn, repr, snittplasser, somFloat, somInt, tekst, TYPE_TEKST, type BinOp, type Verdi } from "./python.ts";

// NumPy-arrays i Python-tolken: én og to dimensjoner, og det ITGK bruker. En rad, en kolonne eller et utdrag er en
// ny inngang til de samme tallene: `idx` sier hvor i det felles lageret `buf` tallene ligger. Derfor merkes en endring
// i et utdrag også i arrayen det kom fra, slik som i NumPy.

export type Datatype = "int" | "float" | "bool" | "str";
type Tall = number | string;
export type ArrayData = { dtype: Datatype; buf: Tall[]; idx: number[]; form: number[]; /** Hvor lang tekst det er plass til i en array med tekst. */ bredde?: number };
export type Array_ = { type: "ndarray"; v: ArrayData };

export const ARRAYMETODER = new Set(["reshape", "resize", "tolist", "copy", "sum", "max", "min", "mean", "transpose", "flatten"]);
export const ARRAYATTRIBUTTER = new Set(["shape", "ndim", "size", "dtype", "T"]);

const vises = (hva: string, forklaring: string) => new PythonFeil("Vises ikke", hva, forklaring);
const produkt = (form: number[]) => form.reduce((p, n) => p * n, 1);

/** Når tall gjøres om til tekst i en array, setter NumPy av plass til det lengste tallet som finnes. */
function lagAv(kilder: Verdi[], dtype: Datatype, form: number[]): Array_ {
  const ny = lag(dtype, kilder.map(x => somTall(x, dtype)), form);
  if (dtype === "str" && kilder.some(x => x.type !== "str")) ny.v.bredde = Math.max(kilder.some(x => x.type === "float") ? 32 : 21, tekstbredde(ny.v));
  return ny;
}
function lag(dtype: Datatype, buf: Tall[], form: number[]): Array_ {
  return { type: "ndarray", v: { dtype, buf, idx: buf.map((_, i) => i), form } };
}

/** Et tall fra en array har NumPys egen talltype. Den regner likt, men vises som np.int64(5) inne i en liste. */
function somVerdi(dtype: Datatype, x: Tall): Verdi {
  if (dtype === "str") return { type: "str", v: x as string };
  if (dtype === "bool") return { type: "bool", v: Boolean(x), np: true };
  return dtype === "int" ? { type: "int", v: BigInt(x), np: true } : { type: "float", v: x as number, np: true };
}
const verdier = ({ dtype, buf, idx }: ArrayData): Verdi[] => idx.map(i => somVerdi(dtype, buf[i]));

function somTall(v: Verdi, dtype: Datatype): Tall {
  if (dtype === "str") return tekst(v);
  if (!erTall(v)) throw new PythonFeil("ValueError", `could not convert ${v.type} to ${dtype}`, `En array med ${dtype} kan ikke ta imot ${TYPE_TEKST[v.type]}.`);
  const x = somFloat(v);
  return dtype === "int" ? Math.trunc(x) : dtype === "bool" ? Number(x !== 0) : x;
}

const samleType = (v: Verdi[]): Datatype => v.some(x => x.type === "str") ? "str" : v.some(x => x.type === "float") || v.length === 0 ? "float" : v.length > 0 && v.every(x => x.type === "bool") ? "bool" : "int";

/** En array av en verdi, en liste, en liste med rader eller en annen array. Alle verdiene får samme type. */
export function tilArray(v: Verdi, dtype?: Datatype): Array_ {
  if (v.type === "ndarray") return lag(dtype ?? v.v.dtype, verdier(v.v).map(x => somTall(x, dtype ?? v.v.dtype)), [...v.v.form]);
  if (v.type === "str" || erTall(v)) return lag(dtype ?? samleType([v]), [somTall(v, dtype ?? samleType([v]))], []);
  const deler = elementer(v);
  const erRad = (x: Verdi) => ["list", "tuple", "ndarray", "range"].includes(x.type);
  if (!deler.some(erRad)) {
    if (deler.some(x => x.type !== "str" && !erTall(x))) throw vises("np.array", "Bare tall, tekst og sannhetsverdier er tatt med i arrays her.");
    const t = dtype ?? samleType(deler);
    return lagAv(deler, t, [deler.length]);
  }
  const rader = deler.map(r => (erRad(r) ? [...elementer(r)] : null));
  if (rader.some(r => !r || r.length !== rader[0]?.length)) {
    throw new PythonFeil("ValueError", "setting an array element with a sequence. The requested array has an inhomogeneous shape", "Alle radene må ha like mange verdier.");
  }
  const alle = rader.flatMap(r => r as Verdi[]);
  if (alle.some(erRad)) throw vises("np.array", "Arrays med mer enn to dimensjoner er ikke tatt med her.");
  const t = dtype ?? samleType(alle);
  return lagAv(alle, t, [rader.length, (rader[0] as Verdi[]).length]);
}

const tekstbredde = (a: ArrayData) => a.bredde ?? Math.max(1, ...a.idx.map(i => String(a.buf[i]).length));

export const arraylengde = (a: Array_): number => {
  if (a.v.form.length === 0) throw new PythonFeil("TypeError", "len() of unsized object", "En enkelt verdi har ingen lengde.");
  return a.v.form[0];
};

/** Radene i en 2D-array, eller verdiene i en 1D-array. */
export function arrayelementer(a: Array_): Verdi[] {
  return Array.from({ length: arraylengde(a) }, (_, i) => hentFraArray(a, [int(BigInt(i))]));
}

// ---------- Utskrift ----------

/** Alle tallene i en array skrives med samme bredde, slik at kolonnene står rett under hverandre. */
function celler({ dtype, buf, idx }: ArrayData, medKomma: boolean): string[] {
  const alle = idx.map(i => buf[i]);
  if (dtype === "str") return alle.map(x => repr({ type: "str", v: x as string }));
  if (dtype !== "float") {
    const ut = alle.map(x => (dtype === "bool" ? (x ? "True" : "False") : String(x)));
    const bredde = Math.max(0, ...ut.map(x => x.length));
    return ut.map(x => x.padStart(bredde));
  }
  const store = alle.map(x => Math.abs(x as number)).filter(x => x > 0);
  if (store.length && (Math.max(...store) >= 1e8 || Math.min(...store) < 1e-4 || Math.max(...store) / Math.min(...store) > 1000)) {
    throw vises(medKomma ? "array" : "print", "NumPy skriver disse tallene med potenser av 10. Det vises ikke her.");
  }
  const deler = alle.map(x => {
    const [hel, des = ""] = floatTekst(x as number).split(".");
    if (des.length <= 8) return [hel, des === "0" ? "" : des];
    const [h, d] = (x as number).toFixed(8).split(".");
    return [h, d.replace(/0+$/, "")];
  });
  const foran = Math.max(0, ...deler.map(([h]) => h.length));
  const bak = Math.max(0, ...deler.map(([, d]) => d.length));
  return deler.map(([h, d]) => `${h.padStart(foran)}.${d.padEnd(bak)}`);
}

export function arraytekst(a: ArrayData, somRepr: boolean): string {
  if (a.form.length === 0) return somRepr ? `array(${tekst(verdier(a)[0])})` : tekst(verdier(a)[0]);
  // Mellomsvar i en utregning kan være lange. De forkortes, mens en utskrift må få plass slik Python skriver den.
  if (somRepr && a.form.length === 1 && a.form[0] > 20) return `array([${tekst(verdier(a)[0])}, …])`;
  const skille = somRepr ? ", " : " ";
  const alle = celler(a, somRepr);
  const [n, k] = a.form;
  let ut: string;
  if (a.form.length === 1) ut = `[${alle.join(skille)}]`;
  else {
    const rader = Array.from({ length: n }, (_, r) => `[${alle.slice(r * k, (r + 1) * k).join(skille)}]`);
    ut = `[${rader.join(`${somRepr ? "," : ""}\n${" ".repeat(somRepr ? 7 : 1)}`)}]`;
  }
  if (ut.split("\n").some(l => l.length > 74)) throw vises("array", "Arrayen er for bred til å vises på én linje.");
  if (!somRepr) return ut;
  const type = a.dtype === "str" ? `, dtype='<U${tekstbredde(a)}'` : alle.length === 0 ? `, dtype=${a.dtype}64` : "";
  return `array(${ut}${type})`;
}

// ---------- Hente og endre ----------

/** Hvor i lageret verdiene i a[…] ligger, og formen på svaret. */
export function utvalg({ v: a }: Array_, indekser: Verdi[]): { idx: number[]; form: number[] } {
  if (indekser.length === 1 && indekser[0].type === "ndarray") {
    const maske = indekser[0].v;
    if (maske.dtype !== "bool" || String(maske.form) !== String(a.form)) throw vises("indeks", "Her vises bare en array med True og False av samme form som indeks.");
    const idx = a.idx.filter((_, i) => maske.buf[maske.idx[i]]);
    return { idx, form: [idx.length] };
  }
  if (indekser.length > a.form.length) {
    throw new PythonFeil("IndexError", `too many indices for array: array is ${a.form.length}-dimensional, but ${indekser.length} were indexed`, `Arrayen har ${a.form.length} ${a.form.length === 1 ? "dimensjon" : "dimensjoner"}, men får ${indekser.length} indekser.`);
  }
  const form: number[] = [];
  const valgt = a.form.map((lengde, akse) => {
    const i = indekser[akse];
    if (!i || i.type === "slice") {
      const plasser = i ? snittplasser(lengde, i.v) : Array.from({ length: lengde }, (_, n) => n);
      form.push(plasser.length);
      return plasser;
    }
    if (i.type !== "int") {
      if (i.type === "list" || i.type === "bool") throw vises("indeks", "Å hente med en liste som indeks er ikke tatt med her.");
      throw new PythonFeil("IndexError", "only integers, slices (`:`), ellipsis (`...`), numpy.newaxis (`None`) and integer or boolean arrays are valid indices", "Indeksen må være et heltall eller et utdrag.");
    }
    const n = Number(i.v);
    const p = plass(n, lengde);
    if (p < 0 || p >= lengde) throw new PythonFeil("IndexError", `index ${n} is out of bounds for axis ${akse} with size ${lengde}`, `Det finnes ${lengde} ${a.form.length === 1 ? "verdier" : akse === 0 ? "rader" : "kolonner"}, så plass ${n} finnes ikke.`);
    return [p];
  });
  const idx = a.form.length === 1 ? valgt[0].map(p => a.idx[p]) : valgt[0].flatMap(r => valgt[1].map(k => a.idx[r * a.form[1] + k]));
  return { idx, form };
}

export function hentFraArray(a: Array_, indekser: Verdi[]): Verdi {
  const { idx, form } = utvalg(a, indekser);
  if (form.length === 0) return somVerdi(a.v.dtype, a.v.buf[idx[0]]);
  // En maske gir en kopi. Alle andre utvalg deler tallene med arrayen de kom fra.
  if (indekser[0].type === "ndarray") return lag(a.v.dtype, idx.map(i => a.v.buf[i]), form);
  return { type: "ndarray", v: { ...a.v, idx, form } };
}

export function settIArray(a: Array_, indekser: Verdi[], verdi: Verdi) {
  const { idx, form } = utvalg(a, indekser);
  const ny = tilArray(verdi);
  const plasser = kringkast(ny.v.form, form);
  if (!plasser) {
    throw new PythonFeil("ValueError", `could not broadcast input array from shape ${formTekst(ny.v.form)} into shape ${formTekst(form)}`, `Det er plass til formen ${formTekst(form)}, men verdien har formen ${formTekst(ny.v.form)}.`);
  }
  if (a.v.dtype !== "str" && ny.v.dtype === "str") throw new PythonFeil("ValueError", `invalid literal for ${a.v.dtype}()`, `En array med ${a.v.dtype} kan ikke ta imot tekst.`);
  if (a.v.dtype === "str") throw vises("tekst", "Endring av arrays med tekst er ikke tatt med her.");
  const nye = verdier(ny.v).map(v => somTall(v, a.v.dtype));
  idx.forEach((i, n) => { a.v.buf[i] = nye[plasser[n]]; });
}

// ---------- Regning ----------

const formTekst = (form: number[]) => `(${form.join(",")}${form.length === 1 ? "," : ""})`;

/** Hvilken verdi i en array med formen `fra` som brukes på hver plass i formen `til`. Gir null når formene ikke passer. */
function kringkast(fra: number[], til: number[]): number[] | null {
  if (produkt(fra) === 1 && fra.length <= Math.max(1, til.length)) return Array.from({ length: produkt(til) }, () => 0);
  if (fra.length > til.length) return null;
  const [fr, fk] = fra.length === 1 ? [1, fra[0]] : fra;
  const [tr, tk] = til.length === 1 ? [1, til[0]] : til;
  if ((fr !== tr && fr !== 1) || (fk !== tk && fk !== 1)) return null;
  return Array.from({ length: tr * tk }, (_, i) => (fr === 1 ? 0 : Math.floor(i / tk)) * fk + (fk === 1 ? 0 : i % tk));
}

export function regnArrays(op: BinOp, x: Verdi, y: Verdi): Verdi {
  for (const v of [x, y]) if (v.type !== "ndarray" && v.type !== "list" && v.type !== "tuple" && !erTall(v)) throw vises(op, `${op} mellom en array og ${TYPE_TEKST[v.type]} er ikke tatt med her.`);
  const a = tilArray(x).v;
  const b = tilArray(y).v;
  const lengst = a.form.length >= b.form.length ? a.form : b.form;
  const kortest = lengst === a.form ? b.form : a.form;
  const form = lengst.map((n, i) => Math.max(n, kortest[i - lengst.length + kortest.length] ?? 1));
  const [pa, pb] = [kringkast(a.form, form), kringkast(b.form, form)];
  if (!pa || !pb) {
    throw new PythonFeil("ValueError", `operands could not be broadcast together with shapes ${formTekst(a.form)} ${formTekst(b.form)}`, `Formene ${formTekst(a.form)} og ${formTekst(b.form)} passer ikke sammen.`);
  }
  if (a.dtype === "str" || b.dtype === "str") throw vises(op, "Regning med arrays av tekst er ikke tatt med her.");
  const sammenligner = ["==", "!=", "<", "<=", ">", ">="].includes(op);
  if (!sammenligner && a.dtype === "bool" && b.dtype === "bool") throw vises(op, "Regning med to arrays av sannhetsverdier er ikke tatt med her.");
  const [va, vb] = [verdier(a), verdier(b)];
  if (["/", "//", "%"].includes(op) && vb.some(v => somFloat(v) === 0)) throw vises(op, "NumPy gir en advarsel når det deles på 0. Det vises ikke her.");
  const svar = pa.map((i, n) => regn(op, va[i], vb[pb[n]]));
  const dtype = sammenligner ? "bool" : op === "/" || a.dtype === "float" || b.dtype === "float" ? "float" : "int";
  return lag(dtype, svar.map(v => somTall(v, dtype)), form);
}

/** a += … på en array endrer tallene i den samme arrayen. */
export function endreArray(a: Array_, ny: Verdi) {
  if (ny.type === "ndarray" && a.v.dtype === "int" && ny.v.dtype === "float") throw vises("+=", "En array med int kan ikke ta imot float med +=. Skriv a = a + … i stedet.");
  settIArray(a, [], ny);
}

// ---------- Metoder og funksjoner ----------

function formFra(args: Verdi[], antall: number): number[] {
  const deler = args.length === 1 && args[0].type !== "int" ? elementer(args[0]) : args;
  const form = deler.map(d => {
    if (d.type !== "int") throw new PythonFeil("TypeError", `'${d.type}' object cannot be interpreted as an integer`, "Formen må være heltall.");
    return Number(somInt(d));
  });
  if (form.length < 1 || form.length > 2) throw vises("form", "Bare en og to dimensjoner er tatt med her.");
  return form.map(n => (n === -1 ? antall / -produkt(form) : n));
}

function sammendrag(navn: string, a: ArrayData): Verdi {
  const alle = verdier(a);
  if (navn === "sum" || navn === "mean" || navn === "prod") {
    const start: Verdi = a.dtype === "float" || navn === "mean" ? float(navn === "prod" ? 1 : 0) : int(navn === "prod" ? 1n : 0n);
    const sum = alle.reduce((s, v) => regn(navn === "prod" ? "*" : "+", s, v), start);
    return { ...(navn === "mean" ? regn("/", sum, int(BigInt(alle.length))) : sum), np: true } as Verdi;
  }
  if (alle.length === 0) throw new PythonFeil("ValueError", `zero-size array to reduction operation ${navn}imum which has no identity`, "Arrayen er tom.");
  return alle.reduce((best, v) => (erSann(regn(navn === "max" ? ">" : "<", v, best)) ? v : best));
}

export function arraymetode(a: Array_, navn: string, args: Verdi[]): Verdi {
  switch (navn) {
    case "copy": return tilArray(a);
    case "flatten": return lag(a.v.dtype, a.v.idx.map(i => a.v.buf[i]), [a.v.idx.length]);
    case "tolist": {
      const rent = verdier(a.v).map(utenNp);
      return a.v.form.length < 2 ? liste(rent) : liste(Array.from({ length: a.v.form[0] }, (_, r) => liste(rent.slice(r * a.v.form[1], (r + 1) * a.v.form[1]))));
    }
    case "transpose": return transponer(a);
    case "reshape": {
      const form = formFra(args, a.v.idx.length);
      if (produkt(form) !== a.v.idx.length || form.some(n => !Number.isInteger(n))) {
        throw new PythonFeil("ValueError", `cannot reshape array of size ${a.v.idx.length} into shape ${formTekst(form)}`, `Arrayen har ${a.v.idx.length} verdier, men formen ${formTekst(form)} har plass til ${produkt(form)}.`);
      }
      return { type: "ndarray", v: { ...a.v, idx: [...a.v.idx], form } };
    }
    case "resize": {
      const form = formFra(args, a.v.idx.length);
      const gamle = a.v.idx.map(i => a.v.buf[i]);
      a.v.buf = Array.from({ length: produkt(form) }, (_, i) => gamle[i] ?? 0);
      a.v.idx = a.v.buf.map((_, i) => i);
      a.v.form = form;
      return INGEN;
    }
    default:
      if (args.length) throw vises(navn, `${navn}() med argumenter er ikke tatt med her.`);
      return sammendrag(navn, a.v);
  }
}

function transponer(a: Array_): Array_ {
  if (a.v.form.length < 2) return a;
  const [n, k] = a.v.form;
  return { type: "ndarray", v: { ...a.v, form: [k, n], idx: Array.from({ length: n * k }, (_, i) => a.v.idx[(i % n) * k + Math.floor(i / n)]) } };
}

/** Samme verdi som vanlig int, float eller bool. */
export function utenNp(v: Verdi): Verdi {
  return v.type === "int" ? int(v.v) : v.type === "float" ? float(v.v) : v.type === "bool" ? bool(v.v) : v;
}

export function arrayattributt(a: Array_, navn: string): Verdi {
  switch (navn) {
    case "shape": return { type: "tuple", v: a.v.form.map(n => int(BigInt(n))) };
    case "ndim": return int(BigInt(a.v.form.length));
    case "size": return int(BigInt(a.v.idx.length));
    case "T": return transponer(a);
    default: return { type: "dtype", v: a.v.dtype === "str" ? `<U${tekstbredde(a.v)}` : a.v.dtype === "bool" ? "bool" : `${a.v.dtype}64` };
  }
}

const ELEMENTVIS: Record<string, (x: number) => number> = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, exp: Math.exp, log: Math.log };

export function npKall(navn: string, args: Verdi[], valg: Map<string, Verdi>, lesFil: (navn: Verdi) => string): Verdi {
  const krev = (fra: number, til = fra) => {
    if (args.length < fra || args.length > til) throw new PythonFeil("TypeError", `${navn}() got ${args.length} arguments`, `np.${navn}() skal ha ${fra === til ? fra : `${fra} til ${til}`} ${til === 1 ? "verdi" : "verdier"} i parentesen.`);
  };
  const lov = navn === "loadtxt" ? ["delimiter", "skiprows", "dtype"] : ["array", "zeros", "ones"].includes(navn) ? ["dtype"] : [];
  for (const n of valg.keys()) if (!lov.includes(n)) throw vises(n, `Argumentet ${n} til np.${navn}() er ikke tatt med her.`);
  const type = valg.get("dtype");
  const dtype = type?.type === "type" ? type.v as Datatype : undefined;
  const tallene = args.map(a => (erTall(a) ? somFloat(a) : NaN));
  switch (navn) {
    case "array":
      if (args.length > 1) throw new PythonFeil("TypeError", "array() takes from 1 to 2 positional arguments", "np.array() skal ha én samling i parentesen. Mangler hakeparentesen?");
      krev(1);
      return tilArray(args[0], dtype);
    case "zeros": case "ones": {
      krev(1);
      const form = formFra(args, 0);
      return lag(dtype ?? "float", Array.from({ length: produkt(form) }, () => Number(navn === "ones")), form);
    }
    case "arange": {
      krev(1, 3);
      if (tallene.some(Number.isNaN)) throw new PythonFeil("TypeError", "arange() requires numbers", "np.arange() trenger tall.");
      const [fra, til, steg] = tallene.length === 1 ? [0, tallene[0], 1] : [tallene[0], tallene[1], tallene[2] ?? 1];
      const lengde = Math.max(0, Math.ceil((til - fra) / steg));
      const delta = fra + steg - fra;
      return lag(args.some(a => a.type === "float") ? "float" : "int", Array.from({ length: lengde }, (_, i) => fra + i * delta), [lengde]);
    }
    case "linspace": {
      krev(3);
      const [fra, til, n] = tallene;
      if (args[2].type !== "int") throw new PythonFeil("TypeError", `'${args[2].type}' object cannot be interpreted as an integer`, "Antallet må være et heltall.");
      return lag("float", Array.from({ length: n }, (_, i) => (i === n - 1 && n > 1 ? til : fra + i * ((til - fra) / (n - 1 || 1)))), [n]);
    }
    case "append": {
      krev(2);
      const [a, b] = args.map(v => tilArray(v));
      return tilArray(liste([...verdier(a.v), ...verdier(b.v)]));
    }
    case "copy": krev(1); return tilArray(args[0]);
    case "transpose": krev(1); return transponer(tilArray(args[0]));
    case "sum": case "max": case "min": case "mean": case "prod": krev(1); return sammendrag(navn, tilArray(args[0]).v);
    case "abs": {
      krev(1);
      const a = tilArray(args[0]);
      return ferdig(a, lag(a.v.dtype, a.v.idx.map(i => Math.abs(a.v.buf[i] as number)), a.v.form));
    }
    case "loadtxt": {
      krev(1);
      const skille = valg.get("delimiter");
      const hopp = Number(valg.get("skiprows")?.v ?? 0);
      const linjer = lesFil(args[0]).split("\n").slice(hopp).map(l => l.trim()).filter(Boolean);
      const rader = linjer.map(l => (skille ? l.split(tekst(skille)) : l.split(/\s+/)).map(t => {
        if (t.trim() === "" || Number.isNaN(Number(t))) throw new PythonFeil("ValueError", `could not convert string '${t.trim()}' to float64`, "Alt i filen må være tall. Stemmer skilletegnet?");
        return dtype === "int" ? int(BigInt(t.trim())) : float(Number(t));
      }));
      const alt = tilArray(liste(rader.map(liste)));
      // Én linje eller én kolonne gir en array med én dimensjon.
      return rader.length === 1 || rader[0].length === 1 ? { type: "ndarray", v: { ...alt.v, form: [alt.v.idx.length] } } : alt;
    }
    default: {
      const f = ELEMENTVIS[navn];
      if (!f) throw vises(`np.${navn}`, `np.${navn} er ikke tatt med her.`);
      krev(1);
      const a = tilArray(args[0]);
      if (a.v.dtype === "str") throw new PythonFeil("TypeError", `ufunc '${navn}' not supported for the input types`, `np.${navn}() trenger tall.`);
      if (["sqrt", "log"].includes(navn) && a.v.idx.some(i => (a.v.buf[i] as number) < 0)) throw vises(navn, "NumPy gir nan og en advarsel for negative tall. Det vises ikke her.");
      return ferdig(a, lag("float", a.v.idx.map(i => f(a.v.buf[i] as number)), a.v.form));
    }
  }
}

/** En funksjon brukt på ett tall gir ett tall. */
const ferdig = (inn: Array_, ut: Array_): Verdi => (inn.v.form.length === 0 ? verdier(ut.v)[0] : ut);
