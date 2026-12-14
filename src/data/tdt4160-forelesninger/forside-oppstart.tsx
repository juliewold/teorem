// Forelesningsmodulen for TDT4160. Samme oppbygging som TDT4120: forside, forelesning med temaer, oversikt og lesestatus.
// Generelle deler (temanavigasjon, læringsmålboks, progresjonsknapper og stiler) gjenbrukes fra TDT4120-modulen.
import * as React from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import { LectureTopicLink, LectureTopicProgress } from "../../components/progress/LectureTopicProgress/LectureTopicProgress";
import { useLectureTopicProgress } from "../../components/progress/LectureTopicProgress/useLectureTopicProgress";
import { progressKey, temaIndex } from "../tdt4120-forelesninger/temaNavigasjon";
import { LaeringsmalBoks } from "../tdt4120-forelesninger/shared/laeringsmal-boks";
import { COURSE_LECTURES, VISIBLE_LECTURES, type LectureInfo } from "./lectureIndex";
import { LAERINGSMAL_FOR_FORELESNING, laeringsmalForTema } from "./laeringsmal";
import { FL_BASE } from "./routes";
import { FORSTA_FAGET_KEY, ForstaFagetSide } from "./forsta-faget/forsta-faget";
import { OversiktF1 } from "./forelesning-01/lec1";
import { TEMA_1, TEMA_2, TEMA_OPP_F1 } from "./forelesning-01/temaer";
import { OversiktF2 } from "./forelesning-02/lec2";
import { TEMA_13, TEMA_14, TEMA_21, TEMA_22, TEMA_OPP_F2 } from "./forelesning-02/temaer";
import { OversiktF3 } from "./forelesning-03/lec3";
import { TEMA_31, TEMA_32, TEMA_33, TEMA_34, TEMA_OPP_F3 } from "./forelesning-03/temaer";
import { OversiktF4 } from "./forelesning-04/lec4";
import { TEMA_41, TEMA_42, TEMA_43, TEMA_44, TEMA_OPP_F4 } from "./forelesning-04/temaer";
import { OversiktE1 } from "./forelesning-e1/e1";
import { TEMA_E1_1, TEMA_E1_2, TEMA_E1_3, TEMA_E1_4, TEMA_OPP_E1 } from "./forelesning-e1/temaer";
import { OversiktE2 } from "./forelesning-e2/e2";
import { TEMA_E2_1, TEMA_E2_2, TEMA_E2_3, TEMA_E2_4, TEMA_OPP_E2 } from "./forelesning-e2/temaer";
import { OversiktF5 } from "./forelesning-05/lec5";
import { TEMA_51, TEMA_52, TEMA_53, TEMA_54, TEMA_55, TEMA_56, TEMA_OPP_F5 } from "./forelesning-05/temaer";
import { OversiktF6 } from "./forelesning-06/lec6";
import { TEMA_61, TEMA_62, TEMA_63, TEMA_64, TEMA_65, TEMA_66, TEMA_OPP_F6 } from "./forelesning-06/temaer";
import { OversiktF7 } from "./forelesning-07/lec7";
import { TEMA_71, TEMA_72, TEMA_73, TEMA_74, TEMA_75, TEMA_76, TEMA_OPP_F7 } from "./forelesning-07/temaer";
import { OversiktF8 } from "./forelesning-08/lec8";
import { TEMA_81, TEMA_82, TEMA_83, TEMA_84, TEMA_85, TEMA_86, TEMA_OPP_F8 } from "./forelesning-08/temaer";
import { OversiktF9 } from "./forelesning-09/lec9";
import { TEMA_91, TEMA_92, TEMA_93, TEMA_94, TEMA_95, TEMA_96, TEMA_OPP_F9 } from "./forelesning-09/temaer";
import { OversiktF10 } from "./forelesning-10/lec10";
import { TEMA_101, TEMA_102, TEMA_103, TEMA_104, TEMA_105, TEMA_106, TEMA_107, TEMA_OPP_F10 } from "./forelesning-10/temaer";
import { OversiktF11 } from "./forelesning-11/lec11";
import { TEMA_111, TEMA_112, TEMA_113, TEMA_114, TEMA_115, TEMA_OPP_F11 } from "./forelesning-11/temaer";
import { OversiktF12 } from "./forelesning-12/lec12";
import { TEMA_121, TEMA_122, TEMA_123, TEMA_124, TEMA_125, TEMA_126, TEMA_OPP_F12 } from "./forelesning-12/temaer";
import { OversiktF13 } from "./forelesning-13/lec13";
import { TEMA_131, TEMA_132, TEMA_133, TEMA_134, TEMA_135, TEMA_136, TEMA_137 } from "./forelesning-13/temaer";
import { PENSUM_KEY, PensumOppsummering } from "./pensum/pensumoppsummering";
import { EKSAMENSBANK_KEY, EKSAMEN_SETT_LISTE, SETT_INFO, EksamenSettSide, EksamensBankRute } from "./eksamen/eksamen-sider";
import { eksamenSettFraKey } from "./eksamen/felles/eksamenssett";
import "./tdt4160.css";

// Progresjon lagres under «tdt4160/<forelesning>/<tema-ID>». Tema-ID-en er adressen, slik som i TDT4120.
const PROGRESS_SUBJECT = "tdt4160";

type Tema = { id: number; label: string; title: string; C: () => React.JSX.Element };
// `egenLaeringsmal` er satt når oversikten viser læringsmålene selv, slik at de ikke vises to ganger.
type LectureContent = { themes: Tema[]; Oversikt: () => React.JSX.Element; egenLaeringsmal?: boolean };

// Innholdet som finnes så langt. Forelesninger uten innhold vises som «Kommer senere» på forsiden.
const CONTENT: Record<string, LectureContent> = {
  f1: { themes: [TEMA_1, TEMA_2, TEMA_OPP_F1], Oversikt: OversiktF1 },
  f2: { themes: [TEMA_13, TEMA_14, TEMA_21, TEMA_22, TEMA_OPP_F2], Oversikt: OversiktF2, egenLaeringsmal: true },
  f3: { themes: [TEMA_31, TEMA_32, TEMA_33, TEMA_34, TEMA_OPP_F3], Oversikt: OversiktF3 },
  f4: { themes: [TEMA_41, TEMA_42, TEMA_43, TEMA_44, TEMA_OPP_F4], Oversikt: OversiktF4 },
  e1: { themes: [TEMA_E1_1, TEMA_E1_2, TEMA_E1_3, TEMA_E1_4, TEMA_OPP_E1], Oversikt: OversiktE1 },
  e2: { themes: [TEMA_E2_1, TEMA_E2_2, TEMA_E2_3, TEMA_E2_4, TEMA_OPP_E2], Oversikt: OversiktE2 },
  f5: { themes: [TEMA_51, TEMA_52, TEMA_53, TEMA_54, TEMA_55, TEMA_56, TEMA_OPP_F5], Oversikt: OversiktF5 },
  f6: { themes: [TEMA_61, TEMA_62, TEMA_63, TEMA_64, TEMA_65, TEMA_66, TEMA_OPP_F6], Oversikt: OversiktF6 },
  f7: { themes: [TEMA_71, TEMA_72, TEMA_73, TEMA_74, TEMA_75, TEMA_76, TEMA_OPP_F7], Oversikt: OversiktF7 },
  f8: { themes: [TEMA_81, TEMA_82, TEMA_83, TEMA_84, TEMA_85, TEMA_86, TEMA_OPP_F8], Oversikt: OversiktF8 },
  f9: { themes: [TEMA_91, TEMA_92, TEMA_93, TEMA_94, TEMA_95, TEMA_96, TEMA_OPP_F9], Oversikt: OversiktF9 },
  f10: { themes: [TEMA_101, TEMA_102, TEMA_103, TEMA_104, TEMA_105, TEMA_106, TEMA_107, TEMA_OPP_F10], Oversikt: OversiktF10 },
  f11: { themes: [TEMA_111, TEMA_112, TEMA_113, TEMA_114, TEMA_115, TEMA_OPP_F11], Oversikt: OversiktF11 },
  f12: { themes: [TEMA_121, TEMA_122, TEMA_123, TEMA_124, TEMA_125, TEMA_126, TEMA_OPP_F12], Oversikt: OversiktF12 },
  f13: { themes: [TEMA_131, TEMA_133, TEMA_132, TEMA_134, TEMA_135, TEMA_136, TEMA_137], Oversikt: OversiktF13 },
};

const READY_LECTURES = VISIBLE_LECTURES.filter(lecture => lecture.ready);

// Temaer uten etikett (for eksempel «Oppsummering») vises med bare tittelen.
function temaTekst(tema: Tema): string {
  return tema.label ? `${tema.label} ${tema.title}` : tema.title;
}

function lectureHref(key: string) {
  return FL_BASE + "/" + key;
}

// Forsiden: alle forelesningene i semesterplanens rekkefølge. Bare ferdige forelesninger har lenke.
export function Home() {
  return (
    <div className="fl-home">
      <header className="fl-home-head">
        <div className="fl-home-eyebrow">TDT4160 · NTNU · høst 2026</div>
        <h1>Datamaskiner</h1>
      </header>
      <p className="t4160-ingress">Forelesningene følger semesterplanen. Hvert tema har en kort tekst, figurer og tabeller, og læringsmålene vises øverst.</p>
      <section className="fl-group">
        <h2>Innføring</h2>
        <div className="fl-grid">
          <article className="fl-lec" style={{ "--c": "var(--accent)" } as React.CSSProperties}>
            <div className="fl-lec-head">
              <a className="fl-lec-main" href={lectureHref(FORSTA_FAGET_KEY)}>
                <span className="fl-lec-no">Anbefalt før forelesning 1</span>
                <span className="fl-lec-name">Forstå faget</span>
              </a>
            </div>
          </article>
        </div>
      </section>
      <section className="fl-group">
        <h2>Oppsummering</h2>
        <div className="fl-grid">
          <article className="fl-lec" style={{ "--c": "var(--accent)" } as React.CSSProperties}>
            <div className="fl-lec-head">
              <a className="fl-lec-main" href={lectureHref(PENSUM_KEY)}>
                <span className="fl-lec-no">Hele pensum</span>
                <span className="fl-lec-name">Pensumoppsummering</span>
              </a>
            </div>
          </article>
        </div>
      </section>
      <section className="fl-group">
        <h2>Eksamen</h2>
        <div className="fl-grid">
          {EKSAMEN_SETT_LISTE.map(sett => (
            <article key={sett} className="fl-lec" style={{ "--c": "var(--accent)" } as React.CSSProperties}>
              <div className="fl-lec-head">
                <a className="fl-lec-main" href={lectureHref(SETT_INFO[sett].key)}>
                  <span className="fl-lec-no">{SETT_INFO[sett].eyebrow.replace("TDT4160 · ", "")}</span>
                  <span className="fl-lec-name">{SETT_INFO[sett].tittel} med løsninger</span>
                </a>
              </div>
            </article>
          ))}
          <article className="fl-lec" style={{ "--c": "var(--accent)" } as React.CSSProperties}>
            <div className="fl-lec-head">
              <a className="fl-lec-main" href={lectureHref(EKSAMENSBANK_KEY)}>
                <span className="fl-lec-no">Øv etter eksamen</span>
                <span className="fl-lec-name">Eksamensbanken</span>
              </a>
            </div>
          </article>
        </div>
      </section>
      <section className="fl-group">
        <h2>Forelesninger</h2>
        <div className="fl-grid">
          {VISIBLE_LECTURES.map(lecture => <LectureCard key={lecture.key} lecture={lecture} />)}
        </div>
      </section>
      <p className="t4160-merk">
        Eldre temaoversikt fra databasen finnes fortsatt: <a href="#/fag/tdt4160/tema">Tidligere temaer</a>.
      </p>
    </div>
  );
}

function LectureCard({ lecture }: { lecture: LectureInfo }) {
  if (!lecture.ready) {
    return (
      <article className="fl-lec is-pending" aria-disabled="true">
        <div className="fl-lec-head">
          <span className="fl-lec-main">
            <span className="fl-lec-no">{lecture.heading}</span>
            <span className="fl-lec-name">{lecture.title}</span>
          </span>
        </div>
        <p className="t4160-merk">Ikke tilgjengelig ennå</p>
      </article>
    );
  }
  const themes = CONTENT[lecture.key]?.themes ?? [];
  return (
    <article className="fl-lec">
      <div className="fl-lec-head">
        <a className="fl-lec-main" href={lectureHref(lecture.key)}>
          <span className="fl-lec-no">{lecture.heading}</span>
          <span className="fl-lec-name">{lecture.title}</span>
        </a>
      </div>
      {themes.length > 0 && (
        <ul className="fl-themes">
          {themes.map(tema => (
            <li key={tema.id}><a href={`${lectureHref(lecture.key)}/${tema.id}`}>{temaTekst(tema)}</a></li>
          ))}
        </ul>
      )}
    </article>
  );
}

function LectureStep({ href, direction }: { href?: string; direction: "previous" | "next" }) {
  const previous = direction === "previous";
  const label = previous ? "Forrige" : "Neste";
  const className = "navbtn lecture-step lecture-step-" + direction;
  const contents = (
    <>
      {previous && <span aria-hidden="true">←</span>}
      <span>{label}<span className="lecture-step-word"> forelesning</span></span>
      {!previous && <span aria-hidden="true">→</span>}
    </>
  );
  return href
    ? <a className={className} href={href} aria-label={label + " forelesning"}>{contents}</a>
    : <button type="button" className={className} disabled aria-label={label + " forelesning"}>{contents}</button>;
}

export function LectureView({ lecKey, theme }: { lecKey: string; theme: number }) {
  const { user } = React.useContext(AuthContext);
  return <LectureWithProgress key={user?.id ?? "anonymous"} userId={user?.id} lecKey={lecKey} theme={theme} />;
}

function LectureWithProgress({ userId, lecKey, theme }: { userId?: string; lecKey: string; theme: number }) {
  const topicProgress = useLectureTopicProgress(userId, lecKey, PROGRESS_SUBJECT);
  const lecture = COURSE_LECTURES.find(item => item.key === lecKey);
  const content = CONTENT[lecKey];
  const base = lectureHref(lecKey);
  const T = content?.themes ?? [];
  // Adressen bruker tema-ID. Ukjent ID viser oversiktssiden.
  const idx = temaIndex(T, theme);
  const cur = idx >= 0 ? T[idx] : null;

  const readyIndex = READY_LECTURES.findIndex(item => item.key === lecKey);
  const previousLecture = readyIndex > 0 ? READY_LECTURES[readyIndex - 1] : undefined;
  const nextLecture = readyIndex >= 0 && readyIndex + 1 < READY_LECTURES.length ? READY_LECTURES[readyIndex + 1] : undefined;

  React.useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [idx, lecKey]);

  const prevHref = idx > 0 ? `${base}/${T[idx - 1].id}` : idx === 0 ? base : null;
  const nextHref = idx + 1 < T.length ? `${base}/${T[idx + 1].id}` : null;

  if (!lecture || !content) return <Home />;
  const Comp = cur ? cur.C : null;
  const Overview = content.Oversikt;

  return (
    <div>
      <div className="themebar">
        <nav className="lecture-nav" aria-label="Bla mellom forelesninger">
          <LectureStep href={previousLecture && lectureHref(previousLecture.key)} direction="previous" />
          <h2>{lecture.heading}: {lecture.title}</h2>
          <LectureStep href={nextLecture && lectureHref(nextLecture.key)} direction="next" />
        </nav>
        <div className="chips" role="navigation" aria-label={"Temaer i " + lecture.heading.toLowerCase()}>
          <a href={base} className={"chip" + (idx === -1 ? " on" : "")} aria-current={idx === -1 ? "page" : undefined}>
            Oversikt
          </a>
          {T.map((tema, k) => (
            <LectureTopicLink key={tema.id} href={`${base}/${tema.id}`} className="chip"
              active={k === idx} progress={topicProgress.get(progressKey(tema))}>
              {temaTekst(tema)}
            </LectureTopicLink>
          ))}
        </div>
      </div>

      {cur && <h2 style={{ marginTop: 18 }}>{cur.label ? `Tema ${cur.label}: ${cur.title}` : cur.title}</h2>}
      <nav className="nav-bottom nav-top" aria-label="Bla mellom temaer">
        {prevHref
          ? <a href={prevHref} className="navbtn">◀ Forrige {idx === 0 ? "(oversikt)" : "tema"}</a>
          : <span />}
        {nextHref
          ? <a href={nextHref} className="navbtn next">Neste tema ▶</a>
          : <span />}
      </nav>

      {cur && Comp ? (
        <div key={lecKey + "-" + idx} className="lec-body">
          <LectureTopicProgress progress={topicProgress.get(progressKey(cur))} ready={topicProgress.ready}
            savingCompleted={topicProgress.isSaving(progressKey(cur), "completed")}
            savingRating={topicProgress.isSaving(progressKey(cur), "rating")} error={topicProgress.error}
            onChange={change => void topicProgress.change(progressKey(cur), change)} />
          <LaeringsmalBoks mal={laeringsmalForTema(lecKey, cur.id)} color="var(--accent)" title="Læringsmål" />
          <Comp />
        </div>
      ) : (
        <div key={lecKey + "-overview"} className="lec-body">
          <Overview />
          {!content.egenLaeringsmal && <section className="t4160-tema">
            <h3>Læringsmål i denne forelesningen</h3>
            <ul className="t4160-oversikt-mal">
              {(LAERINGSMAL_FOR_FORELESNING[lecKey] ?? []).map(mal => {
                const tema = T.find(item => mal.temaer.includes(item.id));
                return (
                  <li key={mal.kode + mal.tekst}>
                    <strong>{mal.kode}</strong> {mal.tekst}
                    {tema && <> · <a href={`${base}/${tema.id}`}>Gå til {tema.label ? `tema ${tema.label}` : tema.title.toLowerCase()}</a></>}
                    {mal.delvis && <> · <em>{mal.delvis}</em></>}
                  </li>
                );
              })}
            </ul>
          </section>}
        </div>
      )}
    </div>
  );
}

// Path below the lecture base path, for example "f1/1". The page wrapper gets it from the router.
export function ForelesningerApp({ path }: { path: string }) {
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === FORSTA_FAGET_KEY) return <div className="wrap"><main><ForstaFagetSide /></main></div>;
  if (parts[0] === PENSUM_KEY) return <div className="wrap"><main><PensumOppsummering /></main></div>;
  if (parts[0] === EKSAMENSBANK_KEY) return <div className="wrap"><main><EksamensBankRute seksjon={parts[1]} /></main></div>;
  const eksamenSett = eksamenSettFraKey(parts[0]);
  if (eksamenSett) return <div className="wrap"><main><EksamenSettSide sett={eksamenSett} /></main></div>;
  const lecture = VISIBLE_LECTURES.find(item => item.key === parts[0]);
  if (!lecture || !lecture.ready) return <div className="wrap"><main><Home /></main></div>;
  const theme = parts[1] === undefined ? 0 : (Number(parts[1]) || 0);
  return <div className="wrap"><main><LectureView key={lecture.key} lecKey={lecture.key} theme={theme} /></main></div>;
}
