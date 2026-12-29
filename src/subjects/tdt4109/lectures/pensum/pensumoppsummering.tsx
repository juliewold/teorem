import { useEffect, type JSX } from "react";
import { Link, useLocation } from "react-router-dom";
import { READY_LECTURES } from "../lectureList.ts";
import { FL_BASE } from "../routes";
import { Del1, Del2, Del3, Del4, Del5, Del6 } from "./del-1";
import { Del7, Del8, Del9, Del10, Del11, Del12, Del13, Del14, Del15 } from "./del-2";
import { EndrerEllerNytt, Feilmeldinger, Forveksles, Monstre, Operatorer, Samlinger, SisteSjekk } from "./pa-tvers";

// Pensumoppsummeringen i TDT4109: hele kurset på én side, til repetisjon rett før eksamen. Alt er synlig uten å klikke,
// og innholdslisten øverst går rett til en del. Adressen er FL_BASE + "/pensum", som i de andre fagene.
export const PENSUM_KEY = "pensum";

type Del = { id: string; nr?: number; tittel: string; href?: string; C: () => JSX.Element };

const INNHOLD = [Del1, Del2, Del3, Del4, Del5, Del6, Del7, Del8, Del9, Del10, Del11, Del12, Del13, Del14, Del15];
const FORELESNINGER: Del[] = READY_LECTURES.map((lecture, i) => ({
  id: lecture.key, nr: i + 1, tittel: lecture.title, href: `${FL_BASE}/${lecture.key}`, C: INNHOLD[i],
}));

const PA_TVERS: Del[] = [
  { id: "samlinger", tittel: "Velg riktig samling", C: Samlinger },
  { id: "operatorer", tittel: "Samme tegn, ulik betydning", C: Operatorer },
  { id: "endrer", tittel: "Endrer den, eller gir den noe nytt?", C: EndrerEllerNytt },
  { id: "forveksles", tittel: "Lett å blande", C: Forveksles },
  { id: "monstre", tittel: "Vanlige mønstre", C: Monstre },
  { id: "feilmeldinger", tittel: "Feilmeldinger", C: Feilmeldinger },
  { id: "sjekk", tittel: "Siste sjekk", C: SisteSjekk },
];

function Innholdsliste({ tittel, deler, search }: { tittel: string; deler: Del[]; search: string }) {
  return (
    <div>
      <h2>{tittel}</h2>
      <ol>{deler.map(del => <li key={del.id}><Link to={{ search, hash: del.id }}>{del.nr && <span>{del.nr}</span>}{del.tittel}</Link></li>)}</ol>
    </div>
  );
}

export function PensumOppsummering() {
  // `key` er ny for hvert klikk, så den samme lenken virker flere ganger.
  const { hash, key, search } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
  }, [hash, key]);

  return (
    <div className="itgk-tema itgk-pensum">
      <p className="page-label">TDT4109</p>
      <h1>Pensumoppsummering</h1>
      <p className="lead">Hele kurset på én side, til repetisjon rett før eksamen. Hver del har lenker til temaene som forklarer mer.</p>

      <nav className="itgk-innhold" aria-label="Innhold">
        <Innholdsliste tittel="Forelesningene" deler={FORELESNINGER} search={search} />
        <Innholdsliste tittel="På tvers av forelesningene" deler={PA_TVERS} search={search} />
      </nav>
      <p className="itgk-merk">Læringsmålene er formulert av Teorem ut fra emnematerialet i TDT4109 høsten 2026. Oppgavene er laget for Teorem i eksamensformat.</p>

      {[...FORELESNINGER, ...PA_TVERS].map(({ id, nr, tittel, href, C }) => (
        <section key={id} id={id} aria-labelledby={`${id}-tittel`}>
          <h2 id={`${id}-tittel`}>{nr && <span>{nr}</span>}{href ? <a href={href}>{tittel}</a> : tittel}</h2>
          <C />
        </section>
      ))}

      <button type="button" className="pensum-topp" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ Til toppen</button>
    </div>
  );
}
