// Kjøremiljøet for kodeoppgaver. Dette skriptet kjører i en iframe med sandbox="allow-scripts" og uten
// same-origin. Iframen har derfor egen opprinnelse uten tilgang til Teorems innlogging, cookies, lagring eller
// API-er. Forelderen styrer tidsgrensen og fjerner iframen når en kjøring er ferdig. Her skjer bare kjøringen.
// Meldinger tas bare imot fra forelderen, og bare kjente typer behandles.

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.28.0/full/pyodide.mjs";
// Må være lik UTSKRIFTSGRENSE_TEGN i kjoremiljoProtokoll.ts.
const UTSKRIFTSGRENSE = 4000;

let utskrift = [];
let utskriftTegn = 0;
let stum = false;
let grenseNådd = false;

// Tilfeldig token for denne kjøringen, satt fra oppsett-meldingen. Den finnes bare i denne modulen,
// så elevkoden i Python kan ikke lese den.
let token = null;

const send = (melding) => parent.postMessage({ ...melding, token }, "*");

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
  const { loadPyodide } = await import(PYODIDE_URL);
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
window.addEventListener("message", (e) => {
  if (e.source !== parent) return;
  const d = e.data;
  if (!d || typeof d !== "object") return;
  if (d.type === "oppsett") kø = kø.then(() => oppsett(d)).catch(sendFeil);
  else if (d.type === "kjor") kø = kø.then(() => kjor(d)).catch(sendFeil);
});
