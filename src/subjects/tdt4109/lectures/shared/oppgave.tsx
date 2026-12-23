import type { ReactNode } from "react";
import { Tabell } from "./innhold";

/**
 * En oppgavetekst der delene som blir til kode, er nummerert og understreket. Tabellen under sier hva hver del betyr.
 * I teksten skrives en del som {de to siste dagene}. Delene får nummer i rekkefølge.
 */
export function Oppgavetekst({ tekst, krav }: { tekst: string; krav: ReactNode[] }) {
  let nr = 0;
  return (
    <>
      <p className="itgk-oppgavetekst">
        {tekst.split(/(\{[^}]+\})/).map((bit, i) => bit.startsWith("{") ? <span key={i} className="itgk-krav">{bit.slice(1, -1)}<sup>{++nr}</sup></span> : bit)}
      </p>
      <Tabell kolonner={["Del", "Blir til"]} rader={krav.map((k, i) => [i + 1, k])} />
    </>
  );
}
