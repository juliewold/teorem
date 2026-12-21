import type { ReactNode } from "react";

// Felles byggeklosser for innholdet i TDT4160-forelesningene: bokser, svar som kan åpnes, figurer og kunnskapstyper.
// Stilene ligger i tdt4160.css.

export type Boksvariant = "tips" | "pensum" | "ikke-pensum" | "eksamen";

export function Boks({ tittel, children, variant = "tips" }: { tittel: string; children: ReactNode; variant?: Boksvariant }) {
  return (
    <aside className={`t4160-boks t4160-boks-${variant}`}>
      <strong>{tittel}</strong>
      <div>{children}</div>
    </aside>
  );
}

// Svaret er gjemt bak en knapp, slik at leseren kan prøve selv før hen ser løsningen.
export function Svar({ sporsmal, children }: { sporsmal: string; children: ReactNode }) {
  return (
    <details className="t4160-svar lec-fold">
      <summary>{sporsmal}</summary>
      <div>{children}</div>
    </details>
  );
}

// Utvidet stoff som ikke trengs for å løse oppgavene, men som gir dypere forståelse.
export function Utvid({ tittel, children }: { tittel: string; children: ReactNode }) {
  return (
    <details className="t4160-utvid lec-fold">
      <summary>{tittel}</summary>
      <div className="t4160-utvid-innhold">{children}</div>
    </details>
  );
}

// Kortet med nummer og tittel som samler et tema i forelesningen.
export function Kort({ nr, tittel, children }: { nr: number; tittel: string; children: ReactNode }) {
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">{nr}</span>
        <span className="t4160-m10-tittel">{tittel}</span>
      </div>
      {children}
    </div>
  );
}

export function Figur({ children, tekst }: { children: ReactNode; tekst: string }) {
  return (
    <figure className="t4160-figur-wrap">
      {children}
      <figcaption>{tekst}</figcaption>
    </figure>
  );
}

// Kunnskapstypene som brukes gjennom hele læremiddelet.
// «Må kunne selv»: du må skrive det ut av hodet på eksamen.
// «Kan slå opp»: det står på referansearket eller i oppgaven, og du må vite hvor.
// «Grunnforståelse»: du trenger det for å forstå oppgaven, men det testes sjelden direkte.
export type Kunnskap = "maa" | "slaa" | "grunn";

const KUNNSKAP_TEKST: Record<Kunnskap, string> = {
  maa: "Må kunne selv",
  slaa: "Kan slå opp",
  grunn: "Grunnforståelse",
};

export function KunnskapsTag({ type }: { type: Kunnskap }) {
  return <span className={`t4160-kt t4160-kt-${type}`}>{KUNNSKAP_TEKST[type]}</span>;
}
