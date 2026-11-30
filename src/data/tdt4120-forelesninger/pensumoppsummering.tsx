// @ts-nocheck
// Pensumoppsummering: alle eksamensrepetisjonene fra forelesningene, i rekkefølge, på én side.
// Hver repetisjon er temaet «Eksamensrepetisjon» i den enkelte forelesningen. Komponenten gjenbrukes direkte,
// så endringer der vises her automatisk. Ingen tekst er kopiert.
import * as React from "react";
import { getLectures } from "./registry";
import { LECTURE_GROUPS, SUPPORT_NOS } from "./forelesning-grupper";

const REPETISJON = "Eksamensrepetisjon";

// Rekkefølgen: 1, 3, 4 … 14. Støttelitteraturen 2a og 2b kommer nederst.
function nummer(k) { const n = parseFloat(k); return n; }

function farge(k) {
  const g = LECTURE_GROUPS.find(x => x.nos.includes(k));
  return g ? g.color : "var(--muted)";
}

export function PensumOppsummering() {
  const LECS = getLectures() || {};
  const hoved = Object.keys(LECS).filter(k => !SUPPORT_NOS.includes(k)).sort((a, b) => nummer(a) - nummer(b));
  const stotte = SUPPORT_NOS.filter(k => LECS[k]);
  const alle = [...hoved, ...stotte];
  const seksjoner = alle.map(k => {
    const L = LECS[k];
    const tema = (L.themes || []).find(t => t.title === REPETISJON);
    return { k, L, C: tema ? tema.C : null, farge: stotte.includes(k) ? "var(--muted)" : farge(k) };
  }).filter(s => s.C);

  return (
    <div className="pensum-side">
      <h1>Pensumoppsummering</h1>
      <p className="lead">Eksamensrepetisjonene for hver forelesning, i rekkefølge. Velg en forelesning for å hoppe til den.</p>

      <nav className="pensum-innhold-liste" aria-label="Innhold">
        {seksjoner.filter(s => !stotte.includes(s.k)).map(s => (
          <a key={s.k} href={"#pensum-" + s.k} className="pensum-chip" style={{ "--c": s.farge }}
            onClick={e => { e.preventDefault(); document.getElementById("pensum-" + s.k)?.scrollIntoView({ block: "start" }); }}>
            <b>{s.L.no}</b> {s.L.title.replace(/\s*\(.*\)$/, "")}
          </a>
        ))}
        {stotte.length > 0 && <span className="pensum-chip-skille" aria-hidden="true">·</span>}
        {seksjoner.filter(s => stotte.includes(s.k)).map(s => (
          <a key={s.k} href={"#pensum-" + s.k} className="pensum-chip is-stotte" style={{ "--c": s.farge }}
            onClick={e => { e.preventDefault(); document.getElementById("pensum-" + s.k)?.scrollIntoView({ block: "start" }); }}>
            <b>{s.L.no}</b> {s.L.title.replace(/\s*\(.*\)$/, "")}
          </a>
        ))}
      </nav>

      {seksjoner.filter(s => !stotte.includes(s.k)).map(s => (
        <section key={s.k} id={"pensum-" + s.k} className="pensum-seksjon" style={{ "--c": s.farge }}>
          <h2 className="pensum-overskrift"><span className="pensum-nr">Forelesning {s.L.no}</span> {s.L.title}</h2>
          <div className="pensum-innhold-del"><s.C /></div>
        </section>
      ))}

      {stotte.length > 0 && (
        <section className="pensum-stotte">
          <h2 className="pensum-stotte-hode">Støttelitteratur: ikke ordinært eksamenspensum</h2>
          <p className="small muted">Stoffet støtter de andre forelesningene. Repetisjonene er med for oversikten, og testes ikke direkte.</p>
          {seksjoner.filter(s => stotte.includes(s.k)).map(s => (
            <section key={s.k} id={"pensum-" + s.k} className="pensum-seksjon is-stotte" style={{ "--c": s.farge }}>
              <h2 className="pensum-overskrift"><span className="pensum-nr">Forelesning {s.L.no}</span> {s.L.title}</h2>
              <div className="pensum-innhold-del"><s.C /></div>
            </section>
          ))}
        </section>
      )}

      <button type="button" className="pensum-topp" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ Til toppen</button>
    </div>
  );
}
