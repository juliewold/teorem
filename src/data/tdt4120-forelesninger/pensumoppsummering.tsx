// Pensumoppsummering: alle læringsmålene fra pensumheftet 2026, i pensumheftets rekkefølge. Bare forelesningene
// (og X-, Y- og Z-seksjonene) er sammenleggbare. Når de åpnes, vises alt innholdet. Målene og ordlyden kommer fra laeringsmal.ts (felles datakilde), forklaringene fra
// laeringsmal-forklaringer.ts og figurene fra laeringsmal-figurer.tsx (gjenbruk av eksisterende komponenter).
import * as React from "react";
import { getLectures } from "./registry";
import { LECTURE_GROUPS, SUPPORT_NOS } from "./forelesning-grupper";
import { OVERORDNEDE_MAL, FORKUNNSKAPER, GENERELLE_MAL, LAERINGSMAL_PER_FORELESNING } from "./laeringsmal";
import type { Laeringsmal } from "./laeringsmal";
import { FORKLARINGER } from "./laeringsmal-forklaringer";
import { FIGUR_FOR_MAL } from "./laeringsmal-figurer";
import { rt } from "./shared/felles-tekst";
import { FL_BASE } from "./routes";

type LecInfo = { no: string; title: string };

const NOYTRAL = "var(--muted)";
const GRUPPER_OVERORDNET = ["Dere skal ha kunnskap om", "Dere skal kunne", "Dere skal være i stand til"];

function farge(k: string): string {
  const g = LECTURE_GROUPS.find(x => x.nos.includes(k));
  return g ? g.color : NOYTRAL;
}

// Hovedforelesningene i rekkefølge. Støttelitteraturen (2a og 2b) står nederst.
const HOVED = Object.keys(LAERINGSMAL_PER_FORELESNING)
  .filter(k => !SUPPORT_NOS.includes(k))
  .sort((a, b) => parseFloat(a) - parseFloat(b));
const STOTTE = SUPPORT_NOS.filter(k => LAERINGSMAL_PER_FORELESNING[k]);

const ALLE_SEKSJONER = ["overordnede", "generelle", "forkunnskaper", ...HOVED.map(k => "pensum-" + k), ...STOTTE.map(k => "pensum-" + k)];

// Forelesningens tittel uten parentesen, og parentesen som undertittel (for eksempel «ordinært eksamenspensum»).
function delTittel(t: string): { navn: string; merk: string } {
  const m = t.match(/^(.*?)\s*\((.*)\)\s*$/);
  return m ? { navn: m[1].trim(), merk: m[2] } : { navn: t, merk: "" };
}

function Pil({ aapen }: { aapen: boolean }) {
  return <span className="pens-pil" aria-hidden="true">{aapen ? "▾" : "▸"}</span>;
}

function Seksjon(props: {
  id: string; nr?: string; tittel: string; undertittel?: string; antall: number; farge: string;
  aapen: boolean; onToggle: () => void; stotte?: boolean; children: React.ReactNode;
}) {
  const { id, nr, tittel, undertittel, antall, farge: c, aapen, onToggle, stotte, children } = props;
  return (
    <section id={id} className={"pens-seksjon" + (stotte ? " is-stotte" : "")} style={{ "--c": c } as React.CSSProperties}>
      <h2 className="pens-seksjon-hode">
        <button type="button" className="pens-toggle" aria-expanded={aapen} aria-controls={id + "-innhold"} onClick={onToggle}>
          <Pil aapen={aapen} />
          {nr && <span className="pens-nr">{nr}</span>}
          <span className="pens-tittel">{tittel}</span>
          <span className="pens-antall">{antall} læringsmål</span>
        </button>
      </h2>
      {aapen && (
        <div id={id + "-innhold"} className="pens-innhold">
          {undertittel && <p className="pens-ingress">{undertittel}</p>}
          {children}
        </div>
      )}
    </section>
  );
}

function MalKort(props: { mal: Laeringsmal; farge: string; base?: string }) {
  const { mal, farge: c, base } = props;
  const forklaring = FORKLARINGER[mal.kode];
  const Figur = FIGUR_FOR_MAL[mal.kode];
  const tema = mal.temaer && mal.temaer.length > 0 ? mal.temaer[0] : null;
  return (
    <article className="pens-kort" id={"pens-" + mal.kode} style={{ "--c": c } as React.CSSProperties}>
      <h3 className="pens-kort-hode">
        <span className="pens-kode">{mal.kode}</span>
        {mal.prio && <span className="pens-prio" title="Prioritert i pensumheftet" aria-label="Prioritert">!</span>}
        <span className="pens-ordlyd">{mal.tekst}</span>
      </h3>
      <div className="pens-kort-innhold">
        {forklaring && (
          <div className="pens-forklaring">
            <div className="pens-etikett">Forklaring</div>
            <p>{rt(forklaring)}</p>
          </div>
        )}
        {Figur && (
          <div className="pens-figur">
            <div className="pens-etikett">Figur og simulering</div>
            <div className="pens-figur-boks"><Figur /></div>
          </div>
        )}
        {mal.merk && <p className="pens-merk"><b>Pensumheftet:</b> {mal.merk}</p>}
        {tema !== null && base && <a className="pens-tema-lenke" href={base + "/" + tema}>Undervist i tema {tema} ▸</a>}
      </div>
    </article>
  );
}

export function PensumOppsummering() {
  const LECS = (getLectures() || {}) as Record<string, LecInfo>;
  const info = (k: string): LecInfo => LECS[k] || { no: k, title: "" };

  const [aapneSeksjoner, setAapneSeksjoner] = React.useState<Set<string>>(() => new Set());
  const [skalScrolle, setSkalScrolle] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!skalScrolle) return;
    document.getElementById(skalScrolle)?.scrollIntoView({ block: "start" });
    setSkalScrolle(null);
  }, [skalScrolle]);

  const veksle = (sett: Set<string>, id: string) => {
    const n = new Set(sett);
    if (n.has(id)) n.delete(id); else n.add(id);
    return n;
  };
  const toggleSeksjon = (id: string) => setAapneSeksjoner(s => veksle(s, id));
  const aapneAlle = () => setAapneSeksjoner(new Set(ALLE_SEKSJONER));
  const lukkAlle = () => setAapneSeksjoner(new Set());
  // Innholdsoversikten åpner valgt forelesning og scroller dit.
  const hopp = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setAapneSeksjoner(s => new Set(s).add(id));
    setSkalScrolle(id);
  };

  const malListe = (liste: Laeringsmal[], base?: string, c?: string) =>
    liste.map(m => <MalKort key={m.kode} mal={m} farge={c || NOYTRAL} base={base} />);

  const forelesning = (k: string, stotte: boolean) => {
    const id = "pensum-" + k;
    const i = info(k);
    const { navn, merk } = delTittel(i.title);
    const c = stotte ? NOYTRAL : farge(k);
    return (
      <Seksjon key={k} id={id} nr={"Forelesning " + i.no} tittel={navn}
        undertittel={stotte ? "Støttelitteratur: ikke ordinært eksamenspensum, og testes ikke direkte." : merk || undefined}
        antall={(LAERINGSMAL_PER_FORELESNING[k] || []).length} farge={c} aapen={aapneSeksjoner.has(id)}
        onToggle={() => toggleSeksjon(id)} stotte={stotte}>
        {malListe(LAERINGSMAL_PER_FORELESNING[k] || [], FL_BASE + "/f" + k, c)}
      </Seksjon>
    );
  };

  const chip = (id: string, etikett: string, navn: string, c: string, stotte = false) => (
    <a key={id} href={"#" + id} className={"pensum-chip" + (stotte ? " is-stotte" : "")} style={{ "--c": c } as React.CSSProperties} onClick={hopp(id)}>
      <b>{etikett}</b> {navn}
    </a>
  );

  return (
    <div className="pensum-side">
      <h1>Pensumoppsummering</h1>
      <p className="lead">
        Alle læringsmålene fra pensumheftet 2026, i pensumheftets rekkefølge. Åpne en forelesning for å lese hele
        repetisjonen. Velg en forelesning i innholdsoversikten for å hoppe dit.
      </p>

      <div className="pens-knapper">
        <button type="button" className="pens-knapp" onClick={aapneAlle}>Åpne alle</button>
        <button type="button" className="pens-knapp" onClick={lukkAlle}>Lukk alle</button>
      </div>

      <nav className="pensum-innhold-liste" aria-label="Innhold">
        {chip("pensum-overordnede", "X", "Overordnede", NOYTRAL)}
        {chip("pensum-generelle", "Z", "Alle algoritmer", NOYTRAL)}
        {chip("pensum-forkunnskaper", "Y", "Forkunnskaper", NOYTRAL)}
        {HOVED.map(k => chip("pensum-" + k, info(k).no, delTittel(info(k).title).navn, farge(k)))}
        {STOTTE.length > 0 && <span className="pensum-chip-skille" aria-hidden="true">·</span>}
        {STOTTE.map(k => chip("pensum-" + k, info(k).no, delTittel(info(k).title).navn, NOYTRAL, true))}
      </nav>

      <Seksjon id="pensum-overordnede" tittel="Overordnede læringsmål" undertittel="Gjelder hele emnet, ikke en bestemt forelesning."
        antall={OVERORDNEDE_MAL.length} farge={NOYTRAL} aapen={aapneSeksjoner.has("overordnede")} onToggle={() => toggleSeksjon("overordnede")}>
        {GRUPPER_OVERORDNET.map(g => (
          <div key={g} className="pens-undergruppe">
            <h4 className="pens-undertittel">{g}</h4>
            {malListe(OVERORDNEDE_MAL.filter(m => m.gruppe === g))}
          </div>
        ))}
      </Seksjon>

      <Seksjon id="pensum-generelle" tittel="Gjelder alle algoritmer, datastrukturer og problemer (Z1–Z10)"
        undertittel="Disse gjelder hver forelesning (side v i pensumheftet), og forklares her én gang. Z1–Z6 gjelder algoritmer, Z7–Z8 datastrukturer og Z9–Z10 problemer."
        antall={GENERELLE_MAL.length} farge={NOYTRAL} aapen={aapneSeksjoner.has("generelle")} onToggle={() => toggleSeksjon("generelle")}>
        {malListe(GENERELLE_MAL)}
      </Seksjon>

      <Seksjon id="pensum-forkunnskaper" tittel="Forkunnskaper (Y1–Y12)"
        undertittel="Anbefalt bakgrunn. Disse antas i hovedsak kjent, og er mest selvstudium. De spørres sjelden direkte på eksamen. Y6 er prioritert."
        antall={FORKUNNSKAPER.length} farge={NOYTRAL} aapen={aapneSeksjoner.has("forkunnskaper")} onToggle={() => toggleSeksjon("forkunnskaper")}>
        {malListe(FORKUNNSKAPER)}
      </Seksjon>

      {HOVED.map(k => forelesning(k, false))}

      {STOTTE.length > 0 && (
        <section className="pensum-stotte">
          <h2 className="pensum-stotte-hode">Støttelitteratur: ikke ordinært eksamenspensum</h2>
          <p className="small muted">Stoffet støtter de andre forelesningene. Læringsmålene er med for oversikten, og testes ikke direkte.</p>
          {STOTTE.map(k => forelesning(k, true))}
        </section>
      )}

      <button type="button" className="pensum-topp" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ Til toppen</button>
    </div>
  );
}
