import type { ReactNode } from "react";
import { Eksamenskort } from "./eksamenskort";

// Eksamensboks for eksamensoppgaver i TDT4160. Bruker det felles eksamenskortet, slik at alle forelesninger
// har samme struktur: oppgave, hva som skal finnes, løsning og svar. Oppgaveteksten er omskrevet med egne ord,
// og kilden (eksamen og oppgavenummer) oppgis alltid.
export function EksamenBoks({ kilde, type = "eksamen", sporsmal, gitt = [], paaKortet = [], kunne = [], steg, svar, merk, finne }: {
  kilde: string;
  type?: "eksamen" | "illustrasjon";
  sporsmal: string | string[];
  gitt?: string[];
  paaKortet?: string[];
  kunne?: string[];
  steg?: ReactNode;
  svar: ReactNode;
  merk?: ReactNode;
  finne?: ReactNode;
}) {
  const deler = Array.isArray(sporsmal) ? sporsmal : [sporsmal];
  return (
    <Eksamenskort
      kilde={kilde}
      type={type}
      oppgave={deler.map((s, n) => <p key={n}>{s}</p>)}
      gitt={gitt}
      referanse={paaKortet.map(hva => ({ hva }))}
      kunne={kunne}
      merk={merk}
      finne={finne}
      losning={steg ?? <p>Løsningen står under svaret.</p>}
      svar={svar}
    />
  );
}

// Nummererte løsningssteg i eksamenskortet. Hvert steg er én kort setning eller ett regnestykke.
export function EksamenSteg({ children }: { children: ReactNode }) {
  return <ol className="t4160-eksamen-stegliste">{children}</ol>;
}
