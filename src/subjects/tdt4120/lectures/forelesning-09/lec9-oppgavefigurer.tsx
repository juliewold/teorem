// Oppgavefigurer for eksamenskort i forelesning 9. Gjenskapt fra eksamensoppgavene med de samme nodene og kantene.
// Nodene står i samme plassering som i originalen: øverste rad 1, 2, 3, nederste rad 4, 5, 6.
import type { EdgeKind } from "../../bibliotek/spenntraer/farger";
import { WeightedGraphFigure, type GraphEdge, type GraphNode } from "../../bibliotek/spenntraer/GrafFigur";

type Positions = Record<string, readonly [x: number, y: number]>;
const NODER = (pos: Positions): GraphNode[] => Object.entries(pos).map(([id, [x, y]]) => ({ id, x, y }));
const KANTER = (list: [u: string, v: string, w?: number][]): GraphEdge[] => list.map(([u, v, w]) => ({ u, v, w }));

const POS: Positions = { "1": [50, 60], "2": [160, 60], "3": [270, 60], "4": [50, 200], "5": [160, 200], "6": [270, 200] };

// Eksamen 2016 desember, oppgave 14 (figur 1).
export function OppgKruskal16() {
  const kanter: Parameters<typeof KANTER>[0] = [["1", "2", 16], ["2", "3", 18], ["3", "6", 13], ["1", "4", 10], ["1", "5", 14], ["2", "5", 10], ["2", "6", 19], ["4", "5", 14], ["5", "6", 16]];
  return <WeightedGraphFigure nodes={NODER(POS)} edges={KANTER(kanter)} W={320} H={280} />;
}

// Eksamen 2017 august, oppgave 6 (figur 1). Node 5 er rot i oppgaven.
export function OppgPrim17() {
  const kanter: Parameters<typeof KANTER>[0] = [["1", "2", 14], ["2", "3", 18], ["1", "4", 13], ["1", "5", 14], ["2", "5", 19], ["2", "6", 16], ["3", "6", 10], ["4", "5", 16], ["5", "6", 10]];
  const nodes = NODER(POS).map(n => (n.id === "5" ? { ...n, ring: "var(--v-key)" } : n));
  return <WeightedGraphFigure nodes={nodes} edges={KANTER(kanter)} W={320} H={280} />;
}

// Eksamen 2024 desember, oppgave 12 (figur 2). Ni noder uten navn, og fjorten kanter. A er de tykke kantene. S er det som er
// innenfor den stiplede kurven. Nodene og kantene er gjenskapt etter originalen. Plasseringen er skalert, ikke endret.
export function OppgSnitt24() {
  const P: Positions = { P1: [130, 90], P2: [230, 90], P3: [330, 90], P4: [380, 190], P5: [80, 190], P6: [181, 190], P7: [130, 290], P8: [230, 290], P9: [330, 290] };
  const nodes = NODER(P).map(n => ({ ...n, label: "" }));
  const kanter: [u: string, v: string, kind: EdgeKind][] = [["P5", "P1", "plain"], ["P1", "P2", "plain"], ["P2", "P3", "plain"], ["P3", "P4", "tree"], ["P1", "P7", "plain"], ["P5", "P7", "plain"], ["P2", "P6", "plain"], ["P6", "P7", "plain"], ["P6", "P8", "plain"], ["P2", "P9", "plain"], ["P3", "P9", "plain"], ["P4", "P9", "plain"], ["P7", "P8", "tree"], ["P8", "P9", "plain"]];
  const cut = "M -20 189 C 30 189 50 269 80 269 C 130 269 150 9 230 9 C 310 9 330 269 380 269 C 420 269 450 189 490 189";
  return <WeightedGraphFigure nodes={nodes} edges={kanter.map(([u, v, kind]) => ({ u, v, kind }))} W={500} H={320} cutPath={cut} />;
}

// Øving 9, oppgave 7: vektet graf med seks noder.
export function OppgMST7() {
  const P: Positions = { E: [25, 26], C: [168, 26], F: [112, 77], B: [81, 133], A: [21, 196], D: [168, 196] };
  const nodes = NODER(P);
  const kanter: Parameters<typeof KANTER>[0] = [["E", "C", 3], ["E", "F", 4], ["F", "C", 5], ["E", "B", 2], ["B", "F", 3], ["E", "A", 4], ["A", "B", 3], ["B", "D", 1], ["C", "D", 5], ["A", "D", 5]];
  return <WeightedGraphFigure nodes={nodes} edges={KANTER(kanter)} W={200} H={230} />;
}

// Øving 9, oppgave 16: et minimalt spenntre med femten noder. Kanten mellom u og v fjernes i oppgaven, men figuren viser treet.
export function OppgTre16() {
  const P: Positions = { A4: [56, 42], A5: [90, 82], A7: [152, 70], A6: [130, 154], A1: [28, 164], A2: [87, 217], u: [152, 231], v: [252, 238], B2: [279, 147], B6: [335, 238], B8: [407, 267], B1: [384, 169], B4: [436, 183], B5: [392, 90], B3: [451, 39] };
  const nodes = NODER(P);
  const kanter: Parameters<typeof KANTER>[0] = [["A4", "A5"], ["A5", "A7"], ["A5", "A6"], ["A6", "A2"], ["A1", "A2"], ["A2", "u"], ["u", "v"], ["v", "B2"], ["v", "B6"], ["B6", "B1"], ["B6", "B8"], ["B1", "B4"], ["B1", "B5"], ["B5", "B3"]];
  return <WeightedGraphFigure nodes={nodes} edges={KANTER(kanter)} W={480} H={300} />;
}

// Øving 9, oppgave 18: moteksempel for splitt-og-hersk-algoritmen. C–A og C–B har vekt 1, og A–B har vekt 2.
export function OppgTrekant18() {
  const nodes = [{ id: "A", x: 60, y: 150 }, { id: "B", x: 260, y: 150 }, { id: "C", x: 160, y: 40 }];
  return <WeightedGraphFigure nodes={nodes} edges={[{ u: "C", v: "A", w: 1 }, { u: "C", v: "B", w: 1 }, { u: "A", v: "B", w: 2 }]} W={320} H={200} />;
}
