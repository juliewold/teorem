// Migrert fra TDT4120-artifacten (21-lec2b-reduksjon-sim.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { StartTable } from "../shared/felles-simuleringer-clrs";
import { DsPlayer } from "../shared/felles-datastruktur-spiller";

// ---------- Forelesning 2b: reduksjonen INDEPENDENT-SET → CLIQUE (komplementgraf) ----------
// Samme graf og k som i øving 2b (spørsmål 9).
export const RED_N = 5;
export const RED_G = [[0, 1, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 0, 0, 1], [0, 1, 0, 0, 1], [0, 1, 1, 1, 0]];
export const RED_POS = [[120, 60], [280, 40], [340, 160], [230, 250], [60, 180]];
export const RED_K = 2;
export const RED_S = [0, 3]; // uavhengig i G (ingen kant mellom 0 og 3)

export function redEdges(M) {
  const out = [];
  for (let u = 0; u < RED_N; u++) for (let v = u + 1; v < RED_N; v++) if (M[u][v] === 1) out.push([u, v]);
  return out;
}
export const RED_COMP = RED_G.map((row, u) => row.map((x, v) => (u === v ? 0 : 1 - x)));

export const RED_CODE = [
  { n: 1, t: "IS-TO-CLIQUE(G, k)", m: "Gjør om en instans av INDEPENDENT-SET til en instans av CLIQUE." },
  { n: 2, t: "  G' = komplementet av G", m: "Kanter der G har kant, fjernes. Kanter der G mangler kant, legges til." },
  { n: 3, t: "  return (G', k)", m: "Sender den nye instansen til CLIQUE-løseren. Samme k." }
];

export function redSteps() {
  const out = [];
  const snap = (o) => out.push(Object.assign({ showG: true, showC: false, S: [], clique: false, line: null, banner: null, vars: [["k", RED_K, "v-n"]], cond: "", what: "", why: "", counters: null }, o));
  snap({ banner: `Spørsmål: finnes ${RED_K} uavhengige noder?`, what: `Gitt: en graf G og k = ${RED_K}. Spørsmålet er: finnes det ${RED_K} noder der ingen har kant mellom seg?`, why: "INDEPENDENT-SET spør etter noder uten kanter. CLIQUE spør etter noder der alle har kanter. Reduksjonen skal oversette det ene spørsmålet til det andre." });
  snap({ S: RED_S, banner: "Prøv S = {0, 3}", what: `Vi prøver mengden {0, 3}. Rad 0, kolonne 3 i nabomatrisen er 0, så det finnes ingen kant mellom 0 og 3. Mengden er uavhengig.`, why: "En uavhengig mengde i G er akkurat det samme som en klikk i komplementet av G." });
  snap({ showC: true, showG: true, line: 2, S: RED_S, banner: "G' = komplementet av G", what: "De lilla stiplede kantene er G'. De viser par der G ikke har kant, for eksempel 0–3. De grå kantene er G, og de er med for sammenligning.", why: "Hvis 0 og 3 ikke har kant i G, har de kant i G'. Det er akkurat det CLIQUE krever." });
  snap({ showG: false, showC: true, line: 3, S: RED_S, banner: `Returner (G', ${RED_K})`, what: `Vi sender (G', ${RED_K}) til CLIQUE-løseren. Det er den eneste jobben reduksjonen gjør.`, why: "Reduksjonen tar polynomisk tid, fordi komplementet bare krever å sjekke alle par med noder." });
  snap({ showG: false, showC: true, S: RED_S, clique: true, banner: "CLIQUE: ja, {0, 3} er en klikk i G'", what: "CLIQUE-løseren svarer ja. Mengden {0, 3} er en klikk i G', fordi 0–3 er en kant der.", why: "Svaret til CLIQUE er et svar til INDEPENDENT-SET, fordi vi bare har byttet G med komplementet.", counters: [["Svar fra CLIQUE:", "ja", "var(--green)"]] });
  snap({ showG: true, showC: false, S: RED_S, clique: false, banner: "INDEPENDENT-SET: ja, {0, 3} i G", what: "Svaret er det samme for det opprinnelige problemet: ja. {0, 3} er uavhengig i G.", why: "Derfor kan vi løse INDEPENDENT-SET ved å kjøre reduksjonen og deretter CLIQUE-løseren.", counters: [["Svar:", "ja", "var(--green)"]] });
  return out;
}
export const RED_STEPS = redSteps();

export function ReductionGraph({ st }) {
  const W = 380, H = 290;
  const edgesG = redEdges(RED_G);
  const edgesC = redEdges(RED_COMP);
  const inS = v => st.S && st.S.indexOf(v) >= 0;
  return (
    <svg viewBox={"0 0 " + W + " " + H} width="100%" role="img" aria-label="Graf G og komplementet G'" style={{ maxWidth: 420, display: "block", margin: "0 auto" }}>
      {st.showG && edgesG.map(([u, v], k) => (
        <line key={"g" + k} x1={RED_POS[u][0] + 20} y1={RED_POS[u][1] + 20} x2={RED_POS[v][0] + 20} y2={RED_POS[v][1] + 20} stroke="#64748b" strokeWidth="3" />
      ))}
      {st.showC && edgesC.map(([u, v], k) => {
        const hot = st.clique && inS(u) && inS(v);
        return <line key={"c" + k} x1={RED_POS[u][0] + 20} y1={RED_POS[u][1] + 20} x2={RED_POS[v][0] + 20} y2={RED_POS[v][1] + 20} stroke={hot ? "var(--green)" : "var(--purple)"} strokeWidth={hot ? 5 : 3} strokeDasharray={hot ? "" : "7 5"} />;
      })}
      {RED_POS.map((p, v) => (
        <g key={"n" + v}>
          <circle cx={p[0] + 20} cy={p[1] + 20} r="20" fill={inS(v) ? (st.clique ? "var(--green-soft)" : "var(--amber-soft)") : "var(--surface)"} stroke={inS(v) ? (st.clique ? "var(--green)" : "var(--amber)") : "var(--muted)"} strokeWidth="3" />
          <text x={p[0] + 20} y={p[1] + 26} textAnchor="middle" style={{ fill: "var(--fg)", fontWeight: 800, fontSize: 18 }}>{v}</text>
        </g>
      ))}
      <text x={W / 2} y={H - 6} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 13 }}>
        {st.showG && st.showC ? "Grå heltrukket: G · lilla stiplet: komplementet G'" : st.showC ? "Lilla stiplet: komplementet G'" : "Grå: graf G"}
      </text>
    </svg>
  );
}

export function SimReduction() {
  return (
    <div>
      <div className="rule" style={{ margin: "6px 0", fontSize: 14 }}><b>Før du starter:</b> En uavhengig mengde er noder der ingen to er nabo. En klikk er noder der alle er nabo. Komplementgrafen G' har kant der G mangler kant, så en uavhengig mengde i G blir en klikk i G'.</div>
      <StartTable caption="Input: nabomatrisen til G. Rad i og kolonne j er 1 hvis det er en kant mellom node i og node j, og 0 hvis ikke. Mengden S = {0, 3} er uavhengig, fordi rad 0 og kolonne 3 er 0." colLabels={["0", "1", "2", "3", "4"]} rowLabels={["0", "1", "2", "3", "4"]} cells={RED_G} />
      <DsPlayer steps={RED_STEPS} title="Reduksjon: INDEPENDENT-SET → CLIQUE via komplementgrafen" codeLines={RED_CODE}
      render={st => (
        <div>
          <ReductionGraph st={st} />
        </div>
      )}
      legend={[["var(--muted)", "Kanter i G"], ["var(--purple)", "Kanter i komplementet G'"], ["var(--amber)", "Mengden vi prøver"], ["var(--green)", "Klikk i G'"]]} />
    </div>
  );
}

