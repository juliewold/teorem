// Worker for kodeeditoren. Den kjører i en isolert iframe (se code-exercise/sandkasse.ts) og lever så lenge
// editorvinduet er åpent, slik at Python bare lastes én gang. Forelderen stopper kode ved å fjerne iframen.

const PYODIDE_JS_URL = "https://cdn.jsdelivr.net/pyodide/v0.28.0/full/pyodide.js";
// Må være lik UTSKRIFTSGRENSE_TEGN i editorProtokoll.ts.
const UTSKRIFTSGRENSE = 50000;

let py = null;
let navnerom = null;
let tegn = 0;
let grenseNådd = false;
let løsSvar = null;

const send = (melding) => self.postMessage(melding);

// Etter grensen sendes ingenting mer. Forelderen fjerner iframen når den får «grense».
function skriv(tekst) {
  if (grenseNådd) return;
  tegn += tekst.length;
  if (tegn > UTSKRIFTSGRENSE) {
    grenseNådd = true;
    send({ type: "grense" });
    return;
  }
  send({ type: "ut", tekst });
}

// input() venter på dette løftet (krever JSPI, se miljo.py).
const spor = () => new Promise((løs) => {
  løsSvar = løs;
  send({ type: "inndata" });
});

async function start(d) {
  importScripts(PYODIDE_JS_URL);
  py = await self.loadPyodide();
  navnerom = py.toPy({});
  navnerom.set("_skriv_js", skriv);
  navnerom.set("_spor_js", spor);
  await py.runPythonAsync(d.python, { globals: navnerom });
  send({ type: "klar" });
}

async function kjor(d) {
  tegn = 0;
  grenseNådd = false;
  // Meldinger om pakkelasting skal ikke havne i terminalen.
  if (d.pakker.length > 0) await py.loadPackage(d.pakker, { messageCallback: () => {} });
  navnerom.set("_kode", d.kode);
  navnerom.set("_inndata", JSON.stringify(d.inndata));
  const svar = await py.runPythonAsync("_kjor(_kode, _inndata)", { globals: navnerom });
  send({ type: "ferdig", feil: svar ? JSON.parse(svar) : null });
}

self.addEventListener("message", (e) => {
  const d = e.data;
  if (!d || typeof d !== "object") return;
  if (d.type === "start") start(d).catch((feil) => send({ type: "lastefeil", melding: String(feil) }));
  // Python selv kan ikke kaste hit. Skjer det, er tolken ødelagt (for eksempel tom for stakk eller minne).
  else if (d.type === "kjor") kjor(d).catch((feil) => send({ type: "krasj", melding: String(feil) }));
  else if (d.type === "svar" && løsSvar) {
    const løs = løsSvar;
    løsSvar = null;
    løs(String(d.tekst));
  }
});
