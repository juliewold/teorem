// Migrert fra TDT4120-artifacten (49-forside-oppstart.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { FL_BASE } from "./routes";
import { getLectures } from "./registry";
import { mathifyRoot } from "./shared/felles-komponenter";
import { ExamBank } from "./eksamen/eksamensbank";
import { PensumOppsummering } from "./pensumoppsummering";
import { OverviewPage } from "./oversikt";
import { LaeringsmalForTema } from "./shared/laeringsmal-boks";
import { AlgBank, AlgPage } from "./algoritmebank/algoritmebanken";

// ---------- Forside, forelesning og oppstart ----------
export const COURSE_LECTURES = [
  { no: "1", title: "Algoritmer og kompleksitet", route: FL_BASE + "/f1", ready: true },
  { no: "2a", title: "Datastrukturer", route: FL_BASE + "/f2a", ready: true },
  { no: "2b", title: "Problemer og reduksjoner", route: FL_BASE + "/f2b", ready: true },
  { no: "3", title: "Splitt og hersk", route: FL_BASE + "/f3", ready: true },
  { no: "4", title: "Rangering i lineær tid", route: FL_BASE + "/f4", ready: true },
  { no: "5", title: "Rotfaste trestrukturer", route: FL_BASE + "/f5", ready: true },
  { no: "6", title: "Dynamisk programmering", route: FL_BASE + "/f6", ready: true },
  { no: "7", title: "Grådighet", route: FL_BASE + "/f7", ready: true },
  { no: "8", title: "Traversering av grafer", route: FL_BASE + "/f8", ready: true },
  { no: "9", title: "Minimale spenntrær", route: FL_BASE + "/f9", ready: true },
  { no: "10", title: "Korteste vei fra én til alle", route: FL_BASE + "/f10", ready: true },
  { no: "11", title: "Korteste vei mellom alle par", route: FL_BASE + "/f11", ready: true },
  { no: "12", title: "Maksimal flyt", route: FL_BASE + "/f12", ready: true },
  { no: "13", title: "NP-kompletthet", route: FL_BASE + "/f13", ready: true },
  { no: "14", title: "NP-komplette problemer", route: FL_BASE + "/f14", ready: true }
];

// Grupperingen og fargene er den eneste informasjonen som lever her. Temanavn og lenker hentes fra getLectures().
import { LECTURE_GROUPS, SUPPORT_NOS } from "./forelesning-grupper";
const OPEN_KEY = "tdt4120-forside-apne-temalister";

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
        <div className="fl-home-exam">Eksamen 9. desember 2026</div>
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

export function LectureView({ lecKey, theme }) {
  const L = getLectures()[lecKey];
  const T = L.themes;
  const base = FL_BASE + "/f" + lecKey;
  // theme 0 er oversiktssiden (første side); 1 og oppover er temaene.
  const idx = theme >= 1 ? Math.min(theme, T.length) - 1 : -1;
  const cur = idx >= 0 ? T[idx] : null;
  const Comp = cur ? cur.C : null;
  React.useEffect(() => { window.scrollTo(0, 0); }, [idx, lecKey]);
  React.useEffect(() => { mathifyRoot(document.querySelector(".lec-body")); }, [idx, lecKey]);
  const prevHref = idx > 0 ? base + "/" + T[idx - 1].id : idx === 0 ? base : null;
  const nextHref = idx + 1 < T.length ? base + "/" + T[idx + 1].id : null;
  return (
    <div>
      <p className="muted small" style={{ margin: "8px 0 0" }}><a href={FL_BASE + "/"}>Forelesningsoversikt</a> · Forelesning {L.no}: {L.title}</p>
      <div className="themebar">
        <div className="chips" role="navigation" aria-label={"Temaer i forelesning " + L.no}>
          <a href={base} className={"chip" + (idx === -1 ? " on" : "")}
            style={{ textDecoration: "none", border: "1px solid var(--line)", color: idx === -1 ? "#fff" : "var(--fg)", background: idx === -1 ? "var(--accent)" : "var(--surface)" }}
            aria-current={idx === -1 ? "page" : undefined}>
            Oversikt
          </a>
          {T.map((t, k) => (
            <a key={t.id} href={base + "/" + t.id} className={"chip" + (k === idx ? " on" : "")}
              style={{ textDecoration: "none", border: "1px solid var(--line)", color: k === idx ? "#fff" : "var(--fg)", background: k === idx ? "var(--accent)" : "var(--surface)" }}
              aria-current={k === idx ? "page" : undefined}>
              {t.numbered === false ? t.title : t.id + ". " + t.title}
            </a>
          ))}
        </div>
      </div>
      <h2 style={{ marginTop: 18 }}>{cur ? (cur.numbered === false ? cur.title : `Tema ${cur.id}: ${cur.title}`) : `Forelesning ${L.no}: ${L.title}`}</h2>
      <nav className="nav-bottom nav-top" aria-label="Bla mellom temaer">
        {prevHref
          ? <a href={prevHref} className="navbtn">◀ Forrige {idx === 0 ? "(oversikt)" : "tema"}</a>
          : <span />}
        <a href={FL_BASE + "/"} className="navbtn">Forelesningsoversikt</a>
        {nextHref
          ? <a href={nextHref} className="navbtn next">Neste {idx === -1 ? "tema" : "tema"} ▶</a>
          : <span />}
      </nav>
      {cur ? (
        <div key={lecKey + "-" + idx} className="lec-body">
          {cur.title !== "Eksamensrepetisjon" && <LaeringsmalForTema lecKey={lecKey} temaId={cur.id} />}
          <Comp />
        </div>
      ) : <OverviewPage lecKey={lecKey} base={base} />}
    </div>
  );
}

// Path below the lecture base path, for example "f1/T2". The page wrapper gets it from the router.
export function ForelesningerApp({ path }: { path: string }) {
  const parts = path.split("/").filter(Boolean);
  let page;
  if (parts[0] === "bank") page = <ExamBank />;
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
  const top = parts[0] || "";
  const lecNo = { f1: "1", f2a: "2a", f2b: "2b", f3: "3", f4: "4", f5: "5", f6: "6", f7: "7", f8: "8", f9: "9", f10: "10", f11: "11", f12: "12", f13: "13", f14: "14" }[top];
  const navItem = (href, label, active) => (
    <a key={href} href={href} className="navbtn" aria-current={active ? "page" : undefined}
      style={{ minHeight: 36, padding: "6px 12px", ...(active ? { background: "var(--blue)", color: "#fff", borderColor: "var(--blue)", fontWeight: 700 } : {}) }}>{label}</a>
  );
  const backTo = top === "alg" && parts[1] ? [FL_BASE + "/alg", "Algoritmebanken"]
    : (top === "alg" || top === "bank" || top === "pensum" || lecNo) ? [FL_BASE + "/", "forsiden"] : null;
  return (
    <div className="wrap">
      <header className="topbar">
        <a className="brand" href={FL_BASE + "/"}>TDT4120 · Algoritmer og datastrukturer</a>
        <nav className="nav-links" aria-label="Hovedmeny">
          {navItem(FL_BASE + "/", "Forside", top === "")}
          {navItem(FL_BASE + "/alg", "Algoritmebanken", top === "alg")}
          {navItem(FL_BASE + "/bank", "Eksamensbanken", top === "bank")}
          {navItem(FL_BASE + "/pensum", "Pensumoppsummering", top === "pensum")}
          {lecNo && navItem(FL_BASE + "/" + top, "Forelesning " + lecNo, true)}
        </nav>
      </header>
      <main>
        {backTo && <a href={backTo[0]} className="navbtn" style={{ marginTop: 10 }}>← Tilbake til {backTo[1]}</a>}
        {page}
      </main>
    </div>
  );
}


