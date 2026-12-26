// Kjøremiljøet for kodeoppgaver. Dette er en Web Worker, som iframen starter for hver kjøring.
// Iframen har egen opprinnelse (sandbox="allow-scripts" uten same-origin), så den har ingen tilgang til Teorems
// innlogging, cookies, lagring eller API-er. Workeren kjører på egen tråd. Da blokkerer en endeløs løkke ikke
// siden, og tidsgrensen i forelderen virker også i Safari, der iframen ellers deler hovedtråden med siden.
// Iframen videresender meldinger mellom forelderen og workeren. Svar får tokenen fra workeren selv.

// Klassisk skript, lastet med importScripts. En ES-modul-import fra CDN i en modul-arbeider feilet i Chromium
// under CSP. Med importScripts fungerer lasting i Chromium og WebKit.
const PYODIDE_JS_URL = "https://cdn.jsdelivr.net/pyodide/v0.28.0/full/pyodide.js";
// Må være lik UTSKRIFTSGRENSE_TEGN i kjoremiljoProtokoll.ts.
const UTSKRIFTSGRENSE = 4000;

let utskrift = [];
let utskriftTegn = 0;
let stum = false;
let grenseNådd = false;

// Tilfeldig token for denne kjøringen, satt fra oppsett-meldingen. Den finnes bare i denne modulen,
// så elevkoden i Python kan ikke lese den.
let token = null;

const send = (melding) => self.postMessage({ ...melding, token });

// Returnerer false når grensen er nådd, slik at Python-siden stopper koden med en gang.
function skriv(linje) {
  if (grenseNådd) return false;
  if (stum) return true;
  utskriftTegn += String(linje).length + 1;
  if (utskriftTegn > UTSKRIFTSGRENSE) {
    grenseNådd = true;
    return false;
  }
  utskrift.push(String(linje));
  return true;
}

let py = null;
const klar = (async () => {
  importScripts(PYODIDE_JS_URL);
  const { loadPyodide } = self;
  py = await loadPyodide({ stdout: skriv, stderr: skriv });
  send({ type: "klar" });
})().catch((e) => send({ type: "lastefeil", melding: String(e) }));

// Pyodide-objekter må frigjøres. Resultatet gjøres om til vanlige JavaScript-objekter først.
function tilJs(proxy) {
  if (!proxy) return null;
  const verdi = proxy.toJs({ dict_converter: Object.fromEntries });
  proxy.destroy();
  return verdi;
}

function sendFeil(e) {
  send({ type: "resultat", utskrift: "", feil: { type: "Feil", melding: String(e), linje: null }, tester: [] });
}

async function oppsett(d) {
  token = typeof d.token === "string" ? d.token : null;
  await klar;
  if (!py) return;
  if (Array.isArray(d.pakker) && d.pakker.length > 0) await py.loadPackage(d.pakker);
  py.globals.set("_konfig_json", d.konfig);
  py.globals.set("_skriv_js", skriv);
  await py.runPythonAsync(d.python);
  send({ type: "oppsett-klar" });
}

async function kjor(d) {
  await klar;
  if (!py) return;
  utskrift = [];
  utskriftTegn = 0;
  grenseNådd = false;
  stum = false;

  const visning = py.globals.get("_kjor_visning");
  const visningSvar = visning(d.kode);
  visning.destroy();
  if (grenseNådd || visningSvar === "grense") {
    send({ type: "utskriftsgrense" });
    return;
  }
  const feilVisning = tilJs(visningSvar);
  if (feilVisning) {
    send({ type: "resultat", utskrift: utskrift.join("\n"), feil: feilVisning, tester: [] });
    return;
  }

  stum = true;
  const test = py.globals.get("_kjor_test");
  const tester = [];
  for (const t of d.tester) {
    tester.push({ kall: t.kall, ...tilJs(test(d.kode, t.kall, t.forventet)) });
  }
  test.destroy();
  stum = false;
  send({ type: "resultat", utskrift: utskrift.join("\n"), feil: null, tester });
}

let kø = Promise.resolve();
// Workeren får bare meldinger fra iframen, og iframen er den eneste som har en referanse til den.
self.addEventListener("message", (e) => {
  const d = e.data;
  if (!d || typeof d !== "object") return;
  if (d.type === "oppsett") kø = kø.then(() => oppsett(d)).catch(sendFeil);
  else if (d.type === "kjor") kø = kø.then(() => kjor(d)).catch(sendFeil);
});
