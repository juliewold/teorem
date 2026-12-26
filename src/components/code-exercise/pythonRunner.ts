// Klienten til Python-workeren. Hver kjøring får sin egen worker, som stoppes når kjøringen er ferdig.
// Da kan ingen endring av moduler, innebygde funksjoner eller globale variabler påvirke neste kjøring eller testene.
// Tidsgrensen stopper workeren hvis studentens kode kjører for lenge, så en uendelig løkke aldri låser siden.
import type { Feil, Kodetest, Testsvar } from "./types";

export const TIDSGRENSE_KJORING_MS = 4000;
const TIDSGRENSE_LASTING_MS = 60000;

export type Kjoring =
  | { status: "ferdig"; utskrift: string; feil: Feil | null; tester: Testsvar[] }
  | { status: "stoppet" }
  | { status: "lastefeil"; melding: string };

/**
 * Fasen som vises mens kjøringen pågår. `laster-forste` er første lasting i denne siden, som tar lengst tid,
 * fordi Python hentes over nettet. Senere lastinger bruker nettleserens mellomlagring.
 */
export type Fase = "laster-forste" | "laster" | "kjorer";

let harLastetPython = false;

type Ut =
  | { type: "klar" }
  | { type: "lastefeil"; melding: string }
  | { type: "resultat"; utskrift: string; feil: Feil | null; tester: Testsvar[] };

type Aktiv = {
  worker: Worker;
  klar: Promise<void>;
  venter: ((svar: Kjoring) => void) | null;
};

function start(): Aktiv {
  const worker = new Worker(new URL("./pythonWorker.ts", import.meta.url), { type: "module" });
  let klarRes: () => void = () => {};
  let klarFeil: (e: Error) => void = () => {};
  const klar = new Promise<void>((res, rej) => { klarRes = res; klarFeil = rej; });
  klar.catch(() => {});
  const a: Aktiv = { worker, klar, venter: null };

  worker.onmessage = (e: MessageEvent<Ut>) => {
    const d = e.data;
    if (d.type === "klar") { harLastetPython = true; klarRes(); }
    else if (d.type === "lastefeil") klarFeil(new Error(d.melding));
    else if (d.type === "resultat") {
      const venter = a.venter;
      a.venter = null;
      venter?.({ status: "ferdig", utskrift: d.utskrift, feil: d.feil, tester: d.tester });
    }
  };
  worker.onerror = () => {
    klarFeil(new Error("Workeren stoppet uventet."));
    a.venter?.({ status: "stoppet" });
    a.venter = null;
  };
  return a;
}

function stopp(a: Aktiv): void {
  a.worker.terminate();
  a.venter?.({ status: "stoppet" });
  a.venter = null;
}

function medFrist<T>(løfte: Promise<T>, ms: number, timeout: () => T): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const frist = new Promise<T>(resolve => { timer = setTimeout(() => resolve(timeout()), ms); });
  return Promise.race([løfte, frist]).finally(() => clearTimeout(timer));
}

/**
 * Kjører studentens kode og testkallene i en ny worker. Gir `stoppet` hvis kjøringen tar for lang tid.
 * `onFase` får vite når Python lastes, og når selve kjøringen starter.
 */
export async function kjorPython(
  kode: string,
  tester: readonly Kodetest[],
  onFase?: (fase: Fase) => void,
): Promise<Kjoring> {
  const a = start();
  onFase?.(harLastetPython ? "laster" : "laster-forste");
  try {
    await medFrist(a.klar, TIDSGRENSE_LASTING_MS, () => { throw new Error("Tidsgrense ved lasting."); });
  } catch {
    stopp(a);
    return { status: "lastefeil", melding: "Python kunne ikke lastes. Sjekk nettforbindelsen og prøv igjen." };
  }

  onFase?.("kjorer");
  const svar = new Promise<Kjoring>(resolve => {
    a.venter = resolve;
    a.worker.postMessage({ type: "kjor", kode, tester });
  });
  try {
    return await medFrist(svar, TIDSGRENSE_KJORING_MS, (): Kjoring => ({ status: "stoppet" }));
  } finally {
    // Workeren brukes bare til én kjøring. Den stoppes uansett utfall.
    stopp(a);
  }
}
