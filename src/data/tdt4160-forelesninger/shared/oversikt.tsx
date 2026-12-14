import type { ReactNode } from "react";
import type { Laeringsmal } from "../laeringsmal";

// Gjenbrukbar oversiktsside for TDT4160-forelesningene. Oversikten er en kort miniforelesning:
// 1. Introduksjon: hva forelesningen handler om, hvorfor det er viktig, og hva den bygger på.
// 2. Dette skal du lære: ett klikkbart kort per tema, med spørsmålet temaet svarer på og sentrale begreper.
// 3. Slik henger det sammen: figuren som viser sammenhengen mellom temaene (leveres av hver forelesning).
// 4. Mer om forelesningen: sammenleggbare seksjoner, lukket som standard.
// Stilene ligger i tdt4160.css under «Oversiktssider».

export type OversiktTema = {
  id: number;
  label: string;
  title: string;
  sporsmal: string;
  begreper: string[];
};

export type OversiktDel = { tittel: string; children: ReactNode };

export type ForelesningOversiktProps = {
  base: string; // Adressen til forelesningen, for eksempel «#/fag/tdt4160/forelesninger/f2». Temakortene lenker til …/<tema-ID>.
  intro: ReactNode;
  temaer: OversiktTema[];
  figur: ReactNode;
  laeringsmal?: Laeringsmal[];
  supplerende?: OversiktDel[];
};

export function ForelesningOversikt({ base, intro, temaer, figur, laeringsmal = [], supplerende = [] }: ForelesningOversiktProps) {
  const dekket = new Set(temaer.map(tema => tema.id));
  const ikkeDekket = laeringsmal.filter(mal => !mal.temaer.some(id => dekket.has(id)));

  return (
    <div className="t4160-tema t4160-ov">
      <section className="t4160-ov-intro">{intro}</section>

      <section>
        <h3>Dette skal du lære</h3>
        <ul className="t4160-ov-temaer">
          {temaer.map(tema => (
            <li key={tema.id}>
              <a className="t4160-ov-tema" href={`${base}/${tema.id}`}>
                <span className="t4160-ov-nr">{tema.label ? `Tema ${tema.label}` : "Tema"}</span>
                <strong className="t4160-ov-tittel">{tema.title}</strong>
                <span className="t4160-ov-sporsmal">{tema.sporsmal}</span>
                <span className="t4160-ov-begreper">
                  {tema.begreper.map(begrep => <span key={begrep} className="t4160-ov-begrep">{begrep}</span>)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Slik henger det sammen</h3>
        {figur}
      </section>

      {(laeringsmal.length > 0 || supplerende.length > 0) && (
        <section className="t4160-ov-supp">
          <h3>Mer om forelesningen</h3>
          {laeringsmal.length > 0 && (
            <details className="t4160-ov-del">
              <summary>Offisielle læringsmål</summary>
              <div>
                {temaer.map(tema => {
                  const mal = laeringsmal.filter(item => item.temaer.includes(tema.id));
                  if (mal.length === 0) return null;
                  return (
                    <div key={tema.id}>
                      <h4><a href={`${base}/${tema.id}`}>{tema.label ? `Tema ${tema.label}: ${tema.title}` : tema.title}</a></h4>
                      <ul className="t4160-ov-mal">
                        {mal.map(item => <MalRad key={item.kode + item.tekst} mal={item} />)}
                      </ul>
                    </div>
                  );
                })}
                {ikkeDekket.length > 0 && (
                  <div>
                    <h4>Øvrige mål</h4>
                    <ul className="t4160-ov-mal">
                      {ikkeDekket.map(item => <MalRad key={item.kode + item.tekst} mal={item} />)}
                    </ul>
                  </div>
                )}
              </div>
            </details>
          )}
          {supplerende.map(del => (
            <details key={del.tittel} className="t4160-ov-del">
              <summary>{del.tittel}</summary>
              <div>{del.children}</div>
            </details>
          ))}
        </section>
      )}
    </div>
  );
}

function MalRad({ mal }: { mal: Laeringsmal }) {
  return (
    <li>
      <strong>{mal.kode}</strong> {mal.tekst}
      {mal.delvis && <> <em className="t4160-ov-delvis">{mal.delvis}</em></>}
    </li>
  );
}
