// Styrer én Python-tolk for kodeeditoren: laster den ved første kjøring, gjenbruker den, og fjerner den når koden
// må stoppes. Selve iframen kommer utenfra (pythonSandbox.ts), slik at denne logikken kan testes uten nettleser.
import { finnPakker, MAKS_KODE_TEGN } from "../../code-exercise/kjoremiljoProtokoll.ts";
import type { CodeSession, RunEvents, RunResult } from "../types.ts";
import { lesMelding } from "./editorProtokoll.ts";

export const TIDSGRENSE_KJORING_MS = 30_000;
export const TIDSGRENSE_LASTING_MS = 60_000;

export type Sandkasse = { send(melding: object): void; lukk(): void };
export type ApneSandkasse = (motta: (data: unknown) => void) => Sandkasse;

export function createPythonSession(apne: ApneSandkasse, python: string): CodeSession {
  let sandkasse: Sandkasse | null = null;
  let klar = false;
  // Kjøringen som pågår. Meldinger utenom en kjøring ignoreres.
  let aktiv: { motta(data: unknown): void; svar(tekst: string): void; stopp(): void } | null = null;

  const fjern = () => {
    sandkasse?.lukk();
    sandkasse = null;
    klar = false;
  };

  function run(kode: string, inndata: readonly string[], events: RunEvents): Promise<RunResult> {
    aktiv?.stopp();
    if (kode.length > MAKS_KODE_TEGN) return Promise.resolve({ status: "forlang" });

    return new Promise(løs => {
      let timer: ReturnType<typeof setTimeout> | undefined;
      // Kjøretiden som er igjen. Klokken står mens programmet venter på et svar fra brukeren.
      let igjen = TIDSGRENSE_KJORING_MS;
      let startet = 0;
      let venter = false;

      const ferdig = (resultat: RunResult, behold = false) => {
        clearTimeout(timer);
        aktiv = null;
        if (!behold) fjern();
        løs(resultat);
      };
      const taTid = () => {
        startet = Date.now();
        clearTimeout(timer);
        timer = setTimeout(() => ferdig({ status: "tidsgrense" }), igjen);
      };
      const start = () => {
        igjen = TIDSGRENSE_KJORING_MS;
        events.phase("kjorer");
        sandkasse?.send({ type: "kjor", kode, pakker: finnPakker(kode), inndata: [...inndata] });
        taTid();
      };

      aktiv = {
        motta(data) {
          const m = lesMelding(data);
          if (!m) return;
          if (m.type === "klar" && !klar) {
            klar = true;
            start();
          } else if (m.type === "lastefeil") {
            ferdig({ status: "lastefeil" });
          } else if (!klar) {
            return;
          } else if (m.type === "ut") {
            events.output(m.tekst);
          } else if (m.type === "inndata" && !venter) {
            venter = true;
            clearTimeout(timer);
            igjen = Math.max(0, igjen - (Date.now() - startet));
            events.phase("venter");
          } else if (m.type === "grense") {
            ferdig({ status: "utskriftsgrense" });
          } else if (m.type === "krasj") {
            ferdig({ status: "krasj", melding: m.melding });
          } else if (m.type === "ferdig") {
            ferdig({ status: "ferdig", feil: m.feil }, true);
          }
        },
        svar(tekst) {
          if (!venter) return;
          venter = false;
          events.phase("kjorer");
          sandkasse?.send({ type: "svar", tekst });
          taTid();
        },
        stopp: () => ferdig({ status: "stoppet" }),
      };

      if (klar) {
        start();
        return;
      }
      events.phase("laster");
      timer = setTimeout(() => ferdig({ status: "lastefeil" }), TIDSGRENSE_LASTING_MS);
      try {
        sandkasse = apne(data => aktiv?.motta(data));
        sandkasse.send({ type: "start", python });
      } catch {
        ferdig({ status: "lastefeil" });
      }
    });
  }

  return {
    run,
    answer: tekst => aktiv?.svar(tekst),
    stop: () => aktiv?.stopp(),
    dispose() {
      aktiv?.stopp();
      fjern();
    },
  };
}
