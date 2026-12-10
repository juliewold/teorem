import type { ReactNode } from "react";

// Eksamensboksen i F1, F2 og E1. Den er bygget likt som i F3 og F4: kilde og spørsmål øverst, så hva som er gitt,
// hva som står på referansekortet og hva du må kunne selv. Løsningen står under «Forslag til svar».
// Spørsmålene er omskrevet med egne ord. Kilden (eksamen og oppgavenummer) oppgis alltid.

type KategoriType = "gitt" | "ref" | "kunne";

function Kategori({ type, liste }: { type: KategoriType; liste: string[] }) {
  if (liste.length === 0) return null;
  const etikett = type === "gitt" ? "Gitt" : type === "ref" ? "Referansekortet" : "Må kunne";
  return (
    <span className={`t4160-kat t4160-kat-${type}`}>
      <span className="t4160-kat-navn">{etikett}:</span> {liste.join(" · ")}
    </span>
  );
}

export function EksamenBoks({ kilde, sporsmal, gitt = [], ref = [], kunne = [], steg, svar }: {
  kilde: string;
  sporsmal: string;
  gitt?: string[];
  ref?: string[];
  kunne?: string[];
  steg?: ReactNode;
  svar: ReactNode;
}) {
  return (
    <section className="t4160-eksamen" aria-label={kilde}>
      <header className="t4160-eksamen-hode">
        <span className="t4160-eksamen-kilde">{kilde}</span>
        <p className="t4160-eksamen-sporsmal">{sporsmal}</p>
      </header>
      <div className="t4160-kat-rad">
        <Kategori type="gitt" liste={gitt} />
        <Kategori type="ref" liste={ref} />
        <Kategori type="kunne" liste={kunne} />
      </div>
      {steg && <div className="t4160-eksamen-steg">{steg}</div>}
      <details className="t4160-svar t4160-svar-eksamen">
        <summary>Forslag til svar</summary>
        <div className="t4160-svar-innhold">{svar}</div>
      </details>
    </section>
  );
}

// Nummererte steg i en eksamensboks. Hvert steg er én kort setning eller ett regnestykke.
export function EksamenSteg({ children }: { children: ReactNode }) {
  return <ol className="t4160-eksamen-stegliste">{children}</ol>;
}
