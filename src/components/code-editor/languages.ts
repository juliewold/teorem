// Språkene kodeeditoren kan kjøre. Fagene velger språk med `codeEditor` i fagmodulen (src/subjects/<id>/subject.ts).
import { memo } from "react";
import ARBEIDER from "./python/arbeider.js?raw";
import MILJO from "./python/miljo.py?raw";
import { forklarFeil } from "../code-exercise/feilforklaring";
import { lagSandkasse } from "../code-exercise/sandkasse";
import { PythonCode } from "../exams/examSet/PythonCode";
import type { CodeEditorLanguage } from "../../subjects/types";
import { createPythonSession, type ApneSandkasse } from "./python/pythonSession";
import type { CodeLanguageDefinition } from "./types";

const apnePythonSandkasse: ApneSandkasse = motta => {
  const frame = lagSandkasse(ARBEIDER);
  const onMelding = (e: MessageEvent) => {
    if (e.source === frame.contentWindow) motta(e.data);
  };
  window.addEventListener("message", onMelding);
  // Meldingen kan ikke sendes før iframen har lastet. Meldinger før det legges i kø.
  let lastet = false;
  const ko: object[] = [];
  frame.addEventListener("load", () => {
    lastet = true;
    ko.splice(0).forEach(melding => frame.contentWindow?.postMessage(melding, "*"));
  });
  document.body.appendChild(frame);
  return {
    send(melding) {
      if (lastet) frame.contentWindow?.postMessage(melding, "*");
      else ko.push(melding);
    },
    lukk() {
      window.removeEventListener("message", onMelding);
      frame.remove();
    },
  };
};

// I WebKit (Safari, og alle nettlesere på iPhone) henger Pyodide når et unntak går gjennom flere enn omtrent 400 kall.
// Grensen settes derfor lavere der, slik at uendelig rekursjon gir en vanlig RecursionError.
const WEBKIT_MAKS_DYBDE = 300;
const erWebKit = () => /AppleWebKit/.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent);
const pythonOppsett = () => (erWebKit() ? `${MILJO}\n_MAKS_DYBDE = ${WEBKIT_MAKS_DYBDE}\n` : MILJO);

// Forklaringene i kodeoppgavene viser til «oppgaven». Disse gjelder i editoren.
const EDITOR_FORKLARINGER: Record<string, string> = {
  EOFError: "Programmet ba om flere svar til input() enn det fikk.",
  ModuleNotFoundError: "Modulen finnes ikke i kodeeditoren. Standardbiblioteket og numpy kan brukes.",
  ImportError: "Importen gikk ikke. Sjekk at navnet er riktig.",
  ConnectionError: "Kodeeditoren har ikke tilgang til nettet.",
};

export const CODE_LANGUAGES: Record<CodeEditorLanguage, CodeLanguageDefinition> = {
  python: {
    label: "Python",
    fileName: "main.py",
    starter: 'navn = input("Hva heter du? ")\nprint("Hei,", navn)\n',
    // Fargeleggingen regnes bare ut på nytt når koden endres, ikke hver gang terminalen får ny tekst.
    Highlight: memo(PythonCode),
    createSession: () => createPythonSession(apnePythonSandkasse, pythonOppsett()),
    explain: feil => {
      const forklaring = EDITOR_FORKLARINGER[feil.type] ?? forklarFeil(feil.type, feil.melding);
      return feil.type === "RecursionError" && erWebKit()
        ? `${forklaring} I Safari og på iPhone stopper editoren ved ${WEBKIT_MAKS_DYBDE} kall i dybden.`
        : forklaring;
    },
    canWaitForInput: () => "Suspending" in WebAssembly,
  },
};
