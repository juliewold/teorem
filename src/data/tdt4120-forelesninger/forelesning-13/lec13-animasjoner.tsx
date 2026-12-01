// @ts-nocheck: animasjoner for forelesning 13. Typesettes senere.
// Animasjonene følger foreleserens lysark steg for steg:
//   skattekistene (lysark 17–23), universalnøkkelen (lysark 120–125 og 156–165),
//   matching til hamiltonsykel (lysark 74–83) og terskling med binærsøk (lysark 172–176).
// Farger er hentet fra paletten i forelesninger.css (--pink, --amber, --blue, --green, --red, --purple, --teal, --orange, --muted, --fg, --surface),
// slik at både lys og mørk modus fungerer.
// Hvert figur har fast viewBox og samme elementer i alle steg, så høyden er stabil. Elementer med data-role brukes av den geometriske kontrollen:
//   label = tekst, line = linje eller bane, arrow = pil, lid = kistelokk, key = nøkkel, band = intervall.
import { SimSteps } from "../forelesning-12/lec12-sim";

// ====================================================================
// 1. Skattekistene (lysark 17–23)
// ====================================================================
const KISTE_STEG = [
  { banner: "To skattekister, A og B, er låst", what: "Vi vet ikke hvor vanskelig det er å åpne dem. Vi vil likevel si noe om hvor vanskelige de er i forhold til hverandre.", why: "Vi sammenligner problemene i stedet for å løse dem hver for seg.", a: false, b: false, nokkel: null, pil: false, topp: "" },
  { banner: "Anta at nøkkelen til A ligger inne i B", what: "B inneholder nøkkelen til A. Da er det nok å kunne åpne B.", why: "Dette er en reduksjon: vi reduserer «åpne A» til «åpne B».", a: false, b: false, nokkel: "B", pil: true, topp: "B inneholder nøkkelen til A" },
  { banner: "Kan det være vanskeligere å åpne A enn B?", what: "Nei! Vi åpner B og tar ut nøkkelen. Med den kan vi åpne A.", why: "Om vi kan åpne B, kan vi naturligvis åpne A.", a: false, b: true, nokkel: "midt", pil: false, topp: "Om vi kan åpne B, kan vi åpne A" },
  { banner: "Nøkkelen åpner A", what: "Med nøkkelen fra B åpner vi A.", why: "B gir oss det vi trenger for å åpne A.", a: true, b: true, nokkel: "A", pil: false, topp: "" },
  { banner: "Vi har redusert «åpne A» til «åpne B»", what: "En algoritme for å åpne B gir en algoritme for å åpne A.", why: "Det er det en reduksjon betyr: A reduseres til B.", a: true, b: true, nokkel: null, pil: false, topp: "Åpne A ≤P åpne B" },
  { banner: "Da gir det ingen mening å si at A er vanskeligere enn B", what: "Vi har vist at A ikke kan være vanskeligere enn B.", why: "Retningen er alt: reduksjonen går fra A til B.", a: true, b: true, nokkel: null, pil: false, topp: "A er ikke vanskeligere enn B" },
];

function N13KisteFig({ st }) {
  const lys = "var(--surface)";
  const kiste = (x, navn, farge, aapen) => (
    <g>
      <rect x={x} y={100} width={110} height={60} rx={8} style={{ fill: lys, stroke: farge, strokeWidth: 2.5 }} />
      <rect data-role="lid" x={x} y={74} width={110} height={26} rx={8} transform={aapen ? `rotate(-22 ${x} 100)` : undefined} style={{ fill: lys, stroke: farge, strokeWidth: 2.5 }} />
      {!aapen && <rect x={x + 46} y={140} width={18} height={14} rx={3} style={{ fill: farge }} />}
      <text data-role="label" x={x + 55} y={186} textAnchor="middle" style={{ fill: farge, fontSize: 18, fontWeight: 800 }}>{navn}</text>
    </g>
  );
  const nokkel = (x, y) => (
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
        <text data-role="label" x="180" y="24" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 700 }}>{st.topp}</text>
        {kiste(20, "A", "var(--pink)", st.a)}
        {kiste(230, "B", "var(--amber)", st.b)}
        {st.pil && <line data-role="arrow" x1="226" y1="130" x2="138" y2="130" style={{ stroke: "var(--fg)", strokeWidth: 2, strokeDasharray: "6 4" }} markerEnd="url(#n13kp)" />}
        {pos && nokkel(pos[0], pos[1])}
      </svg>
    </figure>
  );
}

export function N13KisteSim() {
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Skattekistene: å åpne B gir nøkkelen til A</b>
      <div className="small muted">Analogien fra forelesningen: å åpne B gir nøkkelen til A, så A er ikke vanskeligere enn B.</div>
      <SimSteps steps={KISTE_STEG} render={st => <N13KisteFig st={st} />} />
    </section>
  );
}

// ====================================================================
// 2. Universalnøkkelen (lysark 120–125 og 156–165)
// ====================================================================
const UNIVERSAL_STEG = [
  { banner: "Vi har et univers av problemer", what: "Alle problemer i NP er bokser med lås. Vi kan ikke åpne dem alle hver for seg.", why: "Vi vil finne ett problem som er minst like vanskelig som alle de andre i NP.", s: 0 },
  { banner: "C er en universalnøkkel", what: "Nøkkelen i C åpner alle X i NP: X ≤P C for alle X. Vi kjenner C som et NP-komplett problem.", why: "Da er C minst like vanskelig som alt i NP.", s: 1 },
  { banner: "Finn en ny kandidat D", what: "Vi vil vise at D er NP-komplett. Vi finner en reduksjon C ≤P D.", why: "Vi reduserer fra det kjente problemet C til D, ikke omvendt.", s: 2 },
  { banner: "Å åpne D gir oss nøkkelen fra C", what: "Om vi kan åpne D, får vi nøkkelen fra C. Den åpner alle X.", why: "Så X ≤P C ≤P D for alle X i NP. Nøkkelen i D er da også universell.", s: 3 },
  { banner: "Nøkkelen i D er også universell", what: "Smitten går fra C til D. D er NP-hard.", why: "Hvis D også er i NP, er D NP-komplett.", s: 4 },
  { banner: "Derfor: reduser fra et NPC-problem til D", what: "For å vise at et problem er NP-komplett: vis at det er i NP, og reduser fra et kjent NPC-problem til det.", why: "Vi trenger ikke vise reduksjonen fra alle X i NP. Kjeden gjør det.", s: 5 },
];

function N13UniversalFig({ st }) {
  const s = st.s;
  const xs = [48, 92, 136, 180];
  const nokkel = (x, y) => (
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
        <text data-role="label" x="60" y="22" textAnchor="middle" style={{ fill: "var(--blue)", fontSize: 13, fontWeight: 800 }}>NP</text>
        {xs.map(y => (
          <g key={y}>
            <circle data-role="node" cx="40" cy={y} r="14" style={{ fill: "var(--surface)", stroke: "var(--blue)", strokeWidth: 2 }} />
            <text data-role="label" x="40" y={y + 4} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 700 }}>X</text>
            {s >= 1 && <line data-role="line" x1="56" y1={y} x2="150" y2="115" style={{ stroke: "var(--muted)", strokeWidth: 1.5, strokeDasharray: "5 4" }} markerEnd="url(#n13ua)" />}
          </g>
        ))}
        {s >= 1 && (
          <g>
            <rect x="150" y="85" width="80" height="60" rx="10" style={{ fill: "rgba(219,39,119,0.14)", stroke: "var(--pink)", strokeWidth: 2.5 }} />
            <text data-role="label" x="190" y="110" textAnchor="middle" style={{ fill: "var(--pink)", fontSize: 18, fontWeight: 800 }}>C</text>
            {nokkel(170, 132)}
            <text data-role="label" x="190" y="162" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>alle X ≤P C</text>
          </g>
        )}
        {s >= 2 && (
          <g>
            <line data-role="arrow" x1="230" y1="115" x2="268" y2="115" style={{ stroke: "var(--green)", strokeWidth: 3 }} markerEnd="url(#n13ug)" />
            <text data-role="label" x="250" y="72" textAnchor="middle" style={{ fill: "var(--green)", fontSize: 12, fontWeight: 800 }}>C ≤P D</text>
            <rect x="270" y="85" width="80" height="60" rx="10" style={{ fill: s >= 4 ? "rgba(217,119,6,0.22)" : "var(--surface)", stroke: "var(--amber)", strokeWidth: 2.5, strokeDasharray: s >= 4 ? "none" : "6 4" }} />
            <text data-role="label" x="310" y="110" textAnchor="middle" style={{ fill: "var(--amber)", fontSize: 18, fontWeight: 800 }}>D</text>
            {s >= 3 && s < 4 && nokkel(282, 132)}
            {s >= 3 && s < 4 && <text data-role="label" x="310" y="162" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>nøkkel fra C</text>}
            {s === 2 && <text data-role="label" x="310" y="162" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 11 }}>?</text>}
            {s >= 4 && <text data-role="label" x="310" y="162" textAnchor="middle" style={{ fill: "var(--amber)", fontSize: 12, fontWeight: 800 }}>NP-hard</text>}
          </g>
        )}
        {s >= 5 && <rect data-role="box" x="14" y="200" width="332" height="30" rx="10" style={{ fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 1.5 }} />}
        {s >= 5 && <text data-role="label" x="180" y="220" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12 }}>Vis D i NP, og reduser fra C til D</text>}
      </svg>
    </figure>
  );
}

export function N13UniversalSim() {
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Universalnøkkelen: én reduksjon smitter videre</b>
      <div className="small muted">Analogien fra forelesningen. Hver X er et problem i NP, og C er en universalnøkkel.</div>
      <SimSteps steps={UNIVERSAL_STEG} render={st => <N13UniversalFig st={st} />} />
    </section>
  );
}

// ====================================================================
// 3. Matching til hamiltonsykel (lysark 74–83). Forenklet gjengivelse av lysarkenes gadget.
// ====================================================================
// Kanter i den bipartitte grafen (venstre hjørne Li, høyre hjørne Rj), som på lysark 75.
const MATCH_KANTER = [[1, 1], [1, 2], [2, 1], [2, 2], [2, 3], [3, 2], [3, 6], [4, 3], [4, 4], [4, 5], [4, 6], [5, 5], [6, 1], [6, 5]];
// Den perfekte matchingen som vises på lysark 82: venstre hjørne -> høyre hjørne.
const MATCH_M = { 1: 2, 2: 3, 3: 6, 4: 4, 5: 5, 6: 1 };
const MATCH_FARGE = ["var(--amber)", "var(--orange)", "var(--red)", "var(--pink)", "var(--purple)", "var(--teal)"];

const MATCH_STEG = [
  { banner: "Vi ønsker oss en perfekt matching", what: "Hvert venstre hjørne skal paires med ett høyre hjørne. Kantene er de tillatte parene.", why: "Dette er MATCH-problemet. Vi viser at det kan reduseres til HAM-CYCLE.", lvl: 0 },
  { banner: "Hvert hjørne får sin egen rad", what: "Hvert hjørne får en kjede av små noder. Kjedene danner rader.", why: "Radene gjør at en hamiltonsykel må innom alle hjørnene.", lvl: 1 },
  { banner: "Kanter som forsvinner ut den ene siden, kommer inn på den andre", what: "De stiplede linjene er kantene som går ut til venstre og kommer inn til høyre.", why: "Slik lukkes ringen i den nye grafen. Reduksjonen er polynomisk.", lvl: 2 },
  { banner: "Hamiltonsykel her ⇔ perfekt matching opprinnelig", what: "Hamiltonsykelen går gjennom alle radene. Den hopper mellom venstre og høyre bare over matching-kanter (den tykke grå linjen).", why: "Derfor finnes en hamiltonsykel akkurat når det finnes en perfekt matching i grafen.", lvl: 3 },
  { banner: "Den perfekte matchingen farger de høyre hjørnene", what: "L1–R2, L2–R3, L3–R6, L4–R4, L5–R5 og L6–R1. Hvert høyre hjørne får fargen til venstre hjørne det er matchet med.", why: "Dermed er matchingen synlig i den opprinnelige grafen.", lvl: 4 },
  { banner: "MATCH er ikke vanskeligere enn HAM-CYCLE", what: "Vi har redusert fra MATCH til HAM-CYCLE i polynomisk tid.", why: "Dette er motsatt retning av reduksjonen vi så tidligere: her reduserer vi fra det enkle problemet til det vanskelige.", lvl: 5 },
];

function N13MatchFig({ st }) {
  const lvl = st.lvl;
  const yRad = i => 42 + (i - 1) * 38;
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
            <circle cx={XR} cy={yRad(i)} r={9} style={{ fill: lvl >= 4 ? MATCH_FARGE[Object.keys(MATCH_M).find(k => MATCH_M[k] === i) - 1] : "var(--surface)", stroke: "var(--muted)", strokeWidth: 2 }} />
          </g>
        ))}
      </svg>
    </figure>
  );
}

export function N13MatchSim() {
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Matching til hamiltonsykel</b>
      <div className="small muted">Forenklet gjengivelse av lysarkenes gadget. Farge på venstre hjørne går igjen på kantene, og høyre hjørne får fargen til matchingen.</div>
      <SimSteps steps={MATCH_STEG} render={st => <N13MatchFig st={st} />} />
    </section>
  );
}

// ====================================================================
// 4. Terskling og binærsøk (lysark 172–176)
// ====================================================================
// Eksempel: den korteste stien har vekt 7. Vi starter med p, som har vekt 20.
// lo og hi er verdiområdet etter hvert steg. k = ⌊(lo + hi)/2⌋. Ja: hi = k. Nei: lo = k + 1 (lysark 176).
const TERSK_STEG = [
  { banner: "Binærsøk på vekten", what: "Vi vet ikke hva den korteste stien er. Vi vet at en sti med vekt 20 finnes, så svaret er mellom 0 og 20.", why: "Hvert ja/nei-spørsmål halverer verdiområdet. Derfor trenger vi bare lg av verdiområdet antall spørsmål.", lo: 0, hi: 20, k: null, svar: "", res: "Vi starter med en sti med vekt 20" },
  { banner: "k = 10: finnes det en sti med vekt ≤ 10?", what: "Ja. Den korteste stien har vekt høyst 10.", why: "Ja-svar: øvre grense flyttes ned til k.", lo: 0, hi: 10, k: 10, svar: "ja", res: "Ja: hi = k = 10" },
  { banner: "k = 5: finnes det en sti med vekt ≤ 5?", what: "Nei. Da er den korteste stien større enn 5.", why: "Nei-svar: nedre grense flyttes opp til k + 1.", lo: 6, hi: 10, k: 5, svar: "nei", res: "Nei: lo = k + 1 = 6" },
  { banner: "k = 8: finnes det en sti med vekt ≤ 8?", what: "Ja. Intervallet blir [6, 8].", why: "Vi fortsetter å halvere.", lo: 6, hi: 8, k: 8, svar: "ja", res: "Ja: hi = k = 8" },
  { banner: "k = 7: finnes det en sti med vekt ≤ 7?", what: "Ja. Intervallet blir [6, 7].", why: "Nå er intervallet smalt nok til at neste spørsmål avgjør svaret.", lo: 6, hi: 7, k: 7, svar: "ja", res: "Ja: hi = k = 7" },
  { banner: "k = 6: finnes det en sti med vekt ≤ 6?", what: "Nei. Da er lo = 7.", why: "Nå er lo = hi, og løkken stopper.", lo: 7, hi: 7, k: 6, svar: "nei", res: "Nei: lo = k + 1 = 7" },
  { banner: "Svaret er 7", what: "Den korteste stien har vekt 7. Binærsøk brukte 5 spørsmål. Lineært søk (lysark 174) prøver k = 0, 1, 2, … til 7, altså 8 spørsmål.", why: "Med binærsøk vokser antall spørsmål med lg av verdiområdet, og det fungerer også for store verdier (lysark 175).", lo: 7, hi: 7, k: null, svar: "", res: "lo = hi = 7: korteste vekt er 7" },
];

function N13TersklingFig({ st }) {
  const X = v => 30 + v * 15;
  const yAks = 118;
  const farge = st.svar === "ja" ? "var(--green)" : st.svar === "nei" ? "var(--red)" : "var(--fg)";
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 200" width="100%" style={{ display: "block", maxWidth: 600, margin: "0 auto" }} role="img" aria-label="Binærsøk på verdiområdet 0 til 20. Den korteste stien har vekt 7.">
        <text data-role="label" x="180" y="26" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 700 }}>{"lo = " + st.lo + ",  hi = " + st.hi}</text>
        {st.k !== null && <text data-role="label" x={X(st.k)} y="56" textAnchor="middle" style={{ fill: "var(--amber)", fontSize: 14, fontWeight: 800 }}>{"k = " + st.k}</text>}
        {st.k !== null && <line data-role="line" x1={X(st.k)} y1="64" x2={X(st.k)} y2={yAks} style={{ stroke: "var(--amber)", strokeWidth: 2, strokeDasharray: "5 4" }} />}
        <line data-role="line" x1="30" y1={yAks} x2="330" y2={yAks} style={{ stroke: "var(--muted)", strokeWidth: 1.5 }} />
        <rect data-role="band" x={X(st.lo)} y={yAks - 10} width={X(st.hi) - X(st.lo)} height="20" rx="6" style={{ fill: "var(--blue)", opacity: 0.3 }} />
        {st.lo === 7 && st.hi === 7 && <circle cx={X(7)} cy={yAks} r={6} style={{ fill: "var(--green)" }} />}
        {[0, 5, 10, 15, 20].map(v => (
          <text key={v} data-role="label" x={X(v)} y="142" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>{v}</text>
        ))}
        <text data-role="label" x="180" y="178" textAnchor="middle" style={{ fill: farge, fontSize: 14, fontWeight: 700 }}>{st.res}</text>
      </svg>
    </figure>
  );
}

export function N13TersklingSim() {
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 16 }}>Optimering vha. terskling: binærsøk</b>
      <div className="small muted">Eksempel: den korteste stien har vekt 7. Hvert ja/nei-spørsmål gjelder terskelen k.</div>
      <SimSteps steps={TERSK_STEG} render={st => <N13TersklingFig st={st} />} />
    </section>
  );
}
