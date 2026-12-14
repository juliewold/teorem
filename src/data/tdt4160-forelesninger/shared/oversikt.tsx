import { Fragment, type ReactNode } from "react";
import { brikkeStil } from "./farger";
import type { Laeringsmal } from "../laeringsmal";

// Gjenbrukbar oversiktsside for TDT4160-forelesningene. Oversikten gir et mentalt kart over stoffet, ikke en full gjennomgang:
// 1. Ett kort avsnitt om hva forelesningen handler om.
// 2. En kort introduksjon til hvert tema, i forelesningens rekkefølge, med én hovedfigur. Hvert tema har en lenke til den detaljerte gjennomgangen.
// 3. Eventuelt en avsluttende figur som viser hvordan temaene henger sammen.
// 4. Sammenleggbare seksjoner, lukket som standard: læringsmål, pensum, referansekort, eksamensoppgaver, øvinger og kunnskapstyper.
// Stilene ligger i tdt4160.css under «Oversiktssider».

export type OversiktSeksjon = {
  id: number; // Tema-ID, som brukes i adressen (…/<forelesning>/<tema-ID>) og i læringsmålene.
  label: string; // Læringsmålkode, for eksempel «1.3».
  title: string;
  children: ReactNode; // Den pedagogiske introduksjonen til temaet.
};

export type OversiktDel = { tittel: string; children: ReactNode };

export type ForelesningOversiktProps = {
  base: string; // Adressen til forelesningen, for eksempel «#/fag/tdt4160/forelesninger/f2».
  intro: ReactNode;
  seksjoner: OversiktSeksjon[];
  avslutning?: ReactNode;
  laeringsmal?: Laeringsmal[];
  supplerende?: OversiktDel[];
};

export function ForelesningOversikt({ base, intro, seksjoner, avslutning, laeringsmal = [], supplerende = [] }: ForelesningOversiktProps) {
  const dekket = new Set(seksjoner.map(seksjon => seksjon.id));
  const ikkeDekket = laeringsmal.filter(mal => !mal.temaer.some(id => dekket.has(id)));

  return (
    <div className="t4160-tema t4160-ov">
      <section className="t4160-ov-intro">{intro}</section>

      {seksjoner.map(seksjon => (
        <section key={seksjon.id} className="t4160-ov-seksjon">
          <h3><span className="t4160-ov-nr">{seksjon.label}</span> {seksjon.title}</h3>
          {seksjon.children}
          <a className="t4160-ov-gaa" href={`${base}/${seksjon.id}`}>Gå til tema {seksjon.label} →</a>
        </section>
      ))}

      {avslutning && (
        <section className="t4160-ov-seksjon">
          <h3>Slik henger det sammen</h3>
          {avslutning}
        </section>
      )}

      {(laeringsmal.length > 0 || supplerende.length > 0) && (
        <section className="t4160-ov-supp">
          <h3>Mer om forelesningen</h3>
          {laeringsmal.length > 0 && (
            <details className="t4160-ov-del">
              <summary>Offisielle læringsmål</summary>
              <div>
                {seksjoner.map(seksjon => {
                  const mal = laeringsmal.filter(item => item.temaer.includes(seksjon.id));
                  if (mal.length === 0) return null;
                  return (
                    <div key={seksjon.id}>
                      <h4><a href={`${base}/${seksjon.id}`}>{`Tema ${seksjon.label}: ${seksjon.title}`}</a></h4>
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

// Kort tekst med én hovedfigur. På desktop står de ved siden av hverandre, og på mobil under hverandre.
export function OvDuo({ tekst, figur }: { tekst: ReactNode; figur: ReactNode }) {
  return (
    <div className="t4160-ov-duo">
      <div className="t4160-ov-duo-tekst">{tekst}</div>
      <div className="t4160-ov-duo-figur">{figur}</div>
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

// En kjede av steg i en rad, for eksempel ulike stegvis fremgangsmåter. Hvert steg er en brikke, og pilen viser rekkefølgen.
export function OvKjede({ tittel, steg }: { tittel: string; steg: string[] }) {
  return (
    <div className="t4160-ov-figur">
      <strong>{tittel}</strong>
      <div className="t4160-ov-rad">
        {steg.map((s, i) => (
          <Fragment key={s}>
            {i > 0 && <span className="t4160-ov-op" aria-hidden="true">→</span>}
            <div className="t4160-ov-brikke" style={brikkeStil("verdi")}><span>{s}</span></div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
