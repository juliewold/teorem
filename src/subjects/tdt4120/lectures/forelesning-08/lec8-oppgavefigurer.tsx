// Oppgavefigurer for øvingskort og eksamenskort i forelesning 8. Figurene er gjenskapt fra de originale oppgavene
// (INGInious-arkivet og eksamensoppgavene), med de samme nodene og kantene. Retningen på kantene er den samme som i originalen.
import { Graph } from "../../bibliotek/graftraversering/GrafFigur";

const Noder = (list: [id: string, x: number, y: number][]) => list.map(([id, x, y]) => ({ id, x, y }));
const Kanter = (list: [u: string, v: string][]) => list.map(([u, v]) => ({ u, v }));

// Øving 8, spørsmål 4: rettet graf med 6 noder (topologisk sortering).
export function OppgDAG() {
  const nodes = Noder([["1", 72, 30], ["2", 157, 30], ["3", 199, 87], ["4", 157, 143], ["5", 72, 143], ["6", 30, 87]]);
  return <Graph nodes={nodes} edges={Kanter([["1", "2"], ["3", "2"], ["3", "1"], ["4", "1"], ["5", "1"], ["4", "5"], ["5", "6"]])} W={230} H={175} directed />;
}

// Øving 8, spørsmål 5: rettet graf med 6 noder (BFS fra 1).
export function OppgBFS() {
  const nodes = Noder([["1", 174, 40], ["2", 86, 133], ["3", 264, 133], ["4", 40, 224], ["5", 130, 224], ["6", 221, 224]]);
  return <Graph nodes={nodes} edges={Kanter([["1", "2"], ["1", "3"], ["1", "5"], ["2", "4"], ["2", "6"], ["3", "2"], ["3", "5"], ["3", "6"], ["5", "4"]])} W={290} H={260} directed />;
}

// Øving 8, spørsmål 17 og 18: rettet graf med 8 noder (sterke komponenter).
export function OppgSCC() {
  const nodes = Noder([["A", 25, 25], ["B", 115, 25], ["C", 206, 25], ["D", 296, 25], ["E", 386, 25], ["F", 25, 94], ["G", 115, 94], ["H", 206, 94]]);
  return <Graph nodes={nodes} edges={Kanter([["A", "B"], ["B", "C"], ["C", "D"], ["D", "E"], ["B", "G"], ["G", "F"], ["F", "A"], ["C", "H"], ["H", "D"]])} W={420} H={130} directed />;
}

// Eksamen 2024 des. 6: en rettet sti x → y → z → w (DFS fra y).
export function OppgSti() {
  const nodes = Noder([["x", 30, 30], ["y", 110, 30], ["z", 190, 30], ["w", 270, 30]]);
  return <Graph nodes={nodes} edges={Kanter([["x", "y"], ["y", "z"], ["z", "w"]])} W={300} H={60} directed />;
}

// Eksamen 2024 aug. 10: urettet graf med 5 noder (nabomatrise).
export function OppgUrettet() {
  const nodes = Noder([["1", 121, 25], ["2", 217, 93], ["3", 181, 207], ["4", 61, 207], ["5", 25, 93]]);
  return <Graph nodes={nodes} edges={Kanter([["1", "5"], ["1", "2"], ["1", "4"], ["1", "3"], ["5", "4"], ["4", "3"], ["3", "2"]])} W={250} H={240} />;
}

// Øving 8, spørsmål 12: 3 × 3-spillet, startstilling og måltilstand.
function Brett({ tittel, rader }: { tittel: string; rader: string[][] }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{tittel}</div>
      <table style={{ borderCollapse: "collapse", margin: "0 auto" }}>
        <tbody>
          {rader.map((r, i) => (
            <tr key={i}>{r.map((x, j) => (
              <td key={j} style={{ width: 38, height: 38, border: "2px solid var(--fg)", textAlign: "center", fontWeight: 600, fontSize: 17 }}>{x}</td>
            ))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function OppgPuslespill() {
  return (
    <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
      <Brett tittel="Start" rader={[["2", "3", "6"], ["5", "8", ""], ["1", "4", "7"]]} />
      <Brett tittel="Mål" rader={[["1", "2", "3"], ["4", "5", "6"], ["7", "8", ""]]} />
    </div>
  );
}
