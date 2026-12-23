// Løsningsvisning (MSol) og sammenleggbar boks (Eks) for bevis og eksamensløsninger.
// Flyttet hit fra forelesning-03/lec3-splitt-og-hersk.tsx for å bryte importsyklusen mellom forelesning 3 og 9.
import * as React from "react";
import { rt } from "../../../../components/lesson/teachingText";
import { TeX } from "../../../../components/lesson/TeX";
import { LectureFold } from "../../../../components/lecture/LectureContent/LectureContent";

type SolutionStep = { h: string; goal?: string; rows: { lab?: string; m: string }[]; res?: string };

export function MSol({ steps }: { steps: SolutionStep[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {steps.map((st, j) => (
        <div key={j} style={{ display: "flex", flexDirection: "column", gap: 6, paddingLeft: 12, borderLeft: "3px solid var(--line)" }}>
          <div style={{ fontWeight: 600 }}>{rt("Steg " + (j + 1) + ": " + st.h)}</div>
          {st.goal && <div className="small">{rt("Vi skal finne: " + st.goal)}</div>}
          {st.rows.map((r, q) => (
            <div key={q} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {r.lab && <div className="small muted">{rt(r.lab)}</div>}
              <TeX block s={r.m} />
            </div>
          ))}
          {st.res && <div style={{ fontWeight: 600 }}>{rt("Resultat: " + st.res)}</div>}
        </div>
      ))}
    </div>
  );
}

export function Eks({ tittel, children }: { tittel: React.ReactNode; children: React.ReactNode }) {
  return (
    <LectureFold className="exam-fold" title={rt(tittel)}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>{children}</div>
    </LectureFold>
  );
}
