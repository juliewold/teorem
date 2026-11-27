// Migrert fra TDT4120-artifacten (18-lec6-dp-simuleringer.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { CL, SimTree } from "../shared/felles-algoritmefigurer";

// ---------- Dynamisk programmering (forelesning 6): tabeller med piler og rekonstruksjon ----------
// Fargene er de samme som i resten av figurene: amber = beregnes nå, blå = brukes til beregningen,
// lilla = valgt beste, grønn = ferdig, oransje = valgt i løsningen (rekonstruksjon).
export const DP_LBL = 78, DP_CW = 46, DP_RH = 38;
export const DP_LEG = [[CL.cur, "Beregnes nå"], [CL.cmp, "Brukes til beregningen"], [CL.ptr, "Valgt beste"], [CL.ok, "Ferdig"], [CL.piv, "Valgt i løsningen"]];
export const DP_BORDER = { idle: CL.idle, cur: CL.cur, cmp: CL.cmp, ok: CL.ok, ptr: CL.ptr, piv: CL.piv };

// Tabell der cellene er absolutt posisjonert, og piler tegnes over (buer for samme rad, rette piler ellers).
export function DpGrid({ colLabels, rowLabels, cells, arrows, top }) {
  const T = top || 26;
  const nr = rowLabels.length, nc = colLabels.length;
  const W = DP_LBL + nc * DP_CW + 6, H = T + nr * DP_RH + 8;
  const cx = c => DP_LBL + c * DP_CW + DP_CW / 2;
  const cy = r => T + r * DP_RH + DP_RH / 2;
  const mk = c => "url(#dpa" + c.slice(1) + ")";
  return (
    <div style={{ overflowX: "auto", margin: "0 0 10px" }}>
      <div style={{ position: "relative", width: W, height: H }}>
        {colLabels.map((l, c) => (
          <div key={"h" + c} style={{ position: "absolute", left: DP_LBL + c * DP_CW, top: 2, width: DP_CW, textAlign: "center", fontSize: 12, fontWeight: 700, color: "var(--muted)" }}>{l}</div>
        ))}
        {rowLabels.map((l, r) => (
          <div key={"rl" + r} style={{ position: "absolute", left: 0, top: T + r * DP_RH, width: DP_LBL - 8, height: DP_RH, lineHeight: DP_RH + "px", textAlign: "right", fontSize: 13, fontWeight: 800 }}>{l}</div>
        ))}
        {(cells || []).map(e => {
          const b = DP_BORDER[e.st] || CL.idle;
          const hot = e.st === "cur" || e.st === "ptr" || e.st === "piv";
          return (
            <div key={e.id} style={{ position: "absolute", left: DP_LBL + e.c * DP_CW + 3, top: T + e.r * DP_RH + 3, width: DP_CW - 6, height: DP_RH - 6, boxSizing: "border-box", borderRadius: 8, border: `3px solid ${b}`, background: "var(--surface)", color: e.st === "idle" ? "var(--muted)" : "var(--fg)", fontWeight: 800, fontSize: 15, lineHeight: (DP_RH - 12) + "px", textAlign: "center", boxShadow: hot ? `0 0 0 4px ${b}55` : "none", transition: "border-color .4s, box-shadow .4s, color .4s" }}>
              {e.v}
              {e.sub && <span style={{ position: "absolute", right: 2, bottom: -2, fontSize: 11, color: "var(--muted)", fontWeight: 700 }}>{e.sub}</span>}
            </div>
          );
        })}
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", overflow: "visible" }}>
          <defs>
            {Object.values(DP_BORDER).map(c => (
              <marker key={c} id={"dpa" + c.slice(1)} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M0,0 L10,5 L0,10 z" fill={c} />
              </marker>
            ))}
          </defs>
          {(arrows || []).map((a, k) => {
            const [r1, c1] = a.from, [r2, c2] = a.to;
            const col = a.c || CL.cmp;
            const dash = a.dash ? "5 4" : undefined;
            if (a.arc) {
              const x1 = cx(c1), x2 = cx(c2), y = T + r1 * DP_RH + 2;
              const bend = 6 + Math.abs(c2 - c1) * 2.5;
              return <path key={"a" + k} d={`M${x1},${y} Q${(x1 + x2) / 2},${y - 2 * bend} ${x2},${y}`} fill="none" stroke={col} strokeWidth="2.5" strokeDasharray={dash} markerEnd={mk(col)} />;
            }
            const x1 = cx(c1), y1 = cy(r1), x2 = cx(c2), y2 = cy(r2);
            const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, s = 17 / L;
            return <line key={"a" + k} x1={x1 + dx * s} y1={y1 + dy * s} x2={x2 - dx * s} y2={y2 - dy * s} stroke={col} strokeWidth="2.5" strokeDasharray={dash} markerEnd={mk(col)} />;
          })}
        </svg>
      </div>
    </div>
  );
}

// ---------- Stavkapping (Rod-Cutting), CLRS 14.1 utvidet med s ----------
export const RC_TREE = {
  banners: ["Cut-Rod(4) gjør 4 kall", "Nivå 2: 6 kall", "Nivå 3: 4 kall", "Nivå 4: ett kall", "16 kall, men 5 ulike delinstanser"],
  intro: "Cut-Rod(n) prøver alle første biter: lengde 1, 2, … n. For hver velger den det resterende n − i og kaller seg selv på det. Treet viser alle kallene, én node per kall, med størrelsen som står i noden.",
  start: <div className="small">Vi starter med Cut-Rod(4). Hver node er ett kall, og tallet i noden er størrelsen n. Et kall med n gjør n nye kall, med størrelsene n − 1, n − 2, … 0. Prisene påvirker ikke treet, bare antall kall. Kallet med n = 0 gjør ingen nye kall.</div>,
  varNotes: [["n = 4", "størrelsen på staven i kallet"], ["n = 0", "grunntilfellet: ingen stav, og det gjør ingen nye kall"], ["kall", "én node i treet, med én beregning av Cut-Rod"]],
  rows: [
    { boxes: [{ t: "n=4", c: CL.cur }], cost: "1 kall", cc: CL.cur },
    { boxes: [{ t: "n=3", c: CL.cur }, { t: "n=2", c: CL.cur }, { t: "n=1", c: CL.cur }, { t: "n=0", c: CL.mov }], cost: "4 kall", cc: CL.cur },
    { boxes: [{ t: "n=2", c: CL.cur }, { t: "n=1", c: CL.cur }, { t: "n=0", c: CL.mov }, { t: "n=1", c: CL.cur }, { t: "n=0", c: CL.mov }, { t: "n=0", c: CL.mov }], cost: "6 kall", cc: CL.cur },
    { boxes: [{ t: "n=1", c: CL.cur }, { t: "n=0", c: CL.mov }, { t: "n=0", c: CL.mov }, { t: "n=0", c: CL.mov }], cost: "4 kall", cc: CL.cur },
    { boxes: [{ t: "n=0", c: CL.mov }], cost: "1 kall", cc: CL.cur }
  ],
  texts: [
    { what: "Cut-Rod(4) gjør fire rekursive kall: Cut-Rod(3), (2), (1) og (0).", why: "Hvert kall gjør like mange nye kall som størrelsen tilsier, så det vokser raskt." },
    { what: "Nivå 2: hvert av de fire kallene kaller videre. Det blir 6 kall.", why: "Legg merke til at Cut-Rod(1) og Cut-Rod(0) dukker opp flere steder i treet." },
    { what: "Nivå 3: 4 nye kall. Cut-Rod(1) og Cut-Rod(0) står der flere ganger.", why: "Samme delinstans løses på nytt hver gang, og det er det som koster." },
    { what: "Nivå 4: bare ett kall gjenstår, Cut-Rod(0).", why: "Totalt 1 + 4 + 6 + 4 + 1 = 16 kall. For n = 8 blir det 2⁸ = 256 kall." },
    { what: "Ferdig: 16 kall, men bare 5 ulike delinstanser (n = 0…4).", why: "Det er overlappende delinstanser. Det er grunnen til å memoisere, eller å gå bottom-up." }
  ]
};
export function SimRodCallTree() {
  return <SimTree tree={RC_TREE} title="Rekursjonstre for Cut-Rod(4): 16 kall, men bare 5 ulike delinstanser" />;
}

// Sammenligning: antall beregninger for rekursjon, memoisering og bottom-up.
export function SimDpCompare() {
  const rows = [
    { n: 4, rek: 16, memo: 5, bu: 5, it: 10 },
    { n: 8, rek: 256, memo: 9, bu: 9, it: 36 }
  ];
  const bar = (v, mx, col) => (
    <div style={{ height: 16, width: Math.max(4, Math.round(v / mx * 100)) + "%", background: col, borderRadius: 6 }} />
  );
  return (
    <section style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 15 }}>Samme rekurrens, tre måter å kjøre den på</b>
      <div style={{ fontSize: 13, margin: "6px 0" }}>
        Tallene gjelder stavkapping for staver av lengde n. Vi teller tre ting. Regnestykkene vises under hvert tall.
        <ul style={{ margin: "4px 0 0 18px", padding: 0 }}>
          <li><b>Rekursjon</b> teller kall. Hvert kall med størrelse n gjør n nye kall, og treet fra Cut-Rod(4) har 1 + 4 + 6 + 4 + 1 = 16 noder. Det er 2<sup>n</sup> kall.</li>
          <li><b>Memoisering og bottom-up</b> teller delinstanser som løses. Det er én per lengde 0…n, altså n + 1 stykker.</li>
          <li><b>Innerste løkke</b> gjør j sammenligninger for delinstans j, så totalt 1 + 2 + … + n = n(n + 1)/2 sammenligninger. Det gjelder både memoisering og bottom-up.</li>
        </ul>
      </div>
      {rows.map(R => (
        <div key={R.n} style={{ margin: "10px 0" }}>
          <b>n = {R.n}</b>
          <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 48px", gap: "4px 8px", alignItems: "center", fontSize: 13, marginTop: 4 }}>
            <span>Rekursjon (kall)</span>{bar(R.rek, R.rek, CL.mov)}<b>{R.rek}</b>
            <span>Memoisering</span>{bar(R.memo, R.rek, CL.cmp)}<b>{R.memo}</b>
            <span>Bottom-up</span>{bar(R.bu, R.rek, CL.ok)}<b>{R.bu}</b>
          </div>
          <div className="muted small" style={{ marginTop: 2 }}>Regnestykket: rekursjon 2<sup>{R.n}</sup> = {R.rek} kall. Memoisering og bottom-up: {R.n} + 1 = {R.memo} delinstanser. Innerste løkke: {R.n}({R.n} + 1)/2 = {R.it} sammenligninger.</div>
        </div>
      ))}
      <div style={{ fontSize: 13, marginTop: 6 }}>Legg merke til at skalaen er den samme for alle tre radene i hvert eksempel. Radene med memoisering og bottom-up er nesten usynlige, men de er mye mindre enn rekursjon.</div>
    </section>
  );
}

// ---------- Lengste felles delsekvens (LCS), CLRS 14.4 ----------
