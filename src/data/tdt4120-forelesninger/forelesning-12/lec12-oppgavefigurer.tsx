// @ts-nocheck
// Forelesning 12: oppgavefigurer. Figurene er gjenskapt med samme noder, kanter og tall som i oppgavene
// (eksamen 2023 des. figur 2, eksamen 2025 des. figur 2, og øving 12 oppgave 6, 12 og 13). Flyt/kapasitet står på
// hver kant som f/c. Figurene er statiske, og fargene følger variabelfargene (pedagogisk standard, prinsipp 9).
import * as React from "react";
import { NetGroup12, PW, PH } from "./lec12-felles";
import { NET_A } from "./lec12-algoritmer";

// Flyt/kapasitet-kanter: [fra, til, flyt, kapasitet].
function flowEdges(list) {
  return list.map(([u, v, f, c]) => ({
    from: u, to: v,
    tokens: [{ t: String(f), c: "f" }, { t: "/", c: null }, { t: String(c), c: "c" }]
  }));
}

// Eksamen 2023 des. figur 2 (9 noder). Oppgaven: s er 4 og t er 6.
const POS_E23 = { 1: [40, 40], 2: [170, 40], 3: [300, 40], 4: [40, 150], 5: [170, 150], 6: [300, 150], 7: [40, 260], 8: [170, 260], 9: [300, 260] };
const E23 = [
  [4, 1, 7, 7], [1, 2, 5, 9], [2, 3, 5, 5], [1, 5, 2, 8], [3, 5, 2, 9], [3, 6, 3, 6], [4, 5, 1, 3],
  [5, 6, 5, 5], [4, 7, 2, 5], [4, 8, 3, 3], [7, 8, 2, 4], [8, 9, 3, 5], [8, 6, 2, 2], [9, 6, 3, 7]
];

// Eksamen 2025 des. figur 2 (s, 1–8, t). Oppgaven: s er s og t er t.
const POS_E25 = { s: [40, 120], 1: [150, 30], 2: [150, 100], 3: [150, 170], 4: [150, 240], 5: [270, 30], 6: [270, 100], 7: [270, 170], 8: [270, 240], t: [340, 135] };
const E25 = [
  ["s", 1, 2, 2], ["s", 2, 0, 2], ["s", 3, 1, 1], ["s", 4, 1, 1], [1, 5, 2, 2], [5, 2, 1, 1], [2, 6, 1, 3],
  [6, 3, 0, 2], [3, 7, 1, 3], [7, 4, 0, 2], [4, 8, 1, 3], [5, "t", 1, 2], [6, "t", 1, 1], [7, "t", 1, 2], [8, "t", 1, 3]
];

// Øving 12 (oppgave 6–12): nettverket med flyt og kapasitet, som i figuren i oppgave 6. Samme plassering som tema 4.
const POS_OV = { s: [30, 110], v1: [120, 40], v2: [120, 180], v3: [230, 40], v4: [230, 180], t: [318, 110] };
const OV6 = [
  ["s", "v1", 14, 21], ["s", "v2", 8, 16], ["v1", "v3", 10, 10], ["v1", "v2", 4, 16], ["v2", "v4", 12, 24],
  ["v3", "v2", 0, 7], ["v3", "t", 10, 16], ["v4", "v3", 0, 4], ["v4", "t", 12, 19]
];
// Øving 12, oppgave 12: flyt på et annet nettverk (minimalt snitt).
const OV12 = [
  ["s", "v1", 8, 16], ["s", "v2", 11, 13], ["v1", "v3", 8, 12], ["v2", "v1", 0, 4], ["v3", "v2", 0, 9],
  ["v2", "v4", 11, 14], ["v4", "v3", 7, 7], ["v3", "t", 15, 20], ["v4", "t", 4, 4]
];
// Øving 12, oppgave 13: flyt i et nettverk med nye noder (restnett etter én forøkende sti).
const POS_OV13 = { s: [30, 110], v2: [120, 40], v3: [120, 180], v1: [230, 40], v4: [230, 180], t: [318, 110] };
const OV13 = [
  ["s", "v2", 0, 10], ["s", "v3", 6, 6], ["v3", "v4", 6, 6], ["v4", "v2", 4, 4], ["v2", "v1", 4, 4],
  ["v1", "t", 4, 4], ["v4", "t", 2, 8]
];

function toItems(list) {
  return list.map(([u, v, f, c]) => ({
    from: u, to: v,
    tokens: [{ t: String(f), c: "f" }, { t: "/", c: null }, { t: String(c), c: "c" }]
  }));
}

function FigSvg({ id, pos, edges, W, H, nodes = {}, capOnly = false }) {
  const items = capOnly ? edges.map(([u, v, f, c]) => ({ from: u, to: v, tokens: [{ t: String(c), c: null }] })) : toItems(edges);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" style={{ display: "block", maxWidth: "100%", height: "auto" }}>
      <NetGroup12 id={id} pos={pos} items={items} nodes={nodes} />
    </svg>
  );
}

export function FigEksamen2023() {
  return (
    <div>
      <FigSvg id="fe23" pos={POS_E23} edges={E23} W={340} H={300} nodes={{ 4: { textColor: "var(--c12-s)", stroke: "var(--c12-s)" }, 6: { textColor: "var(--c12-t)", stroke: "var(--c12-t)" } }} />
      <p className="small muted" style={{ margin: "4px 0 0" }}>Node 4 er s, og node 6 er t. Tallene er flyt/kapasitet.</p>
    </div>
  );
}

export function FigEksamen2025() {
  return (
    <div>
      <FigSvg id="fe25" pos={POS_E25} edges={E25} W={380} H={270} nodes={{ s: { textColor: "var(--c12-s)", stroke: "var(--c12-s)" }, t: { textColor: "var(--c12-t)", stroke: "var(--c12-t)" } }} />
    </div>
  );
}

export function FigOving6() {
  return <FigSvg id="fo6" pos={POS_OV} edges={OV6} W={PW} H={PH} nodes={{ s: { textColor: "var(--c12-s)", stroke: "var(--c12-s)" }, t: { textColor: "var(--c12-t)", stroke: "var(--c12-t)" } }} />;
}

export function FigOving12() {
  return <FigSvg id="fo12" pos={POS_OV} edges={OV12} W={PW} H={PH} nodes={{ s: { textColor: "var(--c12-s)", stroke: "var(--c12-s)" }, t: { textColor: "var(--c12-t)", stroke: "var(--c12-t)" } }} />;
}

export function FigOving13() {
  return <FigSvg id="fo13" pos={POS_OV13} edges={OV13} W={PW} H={PH} nodes={{ s: { textColor: "var(--c12-s)", stroke: "var(--c12-s)" }, t: { textColor: "var(--c12-t)", stroke: "var(--c12-t)" } }} />;
}

// Kun brukt for å sikre at figurene typesjekkes sammen med resten av forelesningen.
export const FIG12_NET_A = NET_A;

// ---------- Flere eksamensfigurer (2016 des. 15, 2017 aug. 10, 2021 des. 8, 2024 des. 7, 2018 aug. k-orientering) ----------
// 2016 des. 15: flytnettet med flyt/kapasitet, gjenskapt med samme noder og tall.
const POS_E16 = { u: [40, 40], v: [190, 40], w: [340, 40], s: [40, 140], q: [190, 140], t: [340, 140], x: [40, 240], y: [190, 240], z: [340, 240] };
const E16 = [
  ["s", "u", 11, 20], ["u", "v", 11, 11], ["v", "w", 3, 6], ["v", "q", 8, 10], ["w", "t", 3, 11], ["s", "q", 5, 5],
  ["q", "t", 7, 7], ["s", "x", 4, 9], ["x", "y", 4, 8], ["q", "y", 6, 8], ["y", "z", 10, 10], ["z", "t", 10, 12]
];
export function FigEksamen2016() {
  return <FigSvg id="fe16" pos={POS_E16} edges={E16} W={380} H={280} nodes={{ s: { textColor: "var(--c12-s)", stroke: "var(--c12-s)" }, t: { textColor: "var(--c12-t)", stroke: "var(--c12-t)" } }} />;
}

// 2017 aug. 10 (figuren er merket «oppgave 9» i oppgavesettet, spørsmålet er nummerert 10).
const POS_E17 = { u: [40, 40], v: [190, 40], w: [340, 40], s: [40, 140], q: [190, 140], t: [340, 140], x: [40, 240], y: [190, 240], z: [340, 240] };
const E17 = [
  ["u", "v", 7, 7], ["v", "w", 2, 8], ["s", "u", 7, 8], ["s", "q", 4, 4], ["q", "t", 8, 8], ["s", "x", 5, 6],
  ["q", "y", 1, 2], ["x", "y", 5, 9], ["y", "z", 6, 6], ["z", "t", 6, 10], ["v", "q", 5, 5], ["w", "t", 2, 2]
];
export function FigEksamen2017() {
  return <FigSvg id="fe17" pos={POS_E17} edges={E17} W={380} H={280} nodes={{ s: { textColor: "var(--c12-s)", stroke: "var(--c12-s)" }, t: { textColor: "var(--c12-t)", stroke: "var(--c12-t)" } }} />;
}

// 2021 des. 8: nettverket med kapasitet på hver kant (s = 1, t = 8). Figuren viser kapasiteter, ikke flyt.
const POS_E21 = { 1: [40, 120], 2: [100, 40], 3: [200, 40], 4: [300, 40], 5: [100, 200], 6: [200, 200], 7: [300, 200], 8: [360, 120] };
const E21 = [
  [1, 2, 2], [1, 5, 4], [2, 3, 1], [3, 4, 3], [4, 8, 3], [5, 2, 1], [5, 3, 1], [5, 6, 3], [6, 3, 3], [6, 7, 1], [3, 7, 1], [7, 4, 1], [7, 8, 2]
];
export function FigEksamen2021() {
  return <FigSvg id="fe21" pos={POS_E21} edges={E21.map(([u, v, c]) => [u, v, null, c])} W={400} H={240} nodes={{ 1: { textColor: "var(--c12-s)", stroke: "var(--c12-s)" }, 8: { textColor: "var(--c12-t)", stroke: "var(--c12-t)" } }} capOnly />;
}

// 2024 des. 7: én kant v → u med flyt 3 og kapasitet 5.
const POS_E24 = { u: [80, 60], v: [260, 60] };
export function FigEksamen2024() {
  return <FigSvg id="fe24" pos={POS_E24} edges={[["v", "u", 3, 5]]} W={340} H={120} />;
}

// 2018 aug. (k-orientering): reduksjonen. Kilden s sender en enhet til hver kant-node e, som sender den videre til en
// av endenodene u eller v, og disse sendes til sluket t med kapasitet k(u) og k(v).
const POS_K = { s: [40, 120], e: [150, 120], u: [260, 60], v: [260, 180], t: [340, 120] };
export function FigKOrient() {
  const items = [
    { from: "s", to: "e", tokens: [{ t: "1", c: null }] },
    { from: "e", to: "u", tokens: [{ t: "1", c: null }] },
    { from: "e", to: "v", tokens: [{ t: "1", c: null }] },
    { from: "u", to: "t", tokens: [{ t: "k(u)", c: null }] },
    { from: "v", to: "t", tokens: [{ t: "k(v)", c: null }] }
  ];
  return <svg viewBox="0 0 380 240" width={380} height={240} role="img" style={{ display: "block", maxWidth: "100%", height: "auto" }}><NetGroup12 id="fk" pos={POS_K} items={items} nodes={{ s: { textColor: "var(--c12-s)", stroke: "var(--c12-s)" }, t: { textColor: "var(--c12-t)", stroke: "var(--c12-t)" } }} /></svg>;
}

// Øving 12, oppgave 20: flytnettet for proporsjonal fordeling (to personer, tre gjenstander, to kategorier).
const POS_O20 = { s: [30, 140], i1: [110, 40], i2: [110, 140], i3: [110, 240], c11: [200, 40], c12: [200, 110], c21: [200, 170], c22: [200, 240], a1: [280, 80], a2: [280, 200], t: [350, 140] };
const O20 = [
  ["s", "i1", 1], ["s", "i2", 1], ["s", "i3", 1], ["i1", "c11", 1], ["i1", "c12", 1], ["i2", "c21", 1], ["i2", "c22", 1],
  ["i3", "c22", 1], ["c11", "a1", 2], ["c12", "a2", 2], ["c21", "a1", 1], ["c22", "a2", 1], ["a1", "t", 1], ["a2", "t", 2]
];
export function FigOving20() {
  const items = O20.map(([u, v, c]) => ({ from: u, to: v, tokens: [{ t: String(c), c: null }] }));
  return <svg viewBox="0 0 380 280" width={380} height={280} role="img" style={{ display: "block", maxWidth: "100%", height: "auto" }}><NetGroup12 id="fo20" pos={POS_O20} items={items} nodes={{ s: { textColor: "var(--c12-s)", stroke: "var(--c12-s)" }, t: { textColor: "var(--c12-t)", stroke: "var(--c12-t)" } }} /></svg>;
}
