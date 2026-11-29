// @ts-nocheck
// Fraksjonell ryggsekk (G3). Eksemplet er eksamen 2026 aug. 9: v = ⟨32, 30, 45⟩, w = ⟨8, 12, 15⟩, W = 20.
// Lysarkene har ingen pseudokode for denne, så det vises ingen kode (se docs/visuell-standard-simulering.md).
// Figuren viser gjenstandene, verdi per kilo, sekken og ledig kapasitet. En delvis gjenstand er en stripet bit.
import * as React from "react";
import { F7Player } from "./lec7-player";

export const FK_V = [32, 30, 45], FK_W = [8, 12, 15], FK_CAP = 20;
export const FK_NAMN = ["gjenstand 1", "gjenstand 2", "gjenstand 3"];
// Farger per gjenstand. De er de samme i gjenstandskortene, sekken og den gule boksen.
export const FK_COL = ["var(--v-A)", "var(--v-d)", "var(--v-B)"];
export const FK_ORD = [0, 2, 1]; // synkende verdi per kilo: 4, 3, 2,5

// Hvert steg lagrer hvilke gjenstander som er tatt, hvor mye av hver, og ledig kapasitet.
export function fkRun() {
  const out = [];
  let rest = FK_CAP, total = 0;
  const taken = [0, 0, 0]; // kg tatt av hver gjenstand
  const snap = o => out.push(Object.assign({
    line: null, banner: "", what: "", why: "", cond: "",
    vars: [["rest", rest], ["verdi", Math.round(total * 10) / 10]],
    counters: [["Verdi", Math.round(total * 10) / 10]],
    view: { taken: taken.slice(), rest, cur: null, done: false, ord: FK_ORD.slice() }
  }, o));

  snap({
    banner: "Tre gjenstander og en sekk på 20 kg",
    what: "Hver gjenstand har en verdi v og en vekt w. Verdi per kilo, v / w, forteller hvor mye verdi vi får per kilo sekken fylles med.",
    why: "Vi kan ta en brøkdel av en gjenstand. Det er det som gjør problemet «kontinuerlig».",
    cond: ""
  });
  snap({
    banner: "Sorter etter verdi per kilo: gjenstand 1, så 3, så 2",
    what: "Verdi per kilo: gjenstand 1 gir 32 / 8 = 4. Gjenstand 3 gir 45 / 15 = 3. Gjenstand 2 gir 30 / 12 = 2,5.",
    why: "Det grådige valget er den gjenstanden som gir mest verdi per kilo, og som ennå får plass."
  });

  for (const i of FK_ORD) {
    const kp = FK_V[i] / FK_W[i];
    if (FK_W[i] <= rest) {
      snap({
        banner: `Gjenstand ${i + 1}: ${FK_W[i]} kg får plass i ledig ${rest} kg`,
        what: `Vi tar hele gjenstanden. Verdien øker med ${FK_V[i]}.`,
        why: `Verdi per kilo er ${Math.round(kp * 10) / 10}, og den er den beste som gjenstår.`,
        cond: `${FK_W[i]} ≤ ${rest}: ja`
      });
      taken[i] = FK_W[i]; rest -= FK_W[i]; total += FK_V[i];
      snap({
        banner: `Tatt: hele gjenstand ${i + 1}. Ledig: ${rest} kg. Verdi: ${total}`,
        what: rest > 0 ? "Det er fortsatt plass, så vi går videre til neste gjenstand." : "Sekken er full."
      });
    } else {
      const frac = rest / FK_W[i];
      snap({
        banner: `Gjenstand ${i + 1}: ${FK_W[i]} kg får ikke plass i ledig ${rest} kg`,
        what: `Vi tar bare det som får plass: ${rest} av ${FK_W[i]} kg. Det er en brøkdel, ${rest}/${FK_W[i]}.`,
        why: "Vi kan dele gjenstanden, så sekken kan fylles helt ut.",
        cond: `${FK_W[i]} ≤ ${rest}: nei`
      });
      taken[i] = rest;
      total += FK_V[i] * frac;
      rest = 0;
      snap({
        banner: `Tatt: ${Math.round(frac * 100)} % av gjenstand ${i + 1}. Verdi: ${Math.round(total * 10) / 10}`,
        what: `Verdien av brøkdelen er ${FK_V[i]} · ${Math.round(frac * 100) / 100} = ${Math.round(FK_V[i] * frac * 10) / 10}.`
      });
    }
    if (rest === 0) break;
  }
  const last = out.length;
  snap({
    banner: `Sekken er full. Størst mulig verdi: ${Math.round(total * 10) / 10}`,
    what: "Gjenstand 1 hel (8 kg, verdi 32), gjenstand 3 med 12 av 15 kg (verdi 36). Gjenstand 2 får ikke plass.",
    why: "Med 0-1 (uten brøk) kunne vi ikke fylt sekken helt ut. Det er forskjellen fra tema 5."
  });
  out[last].view.done = true;
  out[out.length - 1].view.done = true;
  return out;
}
export const FK_STEPS = fkRun();

// Figuren: gjenstandskort øverst, sekken under med ledig kapasitet og kilopris for hver gjenstand.
export function FkView({ view }) {
  const W = FK_CAP;
  const pct = x => (x / W) * 100;
  const card = i => {
    const t = view.taken[i];
    const full = t === FK_W[i];
    const part = t > 0 && !full;
    const col = FK_COL[i];
    const cur = view.cur === i;
    return (
      <div key={i} style={{ flex: "1 1 0", minWidth: 0, border: "2px solid " + col, borderRadius: 12, padding: "6px 8px", background: part || full ? col + "22" : "var(--surface)", boxShadow: cur ? "0 0 0 3px " + col + "55" : "none", opacity: t > 0 || view.ord.includes(i) ? 1 : 0.5 }}>
        <div style={{ fontWeight: 900, color: col, fontSize: 15 }}>{i + 1}</div>
        <div style={{ fontSize: 13 }}>v = {FK_V[i]}, w = {FK_W[i]}</div>
        <div style={{ fontSize: 13, fontWeight: 800 }}>v/w = {Math.round(FK_V[i] / FK_W[i] * 10) / 10}</div>
        <div style={{ fontSize: 12, color: "var(--muted)" }}>tatt: {Math.round(t * 10) / 10} kg</div>
      </div>
    );
  };
  // Sekken: segmentene kommer i den rekkefølgen de er tatt. Ledig plass er stiplet.
  const segs = [];
  let x = 0;
  view.ord.forEach(i => {
    const t = view.taken[i];
    if (t > 0) {
      segs.push({ i, left: pct(x), width: pct(t), part: t < FK_W[i] });
      x += t;
    }
  });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", gap: 8 }}>{[0, 1, 2].map(card)}</div>
      <div style={{ fontSize: 14, fontWeight: 800 }}>Rekkefølge etter v/w: {view.ord.map((i, k) => <span key={i} style={{ color: FK_COL[i] }}>{k > 0 ? "  →  " : ""}gj. {i + 1} ({Math.round(FK_V[i] / FK_W[i] * 10) / 10})</span>)}</div>
      <div style={{ fontSize: 13, fontWeight: 800, color: "var(--muted)" }}>Sekken (20 kg)</div>
      <div style={{ position: "relative", height: 54, border: "2px solid var(--fg)", borderRadius: 10, background: "repeating-linear-gradient(45deg, transparent 0 8px, var(--line) 8px 9px)", overflow: "hidden" }}>
        {segs.map((s, k) => (
          <div key={k} style={{ position: "absolute", top: 0, bottom: 0, left: s.left + "%", width: s.width + "%", background: s.part ? `repeating-linear-gradient(90deg, ${FK_COL[s.i]} 0 10px, ${FK_COL[s.i]}66 10px 14px)` : FK_COL[s.i], borderRight: "2px solid var(--surface)", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 15, color: "#0f172a" }}>
            {s.width > 12 ? (s.part ? `${Math.round(view.taken[s.i] * 10) / 10} av ${FK_W[s.i]} kg (gj. ${s.i + 1})` : `gj. ${s.i + 1}`) : `${s.i + 1}`}
          </div>
        ))}
        {view.rest > 0 && <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: pct(view.rest) + "%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "var(--muted)" }}>ledig {view.rest} kg</div>}
      </div>
      <div style={{ fontSize: 12, color: "var(--muted)" }}>Hele gjenstander er ensfargede. Den delvise gjenstanden er stripet. Den stripede delen er den brøken vi tar.</div>
    </div>
  );
}

export const FK_VARS = [
  { name: "rest", note: "ledig plass i sekken (kg)" },
  { name: "verdi", note: "samlet verdi av det vi har tatt med" }
];

export function SimFraksjonell() {
  return (
    <F7Player title="Fraksjonell ryggsekk: grådig etter verdi per kilo" steps={FK_STEPS} varDefs={FK_VARS}
      intro={"Hver gjenstand har en verdi og en vekt. Vi vil fylle sekken på 20 kg med størst mulig verdi, og vi kan ta en brøkdel av en gjenstand."}
      render={st => <FkView view={st.view} />} figH={300} extraH={0} explH={100} />
  );
}
