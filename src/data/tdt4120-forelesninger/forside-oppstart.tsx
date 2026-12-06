// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import * as React from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import { LectureTopicProgress, LectureTopicLink } from "../../components/progress/LectureTopicProgress/LectureTopicProgress";
import { useLectureTopicProgress } from "../../components/progress/LectureTopicProgress/useLectureTopicProgress";
import { useLocation } from "react-router-dom";
import { FL_BASE } from "./routes";
import { progressKey, temaIndex } from "./temaNavigasjon";
import { getLectures } from "./registry";
import { mathifyRoot } from "./shared/felles-komponenter";
import { ExamBank } from "./eksamen/eksamensbank";
import { PensumOppsummering } from "./pensumoppsummering";
import { OverviewPage } from "./oversikt";
import { LaeringsmalForTema } from "./shared/laeringsmal-boks";
import { AlgBank, AlgPage } from "./algoritmebank/algoritmebanken";

import { COURSE_LECTURES, ORDINARY_LECTURES } from "./lectureIndex";
export { COURSE_LECTURES } from "./lectureIndex";

// ---------- Forside, forelesning og oppstart ----------

// Grupperingen og fargene er den eneste informasjonen som lever her. Temanavn og lenker hentes fra getLectures().
import { LECTURE_GROUPS, SUPPORT_NOS } from "./forelesning-grupper";
const OPEN_KEY = "tdt4120-forside-apne-temalister";
// Forelesning 7: læringsmålene står i forelesningsoversikten, ikke som egen boks på hvert tema.
const SKJUL_LAERINGSMAL_I_TEMA = new Set(["7"]);

// Åpne temalister huskes i nettleseren. Det er bare en bekvemmelighet, så feil i lagringen skal ikke stoppe siden.
function readOpenList() {
  try {
    const list = JSON.parse(window.localStorage.getItem(OPEN_KEY) || "[]");
    return Array.isArray(list) ? list.filter(x => typeof x === "string") : [];
  } catch (e) {
    return [];
  }
}
function writeOpenList(list) {
  try {
    window.localStorage.setItem(OPEN_KEY, JSON.stringify(list));
  } catch (e) {
    // Ignorer: siden fungerer uten lagring.
  }
}

function ChevronIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function LectureCard({ lec, color, open, onToggle }) {
  const data = getLectures()[lec.no];
  const themes = (data && data.themes) || [];
  const base = FL_BASE + "/f" + lec.no;
  const listId = "fl-themes-" + lec.no;
  return (
    <article className="fl-lec" style={{ "--c": color }}>
      <div className="fl-lec-head">
        <a className="fl-lec-main" href={base}>
          <span className="fl-lec-no">F{lec.no}</span>
          <span className="fl-lec-name">{lec.title}</span>
        </a>
        {themes.length > 0 && (
          <button type="button" className="fl-lec-toggle" aria-expanded={open} aria-controls={listId}
            aria-label={`Vis temaer i F${lec.no}: ${lec.title}`} onClick={onToggle}>
            <ChevronIcon />
          </button>
        )}
      </div>
      {open && themes.length > 0 && (
        <ul id={listId} className="fl-themes">
          <li><a href={base}>Oversikt og læringsmål</a></li>
          {themes.map(t => (
            <li key={t.id}>
              <a href={base + "/" + t.id}>{t.numbered === false ? t.title : t.id + ". " + t.title}</a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function Home() {
  const lecByNo = Object.fromEntries(COURSE_LECTURES.map(l => [l.no, l]));
  const [openList, setOpenList] = React.useState(readOpenList);
  const toggle = no => {
    const next = openList.includes(no) ? openList.filter(x => x !== no) : [...openList, no];
    setOpenList(next);
    writeOpenList(next);
  };
  return (
    <div className="fl-home">
      <header className="fl-home-head">
        <div className="fl-home-eyebrow">TDT4120 · NTNU · høst 2026</div>
        <h1>Algoritmer og datastrukturer</h1>
      </header>

      <nav className="fl-quick" aria-label="Hurtigtilgang">
        <a href={FL_BASE + "/alg"}>
          <span className="fl-quick-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="12" cy="18" r="2.5" />
              <path d="M8 7.5l3 8.5M16 7.5l-3 8.5M8.5 6h7" />
            </svg>
          </span>
          <span>
            <span className="fl-quick-title">Algoritmebanken</span>
            <span className="fl-quick-desc">Algoritmer, kjøretider og simuleringer</span>
          </span>
        </a>
        <a href={FL_BASE + "/bank"}>
          <span className="fl-quick-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4h6v3H9zM9 12h6M9 16h4" />
            </svg>
          </span>
          <span>
            <span className="fl-quick-title">Eksamensbanken</span>
            <span className="fl-quick-desc">Tidligere eksamensoppgaver</span>
          </span>
        </a>
        <a href={FL_BASE + "/pensum"}>
          <span className="fl-quick-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h11M9 8h6M9 11h4" />
            </svg>
          </span>
          <span>
            <span className="fl-quick-title">Pensumoppsummering</span>
            <span className="fl-quick-desc">Alle eksamensrepetisjonene på én side</span>
          </span>
        </a>
      </nav>

      {LECTURE_GROUPS.map(g => (
        <section key={g.name} className="fl-group" style={{ "--c": g.color }}>
          <h2>{g.name}</h2>
          <div className="fl-grid">
            {g.nos.map(no => lecByNo[no] && (
              <LectureCard key={no} lec={lecByNo[no]} color={g.color} open={openList.includes(no)} onToggle={() => toggle(no)} />
            ))}
          </div>
        </section>
      ))}

      <section className="fl-group is-support" style={{ "--c": "var(--muted)" }}>
        <h2>Støttelitteratur</h2>
        <p className="fl-support-note">Ikke ordinært eksamenspensum. Stoffet støtter de andre forelesningene.</p>
        <div className="fl-grid">
          {SUPPORT_NOS.map(no => lecByNo[no] && (
            <LectureCard key={no} lec={lecByNo[no]} color="var(--muted)" open={openList.includes(no)} onToggle={() => toggle(no)} />
          ))}
        </div>
      </section>
    </div>
  );
}

const supportLectures = COURSE_LECTURES.filter(lecture => "supporting" in lecture && lecture.ready);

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

export function LectureView({ lecKey, theme }) {
  const { user } = React.useContext(AuthContext);
  return <LectureWithProgress key={user?.id} userId={user?.id} lecKey={lecKey} theme={theme} />;
}

function LectureWithProgress({ userId, lecKey, theme }) {
  const topicProgress = useLectureTopicProgress(userId, lecKey);
  const L = getLectures()[lecKey];
  const T = L.themes;
  const { search } = useLocation();
  const readyLectures = SUPPORT_NOS.includes(lecKey) ? supportLectures : ORDINARY_LECTURES;
  const lectureIndex = readyLectures.findIndex(lecture => lecture.no === lecKey);
  const previousLecture = readyLectures[lectureIndex - 1];
  const nextLecture = readyLectures[lectureIndex + 1];
  const themeLinks = React.useRef<HTMLDivElement>(null);
  const base = FL_BASE + "/f" + lecKey;
  // Adressen bruker tema-ID, ikke posisjon i listen. Ukjent ID (og 0) viser oversiktssiden.
  const idx = temaIndex(T, theme);
  const cur = idx >= 0 ? T[idx] : null;
  const Comp = cur ? cur.C : null;
  React.useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const links = themeLinks.current;
    const active = links?.querySelector<HTMLAnchorElement>('[aria-current="page"]');
    if (!links || !active) return;
    const revealActive = () => {
      const left = active.offsetLeft;
      const right = left + active.offsetWidth;
      if (left < links.scrollLeft || right > links.scrollLeft + links.clientWidth) {
        links.scrollLeft = left - 4;
      }
    };
    revealActive();
    const observer = new ResizeObserver(revealActive);
    observer.observe(links);
    return () => observer.disconnect();
  }, [idx, lecKey]);
  React.useEffect(() => { mathifyRoot(document.querySelector(".lec-body")); }, [idx, lecKey]);
  const prevHref = idx > 0 ? base + "/" + T[idx - 1].id : idx === 0 ? base : null;
  const nextHref = idx + 1 < T.length ? base + "/" + T[idx + 1].id : null;
  return (
    <div>
      <div className="themebar">
        <nav className="lecture-nav" aria-label="Bla mellom forelesninger">
          <LectureStep href={previousLecture && previousLecture.route + search} direction="previous" />
          <h2>Forelesning {L.no}: {L.title}</h2>
          <LectureStep href={nextLecture && nextLecture.route + search} direction="next" />
        </nav>
        <div ref={themeLinks} className="chips" role="navigation" aria-label={"Temaer i forelesning " + L.no}>
          <a href={base} className={"chip" + (idx === -1 ? " on" : "")}
            style={{ textDecoration: "none", border: "1px solid var(--line)", color: idx === -1 ? "var(--on-accent)" : "var(--fg)", background: idx === -1 ? "var(--accent)" : "var(--surface)" }}
            aria-current={idx === -1 ? "page" : undefined}>
            Oversikt
          </a>
          {T.map((t, k) => (
            <LectureTopicLink key={t.id} href={base + "/" + t.id} className="chip"
              active={k === idx} progress={topicProgress.get(progressKey(t))}>
              {t.numbered === false ? t.title : t.id + ". " + t.title}
            </LectureTopicLink>
          ))}
        </div>
      </div>
      {cur && <h2 style={{ marginTop: 18 }}>{cur.numbered === false ? cur.title : `Tema ${cur.id}: ${cur.title}`}</h2>}
      <nav className="nav-bottom nav-top" aria-label="Bla mellom temaer">
        {prevHref
          ? <a href={prevHref} className="navbtn">◀ Forrige {idx === 0 ? "(oversikt)" : "tema"}</a>
          : <span />}
        {nextHref
          ? <a href={nextHref} className="navbtn next">Neste {idx === -1 ? "tema" : "tema"} ▶</a>
          : <span />}
      </nav>
      {cur ? (
        <div key={lecKey + "-" + idx} className="lec-body">
          <LectureTopicProgress progress={topicProgress.get(progressKey(cur))} ready={topicProgress.ready}
            savingCompleted={topicProgress.isSaving(progressKey(cur), "completed")}
            savingRating={topicProgress.isSaving(progressKey(cur), "rating")} error={topicProgress.error}
            onChange={change => void topicProgress.change(progressKey(cur), change)} />
          {cur.title !== "Eksamensrepetisjon" && !SKJUL_LAERINGSMAL_I_TEMA.has(lecKey) && <LaeringsmalForTema lecKey={lecKey} temaId={cur.id} />}
          <Comp />
        </div>
      ) : <OverviewPage lecKey={lecKey} base={base} getProgress={topicProgress.get} error={topicProgress.error} />}
    </div>
  );
}

// Path below the lecture base path, for example "f1/T2". The page wrapper gets it from the router.
export function ForelesningerApp({ path }: { path: string }) {
  const parts = path.split("/").filter(Boolean);
  let page;
  if (parts[0] === "bank") page = <ExamBank parts={parts.slice(1)} />;
  else if (parts[0] === "pensum") page = <PensumOppsummering />;
  else if (parts[0] === "alg" && parts[1]) page = <AlgPage key={parts[1]} slug={parts[1]} />;
  else if (parts[0] === "alg") page = <AlgBank />;
  else if (parts[0] === "f1") page = <LectureView key="1" lecKey="1" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f2a") page = <LectureView key="2a" lecKey="2a" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f2b") page = <LectureView key="2b" lecKey="2b" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f3") page = <LectureView key="3" lecKey="3" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f4") page = <LectureView key="4" lecKey="4" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f5") page = <LectureView key="5" lecKey="5" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f6") page = <LectureView key="6" lecKey="6" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f7") page = <LectureView key="7" lecKey="7" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f8") page = <LectureView key="8" lecKey="8" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f9") page = <LectureView key="9" lecKey="9" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f10") page = <LectureView key="10" lecKey="10" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f11") page = <LectureView key="11" lecKey="11" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f12") page = <LectureView key="12" lecKey="12" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f13") page = <LectureView key="13" lecKey="13" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else if (parts[0] === "f14") page = <LectureView key="14" lecKey="14" theme={parts[1] === undefined ? 0 : (Number(parts[1]) || 0)} />;
  else page = <Home />;
  return <div className="wrap"><main>{page}</main></div>;
}
