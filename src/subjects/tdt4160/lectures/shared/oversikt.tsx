import { Fragment, type ReactNode } from "react";
import { brikkeStil } from "./farger";
import type { Laeringsmal } from "../laeringsmal";
import { LectureGoalList, LectureOverviewSection, LectureOverviewSections } from "../../../../components/lecture/LectureOverview/LectureOverview";

// Gjenbrukbar oversiktsside for TDT4160-forelesningene. Oversikten gir et mentalt kart over stoffet, ikke en full gjennomgang:
// 1. Ett kort avsnitt om hva forelesningen handler om.
// 2. En kort introduksjon til hvert tema, i forelesningens rekkefølge, med én hovedfigur. Hvert tema har en lenke til den detaljerte gjennomgangen.
// 3. Eventuelt en avsluttende figur som viser hvordan temaene henger sammen.
// 4. Sammenleggbare seksjoner, lukket som standard: læringsmål, pensum, referansekort, eksamensoppgaver, øvinger og kunnskapstyper.
//    De bruker de felles komponentene i components/lecture/LectureOverview, som TDT4120.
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
  return (
    <div className="t4160-tema t4160-ov">
      <section className="t4160-ov-intro lec-ov-intro">{intro}</section>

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
        <LectureOverviewSections>
          {laeringsmal.length > 0 && (
            <LectureOverviewSection title="Læringsmål" meta={`${laeringsmal.length} mål`}>
              <LectureGoalList goals={laeringsmal.map(mal => ({
                code: mal.kode,
                text: mal.tekst,
                note: mal.delvis,
                links: mal.temaer.flatMap(id => {
                  const seksjon = seksjoner.find(item => item.id === id);
                  return seksjon ? [{ href: `${base}/${id}`, label: `Tema ${seksjon.label}: ${seksjon.title}` }] : [];
                }),
              }))} />
            </LectureOverviewSection>
          )}
          {supplerende.map(del => (
            <LectureOverviewSection key={del.tittel} title={del.tittel}>{del.children}</LectureOverviewSection>
          ))}
        </LectureOverviewSections>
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
