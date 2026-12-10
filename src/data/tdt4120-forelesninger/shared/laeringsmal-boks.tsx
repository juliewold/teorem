// Felles læringsmålkomponent: brukes på temasidene og i pensumoppsummeringen.
// Kompakt, nøytral boks uten bakgrunnsfarge: liten målikon, tydelig målnummer, original ordlyd og prioritet (!).
import * as React from "react";
import { laeringsmalForTema } from "../laeringsmal";
import type { Laeringsmal } from "../laeringsmal";
import { LECTURE_GROUPS } from "../forelesning-grupper";

const MAL_IKON = (
  <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="8" cy="8" r="1" fill="currentColor" />
  </svg>
);

export function farge(lecKey: string): string {
  const g = LECTURE_GROUPS.find(x => x.nos.includes(lecKey));
  return g ? g.color : "var(--muted)";
}

// Ett eller flere læringsmål i samme boks (når de dekkes av samme undervisning).
// `color` og `title` lar andre fag bruke boksen med egen farge og overskrift.
export function LaeringsmalBoks({ mal, lecKey, color, title = "Læringsmål fra pensumheftet" }: { mal: Laeringsmal[]; lecKey?: string; color?: string; title?: string }) {
  if (!mal || mal.length === 0) return null;
  const c = color ?? (lecKey ? farge(lecKey) : "var(--muted)");
  return (
    <aside className="lm-boks" style={{ "--lm": c } as React.CSSProperties} aria-label={title}>
      <div className="lm-label">{MAL_IKON}<span>{title}</span></div>
      <ul className="lm-liste">
        {mal.map(m => (
          <li key={m.kode + m.tekst} className="lm-post">
            <span className="lm-kode">{m.kode}</span>
            {m.prio && <span className="lm-prio" title="Prioritert i pensumheftet" aria-label="Prioritert">!</span>}
            <span className="lm-tekst">{m.tekst}</span>
            {m.merk && <span className="lm-merk">{m.merk}</span>}
          </li>
        ))}
      </ul>
    </aside>
  );
}

// Boksen for ett tema: viser målene som undervises i temaet. Tomt for temaer uten egne mål.
export function LaeringsmalForTema({ lecKey, temaId }: { lecKey: string; temaId: number }) {
  return <LaeringsmalBoks mal={laeringsmalForTema(lecKey, temaId)} lecKey={lecKey} />;
}
