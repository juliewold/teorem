// Animasjonene følger foreleserens lysark steg for steg:
//   skattekistene (lysark 17–23), universalnøkkelen (lysark 120–125 og 156–165),
//   matching til hamiltonsykel (lysark 74–83) og terskling med binærsøk (lysark 172–176).
// Alle bruker samme oppsett som Insertion-Sort (NpPlayer i bibliotek/np-kompletthet). Rollefargene står i farger.ts samme sted.
// Elementer med data-role brukes av den geometriske kontrollen: label = tekst, line = linje eller bane, arrow = pil, lid = kistelokk, key = nøkkel, band = intervall.
import { NpPlayer } from "../../bibliotek/np-kompletthet/Avspiller";
import { pageColour, ROLE_COLOURS, type Role } from "../../bibliotek/np-kompletthet/farger";
import type { NpStep, Variable } from "../../bibliotek/np-kompletthet/steg";

// ====================================================================
// 1. Skattekistene (lysark 17–23)
// ====================================================================
type KisteSteg = NpStep & { a: boolean; b: boolean; nokkel: "A" | "B" | "midt" | null; pil: boolean; topp: string };
const KISTE_STEG: KisteSteg[] = [
  { eq: "To låste kister, A og B", txt: "Vi vet ikke hvor vanskelig det er å åpne dem. Vi sammenligner dem i stedet for å løse dem hver for seg.", a: false, b: false, nokkel: null, pil: false, topp: "" },
  { eq: "Nøkkelen til A ligger inne i B", txt: "[[A:A]] ≤P [[B:B]]: å åpne B er nok til å åpne A. Dette er en reduksjon.", a: false, b: false, nokkel: "B", pil: true, topp: "B inneholder nøkkelen til A" },
  { eq: "Å åpne B gir nøkkelen til A", txt: "Om vi kan åpne B, tar vi ut nøkkelen. Da kan vi naturligvis åpne A.", a: false, b: true, nokkel: "midt", pil: false, topp: "Om vi kan åpne B, kan vi åpne A" },
  { eq: "Nøkkelen åpner A", txt: "Med nøkkelen fra B åpner vi A. En algoritme for B gir dermed en algoritme for A.", a: true, b: true, nokkel: "A", pil: false, topp: "" },
  { eq: "«Åpne A» reduseres til «åpne B»", txt: "Retningen er alt: A ≤P B. Derfor er A ikke vanskeligere enn B.", a: true, b: true, nokkel: null, pil: false, topp: "Åpne A ≤P åpne B" },
  { eq: "Ferdig! A er ikke vanskeligere enn B", txt: "Reduksjonen går fra A til B. Den sier ingenting om den andre veien.", a: true, b: true, nokkel: null, pil: false, topp: "A er ikke vanskeligere enn B", final: true },
];

function N13KisteFig({ st }: { st: KisteSteg }) {
  const lys = "var(--surface)";
  const kiste = (x: number, navn: string, farge: string, aapen: boolean) => (
    <g>
      <rect x={x} y={100} width={110} height={60} rx={8} style={{ fill: lys, stroke: farge, strokeWidth: 2.5 }} />
      <rect data-role="lid" x={x} y={74} width={110} height={26} rx={8} transform={aapen ? `rotate(-22 ${x} 100)` : undefined} style={{ fill: lys, stroke: farge, strokeWidth: 2.5 }} />
      {!aapen && <rect x={x + 46} y={140} width={18} height={14} rx={3} style={{ fill: farge }} />}
      <text data-role="label" x={x + 55} y={186} textAnchor="middle" style={{ fill: farge, fontSize: 18, fontWeight: 600 }}>{navn}</text>
    </g>
  );
  const nokkel = (x: number, y: number) => (
    <g data-role="key" style={{ stroke: "var(--fg)", strokeWidth: 2.5, fill: "none" }}>
      <circle cx={x} cy={y} r={5} />
      <line x1={x + 5} y1={y} x2={x + 24} y2={y} />
      <line x1={x + 18} y1={y} x2={x + 18} y2={y + 6} />
      <line x1={x + 24} y1={y} x2={x + 24} y2={y + 6} />
    </g>
  );
  const pos = st.nokkel === "B" ? [252, 118] : st.nokkel === "midt" ? [150, 130] : st.nokkel === "A" ? [44, 130] : null;
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 200" width="100%" style={{ display: "block", maxWidth: 600, margin: "0 auto" }} role="img" aria-label="To skattekister A og B. Nøkkelen til A ligger i B, og å åpne B gir oss nøkkelen til A.">
        <defs>
          <marker id="n13kp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--fg)" /></marker>
        </defs>
        <text data-role="label" x="180" y="24" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>{st.topp}</text>
        {kiste(20, "A", pageColour("A"), st.a)}
        {kiste(230, "B", pageColour("B"), st.b)}
        {st.pil && <line data-role="arrow" x1="226" y1="130" x2="138" y2="130" style={{ stroke: "var(--fg)", strokeWidth: 2, strokeDasharray: "6 4" }} markerEnd="url(#n13kp)" />}
        {pos && nokkel(pos[0], pos[1])}
      </svg>
    </figure>
  );
}

export function N13KisteSim() {
  return <NpPlayer title="Skattekistene: å åpne B gir nøkkelen til A" steps={KISTE_STEG} render={st => <N13KisteFig st={st} />} />;
}

// ====================================================================
// 2. Universalnøkkelen (lysark 120–125 og 156–165)
// ====================================================================
type UniversalSteg = NpStep & { s: number };
const UNIVERSAL_STEG: UniversalSteg[] = [
  { eq: "Et univers av problemer i NP", txt: "Alle X i NP er bokser med lås. Vi kan ikke åpne dem alle hver for seg, så vi trenger én nøkkel.", s: 0 },
  { eq: "C er en universalnøkkel", txt: "Nøkkelen i C åpner alle X i NP: X ≤P C for alle X. Vi kjenner C som et NP-komplett problem.", s: 1 },
  { eq: "Finn en ny kandidat D", txt: "Vi vil vise at D er NP-komplett. Vi finner en reduksjon C ≤P D, og reduserer fra det kjente problemet C til D.", s: 2 },
  { eq: "Å åpne D gir nøkkelen fra C", txt: "Så X ≤P C ≤P D for alle X i NP. Nøkkelen i D er også universell.", s: 3 },
  { eq: "D er NP-hard", txt: "Smitten går fra C til D. Hvis D også er i NP, er D NP-komplett.", s: 4 },
  { eq: "Ferdig! D er NP-komplett når D er i NP", txt: "Vis at D er i NP, og reduser fra C til D. Vi trenger ikke vise alle X, fordi kjeden gjør det.", s: 5, final: true },
];

function N13UniversalFig({ st }: { st: UniversalSteg }) {
  const s = st.s;
  const xs = [48, 92, 136, 180];
  const nokkel = (x: number, y: number) => (
    <g data-role="key" style={{ stroke: "var(--fg)", strokeWidth: 2.5, fill: "none" }}>
      <circle cx={x} cy={y} r={5} />
      <line x1={x + 5} y1={y} x2={x + 22} y2={y} />
      <line x1={x + 16} y1={y} x2={x + 16} y2={y + 6} />
      <line x1={x + 22} y1={y} x2={x + 22} y2={y + 6} />
    </g>
  );
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 240" width="100%" style={{ display: "block", maxWidth: 600, margin: "0 auto" }} role="img" aria-label="Universalnøkkel-analogien: C åpner alle X i NP. En reduksjon fra C til D gjør D til en universalnøkkel.">
        <defs>
          <marker id="n13ug" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--green)" /></marker>
          <marker id="n13ua" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" /></marker>
        </defs>
        <text data-role="label" x="60" y="22" textAnchor="middle" style={{ fill: "var(--blue)", fontSize: 13, fontWeight: 600 }}>NP</text>
        {xs.map(y => (
          <g key={y}>
            <circle data-role="node" cx="40" cy={y} r="14" style={{ fill: "var(--surface)", stroke: "var(--blue)", strokeWidth: 2 }} />
            <text data-role="label" x="40" y={y + 4} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>X</text>
            {s >= 1 && <line data-role="line" x1="56" y1={y} x2="150" y2="115" style={{ stroke: "var(--muted)", strokeWidth: 1.5, strokeDasharray: "5 4" }} markerEnd="url(#n13ua)" />}
          </g>
        ))}
        {s >= 1 && (
          <g>
            <rect x="150" y="85" width="80" height="60" rx="10" style={{ fill: "rgba(219,39,119,0.14)", stroke: "var(--pink)", strokeWidth: 2.5 }} />
            <text data-role="label" x="190" y="110" textAnchor="middle" style={{ fill: "var(--pink)", fontSize: 18, fontWeight: 600 }}>C</text>
            {nokkel(170, 132)}
            <text data-role="label" x="190" y="162" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>alle X ≤P C</text>
          </g>
        )}
        {s >= 2 && (
          <g>
            <line data-role="arrow" x1="230" y1="115" x2="268" y2="115" style={{ stroke: "var(--green)", strokeWidth: 3 }} markerEnd="url(#n13ug)" />
            <text data-role="label" x="250" y="72" textAnchor="middle" style={{ fill: "var(--green)", fontSize: 12, fontWeight: 600 }}>C ≤P D</text>
            <rect x="270" y="85" width="80" height="60" rx="10" style={{ fill: s >= 4 ? "rgba(217,119,6,0.22)" : "var(--surface)", stroke: "var(--amber)", strokeWidth: 2.5, strokeDasharray: s >= 4 ? "none" : "6 4" }} />
            <text data-role="label" x="310" y="110" textAnchor="middle" style={{ fill: "var(--amber)", fontSize: 18, fontWeight: 600 }}>D</text>
            {s >= 3 && s < 4 && nokkel(282, 132)}
            {s >= 3 && s < 4 && <text data-role="label" x="310" y="162" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>nøkkel fra C</text>}
            {s === 2 && <text data-role="label" x="310" y="162" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>?</text>}
            {s >= 4 && <text data-role="label" x="310" y="162" textAnchor="middle" style={{ fill: "var(--amber)", fontSize: 12, fontWeight: 600 }}>NP-hard</text>}
          </g>
        )}
        {s >= 5 && <rect data-role="box" x="14" y="200" width="332" height="30" rx="10" style={{ fill: "var(--surface)", stroke: "var(--green)", strokeWidth: 1.5 }} />}
        {s >= 5 && <text data-role="label" x="180" y="220" textAnchor="middle" style={{ fill: "var(--green)", fontSize: 12, fontWeight: 600 }}>Ferdig: D er NP-komplett, når D er i NP</text>}
      </svg>
    </figure>
  );
}

export function N13UniversalSim() {
  return <NpPlayer title="Universalnøkkelen: én reduksjon smitter videre" steps={UNIVERSAL_STEG} render={st => <N13UniversalFig st={st} />} />;
}

// ====================================================================
// 3. Matching til hamiltonsykel (lysark 74–83). Forenklet gjengivelse av lysarkenes gadget.
// ====================================================================
// Kanter i den bipartitte grafen (venstre hjørne Li, høyre hjørne Rj), som på lysark 75.
const MATCH_KANTER = [[1, 1], [1, 2], [2, 1], [2, 2], [2, 3], [3, 2], [3, 6], [4, 3], [4, 4], [4, 5], [4, 6], [5, 5], [6, 1], [6, 5]];
// Den perfekte matchingen som vises på lysark 82: venstre hjørne -> høyre hjørne.
const MATCH_M: Record<number, number> = { 1: 2, 2: 3, 3: 6, 4: 4, 5: 5, 6: 1 };
// Hvert venstre hjørne har sin egen rolle (m1–m6). Ingen av dem er rød eller grønn, fordi de betyr ja/nei.
const MATCH_ROLLER: Role[] = ["m1", "m2", "m3", "m4", "m5", "m6"];
const MATCH_FARGE = MATCH_ROLLER.map(pageColour);

type MatchSteg = NpStep & { lvl: number };
const MATCH_STEG: MatchSteg[] = [
  { eq: "MATCH: finnes en perfekt matching?", txt: "Hvert venstre hjørne (L) skal paires med ett høyre hjørne (R). Kantene er de tillatte parene.", lvl: 0 },
  { eq: "Hvert hjørne får en egen rad", txt: "Hvert hjørne blir en kjede av små noder. Radene gjør at hamiltonsykelen må innom alle hjørnene.", lvl: 1 },
  { eq: "Kanter som går ut til venstre, kommer inn til høyre", txt: "De stiplede linjene lukker ringen i den nye grafen. Reduksjonen er polynomisk.", lvl: 2 },
  { eq: "Hamiltonsykel ⇔ perfekt matching", txt: "Sykelen går gjennom alle radene, og hopper bare over matching-kantene (den tykke grå linjen).", lvl: 3 },
  { eq: "L1–R2, L2–R3, L3–R6, L4–R4, L5–R5, L6–R1", txt: "Hvert høyre hjørne får fargen til venstre hjørne det er matchet med.", lvl: 4 },
  { eq: "Ferdig! MATCH ≤P HAM-CYCLE", txt: "Reduksjonen er polynomisk og bevarer svaret. MATCH er derfor ikke vanskeligere enn HAM-CYCLE.", lvl: 5, final: true },
];

function N13MatchFig({ st }: { st: MatchSteg }) {
  const lvl = st.lvl;
  const yRad = (i: number) => 42 + (i - 1) * 38;
  const XA = 36, XB = 56, XL = 86, XR = 274, XC = 304, XD = 324;
  const kanter = MATCH_KANTER;
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 260" width="100%" style={{ display: "block", maxWidth: 600, margin: "0 auto" }} role="img" aria-label="Matching til hamiltonsykel: hjørner blir rader, kantene blir diagonaler, og en hamiltonsykel tilsvarer en perfekt matching.">
        <text data-role="label" x={XL} y="18" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>venstre</text>
        <text data-role="label" x={XR} y="18" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>høyre</text>
        {/* Kanter i den opprinnelige grafen */}
        {kanter.map(([i, j], k) => (
          <line key={"e" + k} data-role="line" x1={XL} y1={yRad(i)} x2={XR} y2={yRad(j)} style={{ stroke: MATCH_FARGE[i - 1], strokeWidth: 1.6, opacity: lvl >= 4 && MATCH_M[i] !== j ? 0.25 : 1 }} />
        ))}
        {/* Stiplede kanter ut og inn (steg 2 og utover) */}
        {lvl >= 2 && <line data-role="line" x1="12" y1="24" x2="12" y2="250" style={{ stroke: "var(--muted)", strokeWidth: 1.2, strokeDasharray: "3 3" }} />}
        {lvl >= 2 && <line data-role="line" x1="348" y1="24" x2="348" y2="250" style={{ stroke: "var(--muted)", strokeWidth: 1.2, strokeDasharray: "3 3" }} />}
        {lvl >= 2 && [1, 2, 3, 4, 5, 6].map(i => (
          <g key={"s" + i}>
            <line data-role="line" x1={XA} y1={yRad(i)} x2="12" y2={yRad(i)} style={{ stroke: MATCH_FARGE[i - 1], strokeWidth: 1.2, strokeDasharray: "3 3" }} />
            <line data-role="line" x1={XD} y1={yRad(i)} x2="348" y2={yRad(i)} style={{ stroke: "var(--muted)", strokeWidth: 1.2, strokeDasharray: "3 3" }} />
          </g>
        ))}
        {/* Rader: kjedene a–b–L og R–c–d (steg 1 og utover) */}
        {lvl >= 1 && [1, 2, 3, 4, 5, 6].map(i => (
          <g key={"r" + i}>
            <line data-role="line" x1={XA} y1={yRad(i)} x2={XL} y2={yRad(i)} style={{ stroke: MATCH_FARGE[i - 1], strokeWidth: 1.6 }} />
            <line data-role="line" x1={XR} y1={yRad(i)} x2={XD} y2={yRad(i)} style={{ stroke: "var(--muted)", strokeWidth: 1.6 }} />
          </g>
        ))}
        {/* Steg 3: hamiltonsykelen og matching-kantene uthevet */}
        {lvl >= 3 && [1, 2, 3, 4, 5, 6].map(i => (
          <line key={"h" + i} data-role="line" x1={XL} y1={yRad(i)} x2={XR} y2={yRad(MATCH_M[i])} style={{ stroke: "var(--muted)", strokeWidth: 7, opacity: 0.35 }} />
        ))}
        {/* Steg 4: matchede kanter i sin farge */}
        {lvl >= 4 && [1, 2, 3, 4, 5, 6].map(i => (
          <line key={"m" + i} data-role="line" x1={XL} y1={yRad(i)} x2={XR} y2={yRad(MATCH_M[i])} style={{ stroke: MATCH_FARGE[i - 1], strokeWidth: 3.2 }} />
        ))}
        {/* Noder */}
        {[1, 2, 3, 4, 5, 6].map(i => (
          <g key={"n" + i}>
            {lvl >= 1 && <circle cx={XA} cy={yRad(i)} r={4} style={{ fill: "var(--surface)", stroke: MATCH_FARGE[i - 1], strokeWidth: 1.4 }} />}
            {lvl >= 1 && <circle cx={XB} cy={yRad(i)} r={4} style={{ fill: "var(--surface)", stroke: MATCH_FARGE[i - 1], strokeWidth: 1.4 }} />}
            {lvl >= 1 && <circle cx={XC} cy={yRad(i)} r={4} style={{ fill: "var(--surface)", stroke: "var(--muted)", strokeWidth: 1.4 }} />}
            {lvl >= 1 && <circle cx={XD} cy={yRad(i)} r={4} style={{ fill: "var(--surface)", stroke: "var(--muted)", strokeWidth: 1.4 }} />}
            <circle cx={XL} cy={yRad(i)} r={9} style={{ fill: "var(--surface)", stroke: MATCH_FARGE[i - 1], strokeWidth: 2 }} />
            <circle cx={XL} cy={yRad(i)} r={3.5} style={{ fill: MATCH_FARGE[i - 1] }} />
            <circle cx={XR} cy={yRad(i)} r={9} style={{ fill: lvl >= 4 ? MATCH_FARGE[[1, 2, 3, 4, 5, 6].findIndex(k => MATCH_M[k] === i)] : "var(--surface)", stroke: "var(--muted)", strokeWidth: 2 }} />
          </g>
        ))}
      </svg>
    </figure>
  );
}

export function N13MatchSim() {
  return <NpPlayer title="Matching til hamiltonsykel" steps={MATCH_STEG} render={st => <N13MatchFig st={st} />} />;
}

// ====================================================================
// 4. Terskling og binærsøk (lysark 172–176). Pseudokoden er FIND-SHORTEST-WEIGHTED-PATH.
// ====================================================================
// Eksempel: den korteste stien har vekt 7. Vi starter med p, som har vekt 20.
// Ja: hi = k. Nei: lo = k + 1. k = ⌊(lo + hi)/2⌋ (lysark 176).
// Variablene i panelet: lo, hi, k og p. k vises først når den er regnet ut.
const tv = (lo: number, hi: number, k: number | null, p: number | null): Variable[] => [
  { n: "lo", role: "lo", v: lo },
  { n: "hi", role: "hi", v: hi },
  { n: "k", role: "k", v: k === null ? "–" : k },
  { n: "p", role: "p", v: p === null ? "–" : "vekt " + p, wide: true }
];

type TerskSteg = NpStep & { lo: number; hi: number; k: number | null; p: number; svar: string | null; ferdig?: boolean };
const TERSK_STEG: TerskSteg[] = [
  { line: "2", eq: "lo, hi = 0, w(p) = 0, 20", txt: "Den korteste stien har vekt mellom [[lo:0]] og [[hi:20]]. Vi har en sti [[p:p]] med vekt 20.", vars: tv(0, 20, null, 20), lo: 0, hi: 20, k: null, p: 20, svar: null },
  { line: ["3", "4"], q: "lo < hi?", cond: "Ja", eq: "0 < 20: Ja. [[k:k]] = ⌊(0 + 20)/2⌋ = {{k:10}}", txt: "Vi spør: finnes det en sti med vekt ≤ [[k:10]]?", vars: tv(0, 20, 10, 20), lo: 0, hi: 20, k: 10, p: 20, svar: null },
  { line: ["6", "7"], q: "Finnes q med w(q) ≤ 10?", cond: "Ja", eq: "Ja, q har vekt 7. [[hi:hi]] = [[k:k]] = 10", txt: "Øvre grense flyttes ned til [[k:k]]. Stien [[p:p]] har nå vekt 7.", vars: tv(0, 10, 10, 7), lo: 0, hi: 10, k: 10, p: 7, svar: "Ja" },
  { line: ["3", "4"], q: "lo < hi?", cond: "Ja", eq: "0 < 10: Ja. [[k:k]] = ⌊(0 + 10)/2⌋ = {{k:5}}", txt: "Vi spør: finnes det en sti med vekt ≤ [[k:5]]?", vars: tv(0, 10, 5, 7), lo: 0, hi: 10, k: 5, p: 7, svar: null },
  { line: ["6", "8"], q: "Finnes q med w(q) ≤ 5?", cond: "Nei", eq: "Nei. [[lo:lo]] = [[k:k]] + 1 = {{lo:6}}", txt: "Den korteste stien er større enn 5, så nedre grense flyttes opp.", vars: tv(6, 10, 5, 7), lo: 6, hi: 10, k: 5, p: 7, svar: "Nei" },
  { line: ["3", "4"], q: "lo < hi?", cond: "Ja", eq: "6 < 10: Ja. [[k:k]] = ⌊(6 + 10)/2⌋ = {{k:8}}", txt: "Vi spør: finnes det en sti med vekt ≤ [[k:8]]?", vars: tv(6, 10, 8, 7), lo: 6, hi: 10, k: 8, p: 7, svar: null },
  { line: ["6", "7"], q: "Finnes q med w(q) ≤ 8?", cond: "Ja", eq: "Ja, q har vekt 7. [[hi:hi]] = [[k:k]] = 8", txt: "Øvre grense flyttes ned til [[k:k]].", vars: tv(6, 8, 8, 7), lo: 6, hi: 8, k: 8, p: 7, svar: "Ja" },
  { line: ["3", "4"], q: "lo < hi?", cond: "Ja", eq: "6 < 8: Ja. [[k:k]] = ⌊(6 + 8)/2⌋ = {{k:7}}", txt: "Vi spør: finnes det en sti med vekt ≤ [[k:7]]?", vars: tv(6, 8, 7, 7), lo: 6, hi: 8, k: 7, p: 7, svar: null },
  { line: ["6", "7"], q: "Finnes q med w(q) ≤ 7?", cond: "Ja", eq: "Ja, q har vekt 7. [[hi:hi]] = [[k:k]] = 7", txt: "Intervallet er [6, 7]. Nå avgjør neste spørsmål svaret.", vars: tv(6, 7, 7, 7), lo: 6, hi: 7, k: 7, p: 7, svar: "Ja" },
  { line: ["3", "4"], q: "lo < hi?", cond: "Ja", eq: "6 < 7: Ja. [[k:k]] = ⌊(6 + 7)/2⌋ = {{k:6}}", txt: "Vi spør: finnes det en sti med vekt ≤ [[k:6]]?", vars: tv(6, 7, 6, 7), lo: 6, hi: 7, k: 6, p: 7, svar: null },
  { line: ["6", "8"], q: "Finnes q med w(q) ≤ 6?", cond: "Nei", eq: "Nei. [[lo:lo]] = [[k:k]] + 1 = {{lo:7}}", txt: "Nå er [[lo:lo]] = [[hi:hi]], og intervallet er ferdig.", vars: tv(7, 7, 6, 7), lo: 7, hi: 7, k: 6, p: 7, svar: "Nei" },
  { line: "3", q: "lo < hi?", cond: "Nei", eq: "7 < 7: Nei. Løkken stopper", txt: "Svaret ligger mellom [[lo:7]] og [[hi:7]], altså er det 7.", vars: tv(7, 7, null, 7), lo: 7, hi: 7, k: null, p: 7, svar: null },
  { line: "9", eq: "Ferdig! Korteste vekt er 7", txt: "Binærsøk brukte 5 spørsmål (k = 10, 5, 8, 7, 6). Lineært søk ville brukt 8 (k = 0, 1, …, 7).", vars: tv(7, 7, null, 7), lo: 7, hi: 7, k: null, p: 7, svar: null, ferdig: true, final: true }
];

export function N13TersklingSim() {
  return (
    <NpPlayer
      title="Optimering vha. terskling: binærsøk"
      steps={TERSK_STEG}
      render={st => <TallLinje13 lo={st.lo} hi={st.hi} k={st.k} p={st.p} svar={st.svar} ferdig={!!st.ferdig} aria={"Binærsøk på verdiområdet 0 til 20. lo er " + st.lo + ", hi er " + st.hi + "."} />}
    />
  );
}

// ---------- Tallinje for binærsøk ----------
// Verdiene 0 til 20 ligger på en tallinje. lo, hi og k har hver sin rolle og sitt tegn, og ja/nei vises ved k.
function TallLinje13({ lo, hi, k, p, svar, ferdig = false, aria = "" }: { lo: number; hi: number; k: number | null; p: number | null; svar: string | null; ferdig?: boolean; aria?: string }) {
  const X = (v: number) => 40 + v * 14;
  const yAks = 104;
  return (
    <svg viewBox="0 0 360 200" width="100%" style={{ display: "block", maxWidth: 520, margin: "0 auto" }} role="img" aria-label={aria}>
      {/* Tittel med verdiene i sine farger */}
      <text x="180" y="22" textAnchor="middle" style={{ fontSize: 15, fontWeight: 600 }}>
        <tspan style={{ fill: pageColour("lo") }}>{"lo = " + lo}</tspan>
        <tspan style={{ fill: "var(--fg)" }}>{"   "}</tspan>
        <tspan style={{ fill: pageColour("hi") }}>{"hi = " + hi}</tspan>
        {k !== null && <tspan style={{ fill: "var(--fg)" }}>{"   "}</tspan>}
        {k !== null && <tspan style={{ fill: pageColour("k") }}>{"k = " + k}</tspan>}
      </text>
      {/* Verdiområdet mellom lo og hi */}
      <rect x={X(lo)} y={yAks - 8} width={X(hi) - X(lo)} height="16" rx="6" style={{ fill: "var(--muted)", opacity: 0.25 }} />
      <line x1={X(0)} y1={yAks} x2={X(20)} y2={yAks} style={{ stroke: "var(--muted)", strokeWidth: 1.5 }} />
      {[0, 5, 10, 15, 20].map(v => (
        <text key={v} x={X(v)} y={yAks + 18} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>{v}</text>
      ))}
      {/* k: stiplet linje og ja/nei-merke */}
      {k !== null && <line x1={X(k)} y1={62} x2={X(k)} y2={yAks} style={{ stroke: pageColour("k"), strokeWidth: 2, strokeDasharray: "5 4" }} />}
      {k !== null && <text x={X(k)} y={56} textAnchor="middle" style={{ fill: pageColour("k"), fontSize: 14, fontWeight: 600 }}>{"k"}</text>}
      {svar && k !== null && (
        <g>
          <rect x={X(k) + 8} y={38} width={44} height={20} rx={8} style={{ fill: svar === "Ja" ? ROLE_COLOURS.ok.c : ROLE_COLOURS.bad.c }} />
          <text x={X(k) + 30} y={52} textAnchor="middle" style={{ fill: "#fff", fontSize: 13, fontWeight: 600 }}>{svar}</text>
        </g>
      )}
      {/* lo og hi: markører under aksen. Er de like, står bare én etikett. */}
      {lo === hi ? (
        <g>
          <circle cx={X(lo)} cy={yAks} r={7} style={{ fill: pageColour("hi") }} />
          <text x={X(lo)} y={yAks - 14} textAnchor="middle" style={{ fill: pageColour("lo"), fontSize: 13, fontWeight: 600 }}>{"lo = hi"}</text>
        </g>
      ) : (
        <g>
          <circle cx={X(lo)} cy={yAks} r={6} style={{ fill: pageColour("lo") }} />
          <circle cx={X(hi)} cy={yAks} r={6} style={{ fill: pageColour("hi") }} />
          <text x={X(lo)} y={yAks - 14} textAnchor="middle" style={{ fill: pageColour("lo"), fontSize: 13, fontWeight: 600 }}>lo</text>
          <text x={X(hi)} y={yAks - 14} textAnchor="middle" style={{ fill: pageColour("hi"), fontSize: 13, fontWeight: 600 }}>hi</text>
        </g>
      )}
      {/* p: vekten til stien vi har funnet, orange, under aksen */}
      {p !== null && (
        <g>
          <circle cx={X(p)} cy={150} r={5} style={{ fill: pageColour("p") }} />
          <text x={X(p)} y={170} textAnchor="middle" style={{ fill: pageColour("p"), fontSize: 13, fontWeight: 600 }}>{"p = " + p}</text>
        </g>
      )}
      {ferdig && <text x="180" y="190" textAnchor="middle" style={{ fill: pageColour("ok"), fontSize: 14, fontWeight: 600 }}>{"Korteste vekt er " + lo}</text>}
    </svg>
  );
}
