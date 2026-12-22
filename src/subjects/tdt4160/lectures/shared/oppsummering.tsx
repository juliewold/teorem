import type { ReactNode } from "react";

// Byggeklosser for oppsummeringstemaet («Oppsummering») i hver TDT4160-forelesning.
// Oppsummeringen er eksamensrepetisjon: korte punkter, figurer og tabeller. Den gjentar ikke forelesningen.
// Læringsmålene står i forelesningens oversikt, ikke her.
// Stilene ligger i tdt4160.css under «Oppsummering».

// Sentrale begreper: term og kort forklaring.
export function OppsummeringBegreper({ rader }: { rader: [string, ReactNode][] }) {
  return (
    <dl className="t4160-opps-begreper">
      {rader.map(([navn, forklaring]) => (
        <div key={navn}>
          <dt>{navn}</dt>
          <dd>{forklaring}</dd>
        </div>
      ))}
    </dl>
  );
}

// Formler og huskeregler. Hver linje er én regel.
export function OppsummeringFormler({ linjer }: { linjer: ReactNode[] }) {
  return (
    <div className="t4160-opps-formler">
      {linjer.map((linje, i) => <p key={i} className="t4160-formel">{linje}</p>)}
    </div>
  );
}

// Figurer står i en egen blokk med luft rundt, slik at de skilles fra teksten.
export function OppsummeringFigurer({ children }: { children: ReactNode }) {
  return <div className="t4160-opps-figurer">{children}</div>;
}

// Hva studenten må kunne løse på eksamen. Kilden står alltid oppgitt, slik at det er synlig hvor oppgaven kommer fra.
export function OppsummeringEksamen({ oppgaver }: { oppgaver: { kilde: string; kunne: string }[] }) {
  return (
    <ul className="t4160-opps-eksamen">
      {oppgaver.map(({ kilde, kunne }) => (
        <li key={kilde + kunne}>
          <strong>{kilde}</strong>: {kunne}
        </li>
      ))}
    </ul>
  );
}

// Tabell for sammenligning. Brukes der tre eller flere varianter skal leses av mot hverandre.
export function OppsummeringTabell({ kolonner, rader }: { kolonner: string[]; rader: ReactNode[][] }) {
  return (
    <table className="t4160-tabell t4160-opps-tabell">
      <thead>
        <tr>{kolonner.map(k => <th key={k}>{k}</th>)}</tr>
      </thead>
      <tbody>
        {rader.map((rad, i) => (
          <tr key={i}>{rad.map((celle, j) => <td key={j}>{celle}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}
