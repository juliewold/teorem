// Migrert fra TDT4120-artifacten (49-forside-oppstart.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import * as React from "react";
import { FL_BASE } from "./routes";
import { getLectures } from "./registry";
import { ExamBank, mathifyRoot } from "./shared/felles-komponenter";
import { OverviewPage } from "./oversikt";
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
  { no: "10", title: "Korteste vei fra én node", route: FL_BASE + "/f10", ready: true },
  { no: "11", title: "Korteste vei mellom alle par", route: FL_BASE + "/f11", ready: true },
  { no: "12", title: "Maksimal flyt", route: FL_BASE + "/f12", ready: true },
  { no: "13", title: "NP-kompletthet", route: FL_BASE + "/f13", ready: true },
  { no: "14", title: "NP-komplette problemer", route: FL_BASE + "/f14", ready: true }
];

export function Home() {
  const card = { background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 16, padding: "14px 16px", boxShadow: "0 4px 16px rgba(30,34,51,0.06)" };
  const Btn = ({ href, children, primary }) => (
    <a href={href} style={primary
      ? { background: "#fff", color: "#1e2233", borderRadius: 12, padding: "11px 18px", textDecoration: "none", fontWeight: 700, minHeight: 44, display: "inline-flex", alignItems: "center" }
      : { border: "2px solid #fff", borderRadius: 12, padding: "11px 18px", textDecoration: "none", color: "#fff", fontWeight: 700, minHeight: 44, display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,0.12)" }}>{children}</a>
  );
  const concepts = [
    ["Algoritme", "En fast oppskrift som løser et problem.", "var(--blue-soft)", "var(--blue)"],
    ["Datastruktur", "Måten vi legger data i minnet på: stakk, kø og tabeller.", "var(--purple-soft)", "var(--purple)"],
    ["Bevis", "At svaret er riktig, og at det er raskt nok.", "var(--green-soft)", "var(--green)"]
  ];
  const goals = [
    ["Analysere kjøretid og korrekthet", "Finne hvor mange steg en algoritme bruker, med O, Ω og Θ, og bevise at den gir riktig svar.", "var(--blue)", "var(--blue-soft)"],
    ["Sortering", "Insertion-Sort, Merge-Sort, Quicksort og Heapsort, og grensen n lg n for sammenligningsbasert sortering.", "var(--teal)", "var(--teal-soft)"],
    ["Designmetoder", "Splitt og hersk, dynamisk programmering og grådighet, og hvordan du løser rekurrenser.", "var(--purple)", "var(--purple-soft)"],
    ["Datastrukturer", "Tabeller, stakk, kø, lenkede lister, hashtabeller, søketrær og hauger.", "var(--green)", "var(--green-soft)"],
    ["Grafer", "Traversering, minimale spenntrær, korteste veier og maksimal flyt.", "var(--orange)", "var(--orange-soft)"],
    ["NP-kompletthet", "Hvorfor noen problemer ikke har kjente raske løsninger, og hvordan vi viser det med reduksjoner.", "var(--red)", "var(--red-soft)"]
  ];
  const themes = [
    { name: "Grunnlag", color: "var(--blue)", nos: ["1", "2a", "2b"] },
    { name: "Designmetoder", color: "var(--purple)", nos: ["3", "6", "7"] },
    { name: "Sortering og datastrukturer", color: "var(--teal)", nos: ["4", "5"] },
    { name: "Grafer", color: "var(--orange)", nos: ["8", "9", "10", "11", "12"] },
    { name: "Hardhet", color: "var(--red)", nos: ["13", "14"] }
  ];
  const byNo = Object.fromEntries(COURSE_LECTURES.map(l => [l.no, l]));
  const colorOf = {};
  themes.forEach(t => t.nos.forEach(no => { colorOf[no] = t.color; }));
  const lecLink = (l, color) => l.ready
    ? <a key={l.no} href={l.route} style={{ display: "flex", alignItems: "center", gap: 10, background: "var(--surface)", color: "var(--fg)", border: "1px solid var(--line)", borderLeft: `6px solid ${color}`, borderRadius: 10, padding: "10px 12px", textDecoration: "none", minHeight: 48, marginTop: 8 }}><b style={{ color, minWidth: 34 }}>F{l.no}</b><span style={{ flex: 1, fontWeight: 600 }}>{l.title}</span><span style={{ color, fontWeight: 800, whiteSpace: "nowrap" }}>Åpne →</span></a>
    : <div key={l.no} style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--muted)", border: "1px dashed var(--line)", borderRadius: 10, padding: "10px 12px", marginTop: 8 }}><b style={{ minWidth: 34 }}>F{l.no}</b><span style={{ flex: 1 }}>{l.title}</span><span className="small">Kommer senere</span></div>;
  return (
    <div>
      <div style={{ ...card, marginTop: 6, padding: "22px 20px" }}>
        <div className="small muted" style={{ fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" }}>TDT4120 · NTNU · høst 2026</div>
        <h1 style={{ margin: "4px 0 8px" }}>Algoritmer og datastrukturer</h1>
        <p className="lead" style={{ margin: "0 0 14px" }}>Faget handler om å finne, bygge og analysere algoritmer: hvor raskt de er, hvorfor de gir riktig svar, og hvilke datastrukturer de bruker.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
          {concepts.map(([t, d, soft, c]) => (
            <div key={t} style={{ color: "var(--fg)", background: soft, borderRadius: 14, padding: "12px 14px", borderTop: `5px solid ${c}` }}>
              <b style={{ color: c, fontSize: 17 }}>{t}</b>
              <div style={{ fontSize: 15, marginTop: 4 }}>{d}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...card, marginTop: 18, padding: "18px 18px" }}>
        <h2 style={{ marginTop: 0 }}>Hvorfor lærer vi dette?</h2>
        <p>Samme problem kan løses på veldig ulike måter. Med én million tall kan én metode bruke ca. 10<sup>12</sup> steg, mens en bedre bruker ca. 2 · 10<sup>7</sup>.</p>
        <div style={{ display: "grid", gap: 8 }}>
          <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", alignItems: "center", gap: 10 }}>
            <b>n² (dårlig)</b>
            <div style={{ background: "var(--line)", borderRadius: 999, height: 26, overflow: "hidden" }}>
              <div style={{ width: "100%", height: "100%", background: "var(--red)", color: "#fff", fontWeight: 800, textAlign: "right", paddingRight: 10, lineHeight: "26px", borderRadius: 999 }}>10<sup>12</sup> steg</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", alignItems: "center", gap: 10 }}>
            <b>n lg n (bedre)</b>
            <div style={{ background: "var(--line)", borderRadius: 999, height: 26, overflow: "hidden" }}>
              <div style={{ width: "2%", minWidth: 80, height: "100%", background: "var(--green)", color: "#fff", fontWeight: 800, textAlign: "center", lineHeight: "26px", borderRadius: 999 }}>2·10<sup>7</sup></div>
            </div>
          </div>
        </div>
        <p className="small muted" style={{ marginBottom: 0 }}>Valget av algoritme betyr mer enn raskere maskiner. Derfor analyserer vi algoritmer før vi koder dem.</p>
      </div>

      <div style={{ ...card, marginTop: 18, padding: "18px 18px" }}>
        <h2 style={{ marginTop: 0 }}>Forelesningene i rekkefølge</h2>
        <p className="small muted" style={{ marginTop: 0 }}>Les i rekkefølge, fra F1 til F14. Trykk på en forelesning for å åpne den. Fargen viser hvilket tema den hører til. F2a og F2b er støttestoff. De øvrige er ordinært eksamenspensum.</p>
        <div style={{ display: "grid", gap: 8 }}>
          {COURSE_LECTURES.map(l => lecLink(l, colorOf[l.no] || "var(--muted)"))}
        </div>
      </div>

      <h2 style={{ marginTop: 26 }}>Hva skal du lære?</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 12 }}>
        {goals.map(([t, d, c, soft], k) => (
          <div key={t} style={{ ...card, borderTop: `6px solid ${c}`, background: soft }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ display: "inline-grid", placeItems: "center", width: 30, height: 30, borderRadius: "50%", background: c, color: "#fff", fontWeight: 800 }}>{k + 1}</span>
              <b style={{ color: c, fontSize: 17 }}>{t}</b>
            </div>
            <p style={{ margin: "8px 0 0", color: "var(--fg)" }}>{d}</p>
          </div>
        ))}
      </div>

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
    : (top === "alg" || top === "bank" || lecNo) ? [FL_BASE + "/", "forsiden"] : null;
  return (
    <div className="wrap">
      <header className="topbar">
        <a className="brand" href={FL_BASE + "/"}>TDT4120 · Algoritmer og datastrukturer</a>
        <nav className="nav-links" aria-label="Hovedmeny">
          {navItem(FL_BASE + "/", "Forside", top === "")}
          {navItem(FL_BASE + "/alg", "Algoritmebanken", top === "alg")}
          {navItem(FL_BASE + "/bank", "Eksamensbanken", top === "bank")}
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


