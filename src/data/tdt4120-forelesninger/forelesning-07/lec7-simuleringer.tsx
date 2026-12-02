// @ts-nocheck
// Fraksjonell ryggsekk (G3). Eksemplet er eksamen 2026 aug. 9: v = ⟨32, 30, 45⟩, w = ⟨8, 12, 15⟩, W = 20.
// Lysarkene har ingen pseudokode for denne, så høyre kolonne viser en liten tabell over gjenstandene i stedet.
// Figuren har sekken øverst og hver gjenstand under, alle på samme kilo-skala. Hel gjenstand er ensfarget, brøkdelen er stripet.
// Gjenstandene har rollene g1, g2 og g3 (samme farge i figur, tabell og gul boks). Før og etter et valg vises som egne steg.
import * as React from "react";
import { Sim7 } from "./lec7-felles";
import { chip7, txt7, liq7, TEKST_MORK } from "./lec7-farger";

export const FK_V = [32, 30, 45], FK_W = [8, 12, 15], FK_CAP = 20;
const KG = 24; // 1 kg er 24 px i figuren, sekken er 480 px bred
const X0 = 20;
const kg = x => Math.round(x * 10) / 10;
const gRolle = i => "g" + (i + 1);
const REST = t => FK_CAP - t.reduce((a, b) => a + b, 0);

// Tilstanden i hvert steg: tatt (kg av hver gjenstand), rekkefølgen (ord), gjenstanden som vurderes (cur) og verdi.
const S = (o) => ({ taken: [0, 0, 0], ord: [0, 1, 2], cur: null, verdi: 0, ...o });
const STEG = [
  S({ banner: "Tre gjenstander og en sekk på {{rest:20}} kg", what: "Hver gjenstand har en verdi og en vekt. Vi kan ta en brøkdel av en gjenstand." }),
  S({ ord: [0, 2, 1], banner: "Sorter etter verdi per kilo: [[g1:1]] ({{g1:4}} kr/kg), [[g3:3]] ({{g3:3}}), [[g2:2]] ({{g2:2,5}})", what: "Den grådige regelen: ta først det som gir mest verdi per kilo." }),
  S({ ord: [0, 2, 1], cur: 0, banner: "Passer [[g1:gjenstand 1]]? {{g1:8}} kg ≤ {{rest:20}} kg", cond: "[[ok:Ja]]", what: "Vi tar hele gjenstanden." }),
  S({ ord: [0, 2, 1], taken: [8, 0, 0], verdi: 32, banner: "Tatt hele [[g1:gjenstand 1]]: verdi {{verdi:32}}", what: "Ledig plass: {{rest:12}} kg." }),
  S({ ord: [0, 2, 1], taken: [8, 0, 0], verdi: 32, cur: 2, banner: "Passer [[g3:gjenstand 3]]? {{g3:15}} kg ≤ {{rest:12}} kg", cond: "[[bad:Nei]]", what: "Vi tar bare det som får plass: {{g3:12}} av {{g3:15}} kg." }),
  S({ ord: [0, 2, 1], taken: [8, 0, 12], verdi: 68, banner: "Tatt {{g3:12}} av {{g3:15}} kg av [[g3:gjenstand 3]]: verdi {{verdi:68}}", what: "Brøken {{g3:12}}/{{g3:15}} = {{g3:0,8}} gir {{g3:0,8}} · {{g3:45}} = {{verdi:36}} kr." }),
  S({ ord: [0, 2, 1], taken: [8, 0, 12], verdi: 68, final: true, banner: "Størst mulig verdi: [[ok:68 kr]]", what: "[[g2:Gjenstand 2]] får ingen plass." }),
].map(s => ({ ...s, line: null, vars: [["rest", REST(s.taken), "rest"], ["verdi", s.verdi, s.final ? "ok" : "verdi"]] }));

export const FK_STEPS = STEG;

// Mønster for delvis gjenstand: stripet i gjenstandens farge, på en lys bakgrunn.
function Hatch({ i }) {
  const c = chip7(gRolle(i));
  return (
    <pattern id={"fkh" + i} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="7" height="7" style={{ fill: liq7(gRolle(i)) }} />
      <line x1="0" y1="0" x2="0" y2="7" style={{ stroke: c.border }} strokeWidth="3" />
    </pattern>
  );
}

// Figuren: sekken øverst, og hver gjenstand under med full lengde (w) og det som er tatt.
export function FkView({ st }) {
  const { taken, ord, cur, verdi, final } = st;
  const rest = REST(taken);
  const used = FK_CAP - rest;
  // Segmentene i sekken, i den rekkefølgen de er tatt.
  let x = X0;
  const segs = [];
  ord.forEach(i => { if (taken[i] > 0) { segs.push({ i, x, w: taken[i] * KG, part: taken[i] < FK_W[i], t: taken[i] }); x += taken[i] * KG; } });
  return (
    <svg viewBox="0 0 520 270" width="520" height="270" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Sekken på 20 kg og gjenstandene, med det som er tatt">
      <defs>{[0, 1, 2].map(i => <Hatch key={i} i={i} />)}</defs>
      <text x={X0} y="22" style={{ fontSize: 15, fontWeight: 800, fill: "var(--fg)" }}>Sekken: 20 kg</text>
      <text x={500} y="22" textAnchor="end" style={{ fontSize: 15, fontWeight: 900, fill: final ? txt7("ok") : txt7("verdi") }}>verdi {kg(verdi)}</text>
      <rect x={X0} y="32" width={FK_CAP * KG} height="38" rx="8" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
      {segs.map(s => (
        <g key={s.i}>
          <rect x={s.x} y="32" width={s.w} height="38" style={{ fill: s.part ? `url(#fkh${s.i})` : liq7(gRolle(s.i)), stroke: chip7(gRolle(s.i)).border, strokeWidth: 2 }} />
          <text x={s.x + s.w / 2} y="56" textAnchor="middle" style={{ fontSize: 13, fontWeight: 900, fill: TEKST_MORK }}>{s.w > 70 ? (s.part ? `${s.t} av ${FK_W[s.i]} kg` : `gj. ${s.i + 1}`) : `${s.i + 1}`}</text>
        </g>
      ))}
      {rest > 0 && <g>
        <rect x={X0 + used * KG} y="32" width={rest * KG} height="38" rx="6" style={{ fill: "none", stroke: txt7("rest"), strokeWidth: 1.6, strokeDasharray: "5 4" }} />
        <text x={X0 + used * KG + rest * KG / 2} y="56" textAnchor="middle" style={{ fontSize: 13, fontWeight: 800, fill: txt7("rest") }}>ledig {kg(rest)} kg</text>
      </g>}
      {ord.map((i, k) => {
        const y0 = 96 + k * 56;
        const c = chip7(gRolle(i));
        const t = taken[i];
        const vurderes = cur === i;
        const tom = t === 0 && !vurderes;
        const status = vurderes ? "vurderes" : t === 0 ? "ingen plass" : t === FK_W[i] ? "tatt hel" : `tatt ${kg(t)} av ${FK_W[i]} kg`;
        return (
          <g key={i} opacity={tom ? 0.6 : 1}>
            <text x={X0} y={y0 + 12} style={{ fontSize: 13, fontWeight: 900, fill: txt7(gRolle(i)) }}>Gjenstand {i + 1}: v = {FK_V[i]}, w = {FK_W[i]} kg, {kg(FK_V[i] / FK_W[i])} kr/kg</text>
            {vurderes && <rect x={X0 - 6} y={y0 + 16} width={FK_W[i] * KG + 12} height="30" rx="8" style={{ fill: "none", stroke: c.border, strokeWidth: 2.5 }} />}
            <rect x={X0} y={y0 + 20} width={FK_W[i] * KG} height="22" rx="5" style={{ fill: "var(--surface)", stroke: c.border, strokeWidth: 1.6, strokeDasharray: t === FK_W[i] ? undefined : "5 4" }} />
            {t > 0 && <rect x={X0} y={y0 + 20} width={t * KG} height="22" rx="5" style={{ fill: t < FK_W[i] ? `url(#fkh${i})` : liq7(gRolle(i)), stroke: c.border, strokeWidth: 1.6 }} />}
            <text x={X0 + FK_W[i] * KG + 10} y={y0 + 36} style={{ fontSize: 13, fontWeight: 800, fill: vurderes ? "var(--fg)" : t > 0 ? txt7(gRolle(i)) : "var(--muted)" }}>{status}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Høyre kolonne: gjenstandene med verdi, vekt og verdi per kilo, i fargen til gjenstanden.
function Tabell({ st }) {
  return (
    <table className="tab" style={{ margin: "0 0 4px", fontSize: 14 }}>
      <thead><tr><th>Gjenstand</th><th>v</th><th>w (kg)</th><th>v / w</th></tr></thead>
      <tbody>
        {st.ord.map(i => (
          <tr key={i}>
            <td style={{ fontWeight: 900, color: txt7(gRolle(i)) }}>{i + 1}</td>
            <td>{FK_V[i]}</td>
            <td>{FK_W[i]}</td>
            <td>{kg(FK_V[i] / FK_W[i])}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function SimFraksjonell() {
  return (
    <Sim7 title="Fraksjonell ryggsekk: grådig etter verdi per kilo" noCode steps={FK_STEPS} figW={520} figH={270} minYellow={96}
      intro={"Hver gjenstand har en verdi og en vekt. Vi vil fylle sekken på 20 kg med størst mulig verdi, og vi kan ta en brøkdel av en gjenstand."}
      desc={{ rest: "ledig plass i sekken (kg)", verdi: "samlet verdi av det vi har tatt med" }}
      renderFigure={st => <FkView st={st} />}
      side={st => <Tabell st={st} />} sideH={120} />
  );
}
