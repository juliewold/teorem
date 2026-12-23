import type { ReactNode } from "react";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

// Byggeklossene for teksten i forelesningene. De har ingen rammer eller bakgrunner: kodevinduet er den eneste flaten.

/** En regel som er verdt å huske. Bruk høyst én eller to i hvert tema. */
export function Husk({ children }: { children: ReactNode }) {
  return <p className="itgk-merknad"><strong>Husk:</strong> {children}</p>;
}

export function VanligFeil({ children }: { children: ReactNode }) {
  return <p className="itgk-merknad is-feil"><strong>Vanlig feil:</strong> {children}</p>;
}

export function Tabell({ kolonner, rader }: { kolonner: ReactNode[]; rader: ReactNode[][] }) {
  return (
    <div className="itgk-tabell">
      <table>
        <thead><tr>{kolonner.map((k, i) => <th key={i} scope="col">{k}</th>)}</tr></thead>
        <tbody>{rader.map((rad, i) => <tr key={i}>{rad.map((celle, j) => <td key={j}>{celle}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/** Oppgave med svaret i en lukket del, slik at leseren kan svare først. */
export function ProvSelv({ children, svar }: { children: ReactNode; svar: ReactNode }) {
  return (
    <section>
      <h3>Prøv selv</h3>
      {children}
      <LectureFold title="Vis svaret">{svar}</LectureFold>
    </section>
  );
}

const KUNNSKAP = { maa: "Må kunne selv", slaa: "Kan slå opp", grunn: "Grunnforståelse", utenfor: "Ikke pensum" } as const;
export type Kunnskap = keyof typeof KUNNSKAP;

export function KunnskapsTag({ type }: { type: Kunnskap }) {
  return <span className={`itgk-kt itgk-kt-${type}`}>{KUNNSKAP[type]}</span>;
}
