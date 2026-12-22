// Forelesningsmodulen for TDT4160. Samme oppbygging som TDT4120: forside, forelesning med temaer, oversikt og lesestatus.
// Sideoppsett, temanavigasjon og lesestatus kommer fra components/lecture/LectureTopicPage.
import * as React from "react";
import { LectureTopicPage } from "../../components/lecture/LectureTopicPage/LectureTopicPage";
import { LectureHomeHeader } from "../../components/lecture/LectureHomeHeader/LectureHomeHeader";
import { LectureOverviewHeader } from "../../components/lecture/LectureOverview/LectureOverview";
import { COURSE_LECTURES, VISIBLE_LECTURES, type LectureInfo } from "./lectureIndex";
import { laeringsmalForTema } from "./laeringsmal";
import { FL_BASE, SUBJECT_HREF, SUBJECT_ID } from "./routes";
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
import { TEMA_81, TEMA_82, TEMA_83, TEMA_84, TEMA_OPP_F8 } from "./forelesning-08/temaer";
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
import { EKSAMENSBANK_KEY, EKSAMEN_SETT_LISTE, SETT_INFO, EksamenSettSide, EksamensBankRute } from "../../subjects/tdt4160/exams/eksamen-sider";
import { eksamenSettFraKey } from "../../subjects/tdt4160/exams/felles/eksamenssett";
import "./tdt4160.css";

type Tema = { id: number; label: string; title: string; C: () => React.JSX.Element };
// Oversikten viser selv læringsmålene og pensum, i lukkede seksjoner (se shared/oversikt.tsx).
type LectureContent = { themes: Tema[]; Oversikt: () => React.JSX.Element };

// Innholdet som finnes så langt. Forelesninger uten innhold vises som «Kommer senere» på forsiden.
const CONTENT: Record<string, LectureContent> = {
  f1: { themes: [TEMA_1, TEMA_2, TEMA_OPP_F1], Oversikt: OversiktF1 },
  f2: { themes: [TEMA_13, TEMA_14, TEMA_21, TEMA_22, TEMA_OPP_F2], Oversikt: OversiktF2 },
  f3: { themes: [TEMA_31, TEMA_32, TEMA_33, TEMA_34, TEMA_OPP_F3], Oversikt: OversiktF3 },
  f4: { themes: [TEMA_41, TEMA_42, TEMA_43, TEMA_44, TEMA_OPP_F4], Oversikt: OversiktF4 },
  e1: { themes: [TEMA_E1_1, TEMA_E1_2, TEMA_E1_3, TEMA_E1_4, TEMA_OPP_E1], Oversikt: OversiktE1 },
  e2: { themes: [TEMA_E2_1, TEMA_E2_2, TEMA_E2_3, TEMA_E2_4, TEMA_OPP_E2], Oversikt: OversiktE2 },
  f5: { themes: [TEMA_51, TEMA_52, TEMA_53, TEMA_54, TEMA_55, TEMA_56, TEMA_OPP_F5], Oversikt: OversiktF5 },
  f6: { themes: [TEMA_61, TEMA_62, TEMA_63, TEMA_64, TEMA_65, TEMA_66, TEMA_OPP_F6], Oversikt: OversiktF6 },
  f7: { themes: [TEMA_71, TEMA_72, TEMA_73, TEMA_74, TEMA_75, TEMA_76, TEMA_OPP_F7], Oversikt: OversiktF7 },
  f8: { themes: [TEMA_81, TEMA_82, TEMA_83, TEMA_84, TEMA_OPP_F8], Oversikt: OversiktF8 },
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
      <LectureHomeHeader eyebrow="TDT4160 · NTNU · høst 2026" title="Datamaskiner" />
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
                <span className="fl-lec-name">Eksamen</span>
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

export function LectureView({ lecKey, theme }: { lecKey: string; theme: number }) {
  const lecture = COURSE_LECTURES.find(item => item.key === lecKey);
  const content = CONTENT[lecKey];
  if (!lecture || !content) return <Home />;
  return (
    <LectureTopicPage
      subjectId={SUBJECT_ID}
      subjectCode="TDT4160"
      subjectHref={SUBJECT_HREF}
      lecture={lecture}
      base={lectureHref(lecKey)}
      themes={content.themes}
      lectures={READY_LECTURES.map(item => ({ key: item.key, heading: item.heading, title: item.title, href: lectureHref(item.key) }))}
      theme={theme}
      kicker={tema => (tema.label ? `${lecture.heading} · Tema ${tema.label}` : lecture.heading)}
      goals={tema => laeringsmalForTema(lecKey, tema.id).map(mal => ({ code: mal.kode, text: mal.tekst, note: mal.delvis }))}
      overviewClassName="lec-body lec-ov"
      overview={() => (
        <>
          <LectureOverviewHeader kicker={lecture.heading} title={lecture.title} />
          <content.Oversikt />
        </>
      )}
    />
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
