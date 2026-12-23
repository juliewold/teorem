import { bool, elementer, int, liste, PythonFeil, repr, type Verdi } from "./python.ts";

// Tekstmetodene i Python-tolken. En metode på en tekst gir alltid et nytt svar og endrer aldri teksten.

const str = (v: string): Verdi => ({ type: "str", v });
export const TEKSTMETODER = new Set(["lower", "upper", "capitalize", "title", "strip", "lstrip", "rstrip", "startswith", "endswith", "isdigit", "isalpha", "isalnum", "isupper", "islower", "isspace",
  "count", "find", "rfind", "index", "replace", "split", "splitlines", "join", "center", "ljust", "rjust"]);

/** Fjerner tegnene i `tegn` fra endene. Uten `tegn` fjernes mellomrom og linjeskift. */
function strip(tekst: string, tegn: string | undefined, foran: boolean, bak: boolean): string {
  const bort = (c: string) => (tegn === undefined ? /\s/.test(c) : tegn.includes(c));
  let fra = 0;
  let til = tekst.length;
  while (foran && fra < til && bort(tekst[fra])) fra++;
  while (bak && til > fra && bort(tekst[til - 1])) til--;
  return tekst.slice(fra, til);
}

export function tekstmetode(tekst: string, navn: string, args: Verdi[]): Verdi {
  const krev = (fra: number, til = fra) => {
    if (args.length < fra || args.length > til) throw new PythonFeil("TypeError", `str.${navn}() got ${args.length} arguments`, `${navn}() skal ha ${fra === til ? fra : `${fra} til ${til}`} ${til === 1 ? "verdi" : "verdier"} i parentesen, men får ${args.length}.`);
  };
  const s = (i: number): string => {
    const a = args[i];
    if (a.type !== "str") throw new PythonFeil("TypeError", `${navn}() argument must be str, not ${a.type}`, `${navn}() trenger tekst i parentesen.`);
    return a.v;
  };
  const n = (i: number): number => {
    const a = args[i];
    if (a.type !== "int") throw new PythonFeil("TypeError", `'${a.type}' object cannot be interpreted as an integer`, `${navn}() trenger et heltall her.`);
    return Number(a.v);
  };
  const store = tekst !== tekst.toLowerCase();
  const sma = tekst !== tekst.toUpperCase();
  switch (navn) {
    case "lower": krev(0); return str(tekst.toLowerCase());
    case "upper": krev(0); return str(tekst.toUpperCase());
    case "capitalize": krev(0); return str(tekst.slice(0, 1).toUpperCase() + tekst.slice(1).toLowerCase());
    case "title": krev(0); return str(tekst.toLowerCase().replace(/\p{L}+/gu, ord => ord[0].toUpperCase() + ord.slice(1)));
    case "strip": case "lstrip": case "rstrip": krev(0, 1); return str(strip(tekst, args.length ? s(0) : undefined, navn !== "rstrip", navn !== "lstrip"));
    case "startswith": krev(1); return bool(tekst.startsWith(s(0)));
    case "endswith": krev(1); return bool(tekst.endsWith(s(0)));
    case "isdigit": krev(0); return bool(/^\d+$/.test(tekst));
    case "isalpha": krev(0); return bool(/^\p{L}+$/u.test(tekst));
    case "isalnum": krev(0); return bool(/^[\p{L}\p{N}]+$/u.test(tekst));
    case "isspace": krev(0); return bool(/^\s+$/.test(tekst));
    case "isupper": krev(0); return bool(store && !sma);
    case "islower": krev(0); return bool(sma && !store);
    case "count": krev(1); return int(BigInt(s(0) ? tekst.split(s(0)).length - 1 : tekst.length + 1));
    case "find": case "index": {
      krev(1, 2);
      const fra = args.length > 1 ? n(1) : 0;
      const i = tekst.indexOf(s(0), fra < 0 ? Math.max(0, fra + tekst.length) : fra);
      if (i < 0 && navn === "index") throw new PythonFeil("ValueError", "substring not found", `${repr(args[0])} finnes ikke i teksten. find() gir −1 i stedet for en feil.`);
      return int(BigInt(i));
    }
    case "rfind": krev(1); return int(BigInt(tekst.lastIndexOf(s(0))));
    case "replace": {
      krev(2, 3);
      const deler = tekst.split(s(0));
      const maks = args.length > 2 && n(2) >= 0 ? n(2) : deler.length;
      return str(s(0) ? deler.reduce((ut, del, i) => ut + (i <= maks ? s(1) : s(0)) + del) : [s(1), ...[...tekst].flatMap(c => [c, s(1)])].join(""));
    }
    case "split": {
      krev(0, 2);
      if (args.length === 0 || args[0].type === "NoneType") return liste(tekst.trim() ? tekst.trim().split(/\s+/).map(str) : []);
      if (!s(0)) throw new PythonFeil("ValueError", "empty separator", "Skilletegnet kan ikke være en tom tekst.");
      const deler = tekst.split(s(0));
      if (args.length === 1 || n(1) < 0 || deler.length <= n(1) + 1) return liste(deler.map(str));
      return liste([...deler.slice(0, n(1)), deler.slice(n(1)).join(s(0))].map(str));
    }
    case "splitlines": krev(0); return liste((tekst.endsWith("\n") ? tekst.slice(0, -1) : tekst).split("\n").filter((_, __, alle) => tekst !== "" || alle.length > 1).map(str));
    case "join": {
      krev(1);
      const deler = elementer(args[0]);
      const feil = deler.findIndex(d => d.type !== "str");
      if (feil >= 0) throw new PythonFeil("TypeError", `sequence item ${feil}: expected str instance, ${deler[feil].type} found`, "join() setter bare sammen tekster. Gjør om tallene med str() først.");
      return str(deler.map(d => d.v).join(tekst));
    }
    default: {
      krev(1, 2);
      const mangler = Math.max(0, n(0) - tekst.length);
      const fyll = args.length > 1 ? s(1) : " ";
      // Samme regel som i Python når det ikke går opp på midten.
      const foran = navn === "ljust" ? 0 : navn === "rjust" ? mangler : Math.floor(mangler / 2) + (mangler & n(0) & 1);
      return str(fyll.repeat(foran) + tekst + fyll.repeat(mangler - foran));
    }
  }
}
