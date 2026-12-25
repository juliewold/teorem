// Forelesningsmodulen for TDT4109: forsiden og forelesningssidene. Sideoppsett, temanavigasjon og lesestatus kommer fra
// components/lecture/LectureTopicPage.
import { LectureTopicPage } from "../../../components/lecture/LectureTopicPage/LectureTopicPage";
import { LectureHomeHeader } from "../../../components/lecture/LectureHomeHeader/LectureHomeHeader";
import { LectureOverviewHeader } from "../../../components/lecture/LectureOverview/LectureOverview";
import { DefinedLecturePage } from "../../../components/lecture/LectureDefinition/DefinedLecturePage";
import { DEFINED_LECTURES } from "./course.ts";
import { CONTENT } from "./innhold";
import { laeringsmalForTema } from "./laeringsmal";
import { COURSE_LECTURES, READY_LECTURES, type LectureInfo } from "./lectureIndex";
import { PENSUM_KEY, PensumOppsummering } from "./pensum/pensumoppsummering";
import { FL_BASE, SUBJECT_HREF, SUBJECT_ID } from "./routes";
import "./tdt4109.css";

const lectureHref = (key: string) => `${FL_BASE}/${key}`;

// Vises når adressen ikke peker på en ferdig forelesning.
function Home() {
  return (
    <div className="fl-home">
      <LectureHomeHeader eyebrow="TDT4109 · NTNU" title="Informasjonsteknologi, grunnkurs" />
      <section className="fl-group">
        <h2>Forelesninger</h2>
        <div className="fl-grid">
          {COURSE_LECTURES.map(lecture => {
            const navn = <><span className="fl-lec-no">{lecture.heading}</span><span className="fl-lec-name">{lecture.title}</span></>;
            return (
              <article key={lecture.key} className={lecture.ready ? "fl-lec" : "fl-lec is-pending"} aria-disabled={lecture.ready ? undefined : true}>
                <div className="fl-lec-head">
                  {lecture.ready ? <a className="fl-lec-main" href={lectureHref(lecture.key)}>{navn}</a> : <span className="fl-lec-main">{navn}</span>}
                </div>
                {!lecture.ready && <p className="itgk-merk">Ikke tilgjengelig ennå</p>}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function LectureView({ lecture, theme }: { lecture: LectureInfo; theme: number }) {
  const { themes, Oversikt } = CONTENT[lecture.key];
  return (
    <LectureTopicPage
      subjectId={SUBJECT_ID}
      subjectCode="TDT4109"
      subjectHref={SUBJECT_HREF}
      lecture={lecture}
      base={lectureHref(lecture.key)}
      themes={themes}
      lectures={READY_LECTURES.map(item => ({ key: item.key, heading: item.heading, title: item.title, href: lectureHref(item.key) }))}
      theme={theme}
      kicker={tema => (tema.label ? `${lecture.heading} · Tema ${tema.label}` : lecture.heading)}
      goals={tema => laeringsmalForTema(lecture.key, tema.id).map(mal => ({ code: mal.kode, text: mal.tekst, note: mal.merknad }))}
      overview={() => (
        <>
          <LectureOverviewHeader kicker={lecture.heading} title={lecture.title} />
          <Oversikt />
        </>
      )}
    />
  );
}

// Path below the lecture base path, for example "f1/1". The page wrapper gets it from the router.
export function ForelesningerApp({ path }: { path: string }) {
  const [key, tema] = path.split("/").filter(Boolean);
  if (key === PENSUM_KEY) return <div className="wrap"><main><PensumOppsummering /></main></div>;
  const lecture = READY_LECTURES.find(item => item.key === key);
  const defined = lecture && DEFINED_LECTURES.find(item => item.key === lecture.key);
  return (
    <div className="wrap"><main>
      {defined ? (
        <DefinedLecturePage key={defined.key} lecture={defined} subjectId={SUBJECT_ID} subjectCode="TDT4109" subjectHref={SUBJECT_HREF}
          base={lectureHref(defined.key)} lectures={READY_LECTURES.map(item => ({ key: item.key, heading: item.heading, title: item.title, href: lectureHref(item.key) }))}
          theme={Number(tema) || 0} />
      ) : lecture ? <LectureView key={lecture.key} lecture={lecture} theme={Number(tema) || 0} /> : <Home />}
    </main></div>
  );
}
