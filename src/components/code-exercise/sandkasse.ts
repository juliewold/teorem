// Den isolerte rammen som brukerens kode kjører i. Iframen har egen opprinnelse (sandbox="allow-scripts" uten
// same-origin), så koden får ikke tilgang til Teorems innlogging, cookies, lagring eller API-er. Brukes både av
// kodeoppgavene og av kodeeditoren, slik at begge har de samme grensene.

/** Innholdspolicyen for iframen. Den tillater bare Pyodide fra jsDelivr, og ingen annen nettverkstilgang. */
const CSP = [
  "default-src 'none'",
  "script-src 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' https://cdn.jsdelivr.net",
  "worker-src blob:",
  "connect-src https://cdn.jsdelivr.net",
  "style-src 'unsafe-inline'",
  "img-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

// Iframen starter workeren fra en blob-URL og videresender meldinger mellom forelderen og workeren.
// Workeren kjører på egen tråd, så en endeløs løkke ikke blokkerer siden, også i Safari.
function side(arbeider: string): string {
  const somTekst = JSON.stringify(arbeider).replace(/</g, "\\u003c");
  return `<!doctype html><html lang="nb"><head><meta charset="utf-8">` +
    `<meta http-equiv="Content-Security-Policy" content="${CSP}"></head>` +
    `<body><script type="module">` +
    `try {` +
    `const arbeider = new Worker(URL.createObjectURL(new Blob([${somTekst}], { type: "text/javascript" })));` +
    `arbeider.onmessage = (e) => parent.postMessage(e.data, "*");` +
    `arbeider.onerror = () => parent.postMessage({ type: "lastefeil" }, "*");` +
    `window.addEventListener("message", (e) => { if (e.source === parent) arbeider.postMessage(e.data); });` +
    `} catch (e) { parent.postMessage({ type: "lastefeil", melding: String(e) }, "*"); }` +
    `</script></body></html>`;
}

/** Lager en skjult, isolert iframe som kjører workerkoden. Kalleren legger den i dokumentet og fjerner den. */
export function lagSandkasse(arbeider: string): HTMLIFrameElement {
  const frame = document.createElement("iframe");
  frame.setAttribute("sandbox", "allow-scripts");
  frame.setAttribute("title", "Kjøring av kode");
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  frame.style.display = "none";
  frame.srcdoc = side(arbeider);
  return frame;
}
