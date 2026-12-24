// @ts-nocheck
// Forelesning 10: gjenskapte figurer til eksamensoppgaver. Nodene, kantene og vektene er lest av de originale figurene.
// Figurene er ikke tegnet om: samme noder, samme kanter og samme vekter som i oppgaven.
import * as React from "react";
import { GraphFigure } from "../../bibliotek/korteste-vei/GrafFigur";

// 2017 august, figur 3 (oppgave 7): en rettet graf med negative kanter. Startnode 1.
export function OppgDijkstra17() {
  const nodes = [
    { id: "1", x: 60, y: 60, st: "b" }, { id: "2", x: 240, y: 60, st: "w" },
    { id: "3", x: 60, y: 210, st: "w" }, { id: "4", x: 240, y: 210, st: "w" }
  ];
  const edges = [
    { u: "1", v: "2", w: 6, kind: "plain" }, { u: "1", v: "3", w: 3, kind: "plain" },
    { u: "2", v: "3", w: -4, kind: "plain" }, { u: "2", v: "4", w: -5, kind: "plain" }, { u: "3", v: "4", w: 2, kind: "plain" }
  ];
  return <GraphFigure nodes={nodes} edges={edges} W={300} H={270} showD={false} showPi={false} />;
}

// 2025 desember, figur 1 (oppgave 16): Bellman-Ford med startnode 1.
export function OppgBF25() {
  const nodes = [
    { id: "1", x: 40, y: 150, st: "b" }, { id: "2", x: 120, y: 60, st: "w" }, { id: "3", x: 120, y: 240, st: "w" },
    { id: "4", x: 210, y: 60, st: "w" }, { id: "5", x: 290, y: 150, st: "w" }
  ];
  const edges = [
    { u: "1", v: "2", w: 3, kind: "plain" }, { u: "1", v: "3", w: 5, kind: "plain" }, { u: "2", v: "3", w: 4, kind: "plain" },
    { u: "2", v: "4", w: 2, kind: "plain" }, { u: "3", v: "4", w: 7, kind: "plain" }, { u: "3", v: "5", w: 1, kind: "plain" },
    { u: "4", v: "5", w: 6, kind: "plain" }
  ];
  return <GraphFigure nodes={nodes} edges={edges} W={330} H={280} showD={false} showPi={false} />;
}

// 2026 august, figur 1 (oppgave 8): Dijkstra med startnode s.
export function OppgDijkstra26() {
  const nodes = [
    { id: "s", x: 40, y: 140, st: "b" }, { id: "a", x: 150, y: 50, st: "w" }, { id: "b", x: 150, y: 230, st: "w" },
    { id: "c", x: 270, y: 140, st: "w" }
  ];
  const edges = [
    { u: "s", v: "a", w: 8, kind: "plain" }, { u: "s", v: "b", w: 1, kind: "plain" }, { u: "b", v: "a", w: 2, kind: "plain" },
    { u: "a", v: "c", w: 4, kind: "plain" }, { u: "b", v: "c", w: 16, kind: "plain" }
  ];
  return <GraphFigure nodes={nodes} edges={edges} W={320} H={270} showD={false} showPi={false} />;
}
