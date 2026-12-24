// Fraksjonell ryggsekk (G3). Eksemplet er eksamen 2026 aug. 9: v = ⟨32, 30, 45⟩, w = ⟨8, 12, 15⟩, W = 20.
// Lysarkene har ingen pseudokode for denne, så høyre kolonne viser en liten tabell over gjenstandene i stedet.
// Figuren har sekken øverst og hver gjenstand under, alle på samme kilo-skala. Hel gjenstand er ensfarget, brøkdelen er stripet.
// Gjenstandene har rollene g1, g2 og g3 (samme farge i figur, tabell og gul boks). Før og etter et valg vises som egne steg.
import { Sim7, type Step7 } from "./lec7-felles";
import { chip7, txt7, liq7 } from "./lec7-farger";
import { Sekk as Sekk6, type SekkDel } from "../forelesning-06/lec6-ryggsekk";

const FK_V = [32, 30, 45], FK_W = [8, 12, 15], FK_CAP = 20;
const kg = (x: number) => Math.round(x * 10) / 10;
const gRolle = (i: number) => "g" + (i + 1);
const REST = (t: readonly number[]) => FK_CAP - t.reduce((a, b) => a + b, 0);

// Tilstanden i hvert steg: tatt (kg av hver gjenstand), rekkefølgen (ord), gjenstanden som vurderes (cur) og verdi.
type Tilstand = { taken: number[]; ord: number[]; cur: number | null; verdi: number; banner: string; what: string; cond?: string; final?: boolean };
type FkSteg = Tilstand & Step7;
const S = (o: Partial<Tilstand> & Pick<Tilstand, "banner" | "what">): Tilstand => ({ taken: [0, 0, 0], ord: [0, 1, 2], cur: null, verdi: 0, ...o });
const FK_STEPS = [
  S({ banner: "Tre gjenstander og en sekk på {{rest:20}} kg", what: "Hver gjenstand har en verdi og en vekt. Vi kan ta en brøkdel av en gjenstand." }),
  S({ ord: [0, 2, 1], banner: "Sorter etter verdi per kilo: [[g1:1]] ({{g1:4}} kr/kg), [[g3:3]] ({{g3:3}}), [[g2:2]] ({{g2:2,5}})", what: "Den grådige regelen: ta først det som gir mest verdi per kilo." }),
  S({ ord: [0, 2, 1], cur: 0, banner: "Passer [[g1:gjenstand 1]]? {{g1:8}} kg ≤ {{rest:20}} kg", cond: "[[ok:Ja]]", what: "Vi tar hele gjenstanden." }),
  S({ ord: [0, 2, 1], taken: [8, 0, 0], verdi: 32, banner: "Tatt hele [[g1:gjenstand 1]]: verdi {{verdi:32}}", what: "Ledig plass: {{rest:12}} kg." }),
  S({ ord: [0, 2, 1], taken: [8, 0, 0], verdi: 32, cur: 2, banner: "Passer [[g3:gjenstand 3]]? {{g3:15}} kg ≤ {{rest:12}} kg", cond: "[[bad:Nei]]", what: "Vi tar bare det som får plass: {{g3:12}} av {{g3:15}} kg." }),
  S({ ord: [0, 2, 1], taken: [8, 0, 12], verdi: 68, banner: "Tatt {{g3:12}} av {{g3:15}} kg av [[g3:gjenstand 3]]: verdi {{verdi:68}}", what: "Brøken {{g3:12}}/{{g3:15}} = {{g3:0,8}} gir {{g3:0,8}} · {{g3:45}} = {{verdi:36}} kr." }),
  S({ ord: [0, 2, 1], taken: [8, 0, 12], verdi: 68, final: true, banner: "Størst mulig verdi: [[ok:68 kr]]", what: "[[g2:Gjenstand 2]] får ingen plass." }),
].map((s): FkSteg => ({ ...s, line: null, vars: [["rest", REST(s.taken), "rest"], ["verdi", s.verdi, s.final ? "ok" : "verdi"]] }));

// Mønster for delvis gjenstand: stripet i gjenstandens farge, på en lys bakgrunn.
function Hatch({ i }: { i: number }) {
  const c = chip7(gRolle(i));
  return (
    <pattern id={"fkh" + i} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="7" height="7" style={{ fill: liq7(gRolle(i)) }} />
      <line x1="0" y1="0" x2="0" y2="7" style={{ stroke: c.border }} strokeWidth="3" />
    </pattern>
  );
}

// Figuren: sekken til venstre med de stykkene som er tatt, og gjenstandene til høyre på samme kilo-skala.
// Sekken er den samme som i forelesning 6. Brøkdelen er stripet, og det som er igjen, er stiplet.
const SEK_ENHET = 11; // piksler per kg, i både sekken og gjenstandsradene
function FkView({ st }: { st: FkSteg }) {
  const { taken, ord, cur, verdi } = st;
  const deler = ord.filter(i => taken[i] > 0).map(i => ({ i: i + 1, w: taken[i], av: FK_W[i], del: taken[i] < FK_W[i] }));
  const etikett = (d: SekkDel) => (d.del ? [`Gj. ${d.i}`, `${d.w} av ${d.av} kg`] : [`Gj. ${d.i}`, `${d.w} kg`]);
  const farge = (n: number) => chip7("g" + n).border;
  return (
    <svg viewBox="0 0 380 380" width="380" height="380" style={{ display: "block", maxWidth: "100%", height: "auto", overflow: "visible" }} role="img" aria-label="Sekken på 20 kg og gjenstandene, med det som er tatt">
      <defs>{[0, 1, 2].map(i => <Hatch key={i} i={i} />)}</defs>
      <text x={16} y="22" style={{ fontSize: 15, fontWeight: 600, fill: "var(--fg)" }}>Sekken: {FK_CAP} kg</text>
      <text x={370} y="22" textAnchor="end" style={{ fontSize: 15, fontWeight: 600, fill: txt7("verdi") }}>verdi {kg(verdi)}</text>
      <Sekk6 x={16} y={52} kap={FK_CAP} enhet={SEK_ENHET} deler={deler} farge={farge} tekstFarge={n => txt7("g" + n)} etikett={etikett} enhetTekst=" kg" id="fk7" />
      {ord.map((i, k) => {
        const y0 = 52 + k * 100, x0 = 170;
        const c = chip7(gRolle(i));
        const t = taken[i];
        const vurderes = cur === i;
        const tom = t === 0 && !vurderes;
        const status = vurderes ? "vurderes" : t === 0 ? "ingen plass" : t === FK_W[i] ? "tatt hel" : `tatt ${kg(t)} av ${FK_W[i]} kg`;
        return (
          <g key={i} opacity={tom ? 0.6 : 1}>
            <text x={x0} y={y0 + 12} style={{ fontSize: 13, fontWeight: 600, fill: txt7(gRolle(i)) }}>{`Gjenstand ${i + 1} · ${kg(FK_V[i] / FK_W[i])} kr/kg`}</text>
            {vurderes && <rect x={x0 - 6} y={y0 + 18} width={FK_W[i] * SEK_ENHET + 12} height="30" rx="8" style={{ fill: "none", stroke: c.border, strokeWidth: 2.5 }} />}
            <rect x={x0} y={y0 + 22} width={FK_W[i] * SEK_ENHET} height="22" rx="5" style={{ fill: "var(--surface)", stroke: c.border, strokeWidth: 1.6, strokeDasharray: t === FK_W[i] ? undefined : "5 4" }} />
            {t > 0 && <rect x={x0} y={y0 + 22} width={t * SEK_ENHET} height="22" rx="5" style={{ fill: t < FK_W[i] ? `url(#fkh${i})` : liq7(gRolle(i)), stroke: c.border, strokeWidth: 1.6 }} />}
            <text x={x0} y={y0 + 64} style={{ fontSize: 13, fontWeight: 600, fill: vurderes ? "var(--fg)" : t > 0 ? txt7(gRolle(i)) : "var(--muted)" }}>{status}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Høyre kolonne: gjenstandene med verdi, vekt og verdi per kilo, i fargen til gjenstanden.
function Tabell({ st }: { st: FkSteg }) {
  return (
    <table className="tab" style={{ margin: "0 0 4px", fontSize: 14 }}>
      <thead><tr><th>Gjenstand</th><th>v</th><th>w (kg)</th><th>v / w</th></tr></thead>
      <tbody>
        {st.ord.map(i => (
          <tr key={i}>
            <td style={{ fontWeight: 600, color: txt7(gRolle(i)) }}>{i + 1}</td>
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
    <Sim7 title="Fraksjonell ryggsekk: grådig etter verdi per kilo" steps={FK_STEPS} figW={380} figH={380}
      intro={"Hver gjenstand har en verdi og en vekt. Vi vil fylle sekken på 20 kg med størst mulig verdi, og vi kan ta en brøkdel av en gjenstand."}
      desc={{ rest: "ledig plass i sekken (kg)", verdi: "samlet verdi av det vi har tatt med" }}
      renderFigure={st => <FkView st={st} />}
      side={st => <Tabell st={st} />} sideH={120} />
  );
}
