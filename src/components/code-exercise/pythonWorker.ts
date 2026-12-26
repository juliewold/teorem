// Kjører studentens Python i en egen worker. Workeren deler ikke DOM, innlogging eller lagring med siden,
// og Pyodide lastes først når den trengs. Hver kjøring får et nytt navnerom.
import type { Feil, Kodetest, Testsvar } from "./types";

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.mjs";

type Inn = { type: "kjor"; kode: string; tester: readonly Kodetest[] };
type Ut =
  | { type: "klar" }
  | { type: "lastefeil"; melding: string }
  | { type: "resultat"; utskrift: string; feil: Feil | null; tester: Testsvar[] };

type PyProxy = {
  (...args: unknown[]): PyProxy;
  toJs(options?: { dict_converter?: (entries: [unknown, unknown][]) => unknown }): unknown;
  destroy(): void;
  get(navn: string): PyProxy;
};
type PythonFeilType = new (...args: never[]) => { type: string; message: string };
type Pyodide = {
  globals: PyProxy;
  ffi: { PythonError: PythonFeilType };
  runPython(kode: string, options?: { globals?: PyProxy; filename?: string }): unknown;
  setStdout(options: { batched: (linje: string) => void }): void;
  setStderr(options: { batched: (linje: string) => void }): void;
};

// Blokkerer moduler som gir tilgang til nettleseren (js, pyodide) og installering av pakker, og input().
const SIKKERHET = `
import builtins as _b
_blokkert = ("js", "pyodide", "pyodide_js", "_pyodide", "micropip")
_innebygd_import = _b.__import__
def _sikker_import(navn, *args, **kwargs):
    if navn.split(".")[0] in _blokkert:
        raise ImportError("Modulen " + navn + " kan ikke brukes i denne oppgaven.")
    return _innebygd_import(navn, *args, **kwargs)
_b.__import__ = _sikker_import
def _ikke_input(*args, **kwargs):
    raise RuntimeError("input() kan ikke brukes i denne oppgaven.")
_b.input = _ikke_input
`;

// Kjører ett testkall i navnerommet til studentens kode. Feil i kallet blir en svarverdi, ikke en avbrytelse.
const TESTHJELP = `
def _kjor_test(kall, forventet):
    try:
        forventet_verdi = eval(forventet)
        forventet_tekst = repr(forventet_verdi)
    except Exception as e:
        return {"feil": {"type": "TestFeil", "melding": "Det ventede svaret kan ikke regnes ut: " + str(e), "linje": None}, "fikk": None, "forventet": None, "ok": False}
    try:
        fikk = eval(kall)
    except Exception as e:
        return {"feil": {"type": type(e).__name__, "melding": str(e), "linje": None}, "fikk": None, "forventet": forventet_tekst, "ok": False}
    try:
        ok = bool(fikk == forventet_verdi)
    except Exception:
        ok = False
    return {"feil": None, "fikk": repr(fikk), "forventet": forventet_tekst, "ok": ok}
`;

const ctx = self as unknown as { postMessage(melding: Ut): void; onmessage: ((e: MessageEvent<Inn>) => void) | null };

let pyodide: Pyodide | null = null;

function tilFeil(e: { type: string; message: string }): Feil {
  const linjer = e.message.trim().split("\n");
  const siste: string = linjer.reverse().find((linje: string) => /^\w[\w.]*(: |$)/.test(linje)) ?? "";
  const skille = siste.indexOf(": ");
  const treff = [...e.message.matchAll(/File "<elev>", line (\d+)/g)];
  return {
    type: e.type,
    melding: skille >= 0 ? siste.slice(skille + 2) : "",
    linje: treff.length ? Number(treff[treff.length - 1][1]) : null,
  };
}

async function last(): Promise<Pyodide> {
  const modul = await import(/* @vite-ignore */ PYODIDE_URL) as { loadPyodide: () => Promise<Pyodide> };
  const lastet = await modul.loadPyodide();
  lastet.runPython(SIKKERHET);
  return lastet;
}

const klarForKjoring = last().then(
  (lastet) => { pyodide = lastet; ctx.postMessage({ type: "klar" }); },
  (e: unknown) => ctx.postMessage({ type: "lastefeil", melding: String(e) }),
);

function kjor(inn: Inn): void {
  if (!pyodide) return;
  const py = pyodide;
  const utskrift: string[] = [];
  py.setStdout({ batched: linje => utskrift.push(linje) });
  py.setStderr({ batched: linje => utskrift.push(linje) });

  const navnerom = py.globals.get("dict")();
  let feil: Feil | null = null;
  const tester: Testsvar[] = [];
  try {
    py.runPython(inn.kode, { globals: navnerom, filename: "<elev>" });
  } catch (e) {
    feil = e instanceof py.ffi.PythonError
      ? tilFeil(e)
      : { type: "Feil", melding: String(e), linje: null };
  }

  if (!feil) {
    py.runPython(TESTHJELP, { globals: navnerom });
    const hjelp = navnerom.get("_kjor_test");
    for (const test of inn.tester) {
      const svar = hjelp(test.kall, test.forventet);
      const v = svar.toJs({ dict_converter: Object.fromEntries }) as {
        feil: Feil | null; fikk: string | null; forventet: string | null; ok: boolean;
      };
      svar.destroy();
      // Pyodide gjør Python-None om til undefined, så verdiene normaliseres til null her.
      const feil = v.feil ? { type: v.feil.type, melding: v.feil.melding ?? "", linje: v.feil.linje ?? null } : null;
      tester.push({ kall: test.kall, forventet: v.forventet ?? null, fikk: v.fikk ?? null, ok: v.ok, feil });
    }
    hjelp.destroy();
  }
  navnerom.destroy();

  ctx.postMessage({ type: "resultat", utskrift: utskrift.join("\n"), feil, tester });
}

ctx.onmessage = (e: MessageEvent<Inn>) => {
  if (e.data.type !== "kjor") return;
  klarForKjoring.then(() => {
    try {
      kjor(e.data);
    } catch (feil) {
      // Svar alltid, så siden ikke venter til tidsgrensen ved en intern feil.
      ctx.postMessage({ type: "resultat", utskrift: "", feil: { type: "Feil", melding: String(feil), linje: null }, tester: [] });
    }
  });
};
