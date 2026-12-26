// Klienten til Python-workeren. Har én worker om gangen. Stopper workeren hvis kjøringen tar for lang tid,
// slik at en uendelig løkke aldri låser siden. Neste kjøring starter en ny worker.
import type { Feil, Kodetest, Testsvar } from "./types";

export const TIDSGRENSE_KJORING_MS = 4000;
const TIDSGRENSE_LASTING_MS = 60000;

export type Kjoring =
  | { status: "ferdig"; utskrift: string; feil: Feil | null; tester: Testsvar[] }
  | { status: "stoppet" }
  | { status: "lastefeil"; melding: string };

type Ut =
  | { type: "klar" }
  | { type: "lastefeil"; melding: string }
  | { type: "resultat"; utskrift: string; feil: Feil | null; tester: Testsvar[] };

type Aktiv = {
  worker: Worker;
  klar: Promise<void>;
  venter: ((svar: Kjoring) => void) | null;
};

let aktiv: Aktiv | null = null;

function start(): Aktiv {
  const worker = new Worker(new URL("./pythonWorker.ts", import.meta.url), { type: "module" });
  let klarRes: () => void = () => {};
  let klarFeil: (e: Error) => void = () => {};
  const klar = new Promise<void>((res, rej) => { klarRes = res; klarFeil = rej; });
  klar.catch(() => {});
  const a: Aktiv = { worker, klar, venter: null };

  worker.onmessage = (e: MessageEvent<Ut>) => {
    const d = e.data;
    if (d.type === "klar") klarRes();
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
    if (aktiv === a) aktiv = null;
  };
  return a;
}

function stopp(a: Aktiv): void {
  a.worker.terminate();
  if (aktiv === a) aktiv = null;
  a.venter?.({ status: "stoppet" });
  a.venter = null;
}

function medFrist<T>(løfte: Promise<T>, ms: number, timeout: () => T): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const frist = new Promise<T>(resolve => { timer = setTimeout(() => resolve(timeout()), ms); });
  return Promise.race([løfte, frist]).finally(() => clearTimeout(timer));
}

/** Kjører studentens kode og testkallene. Gir `stoppet` hvis kjøringen tar for lang tid. */
export async function kjorPython(kode: string, tester: readonly Kodetest[]): Promise<Kjoring> {
  const a = aktiv ?? (aktiv = start());
  try {
    await medFrist(a.klar, TIDSGRENSE_LASTING_MS, () => { throw new Error("Tidsgrense ved lasting."); });
  } catch {
    stopp(a);
    return { status: "lastefeil", melding: "Python kunne ikke lastes. Sjekk nettforbindelsen og prøv igjen." };
  }

  const svar = new Promise<Kjoring>(resolve => {
    a.venter = resolve;
    a.worker.postMessage({ type: "kjor", kode, tester });
  });
  const resultat = await medFrist(svar, TIDSGRENSE_KJORING_MS, (): Kjoring => ({ status: "stoppet" }));
  if (resultat.status === "stoppet") stopp(a);
  return resultat;
}
