// Kjører studentens kode i en ny, sandboxet iframe (sandkasse.ts) for hver kjøring. Forelderen styrer tidsgrensene
// og fjerner iframen når kjøringen er ferdig, uansett om den lyktes. Da kan ingen tilstand fra én kjøring påvirke
// en annen.
import KJOREMILJO_JS from "./kjoremiljo.js?raw";
import KJOREMILJO_PY from "./kjoremiljo.py?raw";
import { byggOppsett, validerUt, type Ut } from "./kjoremiljoProtokoll";
import { lagSandkasse } from "./sandkasse";
import type { Feil, Kodeoppgave, Testsvar } from "./types";

export const TIDSGRENSE_KJORING_MS = 4000;
export const TIDSGRENSE_LASTING_MS = 60000;

export type Kjoring =
  | { status: "ferdig"; utskrift: string; feil: Feil | null; tester: Testsvar[] }
  | { status: "stoppet" }
  | { status: "utskriftsgrense" }
  | { status: "ugyldig"; melding: string }
  | { status: "lastefeil"; melding: string };

/** Fasen som vises mens kjøringen pågår. `laster-forste` er første lasting i denne siden. */
export type Fase = "laster-forste" | "laster" | "kjorer";

let harLastetPython = false;

type Kanal = {
  vent(typer: readonly Ut["type"][], ms: number): Promise<Ut>;
  send(melding: object): void;
  settToken(token: string): void;
  lukk(): void;
};

/** Ny tilfeldig token for hver kjøring. Den sendes i oppsettet, og må følge med alle svar fra iframen. */
function lagToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
}

/** Lytter bare på meldinger fra iframen vi opprettet, med riktig token, og gir dem ut i den rekkefølgen de kommer. */
function lagKanal(frame: HTMLIFrameElement): Kanal {
  const mottatt: Ut[] = [];
  let venter: { typer: readonly Ut["type"][]; løs: (u: Ut) => void } | null = null;
  let token: string | null = null;

  const onMelding = (e: MessageEvent) => {
    if (e.source !== frame.contentWindow) return;
    const u = validerUt(e.data, token);
    if (!u) return;
    const v = venter;
    if (v && v.typer.includes(u.type)) {
      venter = null;
      v.løs(u);
    } else {
      mottatt.push(u);
    }
  };
  window.addEventListener("message", onMelding);

  return {
    vent(typer, ms) {
      const i = mottatt.findIndex(u => typer.includes(u.type));
      if (i >= 0) return Promise.resolve(mottatt.splice(i, 1)[0]);
      return new Promise<Ut>((løs, avvis) => {
        const timer = setTimeout(() => {
          venter = null;
          avvis(new Error("tidsgrense"));
        }, ms);
        venter = { typer, løs: (u) => { clearTimeout(timer); løs(u); } };
      });
    },
    send(melding) {
      frame.contentWindow?.postMessage(melding, "*");
    },
    settToken(ny) {
      token = ny;
    },
    lukk() {
      window.removeEventListener("message", onMelding);
      frame.remove();
    },
  };
}

/**
 * Kjører kode og tester for en oppgave. Gir `stoppet` hvis kjøringen tar for lang tid, og `utskriftsgrense`
 * hvis koden skriver ut for mye. Iframen fjernes alltid til slutt.
 */
export async function kjorPython(
  oppgave: Kodeoppgave,
  kode: string,
  onFase?: (fase: Fase) => void,
): Promise<Kjoring> {
  let oppsett: { pakker: string[]; konfig: string };
  try {
    oppsett = byggOppsett(oppgave, kode);
  } catch (e) {
    return { status: "ugyldig", melding: e instanceof Error ? e.message : String(e) };
  }

  const frame = lagSandkasse(KJOREMILJO_JS);
  const kanal = lagKanal(frame);
  document.body.appendChild(frame);
  // Hvilken del av kjøringen som pågår, så en tidsgrense gir riktig melding.
  let del: "lasting" | "oppsett" | "kjoring" = "lasting";

  try {
    onFase?.(harLastetPython ? "laster" : "laster-forste");
    const klar = await kanal.vent(["klar", "lastefeil"], TIDSGRENSE_LASTING_MS);
    if (klar.type === "lastefeil") {
      return { status: "lastefeil", melding: "Python kunne ikke lastes. Sjekk nettforbindelsen og prøv igjen." };
    }
    harLastetPython = true;
    del = "oppsett";

    const token = lagToken();
    kanal.settToken(token);
    kanal.send({ type: "oppsett", token, pakker: oppsett.pakker, python: KJOREMILJO_PY, konfig: oppsett.konfig });
    const klarOppsett = await kanal.vent(["oppsett-klar", "lastefeil"], TIDSGRENSE_LASTING_MS);
    if (klarOppsett.type === "lastefeil") {
      return { status: "lastefeil", melding: "Tilleggspakkene kunne ikke lastes. Prøv igjen." };
    }

    onFase?.("kjorer");
    del = "kjoring";
    kanal.send({
      type: "kjor",
      kode,
      tester: oppgave.tester.map(t => ({ kall: t.kall, forventet: t.forventet })),
    });
    const svar = await kanal.vent(["resultat", "utskriftsgrense"], TIDSGRENSE_KJORING_MS);
    if (svar.type === "utskriftsgrense") return { status: "utskriftsgrense" };
    if (svar.type === "resultat") {
      return { status: "ferdig", utskrift: svar.utskrift, feil: svar.feil, tester: svar.tester };
    }
    return { status: "stoppet" };
  } catch {
    // Tidsgrensen er nådd. Iframen fjernes under, og det stopper alt som kjører der.
    if (del === "lasting") {
      return { status: "lastefeil", melding: "Python kunne ikke lastes. Sjekk nettforbindelsen og prøv igjen." };
    }
    if (del === "oppsett") {
      return { status: "lastefeil", melding: "Tilleggspakkene kunne ikke lastes. Prøv igjen." };
    }
    return { status: "stoppet" };
  } finally {
    kanal.lukk();
  }
}
