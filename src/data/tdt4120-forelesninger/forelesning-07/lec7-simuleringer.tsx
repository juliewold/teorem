// @ts-nocheck
import "./lec7.css";
import { CL } from "../shared/felles-algoritmefigurer";
import { F7Player } from "./lec7-player";

// ---------- Forelesning 7: fraksjonell ryggsekk (grådig) ----------
// Lysarkene (45–75) viser den fraksjonelle ryggsekken med drink-analogien og et vekslingsargument, men ingen pseudokode.
// Derfor vises ingen pseudokode her. Fremgangsmåten forklares i ord og med figur.
// Fargene følger de samme reglene som resten: amber = vurderes nå, grønn = tatt hele, oransje = tatt en brøkdel.

// ---------- Eget eksempel: tre gjenstander, kapasitet 20 ----------
export const FK_V = [32, 30, 45], FK_W = [8, 12, 15], FK_CAP = 20;
export const FK_ORD = [0, 2, 1]; // synkende kilopris: 4,0 · 3,0 · 2,5

export function fkRun() {
  const out = [], taken = [];
  let rest = FK_CAP, total = 0, cur = null;
  const snap = o => {
    out.push(Object.assign({
      vars: [["rest", rest, "v-rest"], ["verdi", Math.round(total * 10) / 10, "v-verdi"]],
      counters: [["Verdi", Math.round(total * 10) / 10]], line: null, banner: null, what: "", why: "", cond: "",
      view: { taken: taken.map(t => Object.assign({}, t)), rest, cur, ord: FK_ORD }
    }, o));
  };
  snap({ banner: "Kilopris v/w: gj. 1 = 32/8 = 4, gj. 3 = 45/15 = 3, gj. 2 = 30/12 = 2,5", what: "Sekken har kapasitet 20. Vi tar først den gjenstanden med best verdi per kilo.", why: "Hvis vi kan dele gjenstander, er det alltid best å fylle med det dyreste per kilo først." });
  snap({ banner: "Sorter etter kilopris: gj. 1, gj. 3, gj. 2", what: "Rekkefølgen er klar.", why: "Dette er det grådige valget: sorteringen bestemmer alt." , vars: [["rest", rest, "v-rest"], ["verdi", 0, "v-verdi"]] });
  snap({ banner: `[[vrest:rest]] = ${FK_CAP}: hele kapasiteten er ledig`, what: "Sekken har ledig plass lik kapasiteten.", vars: [["rest", rest, "v-rest"], ["verdi", 0, "v-verdi"]] });
  for (const i of FK_ORD) {
    cur = i;
    const kp = Math.round(FK_V[i] / FK_W[i] * 100) / 100;
    snap({ banner: `Gjenstand ${i + 1}: kilopris ${kp}, vekt ${FK_W[i]}`, what: `Vi har ${rest} enheter ledig.`, why: "Vi går til neste gjenstand i kilopris-rekkefølge.", cond: `Får ${FK_W[i]} plass i ${rest}? ${FK_W[i] <= rest ? "Ja" : "Nei"}` });
    if (FK_W[i] <= rest) {
      taken.push({ i, u: FK_W[i], f: 1, val: FK_V[i] });
      rest -= FK_W[i]; total += FK_V[i];
      snap({ banner: `Tar hele gjenstand ${i + 1}: +${FK_V[i]}`, what: `Gjenstanden får plass, og verdien blir ${total}.`, why: "Hele gjenstanden er best, så lenge den får plass." });
    } else {
      const u = rest, frac = rest / FK_W[i], val = FK_V[i] * frac;
      taken.push({ i, u, f: frac, val });
      total += val; rest = 0;
      snap({ banner: `Tar ${u}/${FK_W[i]} av gjenstand ${i + 1}: +${Math.round(val * 10) / 10}`, what: "Sekken er full. Vi tar bare brøkdelen som får plass.", why: "Det er tillatt med brøkdeler, og det gir mer enn å la sekken stå halvtom." });
    }
    snap({ banner: `[[vrest:rest]] = ${rest}`, what: rest > 0 ? "Det er fortsatt plass, så vi fortsetter." : "Sekken er full.", why: "" });
    cur = null;
    if (rest === 0) break;
  }
  snap({ banner: `[[vverdi:verdi]] = ${Math.round(total * 10) / 10}`, what: "Sekken er full: gjenstand 1 hel og 12/15 av gjenstand 3. Verdi: 32 + 36 = 68.", why: "Vi kan dele gjenstand 3, så vi får med oss den delen som passer. Med 0-1 ryggsekk kan vi ikke dele, og beste svar blir 62 (gjenstand 1 og 2).", view: { taken: taken.map(t => Object.assign({}, t)), rest: 0, cur: null, ord: FK_ORD } });
  return out;
}
export const FK_STEPS = fkRun();

export function FkView({ view }) {
  return (
    <div>
      <table className="tab" style={{ marginBottom: 8 }}>
        <thead><tr><th>Gjenstand</th><th>Verdi</th><th>Vekt</th><th>Kilopris</th></tr></thead>
        <tbody>
          {[0, 1, 2].map(i => (
            <tr key={i} style={{ background: view.cur === i ? "#fde68a" : undefined, fontWeight: view.cur === i ? 800 : 400 }}>
              <td>{i + 1}</td><td>{FK_V[i]}</td><td>{FK_W[i]}</td><td>{Math.round(FK_V[i] / FK_W[i] * 100) / 100}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ display: "flex", height: 46, border: "1px solid var(--line)", borderRadius: 10, overflow: "hidden", background: "var(--surface)" }}>
        {view.taken.map(t => (
          <div key={t.i} style={{ width: (t.u / FK_CAP * 100) + "%", background: t.f < 1 ? CL.piv : CL.ok, color: "#fff", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, transition: "width .5s" }}>
            {"g" + (t.i + 1)}{t.f < 1 ? " " + Math.round(t.f * 100) + " %" : ""}
          </div>
        ))}
        {view.rest > 0 && <div className="v-rest" style={{ flex: 1, background: "var(--line)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800 }}>ledig {view.rest}</div>}
      </div>
      <div className="muted small" style={{ marginTop: 4 }}>Sekken har kapasitet {FK_CAP}. Hver rute er én enhet av vekten.</div>
    </div>
  );
}

export const FK_VARS = [
  { name: "rest", cls: "v-rest", note: "ledig plass i sekken" },
  { name: "verdi", cls: "v-verdi", note: "samlet verdi av det vi har tatt med" }
];

export function SimFraksjonell() {
  return (
    <F7Player title="Fraksjonell ryggsekk: grådig etter kilopris" steps={FK_STEPS} varDefs={FK_VARS}
      intro={"Fremgangsmåte: sorter gjenstandene etter kilopris (verdi per kilo, v/w). Gå gjennom dem i den rekkefølgen. Ta hele gjenstanden hvis den får plass. Ellers tar vi en brøkdel som fyller sekken, og så er den full. Lysarkene viser dette med drink-analogien (lysark 45–75)."}
      render={st => <FkView view={st.view} />} figH={250} explH={100} />
  );
}
