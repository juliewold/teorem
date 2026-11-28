// @ts-nocheck
import "./lec7.css";
import * as React from "react";
import { CL } from "../shared/felles-algoritmefigurer";
import { F7Player } from "./lec7-player";
import { rt } from "../shared/felles-komponenter";

// ---------- Forelesning 7: Decode-PFC ----------
// Pseudokoden er lik lysark 149–157 (PDF 111–119). Eksemplet er lysark 120–121: samme tre og bitstreng, gir B A D E.
// Treet står i lysark 212 (trykt). Tegnene er løvnoder. Venstre kant gir 0, høyre kant gir 1.

export const DECODE_CODE = [
  { hdr: true, t: "Decode-PFC(T, C, n)" },
  { n: "1", ln: 1, t: "x = T.root", m: "x er den noden vi står på. Vi starter i roten." },
  { n: "2", ln: 2, t: "for i = 1 to n", m: "Les én og én bit fra den kodede teksten." },
  { n: "3", ln: 3, t: "  if C[i] == 0", m: "Er biten 0?" },
  { n: "4", ln: 4, t: "    x = x.left", m: "Hvis biten er 0, går vi til venstre barn." },
  { n: "5", ln: 5, t: "  else x = x.right", m: "Ellers, hvis biten er 1, går vi til høyre barn." },
  { n: "6", ln: 6, t: "  if x is a leaf", m: "Er vi ved et blad, har vi dekodet et tegn." },
  { n: "7", ln: 7, t: "    print x.key", m: "Skriv ut tegnet i bladet." },
  { n: "8", ln: 8, t: "    x = T.root", m: "Begynn dekodingen av neste tegn fra roten." }
];

// Treet fra lysark 212. Plasseringen er tilnærmet slik den står på lysarket.
const TREE = {
  root: { x: 94, y: 18, L: "A", R: "N1" },
  N1: { x: 126, y: 86, L: "N2", R: "N3" },
  N2: { x: 60, y: 152, L: "C", R: "B" },
  N3: { x: 194, y: 152, L: "N4", R: "D" },
  N4: { x: 162, y: 220, L: "F", R: "E" },
  A: { x: 60, y: 86, leaf: "A" },
  C: { x: 26, y: 220, leaf: "C" },
  B: { x: 94, y: 220, leaf: "B" },
  D: { x: 229, y: 220, leaf: "D" },
  F: { x: 127, y: 288, leaf: "F" },
  E: { x: 194, y: 288, leaf: "E" }
};
// Kodene i treet (for kontroll): A = 0, C = 100, B = 101, D = 111, F = 1100, E = 1101.
export const DECODE_BITS = [1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1];

const lbl = id => id === "root" ? "rot" : (TREE[id].leaf || id);

export function decodeSteps() {
  const out = [];
  const bits = DECODE_BITS;
  let x = "root", path = ["root"], decoded = [];
  const snap = o => out.push(Object.assign({
    line: null, banner: "", what: "", why: "", cond: "", nxt: [],
    vars: [["i", o.iv === undefined ? null : o.iv], ["x", lbl(x)], ["C[i]", o.bv === undefined ? null : o.bv, "v-C"]],
    counters: [["Utskrift", decoded.join(" ") || "–"]],
    x, path: path.slice(), bitIdx: o.bitIdx === undefined ? null : o.bitIdx, decoded: decoded.slice()
  }, o));
  snap({ line: "1", banner: "x = T.root: vi starter i roten", what: `Den kodede teksten er ${bits.join(" ")}. Vi leser én bit om gangen.`, why: "Hver bit sier hvilken vei vi går i treet." });
  for (let i = 1; i <= bits.length; i++) {
    const b = bits[i - 1];
    snap({ line: ["2", "3"], iv: i, bv: b, bitIdx: i, banner: `[[vi:i]] = ${i}: C[${i}] = ${b}`, what: `Vi leser bit nummer ${i}. Den er ${b}.`, vars: [["i", i], ["x", lbl(x)], ["C[i]", b, "v-C"]] });
    const next = b === 0 ? TREE[x].L : TREE[x].R;
    snap({ line: b === 0 ? "4" : "5", iv: i, bv: b, bitIdx: i, banner: b === 0 ? "C[i] = 0: x = x.left" : "C[i] = 1: x = x.right", what: `Vi går til ${b === 0 ? "venstre" : "høyre"} barn.`, vars: [["i", i], ["x", lbl(next)], ["C[i]", b, "v-C"]] });
    x = next;
    path.push(x);
    if (TREE[x].leaf) {
      const letter = TREE[x].leaf;
      snap({ line: "6", iv: i, bv: b, bitIdx: i, banner: `x er et blad: ${letter}`, cond: "x er et blad? Ja", nxt: [{ n: "7", c: "ja", tag: "blad: skriv ut" }], what: `Stien fra roten gir tegnet ${letter}.`, vars: [["i", i], ["x", letter], ["C[i]", b, "v-C"]] });
      decoded.push(letter);
      snap({ line: "7", iv: i, bv: b, bitIdx: i, banner: `print x.key: ${letter}`, what: `${letter} skrives ut.`, vars: [["i", i], ["x", letter], ["C[i]", b, "v-C"]] });
      x = "root"; path = ["root"];
      snap({ line: "8", iv: i, bv: b, bitIdx: i, banner: "x = T.root: begynn på nytt fra roten", what: "Neste bit er starten på neste tegn.", vars: [["i", i], ["x", "rot"], ["C[i]", b, "v-C"]] });
    } else {
      snap({ line: "6", iv: i, bv: b, bitIdx: i, banner: "x er ikke et blad ennå", cond: "x er et blad? Nei", nxt: [{ n: "2", c: "nei", tag: "ikke blad: neste bit" }], what: "Vi er ikke ved et tegn. Vi fortsetter med neste bit fra samme node.", vars: [["i", i], ["x", lbl(x)], ["C[i]", b, "v-C"]] });
    }
  }
  snap({ line: null, iv: null, bv: null, bitIdx: null, banner: `Ferdig: ${decoded.join(" ")}`, what: "Alle bitene er lest. Utskriften er teksten som ble kodet.", vars: [["i", null], ["x", "rot"], ["C[i]", null, "v-C"]] });
  return out;
}
export const DECODE_STEPS = decodeSteps();

export function DecodeFigure({ st }) {
  const W = 260, H = 310, R = 16;
  const path = st.path || [];
  const onPath = (a, b) => {
    const ia = path.indexOf(a), ib = path.indexOf(b);
    return ia >= 0 && ib >= 0 && Math.abs(ia - ib) === 1;
  };
  const edges = [];
  Object.keys(TREE).forEach(id => {
    const d = TREE[id];
    if (!d.L) return;
    [["L", "0"], ["R", "1"]].forEach(([side, bit]) => {
      const kid = TREE[d[side]];
      const kidId = d[side];
      const hot = onPath(id, kidId);
      const mx = (d.x + kid.x) / 2, my = (d.y + kid.y) / 2;
      edges.push(
        <g key={id + side}>
          <line x1={d.x} y1={d.y} x2={kid.x} y2={kid.y} stroke={hot ? CL.cur : "var(--fg)"} strokeWidth={hot ? 4 : 2} />
          <text x={mx + (side === "L" ? -9 : 9)} y={my + 4} textAnchor="middle" fontSize="14" fontWeight="800" style={{ fill: hot ? CL.cur : "var(--fg)" }}>{bit}</text>
        </g>
      );
    });
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ height: 272, width: "auto", maxWidth: "100%", display: "block", margin: "0 auto" }} role="img" aria-label="Kodetreet fra lysark 212">
      {edges}
      {Object.keys(TREE).map(id => {
        const d = TREE[id];
        const active = st.x === id;
        return (
          <g key={id}>
            <circle cx={d.x} cy={d.y} r={R} fill={d.leaf ? "var(--surface)" : "var(--surface)"} stroke={active ? CL.cur : "var(--fg)"} strokeWidth={active ? 4 : 2} />
            {d.leaf && <text x={d.x} y={d.y + 5} textAnchor="middle" fontSize="15" fontWeight="800" style={{ fill: "var(--fg)" }}>{d.leaf}</text>}
          </g>
        );
      })}
    </svg>
  );
}

// Kodebitene og utskriften under treet. Gjeldende bit har ramme, og indeksen har variabelfargen i.
export function DecodeExtra(st) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "center", gap: 4, flexWrap: "wrap" }}>
        {DECODE_BITS.map((b, k) => {
          const on = st.bitIdx === k + 1;
          return (
            <div key={k} style={{ textAlign: "center", width: 26 }}>
              <div className="v-i" style={{ fontSize: 12, fontWeight: 800 }}>{k + 1}</div>
              <div style={{ border: on ? "3px solid " + CL.cur : "1px solid var(--line)", borderRadius: 6, padding: "2px 0", fontWeight: 800, background: on ? CL.cur + "33" : "var(--surface)" }}>{b}</div>
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: "center", marginTop: 6, fontSize: 16, fontWeight: 800 }}>
        Utskrift: {st.decoded && st.decoded.length ? st.decoded.map((c, k) => <span key={k} className="v-x" style={{ marginRight: 6 }}>{c}</span>) : "–"}
      </div>
    </div>
  );
}

export function SimDecode() {
  return (
    <F7Player title="Decode-PFC: les den kodede teksten fra roten" steps={DECODE_STEPS} codeLines={DECODE_CODE}
      pseudoPal={{ x: "v-x", i: "v-i", C: "v-C" }}
      varDefs={[
        { name: "i", cls: "v-i", note: "posisjonen i den kodede teksten" },
        { name: "x", cls: "v-x", note: "noden vi står på nå" },
        { name: "C[i]", cls: "v-C", note: "biten i posisjon i" }
      ]}
      intro={"Vi har kodetreet fra lysark 212 og den kodede teksten 1 0 1 0 1 1 1 1 1 0 1. Hver 0 går til venstre barn, og hver 1 går til høyre. Når vi er ved et blad, skriver vi ut tegnet og starter på nytt fra roten."}
      render={st => <DecodeFigure st={st} />} extra={DecodeExtra} figH={300} extraH={100} explH={96} />
  );
}
