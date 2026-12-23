// requests i tolken. Ingenting hentes fra nettet: svarene ligger sammen med filene i eksemplene, og adressen står der
// filnavnet ellers står. Innholdet er statuskoden, et mellomrom og teksten tjeneren svarer med. «ConnectionError» og
// «Timeout» gir unntaket med det navnet.

import { fraJson } from "./python-ordbok.ts";
import { INGEN, int, PythonFeil, tekst, type Verdi } from "./python.ts";

export type Nettsvar = { type: "Response"; v: { status: number; tekst: string; url: string } };

export const erAdresse = (navn: string) => /^https?:/.test(navn);

export function hent(args: Verdi[], valg: Map<string, Verdi>, filer: ReadonlyMap<string, string>): Nettsvar {
  if (args[0]?.type !== "str") throw new PythonFeil("TypeError", "get() missing 1 required positional argument: 'url'", "requests.get() trenger adressen som tekst.");
  const params = valg.get("params");
  // Mellomrom skrives som + i en adresse, og æ, ø og å som koder.
  const del = (v: Verdi) => encodeURIComponent(tekst(v)).replace(/%20/g, "+");
  const sporring = params?.type === "dict" ? params.v.filter(([, v]) => v.type !== "NoneType").map(([n, v]) => `${del(n)}=${del(v)}`).join("&") : "";
  const url = args[0].v + (sporring && (args[0].v.includes("?") ? "&" : "?") + sporring);
  const svar = filer.get(url);
  const tjener = /^https?:\/\/[^/?]+/.exec(url)?.[0];
  if (svar === "Timeout") throw new PythonFeil("Timeout", "Read timed out.", "Tjeneren svarte ikke innen tiden var ute.");
  if (svar === "ConnectionError" || (svar === undefined && ![...filer.keys()].some(n => tjener && n.startsWith(tjener)))) {
    throw new PythonFeil("ConnectionError", "Max retries exceeded", "Programmet fikk ikke kontakt med tjeneren.");
  }
  const m = /^(\d{3}) ?([\s\S]*)$/.exec(svar ?? '404 {"feil": "Finnes ikke"}') as RegExpExecArray;
  return { type: "Response", v: { status: Number(m[1]), tekst: m[2], url } };
}

export const SVARDELER = new Set(["status_code", "text", "url", "ok"]);

export function svardel({ v }: Nettsvar, navn: string): Verdi {
  if (navn === "status_code") return int(BigInt(v.status));
  return navn === "ok" ? { type: "bool", v: v.status < 400 } : { type: "str", v: navn === "url" ? v.url : v.tekst };
}

export const SVARMETODER = new Set(["json", "raise_for_status"]);

export function svarmetode({ v }: Nettsvar, navn: string): Verdi {
  if (navn === "json") return fraJson(v.tekst);
  if (v.status < 400) return INGEN;
  throw new PythonFeil("HTTPError", `${v.status} ${v.status < 500 ? "Client" : "Server"} Error`, `Tjeneren svarte med statuskoden ${v.status}.`);
}
