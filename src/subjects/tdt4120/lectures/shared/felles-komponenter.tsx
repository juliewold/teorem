// Se docs/fag/tdt4120-forelesninger.md.
import * as React from "react";

// ---------- Felles komponenter ----------
// Fargekoder for variabler og begreper (brukes overalt):
// j blå · i lilla · key oransje · A og n turkis · m rosa · k grønn · c og c·g oransje/lilla · n₀ rosa
export function C(props: { c: string; children?: React.ReactNode }) { return <span className={"c-" + props.c}>{props.children}</span>; }

// Verdiboks: samme utseende som elementene i animasjonen (farge, kantlinje og avrunding).
// Brukes i forklaringer, betingelser, banner og variabler.
import { VB } from "../../../../components/lesson/ValueBox";
import { TeX } from "../../../../components/lesson/TeX";
import type { CodeLine } from "../../../../components/lesson/PseudocodeWindow/codeLines";
import { rt } from "../../../../components/lesson/teachingText";
import { medNotasjon } from "../../../../components/lesson/notation";
import { mathifyRoot } from "../../../../components/lesson/mathify";
import { colorPseudo } from "../../../../components/lesson/pseudocode";
import { VAR_CLS, VARC } from "./felles-farger";
export { VAR_CLS, VARC };
export { VB, TeX, rt, mathifyRoot, colorPseudo };

export function Legend({ items }: { items: { color: string; name: React.ReactNode }[] }) {
  return (
    <div className="legend" aria-label="Forklaring til fargene">
      {items.map((it, k) => (
        <span key={k}><i style={{ background: it.color }} />{it.name}</span>
      ))}
    </div>
  );
}

// Nummerert løsning med fargede steg
export type SolutionLine = string | { m: string };
export function Steps({ steps }: { steps: SolutionLine[] }) {
  return (
    <div>
      {steps.map((s, k) => (
        <div className="step" key={k}>
          <div className="no">{k + 1}</div>
          <div>{typeof s === "string" ? rt(s) : <div className="math">{rt(s.m)}</div>}</div>
        </div>
      ))}
    </div>
  );
}

// Diagram til eksamensløsning: tabell eller søyler
export type Vis =
  | { type: "table"; head: string[]; rows: React.ReactNode[][]; hl?: number }
  | { type: "bars"; items: { label: string; value: number; color: string }[] };
export function VisBlock({ vis }: { vis?: Vis | null }) {
  if (!vis) return null;
  if (vis.type === "table") {
    return (
      <div style={{ overflowX: "auto" }}>
        <table className="tab">
          <thead><tr>{vis.head.map((h, k) => <th key={k}>{rt(h)}</th>)}</tr></thead>
          <tbody>{vis.rows.map((r, k) => <tr key={k} className={vis.hl === k ? "hl" : ""}>{r.map((c, q) => <td key={q}>{rt(String(c))}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  if (vis.type === "bars") {
    const mx = Math.max(...vis.items.map(it => it.value), 1);
    return (
      <div className="row-stack">
        {vis.items.map((it, k) => (
          <div key={k} className="row" style={{ gap: 10 }}>
            <span style={{ minWidth: 150 }}>{rt(it.label)}</span>
            <div className="bar" style={{ width: Math.max(4, (it.value / mx) * 260), background: it.color }} />
            <b style={{ color: it.color }}>{it.value}</b>
          </div>
        ))}
      </div>
    );
  }
  return null;
}

// Tre linjer øverst i hvert tema: hva vi gjør, hvilket eksempel, og hvorfor vi lærer det.
export function TemaPlan({ hva }: { hva: React.ReactNode }) {
  return <p style={{ margin: "2px 0 12px", fontSize: 16, lineHeight: 1.5 }}>Her lærer du å {rt(hva)}</p>;
}

export function Why({ children }: { children: React.ReactNode }) {
  return <div className="why"><strong>Hvorfor trenger du dette?</strong><div>{children}</div></div>;
}

// Pseudokode som i forelesningsslidene: navn, linjenummer og betingelser som på lysarket.
export function PseudoBlock({ title, lines }: { title: string; lines: readonly string[] }) {
  return (
    <div className="pseudo" style={{ marginBottom: 10 }} aria-label={title}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{title}</div>
      {lines.map((line, k) => (
        <span key={k} className="ln"><span className="num">{k + 1}</span>{medNotasjon(line)}</span>
      ))}
    </div>
  );
}

/** Pseudokoden fra fagbiblioteket, med hver prosedyre for seg. */
export function Procedures({ code }: { code: readonly CodeLine[] }) {
  const starts = code.flatMap((line, i) => (line.hdr ? [i] : []));
  return starts.map((start, k) => <PseudoBlock key={start} title={code[start].t} lines={code.slice(start + 1, starts[k + 1]).map(line => line.t)} />);
}
