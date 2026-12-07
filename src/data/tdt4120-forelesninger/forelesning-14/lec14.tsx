// @ts-nocheck: Fjernes når modulen er typesatt.
// ---------- Forelesning 14: NP-komplette problemer (ordinært eksamenspensum) ----------
// Pensum: CLRS kap. 34.4 og 34.5, og læringsmål N1–N6 i pensumheftet 2026 (side 16).
// Kilde: forelesningens lysark (153 sider). Figurene for 3-CNF-SAT → CLIQUE (lysark 70), SAT (lysark 30)
// og SUBSET-SUM-tabellen (lysark 137–148) er gjengitt etter lysarkene. Reduksjonene er kontrollert mot lysarkene.
// Pensumet gir ingen pseudokode for NP-komplette problemer, så det finnes ingen pseudokode her.
// Grafen i HAM-CYCLE-eksemplene er lysark 83/127-grafen med 6 noder (ikke grafen fra forelesning 13).
import * as React from "react";
import { SRC_23A, SRC_23D, SRC_25A, SRC_26A } from "../eksamen/lec1-eksamenskort";
import { ExamSection, rt } from "../shared/felles-komponenter";
import { N13CookFig } from "../forelesning-13/lec13-figurer";
import { ReservertHoyde } from "../shared/felles-stabil-hoyde";
import { ROLLE13, pageCol, JaNei13 } from "../forelesning-13/lec13-farger";
import { GUL_BOKS } from "../shared/felles-gul-boks";
import { useSteps } from "../shared/felles-algoritmefigurer";

// Kilde for 2016 des. (oppgave 20 er bekreftet ved å rendere oppgavesiden, side 7 av 8.)
const SRC_16D = { oppg: "2016.des.tdt4120.oppg.no.pdf", losn: "2016.des.tdt4120.losn.no.pdf" };
// Kilde for 2019 nov. (oppgave 17 er bekreftet ved å rendere oppgavesiden, side 3 av 8.)
const SRC_19N = { oppg: "2019.nov.tdt4120.oppg.no.pdf", losn: "2019.nov.tdt4120.losn.no.pdf" };

// Fargene i forelesningen. Ikke blå og turkis i samme figur.
// Rosa: NP-komplette problemer. Oransje: NP-harde problemer som ikke er vist NP-komplette.
// Grønn: valgt, gyldig eller sertifikat. Rød: ugyldig eller forkastet. Brun: reduksjonen (pilene).
const NODE = { ok: "#15803d", bad: "#b91c1c", npc: "#be185d", slate: "#475569", amber: "#b45309" };
const K = {
  npc: "#be185d", nph: "#c2410c", ok: "var(--green)", bad: "var(--red)",
  red: "var(--amber)", line: "var(--line)", fg: "var(--fg)", muted: "var(--muted)", surface: "var(--surface)"
};

// Eksamenskort for forelesning 14. Oppgavetekst og fasit er fra løsningsforslagene. Svaralternativene er laget for kortet.
export const EXAM_CARDS_PART_12 = [
  {
    id: "e19n-17", lecture: 14, theme: 7, year: 2019, term: "november 2019", oppg: 17,
    title: "Gløgsund: minimalt spenntre med vekt ≤ k via TSP", source: SRC_19N,
    text: [
      "Din venn Gløgsund vil vite om en graf har et minimalt spenntre med vekt mindre eller lik k, og mener hun har klart å redusere problemet i polynomisk tid til handelsreiseproblemet (TSP). Din andre venn Klokland klarer ikke helt å følge beviset hennes, men mener det umulig kan stemme. Tror du det er mulig? Forklar kort."
    ],
    note: "Svaralternativene er laget for kortet. Fasit er fra løsningsforslaget: det er mulig, og poenget er retningen i reduksjonen.",
    ownOptions: true,
    options: [
      { t: "Ja, det er mulig. Spenntreproblemet er i NP, og TSP er NP-komplett, så alt i NP kan reduseres til TSP. Det sier ingenting om at spenntreproblemet er vanskelig.", ok: true },
      { t: "Nei, det er umulig. Hvis spenntreproblemet kan reduseres til TSP, blir det NP-komplett, og da er P = NP.", ok: false },
      { t: "Ja, og det viser at spenntreproblemet er NP-komplett, siden det reduseres til et NP-komplett problem.", ok: false },
      { t: "Nei, fordi spenntreproblemet kan løses i polynomisk tid, og en reduksjon til TSP ville være umulig.", ok: false }
    ],
    steps: [
      "Spenntreproblemet med vekt ≤ k er i NP: et spenntre er et sertifikat, og vekten sjekkes i polynomisk tid.",
      "TSP er NP-komplett, så alt i NP kan reduseres til TSP. Det gjelder også dette problemet.",
      "Dermed er det mulig å redusere, og Gløgsund har rett i at reduksjonen finnes. Klokland tar feil i at det er umulig.",
      "Men reduksjonen viser ikke at spenntreproblemet er vanskelig. Den går i feil retning for å vise NP-kompletthet: vi må redusere fra det kjente NP-komplette problemet, ikke til TSP. Spenntreproblemet er løst i polynomisk tid, så det er ikke NP-komplett med mindre P = NP."
    ],
    thinking: ["Hvilken retning sier reduksjonen noe om, og hva gjør det med hardheten til det nye problemet?"],
    traps: [
      { t: "Reduksjon til TSP gir NP-komplett", why: "Feil retning. For å vise NP-kompletthet må vi redusere fra et kjent NP-komplett problem til vårt problem." },
      { t: "Umulig", why: "Det er mulig, fordi alt i NP reduserer til et NP-komplett problem." }
    ],
    answer: "[[green:Ja, det er mulig.]] Alt i NP reduserer til TSP, så reduksjonen finnes. Men den viser ikke at spenntreproblemet er vanskelig."
  },
  {
    id: "e23d-9a", lecture: 14, theme: 8, year: 2023, term: "12. desember 2023", oppg: 9,
    title: "Spilleliste: vis at problemet er vanskelig", source: SRC_23D,
    text: [
      "Du skal lage en spilleliste som er nøyaktig t sekunder lang. Du har n sanger å velge mellom. Du kan anta at alle sangene varer et helt antall sekunder.",
      "Hvordan kan du vise at dette er et vanskelig problem? (Oppgave a.)"
    ],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen. Fasit er fra løsningsforslaget: reduksjon fra SUBSET-SUM, der heltallene blir sekunder.",
    ownOptions: true,
    options: [
      { t: "Reduser fra SUBSET-SUM: sangenes lengder er tallene, og t er målsummen. Det finnes en spilleliste hvis og bare hvis det finnes en delmengde med sum t.", ok: true },
      { t: "Reduser spillelisteproblemet til SUBSET-SUM. Da vet vi at det er NP-komplett.", ok: false },
      { t: "Det er lett, fordi vi kan prøve alle sangene i polynomisk tid.", ok: false },
      { t: "Det er lett, fordi grådig velger den lengste sangen som ikke overskrider t.", ok: false }
    ],
    steps: [
      "Vi kjenner SUBSET-SUM som NP-komplett. Spørsmålet er om vi kan bruke det som kjent vanskelig problem.",
      "Sett lengdene $\\ell_i = a_i$ og $t = t$. En spilleliste med lengde nøyaktig $t$ er akkurat en delmengde med sum $t$.",
      "Reduksjonen er polynomisk, siden vi bare bruker tallene som de er. Derfor er spillelisteproblemet NP-hardt.",
      "Riktig retning: vi reduserer fra SUBSET-SUM til spillelisteproblemet. Retningen gjør at beviset holder."
    ],
    thinking: ["Hvilket kjent problem har samme struktur som spillelisten?"],
    traps: [
      { t: "Reduser til SUBSET-SUM", why: "Det er feil retning. Vi må redusere fra det kjente vanskelige problemet til vårt problem." },
      { t: "Grådig", why: "Grådig fungerer ikke for delsumproblemet, og det viser ikke vanskelighet." }
    ],
    answer: "[[green:Reduser fra SUBSET-SUM: lengdene blir tallene, og t blir målsummen. Dermed er spillelisteproblemet NP-hardt.]]"
  },
  {
    id: "e23a-8", lecture: 14, theme: 6, year: 2023, term: "10. august 2023", oppg: 8,
    title: "Lurvik og Smartnes om togruten", source: SRC_23A,
    text: [
      "Lurvik og Smartnes skal på togferie. Det går direktetog mellom mange av byene de skal besøke, og Lurvik vil finne en rute som går innom hver by nøyaktig én gang, om mulig. Smartnes mener det er urealistisk. Hva mener du?"
    ],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Det er realistisk, fordi en grådig rute alltid finner en slik rute.", ok: false },
      { t: "Det er urealistisk. Å finne en slik rute er HAM-CYCLE, som er NP-komplett. Vi kjenner ingen polynomisk algoritme, og en slik ville gitt P = NP.", ok: true },
      { t: "Det er urealistisk, fordi grafen alltid er for stor til at Dijkstra kan kjøres.", ok: false },
      { t: "Det er realistisk, siden problemet kan løses med en enkel DFS.", ok: false }
    ],
    steps: [
      "Ruten som besøker hver by nøyaktig én gang, og kommer tilbake, er en Hamilton-sykel. Problemet heter HAM-CYCLE.",
      "HAM-CYCLE er NP-komplett. Det finnes ingen kjent polynomisk algoritme for det.",
      "En polynomisk algoritme for HAM-CYCLE ville gitt polynomisk algoritme for alle problemer i NP, altså P = NP. Det er ikke bevist, men mange tror det ikke stemmer.",
      "Derfor er Smartnes mest rett. Svaret må nevne HAM-CYCLE eller NP-kompletthet for full uttelling."
    ],
    thinking: ["Hvilket problem beskriver ruten? Er det en sti eller en sykel?"],
    traps: [
      { t: "Grådig", why: "En grådig regel finner ikke alltid en hamiltonsykel. Det finnes ikke en enkel grådig regel som alltid virker." },
      { t: "DFS", why: "DFS finner en traversering, ikke en rute som besøker hver node nøyaktig én gang og lukker sykelen." }
    ],
    answer: "[[green:Smartnes har rett. Å avgjøre om det finnes en Hamilton-sykel er NP-komplett, så vi kjenner ingen effektiv algoritme.]]"
  },
  {
    id: "e23a-20", lecture: 14, theme: 5, year: 2023, term: "10. august 2023", oppg: 20,
    title: "Minst nodedekke med en beslutningsprosedyre", source: SRC_23A,
    text: [
      "Anta at du har en prosedyre A som avgjør beslutningsproblemet VERTEX-COVER i konstant tid. Beskriv hvordan du kan bruke A til å finne et minst mulig nodedekke. Du skal finne selve nodedekket, ikke bare størrelsen."
    ],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Finn størrelsen k med binærsøk på 1 … |V|. Fjern så en node v og spør A om resten har et nodedekke med k − 1 noder. Hvis ja, tas v med i løsningen. Hvis nei, forkastes v. Gjenta.", ok: true },
      { t: "Sjekk alle nodene én gang. Hvis en node dekker flere kanter enn en annen, ta den med.", ok: false },
      { t: "Kjør A på hele grafen med k = 1, 2, 3, … og ta med alle nodene som A sier ja til.", ok: false },
      { t: "Finn en maksimal klikk i komplementgrafen. Da er komplementet av klikken et minst mulig nodedekke.", ok: false }
    ],
    steps: [
      "A svarer bare ja eller nei. Først må vi finne den minste størrelsen k. Binærsøk på 1 … |V| gjør det med få kall til A.",
      "Fjern en node v og de tilstøtende kantene. Spør A om resten har et nodedekke med k − 1 noder.",
      "Hvis ja, tas v med i løsningen, og vi fortsetter med resten av grafen og k − 1. Hvis nei, forkastes v, og den blir liggende i grafen.",
      "Når alle nodene er sjekket, er mengden av de tatt med noder et minst mulig nodedekke."
    ],
    thinking: ["Hva spør vi A om etter at vi har fjernet v?"],
    traps: [
      { t: "Grådig dekning", why: "Noden som dekker flest kanter, gir ikke alltid et minst mulig dekke. Vi må få ja/nei fra A." },
      { t: "Alle k", why: "Å kjøre A med alle k gir bare størrelsen, ikke et dekke." }
    ],
    answer: "[[green:Binærsøk på størrelsen k. For hver node v: fjern v og spør om resten har et dekke med k − 1 noder. Ja: ta v med i løsningen. Nei: forkast v.]]"
  },
  {
    id: "e16d-20", lecture: 14, theme: 5, year: 2016, term: "17. desember 2016", oppg: 20,
    title: "Dominerende mengde: reduser fra VERTEX-COVER", source: SRC_16D,
    text: [
      "En dominerende mengde (dominating set) i en urettet graf er en delmengde av nodene som tilsammen er naboer med alle de andre nodene. Problemet DOMINATING-SET = {⟨G, k⟩ : grafen G har en dominerende mengde med k noder}.",
      "Anta at du allerede vet at VERTEX-COVER er NP-komplett. Bruk denne kunnskapen til å vise at DOMINATING-SET er NP-komplett. For full uttelling må alle delene av et NP-kompletthetsbevis være med.",
      "Hint: Anta at noden w bare har u og v som naboer, og at u og v er naboer med hverandre, som i figur 6. Hvis w er med i løsningen, kan vi bytte den ut med u eller v."
    ],
    figure: <N14DomFig />,
    note: "Svaralternativene er laget for kortet. Fasit er fra løsningsforslaget: én ny node w per kant (u, v), koblet til u og v.",
    ownOptions: true,
    options: [
      { t: "DOMINATING-SET er i NP fordi den dominerende mengden er et sertifikat. Reduser fra VERTEX-COVER: for hver kant (u, v) legg til en ny node w med kanter til u og v. Vis begge veier.", ok: true },
      { t: "Reduser fra DOMINATING-SET til VERTEX-COVER, fordi DOMINATING-SET er det vanskeligste av de to.", ok: false },
      { t: "Ingen reduksjon trengs: en dominerende mengde er et nodedekke, så DOMINATING-SET er NP-komplett med en gang.", ok: false },
      { t: "Legg til en ny node for hver node i G, og koble den til alle naboene sine.", ok: false }
    ],
    steps: [
      "Sertifikat: den dominerende mengden. Vi sjekker at hver node utenfor mengden har en nabo i mengden. Det tar polynomisk tid, så DOMINATING-SET er i NP.",
      "Reduksjon fra VERTEX-COVER: for hver kant (u, v) i G legger vi til en ny node w med kanter til u og v. Den nye grafen kaller vi G′.",
      "Ja → ja: et nodedekke C med k noder i G er en dominerende mengde i G′. Hver node utenfor C har en nabo i C, og hver ny node w har u eller v i C.",
      "Ja ← ja: en dominerende mengde D med k noder i G′. Bytt hver w i D med u eller v. Da er mengden fortsatt dominerende, og den inneholder bare noder fra G. Hver ny node w må være dominert, så hver kant (u, v) har u eller v i D. Dermed er D et nodedekke med k noder.",
      "Det er én ny node per kant, så reduksjonen er polynomisk. Derfor er DOMINATING-SET NP-hardt, og med sertifikatet NP-komplett."
    ],
    thinking: ["Hvilke noder kan dominere w? Og hva skjer hvis vi bytter w med u?"],
    traps: [
      { t: "Reduksjon fra DOMINATING-SET", why: "Da viser vi feil retning. Vi må redusere fra det kjente problemet, VERTEX-COVER, til DOMINATING-SET." },
      { t: "Én ny node per node", why: "Det gir ikke riktig svar. Det er en ny node per kant, slik at hver kant må dekkes." }
    ],
    answer: "[[green:Reduser fra VERTEX-COVER: én ny node w per kant (u, v), koblet til u og v. Bytt ut w med u eller v. Dermed er DOMINATING-SET NP-komplett.]]"
  },
  {
    id: "e23a-18", lecture: 14, theme: 1, year: 2023, term: "10. august 2023", oppg: 18,
    title: "Hva er input til kretsen i Cook-Levin?", source: SRC_23A,
    text: [
      "I beviset for at CIRCUIT-SAT er NP-komplett konstrueres en logisk krets som simulerer en datamaskin som utfører en verifikasjonsalgoritme. Hva er input for denne kretsen? Her trenger du ikke beskrive konstante «inputs», bare dem man står fritt til å sette til 0 eller 1 for å løse oppfyllbarhetsproblemet. Du kan svare svært kort."
    ],
    note: "Svaralternativene er laget for kortet. Fasit er fra løsningsforslaget: sertifikatet.",
    ownOptions: true,
    options: [
      { t: "Sertifikatet y, altså den delen av inputen som vi står fritt til å velge. Instansen x er innbakt i kretsen som konstanter.", ok: true },
      { t: "Den konkrete instansen x, fordi kretsen skal sjekke x.", ok: false },
      { t: "Både x og y, og selve verifikasjonsalgoritmen A.", ok: false },
      { t: "Tilstanden til en Turing-maskin etter hvert steg.", ok: false }
    ],
    steps: [
      "Kretsen simulerer verifikasjonsalgoritmen A(x, y). Instansen x er kjent, så den blir innbakt i kretsen som konstanter.",
      "Det vi ikke vet, er sertifikatet y. Det er den delen vi kan sette fritt til 0 eller 1.",
      "Spørsmålet er om det finnes en y der kretsen gir 1 ut, altså A(x, y) = 1. Derfor er input til kretsen y."
    ],
    thinking: ["Hva er kjent, og hva er ukjent, når vi lager kretsen?"],
    traps: [
      { t: "Hele x", why: "x er kjent og skal ikke velges. Den er med i kretsen, men den er ikke fri input." }
    ],
    answer: "[[green:Sertifikatet y.]] x er innbakt i kretsen, og y er den frie inngangen."
  },
  {
    id: "e25a-7", lecture: 14, theme: 7, year: 2025, term: "5. august 2025", oppg: 7,
    title: "Euklidsk TSP der noder kan besøkes flere ganger", source: SRC_25A,
    text: [
      "Gløgsund spiller et spill der hun skal utforske et sett med landsbyer. Hun mener det er omtrent som handelsreiseproblemet (TSP), men det er to forskjeller: 1. nodene er punkter i planet, og kostnaden er avstanden i rett linje. 2. Hun kan besøke en node flere ganger. Klokland opplyser at euklidsk TSP fortsatt er NP-hardt.",
      "Hjelp Gløgsund, ved å enten finne en effektiv algoritme for problemet, eller ved å bruke en reduksjon til å vise at det er NP-hardt. Forklar svaret ditt. (Oppgave 8, der spillet også har teleportasjon, er ikke tatt med her.)"
    ],
    note: "Svaralternativene er laget for kortet. Fasit er fra løsningsforslaget: euklidsk TSP er NP-hardt, og det å besøke noder flere ganger endrer ikke svaret.",
    ownOptions: true,
    options: [
      { t: "Det er NP-hardt. Å besøke noder flere ganger lønner seg aldri, fordi trekantulikheten gjør at direkte veier ikke er lengre enn omveier. Reduksjonen fra euklidsk TSP bruker de samme punktene og avstandene.", ok: true },
      { t: "Det er polynomisk, fordi euklidsk TSP er et spesialtilfelle med en enkel grådig løsning.", ok: false },
      { t: "Det er NP-hardt bare fordi vi tillater at noder besøkes flere ganger. Uten det er det polynomisk.", ok: false },
      { t: "Vi vet ikke, fordi problemet ikke er i NP, så vi kan ikke si noe om vanskeligheten.", ok: false }
    ],
    steps: [
      "Spesialtilfellet der nodene er punkter i planet, er fortsatt NP-hardt. Oppgaven sier det selv.",
      "Det andre punktet: å besøke noder flere ganger hjelper ikke, fordi avstandene oppfyller trekantulikheten, c(u, v) ≤ c(u, x) + c(x, v).",
      "Det gir: en rundtur som besøker noder flere ganger, kan forkortes til en rundtur som besøker hver node én gang, uten at kostnaden øker.",
      "Reduksjonen fra TSP er derfor triviell: samme instans og samme k. Det endrer ikke svaret, så problemet er NP-hardt."
    ],
    thinking: ["Hva må være sant om avstandene, for at en omvei aldri er kortere enn en direkte vei?"],
    traps: [
      { t: "Polynomisk pga. planargeometri", why: "Punkter i planet gjør ikke TSP lett. Euklidsk TSP er fortsatt NP-hardt." },
      { t: "Ingen reduksjon", why: "Vi må vise NP-hardhet med en reduksjon eller en algoritme. Her er reduksjonen triviell, men den må argumenteres for." }
    ],
    answer: "[[green:Det er NP-hardt.]] Trekantulikheten gjør at det aldri lønner seg å besøke en node to ganger, så reduksjonen fra TSP er triviell."
  }
];

// ---------- Hjelpere og figurer ----------

// Tabell for NP-problemene.
export function N14Table({ head, rows }) {
  return (
    <div className="n14" style={{ margin: "8px 0", overflowX: "auto" }}>
      <table className="tab" style={{ display: "table", width: "100%" }}>
        <thead><tr>{head.map((h, i) => <th key={i}>{rt(h)}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ whiteSpace: "normal", wordBreak: "break-word", fontSize: 13, padding: "4px 6px" }}>{rt(c)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

// Den faste reduksjonsoppskriften: de sju stegene som alle reduksjonene i forelesningen følger.
export function N14Red({ navn, rows }) {
  const labels = ["Start", "Instans vi starter med", "Konstruksjon", "Ny instans", "Ja ⇔ ja", "Polynomisk tid", "Konklusjon"];
  return (
    <div className="rule" style={{ margin: "10px 0" }}>
      <b>{navn}</b>
      <ol className="plain" style={{ margin: "6px 0 0", paddingLeft: 0, listStyle: "none" }}>
        {rows.map((r, i) => (
          <li key={i} style={{ margin: "4px 0" }}><b>{(i + 1) + ". " + labels[i] + ":"}</b> {rt(r)}</li>
        ))}
      </ol>
    </div>
  );
}

// Graf med faste posisjoner. hi: node → farge. he: kant "a|b" → farge. lab: node → tekst. ew: "dash" gir stiplet kant.
export function N14Graph({ nodes, edges, hi, he, lab, w, h, ew, sw }) {
  const H = hi || {}, E = he || {}, L = lab || {};
  const key = (a, b) => (a < b ? a + "|" + b : b + "|" + a);
  return (
    <svg viewBox={"0 0 " + (w || 360) + " " + (h || 240)} width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Graf">
      {edges.map((e, i) => {
        const p = nodes[e[0]], q = nodes[e[1]];
        const c = E[key(e[0], e[1])];
        return <line key={"e" + i} x1={N14Kant(p, q, 17).x1} y1={N14Kant(p, q, 17).y1} x2={N14Kant(p, q, 17).x2} y2={N14Kant(p, q, 17).y2} stroke={c || "var(--line)"} strokeWidth={c ? 4 : 2} strokeDasharray={ew && ew[i] === "dash" ? "5 4" : undefined} />;
      })}
      {Object.keys(nodes).map(id => {
        const p = nodes[id];
        const c = H[id];
        return (
          <g key={"n" + id}>
            <circle cx={p[0]} cy={p[1]} r="17" style={{ fill: c || "var(--surface)", stroke: c || "var(--fg)", strokeWidth: 2 }} />
            <text x={p[0]} y={p[1] + 5} textAnchor="middle" style={{ fill: c ? "#ffffff" : "var(--fg)", fontSize: 13, fontWeight: 800 }}>{L[id] !== undefined ? L[id] : id}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Roller og fargene i forelesning 14 ----------
// Samme palett som forelesning 13 (ROLLE13, lec13-farger.tsx), og samme betydning overalt:
//   A: kjent NP-komplett problem, startinstansen vi reduserer fra (rosa).
//   B: nytt problem, målinstansen vi bygger (gul-brun).
//   i: variabler og literaler (blå). m3: hjelpevariabler og syntaksnoder (fiolett). p: slakk og hjelpetall (oransje).
//   k: ledd (fuchsia). ok: valgt, sann, gyldig, ja og ferdig (grønn). bad: falsk, nei og ugyldig (rød). dim: ikke med (grå).
// SOLID er de faste fargene for fylte figurer med hvit tekst. De er like i lys og mørk modus.
const SOLID = { ok: "#15803d", bad: "#b91c1c", A: "#be185d", B: "#a16207", i: "#1d4ed8", m3: "#7c3aed", p: "#c2410c", k: "#a21caf", dim: "#64748b" };
const GRA = "#64748b";

// Simuleringsoppsettet fra forelesning 13 (Sim13): figur til venstre, og knapper, ja/nei og gul boks til høyre.
// Hvert steg har eq (beregning eller påstand), txt (hva som skjer og hvorfor) og valgfritt q/cond (ja eller nei), final (Ferdig!).
// ROLLE14 er forelesning 13-paletten, pluss f for reduksjonsfunksjonen (samme farge som pilene i figuren).
const ROLLE14 = { ...ROLLE13, f: { c: "#b45309", bg: "#fff1c7", dark: "#fbbf24" } };

// Variabler i formler får rollefarge fra samme regler som figuren. Hver regel er [regulært uttrykk, rolle].
// Fargen i den gule boksen er den lyse varianten (c), som i forelesning 13. Figuren bruker den mørke i mørk modus.
function paint14(str, rules) {
  if (typeof str !== "string") return str;
  const re = new RegExp(rules.map(([r]) => "(" + r.source + ")").join("|"), "g");
  return str.replace(/\$([^$]+)\$/g, (m, math) => "$" + math.replace(re, (tok, ...g) => {
    const k = g.slice(0, rules.length).findIndex(x => x !== undefined);
    return "\\textcolor{" + ROLLE14[rules[k][1]].c + "}{" + tok + "}";
  }) + "$");
}

// Tekst i den gule boksen: [[rolle:tekst]] er rollefarget tekst, og matematikk går gjennom rt.
function rich14(text) {
  if (typeof text !== "string") return text;
  return text.split(/(\[\[[a-zA-Z0-9]+:[^\]]+\]\])/).map((p, i) => {
    const m = p.match(/^\[\[([a-zA-Z0-9]+):([^\]]+)\]\]$/);
    if (m && ROLLE14[m[1]]) return <span key={i} style={{ color: ROLLE14[m[1]].c, fontWeight: 800 }}>{rt(m[2])}</span>;
    return <React.Fragment key={i}>{rt(p)}</React.Fragment>;
  });
}

// Den gule forklaringsboksen, som YellowBox13 i forelesning 13, men med rollefargene fra ROLLE14.
function YellowBox14({ eq, txt, final = false, minH = 110 }) {
  return (
    <div aria-live="polite" style={{ marginTop: 8, padding: "8px 12px", borderRadius: 12, ...GUL_BOKS, minHeight: minH, boxSizing: "border-box" }}>
      {eq && (
        <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.4 }}>
          {final && <span style={{ color: ROLLE14.ok.c, fontWeight: 900, marginRight: 8 }}>✓ Ferdig!</span>}
          {rich14(final ? String(eq).replace(/^Ferdig!\s*/, "") : eq)}
        </div>
      )}
      {txt && <div style={{ fontSize: 15, marginTop: 4, lineHeight: 1.45 }}>{rich14(txt)}</div>}
    </div>
  );
}

// Simuleringsoppsettet fra forelesning 13 (Sim13): figur til venstre, og knapper, ja/nei og gul boks til høyre.
// rules er fargeregler for variablene i figuren, og de samme reglene gjelder for formler og tekst i den gule boksen.
function N14Sim({ title, steps, fig, minExpl, rules }) {
  const steg = React.useMemo(() => steps.map((x, n) => ({ ...x, n, eq: paint14(x.eq, x.eqRules || rules), txt: paint14(x.txt, rules) })), [steps, rules]);
  const S = useSteps(steg.length);
  const cur = Math.min(S.i, steg.length - 1);
  const st = steg[cur];
  const btn = { minHeight: 30, padding: "4px 9px", fontSize: 14 };
  return (
    <section data-sim="1" style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 8, margin: "12px 0" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" }}>
        <b style={{ fontSize: 16 }}>{title}</b>
        <span className="counter">Steg {cur + 1}/{steg.length}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "stretch", marginTop: 6 }}>
        <div style={{ flex: "1 1 360px", minWidth: 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "8px 0" }}>
          <div style={{ width: "100%" }}>{fig(st.n)}</div>
        </div>
        <div style={{ flex: "0 1 340px", minWidth: "min(100%, 280px)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            <button onClick={S.reset} style={btn}>⏮ Start på nytt</button>
            <button onClick={S.prev} disabled={cur === 0} style={btn}>◀ Forrige</button>
            <button onClick={() => S.setPlay(!S.play)} style={btn}>{S.play ? "⏸ Pause" : "▶ Spill av"}</button>
            <button onClick={S.next} disabled={cur >= steg.length - 1} style={btn}>Neste steg ▶</button>
            <button onClick={S.end} style={btn}>⏭ Siste</button>
          </div>
          <ReservertHoyde steg={steg} st={st} vis={s => (
            <div>
              {s.q && s.cond && <JaNei13 q={s.q} ans={s.cond} />}
              <YellowBox14 eq={s.eq} txt={s.txt} final={!!s.final} minH={minExpl || 120} />
            </div>
          )} />
        </div>
      </div>
    </section>
  );
}

// Fargeregler per simulering. Samme rolle som i figuren (se kommentarene ved figurene).
const R14_CIRC = [[/x_\{?10\}?/, "B"], [/x_\{?[1-3]\}?/, "i"], [/x_\{?\d+\}?/, "m3"]];
const R14_SAT = [[/y_\{?\d\}?/, "m3"], [/x_\{?\d\}?/, "i"], [/(?<![A-Za-z\\])p(?![A-Za-z])/, "p"]];
const R14_CLIQUE = [[/x_\{?\d\}?/, "i"], [/(?<![A-Za-z\\])k(?![A-Za-z])/, "n"]];
// Valgte literaler i den siste formelen er grønne i figuren (tilstand), så de er grønne i formelen også.
const R14_LIT_OK = [[/\\neg x_\{?\d\}?|x_\{?\d\}?/, "ok"]];
const R14_VCHAM_OK = [[/(?<![A-Za-z\\])x(?![A-Za-z])/, "ok"], [/(?<![A-Za-z\\])k(?![A-Za-z])/, "n"]];
const R14_VC = [[/\\bar\{G\}/, "B"], [/\\\{3, 6\\\}/, "B"], [/\\\{1, 2, 4, 5\\\}/, "ok"], [/(?<![A-Za-z\\])G(?![A-Za-z])/, "A"], [/(?<![A-Za-z\\])k'/, "n"], [/(?<![A-Za-z\\])k(?![A-Za-z])/, "n"], [/(?<![A-Za-z\\])V(?![A-Za-z])/, "n"]];
const R14_VCHAM = [[/(?<![A-Za-z\\])(?:uv|xu|xv|xw)(?![A-Za-z])/, "B"], [/(?<![A-Za-z\\])[uvwx](?![A-Za-z])/, "A"], [/(?<![A-Za-z\\])k(?![A-Za-z])/, "n"]];
const R14_TSP = [[/(?<![A-Za-z\\])G(?![A-Za-z])/, "A"], [/(?<![A-Za-z\\])k(?![A-Za-z])/, "n"]];
const R14_SUBSET = [[/x_\{?(?:\d|i)\}?/, "i"], [/(?<![A-Za-z\\])t(?![A-Za-z])/, "n"]];
const R14_METODE = [[/L'/, "A"], [/(?<![A-Za-z\\])L(?![A-Za-z])/, "B"], [/(?<![A-Za-z\\])f(?![A-Za-z])/, "f"], [/(?<![A-Za-z\\])x(?![A-Za-z])/, "A"]];

// ---------- CIRCUIT-SAT og SAT ----------
// Kretsen fra lysark 33–40: innverdiene x1, x2, x3, portene x4 … x10, og utgangen x10.
// Hver port har lysarkets navn på signalet den lager. Figuren viser verdiene port for port.
export const N14_CIRC_STEPS = [
  { eq: "Kretsen: innverdier $x_1, x_2, x_3$ og utgang $x_{10}$", txt: "Hver port er en gate, og den har et navn: signalet den lager. Spørsmålet er om utgangen kan bli $1$." },
  { eq: "Innverdiene: $x_1 = 1$, $x_2 = 1$, $x_3 = 0$", txt: "Dette er sertifikatet vi prøver. Nå regner vi port for port, fra innverdiene mot utgangen." },
  { eq: "$x_4 = \\neg x_3 = \\neg 0 = 1$", txt: "NOT-porten snur verdien til $x_3$." },
  { eq: "$x_5 = x_1 \\vee x_2 = 1 \\vee 1 = 1$", txt: "OR-porten gir $1$ når minst én innverdi er $1$." },
  { eq: "$x_6 = \\neg x_4 = \\neg 1 = 0$", txt: "NOT-porten snur verdien til $x_4$." },
  { eq: "$x_7 = x_1 \\wedge x_2 \\wedge x_4 = 1 \\wedge 1 \\wedge 1 = 1$", txt: "AND-porten gir $1$ bare når alle innsignalene er $1$." },
  { eq: "$x_8 = x_5 \\vee x_6 = 1 \\vee 0 = 1$", txt: "Porten bruker to signaler som allerede er regnet ut." },
  { eq: "$x_9 = x_6 \\vee x_7 = 0 \\vee 1 = 1$", txt: "Samme signal, $x_6$, brukes igjen her, og det er helt i orden: vi bruker navnet, ikke en kopi av uttrykket." },
  { eq: "$x_{10} = x_7 \\wedge x_8 \\wedge x_9 = 1 \\wedge 1 \\wedge 1 = 1$", txt: "Utgangen er $1$. Innverdiene $x_1 = 1$, $x_2 = 1$, $x_3 = 0$ er derfor et sertifikat, og kretsen kan bli $1$.", final: true, q: "Kan utgangen [[B:$x_{10}$]] bli $1$?", cond: "Ja" }
];

// Verdiene i figuren. Innverdiene vises fra steg 1, og hver port vises når den er regnet ut.
const CIRC_VERDI = { x1: 1, x2: 1, x3: 0, x4: 1, x5: 1, x6: 0, x7: 1, x8: 1, x9: 1, x10: 1 };
const CIRC_STEG_PORT = { x4: 2, x5: 3, x6: 4, x7: 5, x8: 6, x9: 7, x10: 8 };
const CIRC_POS = { x1: [30, 50], x2: [30, 110], x3: [30, 170], x4: [120, 170], x5: [120, 40], x6: [210, 170], x7: [210, 110], x8: [300, 40], x9: [300, 150], x10: [390, 110] };
const CIRC_PORT = { x4: ["NOT", ["x3"]], x5: ["OR", ["x1", "x2"]], x6: ["NOT", ["x4"]], x7: ["AND", ["x1", "x2", "x4"]], x8: ["OR", ["x5", "x6"]], x9: ["OR", ["x6", "x7"]], x10: ["AND", ["x7", "x8", "x9"]] };

function N14CircuitFig({ step }) {
  const inn = ["x1", "x2", "x3"];
  const synlig = (n) => (inn.includes(n) ? step >= 1 : step >= CIRC_STEG_PORT[n]);
  const verdiFarge = (v) => (v === 1 ? SOLID.ok : SOLID.bad);
  const kanter = [];
  Object.keys(CIRC_PORT).forEach((navn) => {
    const [, kilder] = CIRC_PORT[navn];
    const [cx, cy] = CIRC_POS[navn];
    kilder.forEach((k, j) => {
      const [sx, sy] = CIRC_POS[k];
      const fra = inn.includes(k) ? [sx + 16, sy] : [sx + 31, sy];
      const dy = (j - (kilder.length - 1) / 2) * 9;
      const til = [cx - 31, cy + dy];
      kanter.push({ id: k + ">" + navn, fra, til, aktiv: synlig(navn) && synlig(k) });
    });
  });
  const utKant = { fra: [CIRC_POS.x10[0] + 31, CIRC_POS.x10[1]], til: [CIRC_POS.x10[0] + 70, CIRC_POS.x10[1]] };
  return (
    <svg viewBox="0 0 480 220" width="100%" style={{ display: "block", maxWidth: 420, margin: "0 auto" }} role="img" aria-label="Krets med innverdiene x1, x2, x3 og portene x4 til x10. Utgangen er x10.">
      {kanter.map(e => (
        <line key={e.id} x1={e.fra[0]} y1={e.fra[1]} x2={e.til[0]} y2={e.til[1]} data-role="line" style={{ stroke: e.aktiv ? SOLID.ok : GRA, strokeWidth: e.aktiv ? 3 : 2 }} />
      ))}
      <line x1={utKant.fra[0]} y1={utKant.fra[1]} x2={utKant.til[0]} y2={utKant.til[1]} data-role="line" style={{ stroke: step >= 8 ? SOLID.ok : GRA, strokeWidth: step >= 8 ? 4 : 2 }} />
      <text data-role="label" x={utKant.til[0] + 4} y={utKant.til[1] + 5} style={{ fill: pageCol("B"), fontSize: 13, fontWeight: 800 }}>y</text>
      {inn.map(n => {
        const [x, y] = CIRC_POS[n];
        const vis = step >= 1;
        return (
          <g key={n}>
            <circle cx={x} cy={y} r="16" style={{ fill: "var(--surface)", stroke: pageCol("i"), strokeWidth: 2.5 }} />
            <text data-role="label" x={x} y={y + 5} textAnchor="middle" style={{ fill: pageCol("i"), fontSize: 13, fontWeight: 800 }}>{n}</text>
            {vis && <text data-role="label" x={x} y={y - 22} textAnchor="middle" style={{ fill: verdiFarge(CIRC_VERDI[n]), fontSize: 13, fontWeight: 900 }}>{CIRC_VERDI[n]}</text>}
          </g>
        );
      })}
      {Object.keys(CIRC_PORT).map(n => {
        const [type] = CIRC_PORT[n];
        const [cx, cy] = CIRC_POS[n];
        const aktiv = step === CIRC_STEG_PORT[n];
        const vis = synlig(n);
        return (
          <g key={n}>
            <rect x={cx - 31} y={cy - 22} width="62" height="44" rx="8" style={{ fill: "var(--surface)", stroke: aktiv ? pageCol("B") : "var(--fg)", strokeWidth: aktiv ? 4 : 2 }} />
            <text data-role="label" x={cx} y={cy - 3} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 800 }}>{type} {n}</text>
            {vis && <text data-role="label" x={cx} y={cy + 14} textAnchor="middle" style={{ fill: verdiFarge(CIRC_VERDI[n]), fontSize: 13, fontWeight: 900 }}>= {CIRC_VERDI[n]}</text>}
          </g>
        );
      })}
      {step === 8 && <text data-role="label" x="240" y="212" textAnchor="middle" style={{ fill: SOLID.ok, fontSize: 14, fontWeight: 800 }}>x10 = 1: utgangen er 1</text>}
    </svg>
  );
}

export function N14CircuitStepper() {
  return <N14Sim title="CIRCUIT-SAT: kretsen fra lysark 33–40" rules={R14_CIRC} steps={N14_CIRC_STEPS} fig={i => <N14CircuitFig step={i} />} />;
}

// ---------- SAT og 3-CNF-SAT ----------
export function N14LogicFig() {
  const cell = { textAlign: "center", padding: "2px 8px", fontWeight: 700 };
  const cellV = (v) => ({ ...cell, color: v === 1 ? K.ok : K.bad });
  const rows = [[0, 0], [0, 1], [1, 0], [1, 1]];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center", margin: "6px 0" }}>
      <table className="tab" style={{ width: "auto", margin: 0 }}>
        <thead><tr><th>a</th><th>b</th><th>a ∧ b</th><th>a ∨ b</th></tr></thead>
        <tbody>{rows.map(([a, b], i) => (
          <tr key={i}>
            <td style={cell}>{a}</td><td style={cell}>{b}</td>
            <td style={cellV(a & b)}>{a & b}</td><td style={cellV(a | b)}>{a | b}</td>
          </tr>
        ))}</tbody>
      </table>
      <div className="small" style={{ alignSelf: "center" }}>{rt("NOT snur verdien: $\\neg 0 = 1$ og $\\neg 1 = 0$.")}</div>
    </div>
  );
}

// Syntakstreet for φ = ((x1 → x2) ∨ ¬((¬x1 ↔ x3) ∨ x4)) ∧ ¬x2 (lysark 30 og 47–60).
// Hver indre node får en variabel y1 … y6. Likhetene står i den gule boksen, én gruppe per steg.
const SAT_NODER = {
  y1: { x: 150, y: 28, op: "∧" }, y2: { x: 90, y: 88, op: "∨" }, y3: { x: 40, y: 148, op: "→" },
  y4: { x: 160, y: 148, op: "¬" }, y5: { x: 160, y: 208, op: "∨" }, y6: { x: 110, y: 268, op: "↔" }
};
const SAT_BLAD = {
  "¬x2": { x: 215, y: 88 }, x1: { x: 20, y: 208 }, x2: { x: 60, y: 208 }, x4: { x: 210, y: 268 },
  "¬x1": { x: 80, y: 320 }, x3: { x: 140, y: 320 }
};
const SAT_KANTER = [["y1", "y2"], ["y1", "¬x2"], ["y2", "y3"], ["y2", "y4"], ["y3", "x1"], ["y3", "x2"], ["y4", "y5"], ["y5", "y6"], ["y5", "x4"], ["y6", "¬x1"], ["y6", "x3"]];
const SAT_GRUPPE = { y1: 2, y2: 2, y3: 3, y4: 3, y5: 4, y6: 4 };

function N14SatTreeFig({ step }) {
  const pos = (id) => SAT_NODER[id] || SAT_BLAD[id];
  const ferdig = (id) => SAT_GRUPPE[id] !== undefined && SAT_GRUPPE[id] <= step;
  return (
    <svg viewBox="0 0 360 340" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Syntakstreet for formelen, med en variabel per indre node">
      {SAT_KANTER.map(([a, b], i) => {
        const e = N14Kant([pos(a).x, pos(a).y], [pos(b).x, pos(b).y], 16);
        return <line key={"k" + i} data-role="line" x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} style={{ stroke: GRA, strokeWidth: 2 }} />;
      })}
      {Object.keys(SAT_NODER).map(id => {
        const n = SAT_NODER[id];
        const on = ferdig(id);
        return (
          <g key={id}>
            <circle cx={n.x} cy={n.y} r="15" style={{ fill: on ? SOLID.ok : "var(--surface)", stroke: on ? SOLID.ok : pageCol("m3"), strokeWidth: on ? 3 : 2.5 }} />
            <text data-role="label" x={n.x} y={n.y + 5} textAnchor="middle" style={{ fill: on ? "#ffffff" : "var(--fg)", fontSize: 14, fontWeight: 800 }}>{n.op}</text>
            {step >= 1 && <text data-role="label" x={n.x + 20} y={n.y + 4} style={{ fill: pageCol("m3"), fontSize: 13, fontWeight: 800 }}>{id}</text>}
          </g>
        );
      })}
      {Object.keys(SAT_BLAD).map(id => {
        const b = SAT_BLAD[id];
        return (
          <g key={id}>
            <circle cx={b.x} cy={b.y} r="16" style={{ fill: "var(--surface)", stroke: pageCol("i"), strokeWidth: 2 }} />
            <text data-role="label" x={b.x} y={b.y + 4} textAnchor="middle" style={{ fill: pageCol("i"), fontSize: 11, fontWeight: 800 }}>{id}</text>
          </g>
        );
      })}
    </svg>
  );
}

export const N14_SAT_STEPS = [
  { eq: "$\\varphi = ((x_1 \\to x_2) \\vee \\neg((\\neg x_1 \\leftrightarrow x_3) \\vee x_4)) \\wedge \\neg x_2$", txt: "Formelen er ikke i CNF, fordi $\\vee$ og $\\neg$ ligger innpakket rundt andre ledd. Figuren viser syntakstreet: én node per delformel." },
  { eq: "Hver indre node får en variabel: $y_1 \\ldots y_6$", txt: "Nå kan $\\varphi$ skrives som en konjunksjon av likheter, én per node. Hver likhet gjøres om til CNF etterpå." },
  { eq: "$y_1 \\leftrightarrow (y_2 \\wedge \\neg x_2)$ og $y_2 \\leftrightarrow (y_3 \\vee y_4)$", txt: "Roten og ∨-noden. De grønne nodene er ferdige." },
  { eq: "$y_3 \\leftrightarrow (x_1 \\to x_2)$ og $y_4 \\leftrightarrow \\neg y_5$", txt: "Implikasjonen og negasjonen. Nå har vi fire av de seks likhetene." },
  { eq: "$y_5 \\leftrightarrow (y_6 \\vee x_4)$ og $y_6 \\leftrightarrow (\\neg x_1 \\leftrightarrow x_3)$", txt: "De siste to likhetene. Hver har høyst tre variabler." },
  { eq: "Hver likhet blir CNF med en sannhetstabell: $y_1 \\leftrightarrow (y_2 \\wedge \\neg x_2)$", txt: "Vi skriver ned radene der likheten er falsk, og lager ett ledd som utelukker hver rad. Det gir $(\\neg y_1 \\vee y_2)$, $(\\neg y_1 \\vee \\neg x_2)$ og $(y_1 \\vee \\neg y_2 \\vee x_2)$." },
  { eq: "Ledd med to literaler får en hjelpevariabel $p$", txt: "Uansett verdi for $p$ er ett av de to leddene sant, så utvidelsen endrer ikke betydningen. For eksempel blir $(\\neg y_1 \\vee y_2)$ til $(\\neg y_1 \\vee y_2 \\vee p) \\wedge (\\neg y_1 \\vee y_2 \\vee \\neg p)$." },
  { eq: "Krev $y_1 = 1$: leddet $y_1$ har én literal, så det får to hjelpevariabler $q$ og $r$", txt: "Det gir fire ledd: $(y_1 \\vee q \\vee r)$, $(y_1 \\vee q \\vee \\neg r)$, $(y_1 \\vee \\neg q \\vee r)$ og $(y_1 \\vee \\neg q \\vee \\neg r)$. Hele $\\varphi'$ er nå i 3-CNF, og $\\varphi'$ er sann ⇔ $\\varphi$ er sann.", final: true }
];

export function N14SatStepper() {
  return <N14Sim title="SAT → 3-CNF-SAT" rules={R14_SAT} steps={N14_SAT_STEPS} fig={i => <N14SatTreeFig step={i} />} />;
}

export function N14ThreeCnfFig() {
  return (
    <figure style={{ margin: "8px 0" }}>
      <div style={{ background: "transparent", padding: 6, fontSize: 16, textAlign: "center" }}>
        {rt("$(x \\vee y \\vee \\neg z) \\wedge (\\neg y \\vee w \\vee u) \\wedge (\\neg v \\vee \\neg x \\vee \\neg z)$")}
      </div>
      <figcaption className="small muted" style={{ textAlign: "center" }}>{rt("Tre ledd, og hvert ledd har nøyaktig $3$ literaler. Det er 3-CNF-form. Ledd 1 er $x \\vee y \\vee \\neg z$.")}</figcaption>
    </figure>
  );
}

// ---------- 3-CNF-SAT → CLIQUE ----------
// Eksempelet fra lysark 70: φ = (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3).
// Plasseringen er valgt slik at ingen kant går over en annen node.
export const N14_LIT = [
  { id: "A1", t: "x1", c: 0, p: [60, 40] }, { id: "A2", t: "¬x2", c: 0, p: [60, 80] }, { id: "A3", t: "¬x3", c: 0, p: [60, 120] },
  { id: "B1", t: "¬x1", c: 1, p: [180, 40] }, { id: "B2", t: "x2", c: 1, p: [180, 160] }, { id: "B3", t: "x3", c: 1, p: [180, 200] },
  { id: "C1", t: "x1", c: 2, p: [300, 80] }, { id: "C2", t: "x2", c: 2, p: [300, 120] }, { id: "C3", t: "x3", c: 2, p: [300, 160] }
];
// Kant mellom literaler i ulike ledd, unntatt motsatte literaler (x og ¬x).
export const N14_LIT_EDGES = (() => {
  const out = [];
  for (let i = 0; i < N14_LIT.length; i++) for (let j = i + 1; j < N14_LIT.length; j++) {
    const a = N14_LIT[i], b = N14_LIT[j];
    if (a.c === b.c) continue;
    const neg = (s) => s[0] === "¬";
    const base = (s) => (neg(s) ? s.slice(1) : s);
    if (base(a.t) === base(b.t) && neg(a.t) !== neg(b.t)) continue;
    out.push([a.id, b.id]);
  }
  return out;
})();
// Klikken med k = 3 noder: ¬x2 (ledd 1), x3 (ledd 2) og x3 (ledd 3). Den gir x2 = 0 og x3 = 1, og x1 er fri.
export const N14_LIT_CLIQUE = ["A2", "B3", "C3"];

function N14CliqueFig({ step }) {
  const P = Object.fromEntries(N14_LIT.map(v => [v.id, v.p]));
  const gruppe = (e) => N14_LIT.find(v => v.id === e[0]).c + N14_LIT.find(v => v.id === e[1]).c;
  // Kanter vises ledd for ledd: 1–2 (sum 1), 1–3 (sum 2), 2–3 (sum 3).
  const synlige = N14_LIT_EDGES.filter(e => step >= 2 + (gruppe(e) === 1 ? 0 : gruppe(e) === 2 ? 1 : 2));
  const klikkKant = (e) => N14_LIT_CLIQUE.includes(e[0]) && N14_LIT_CLIQUE.includes(e[1]);
  return (
    <svg viewBox="0 0 360 255" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Graf med én node per literal i formelen, og kanter mellom literaler i ulike ledd">
      {step >= 1 && [["ledd 1", 60], ["ledd 2", 180], ["ledd 3", 300]].map(([t, x]) => (
        <text key={t} data-role="label" x={x} y="245" textAnchor="middle" style={{ fill: pageCol("k"), fontSize: 12, fontWeight: 800 }}>{t}</text>
      ))}
      {synlige.map((e, i) => {
        const k = N14Kant(P[e[0]], P[e[1]], 17);
        const on = step >= 5 && klikkKant(e);
        return <line key={"e" + i} data-role="line" x1={k.x1} y1={k.y1} x2={k.x2} y2={k.y2} style={{ stroke: on ? SOLID.ok : GRA, strokeWidth: on ? 4 : 1.6 }} />;
      })}
      {step >= 1 && N14_LIT.map(v => {
        const on = step >= 5 && N14_LIT_CLIQUE.includes(v.id);
        return (
          <g key={v.id}>
            <circle cx={v.p[0]} cy={v.p[1]} r="17" style={{ fill: on ? SOLID.ok : "var(--surface)", stroke: on ? SOLID.ok : pageCol("i"), strokeWidth: 2 }} />
            <text data-role="label" x={v.p[0]} y={v.p[1] + 5} textAnchor="middle" style={{ fill: on ? "#ffffff" : pageCol("i"), fontSize: 12, fontWeight: 800 }}>{v.t}</text>
          </g>
        );
      })}
    </svg>
  );
}

export const N14_CLIQUE_STEPS = [
  { eq: "$\\varphi = (x_1 \\vee \\neg x_2 \\vee \\neg x_3) \\wedge (\\neg x_1 \\vee x_2 \\vee x_3) \\wedge (x_1 \\vee x_2 \\vee x_3)$", txt: "Formelen har $k = 3$ [[k:ledd]]. Vi leter etter en klikk med $k = 3$ noder i grafen vi bygger." },
  { eq: "Én node per literal: 9 noder", txt: "Nodene er gruppert etter [[k:ledd]]. Ingen kanter ennå." },
  { eq: "Kanter mellom [[k:ledd 1]] og [[k:ledd 2]]", txt: "Unntatt motsatte literaler: $x_1$ og $\\neg x_1$ får ingen kant, fordi en klikk ikke kan velge begge." },
  { eq: "Kanter mellom [[k:ledd 1]] og [[k:ledd 3]]", txt: "Samme regel. To literaler i samme [[k:ledd]] får aldri kant mellom seg." },
  { eq: "Kanter mellom [[k:ledd 2]] og [[k:ledd 3]]", txt: "Motsatte literaler, som $x_2$ og $\\neg x_2$, får ingen kant mellom seg." },
  { eq: "3-klikken: $\\neg x_2$, $x_3$ og $x_3$", txt: "Én literal fra hvert [[k:ledd]]. Den gir $x_2 = 0$ og $x_3 = 1$, og $x_1$ er fri. Da er alle tre leddene sanne.", final: true, eqRules: R14_LIT_OK, q: "Finnes en 3-klikk?", cond: "Ja" }
];

export function N14CliqueStepper() {
  return <N14Sim title="3-CNF-SAT → CLIQUE" rules={R14_CLIQUE} steps={N14_CLIQUE_STEPS} fig={i => <N14CliqueFig step={i} />} />;
}

// ---------- CLIQUE → VERTEX-COVER ----------
// Grafen G fra lysark 83–87. Klikken {1, 2, 4, 5} blir uavhengig i komplementet Ḡ, og {3, 6} blir nodedekket der.
function N14VcFig({ step }) {
  const P = Object.fromEntries(Object.keys(N14_P).map(k => [k, N14_P[k]]));
  const klikk = (e) => N14_CLIQUE_G.includes(e[0]) && N14_CLIQUE_G.includes(e[1]);
  const kant = (p, q, col, w, op) => {
    const k = N14Kant(P[p], P[q], 17);
    return <line data-role="line" x1={k.x1} y1={k.y1} x2={k.x2} y2={k.y2} style={{ stroke: col, strokeWidth: w, opacity: op }} />;
  };
  return (
    <svg viewBox="0 0 175 175" width="100%" style={{ display: "block", maxWidth: 260, margin: "0 auto" }} role="img" aria-label="Graf G med klikken 1, 2, 4 og 5, og komplementet Ḡ der nodene 3 og 6 dekker alle kantene">
      {step <= 1 && N14_G.map((e, i) => <g key={"g" + i}>{kant(e[0], e[1], step === 1 && klikk(e) ? SOLID.ok : "#94a3b8", step === 1 && klikk(e) ? 4 : 1.6, 1)}</g>)}
      {step === 2 || step === 3 ? N14_G.map((e, i) => <g key={"gf" + i}>{kant(e[0], e[1], "var(--line)", 1.2, 0.5)}</g>) : null}
      {step >= 2 && N14_GBAR.map((e, i) => <g key={"b" + i}>{kant(e[0], e[1], SOLID.B, 2.5, 1)}</g>)}
      {Object.keys(P).map(id => {
        const green = step >= 1 && N14_CLIQUE_G.includes(id);
        const gul = step >= 3 && N14_COVER.includes(id);
        const fill = gul ? SOLID.B : green ? SOLID.ok : "var(--surface)";
        const txt = fill === "var(--surface)" ? "var(--fg)" : "#ffffff";
        return (
          <g key={id}>
            <circle cx={P[id][0]} cy={P[id][1]} r="17" style={{ fill, stroke: "var(--fg)", strokeWidth: 2 }} />
            <text data-role="label" x={P[id][0]} y={P[id][1] + 5} textAnchor="middle" style={{ fill: txt, fontSize: 13, fontWeight: 800 }}>{id}</text>
          </g>
        );
      })}
    </svg>
  );
}

export const N14_VC_STEPS = [
  { eq: "$G$: 6 noder og 10 kanter, og $k = 4$", txt: "Spørsmålet er om $G$ har en klikk med $k = 4$ noder. Vi bygger en graf der et nodedekke svarer til klikken." },
  { eq: "Klikken er $\\{1, 2, 4, 5\\}$", txt: "Alle de 6 parene i klikken er kanter i $G$. Klikken er markert i grønt." },
  { eq: "Komplementet $\\bar{G}$ har kanter der $G$ mangler kanter", txt: "$\\bar{G}$ tegnes i gul-brun, og $G$ dempes. $\\bar{G}$ er den nye instansen." },
  { eq: "Klikken er uavhengig i $\\bar{G}$, og $\\{3, 6\\}$ dekker alle kantene", txt: "Ingen kanter i $\\bar{G}$ går mellom 1, 2, 4 og 5. Nodene 3 og 6 dekker alle kantene i $\\bar{G}$, så de er et nodedekke. Nodedekket er markert i gul-brun." },
  { eq: "Bare $\\bar{G}$: nodedekke med $k' = |V| - k = 6 - 4 = 2$ noder", txt: "$G$ har en 4-klikk akkurat når $\\bar{G}$ har et nodedekke med 2 noder.", final: true, q: "Har [[B:$\\bar{G}$]] et nodedekke med 2 noder?", cond: "Ja" }
];

export function N14VcStepper() {
  return <N14Sim title="CLIQUE → VERTEX-COVER" rules={R14_VC} steps={N14_VC_STEPS} fig={i => <N14VcFig step={i} />} />;
}

// ---------- VERTEX-COVER → HAM-CYCLE: widgeter, nabolister og selektorer (lysark 94–115) ----------
// Widgeten: lysark 96–98 (tre måter å gå gjennom den). Eksempelet: lysark 112–119. CLRS 34.5.3 har den fulle konstruksjonen.
export const N14_VCHAM_STEPS = [
  { eq: "En widget for kanten $uv$", txt: "Hamiltonsykelen må gå gjennom widgeten. Den har en side mot $u$ og en side mot $v$." },
  { eq: "Sykelen går via $u$-siden: velg $u$", txt: "Da dekkes kanten $uv$ av $u$." },
  { eq: "Sykelen går via $v$-siden: velg $v$", txt: "Da dekkes kanten $uv$ av $v$." },
  { eq: "Sykelen går via begge sidene: velg $u$ og $v$", txt: "Da dekkes kanten av både $u$ og $v$. Det er den tredje måten sykelen kan gå gjennom widgeten." },
  { eq: "Eksempel: $G$ har kantene $wx$, $wz$, $wy$ og $xy$, og $k = 2$", txt: "Hver kant får en widget. Hver node får en liste over widgetene til kantene ut av noden. Nodelisten for $w$ er $wx$, $wz$ og $wy$." },
  { eq: "Nabolisten for $w$: $wx$, $wz$, $wy$", txt: "Sykelen kan bare gå gjennom listen for $w$ hvis $w$ er valgt til dekket. Da må den besøke alle widgetene i listen." },
  { eq: "Velg $w$: sykelen går gjennom hele listen for $w$", txt: "Da dekkes $wx$, $wz$ og $wy$ av $w$. Kanten $xy$ er ikke dekket ennå." },
  { eq: "Velg $y$: sykelen går gjennom listen for $y$, som er $wy$ og $xy$", txt: "Nå er $xy$ dekket av $y$. Alle kantene er dekket av $\\{w, y\\}$, som er to noder." },
  { eq: "Selektorene $1$ og $2$ gir nøyaktig $k$ valgte noder", txt: "Sykelen starter i selektor $1$ og slutter i selektor $2$. Selektorene sørger for at sykelen velger akkurat $k$ nodelister, og ikke flere." },
  { eq: "Ja ⇔ ja: $\\{w, y\\}$ er et nodedekke med $k = 2$ noder", txt: "Ja ⇒: et nodedekke med $k$ noder gir en hamiltonsykel. Ja ⇐: en hamiltonsykel velger $k$ nodelister, og de valgte nodene er et nodedekke.", final: true, eqRules: R14_VCHAM_OK, q: "Har [[A:$G$]] et nodedekke med [[n:$k = 2$]] noder?", cond: "Ja" }
];

// Widgeten for kanten uv: steg 0 viser bare widgeten. Steg 1–3 viser én av de tre måtene å gå gjennom den.
function N14WidgetFig({ step }) {
  const viaU = step === 1 || step === 3;
  const viaV = step === 2 || step === 3;
  const linje = (on) => ({ stroke: on ? SOLID.ok : GRA, strokeWidth: on ? 5 : 2, fill: "none" });
  const tekst = step === 0 ? "widgeten uv" : step === 1 ? "velger u" : step === 2 ? "velger v" : "velger u og v";
  return (
    <svg viewBox="0 0 360 170" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Widgeten for kanten uv, gjennomgått via u, via v eller via begge sider">
      <rect x="115" y="45" width="130" height="50" rx="10" style={{ fill: "var(--surface)", stroke: pageCol("B"), strokeWidth: 2 }} />
      <text data-role="label" x="180" y="75" textAnchor="middle" style={{ fill: pageCol("B"), fontSize: 16, fontWeight: 800 }}>uv</text>
      <line data-role="line" x1="135" y1="27" x2="135" y2="45" style={linje(viaU)} />
      <line data-role="line" x1="135" y1="95" x2="135" y2="120" style={linje(viaU)} />
      <line data-role="line" x1="225" y1="27" x2="225" y2="45" style={linje(viaV)} />
      <line data-role="line" x1="225" y1="95" x2="225" y2="120" style={linje(viaV)} />
      <text data-role="label" x="135" y="17" textAnchor="middle" style={{ fill: pageCol("A"), fontSize: 13, fontWeight: 800 }}>u</text>
      <text data-role="label" x="225" y="17" textAnchor="middle" style={{ fill: pageCol("A"), fontSize: 13, fontWeight: 800 }}>v</text>
      <text data-role="label" x="180" y="152" textAnchor="middle" style={{ fill: step === 0 ? "var(--muted)" : SOLID.ok, fontSize: 13, fontWeight: 700 }}>{tekst}</text>
    </svg>
  );
}

// Eksempelet fra lysark 112–119: G har noder w, x, y, z og kanter wx, wz, wy, xy. Med k = 2 er {w, y} et nodedekke.
// Figuren er et forenklet bilde av lysark 115–119: widgetene står i én kolonne, og selektorene 1 og 2 er endene av sykelen.
function N14VcHamFig({ step }) {
  const P = { w: [30, 40], x: [130, 40], z: [30, 180], y: [130, 180] };
  const KANTER = [["w", "x"], ["w", "z"], ["w", "y"], ["x", "y"]];
  const W = { wx: [185, 20], wz: [185, 75], wy: [185, 130], xy: [185, 185] };
  const valgtW = step >= 6, valgtY = step >= 7, sel = step >= 8, ferdig = step >= 9;
  const grønn = { stroke: SOLID.ok, strokeWidth: 5, fill: "none" };
  const grå = { stroke: GRA, strokeWidth: 2, fill: "none" };
  const dekket = (a, b) => ferdig || (valgtW && (a === "w" || b === "w")) || (valgtY && (a === "y" || b === "y"));
  const liste = (på) => (på ? grønn : { stroke: GRA, strokeWidth: 2, fill: "none" });
  const vis = step >= 4;
  return (
    <svg viewBox="0 0 360 230" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Eksempelgrafen G med noder w, x, y og z, og widgetene wx, wz, wy og xy med selektorene 1 og 2">
      {vis && KANTER.map(([a, b], i) => {
        const k = N14Kant(P[a], P[b], 16);
        return <line key={"k" + i} data-role="line" x1={k.x1} y1={k.y1} x2={k.x2} y2={k.y2} style={dekket(a, b) ? grønn : grå} />;
      })}
      {Object.keys(P).map(id => {
        const on = (id === "w" && valgtW) || (id === "y" && valgtY);
        return (
          <g key={"p" + id}>
            <circle cx={P[id][0]} cy={P[id][1]} r="15" style={{ fill: on ? SOLID.ok : "var(--surface)", stroke: on ? SOLID.ok : pageCol("A"), strokeWidth: 2 }} />
            <text data-role="label" x={P[id][0]} y={P[id][1] + 5} textAnchor="middle" style={{ fill: on ? "#ffffff" : pageCol("A"), fontSize: 14, fontWeight: 800 }}>{id}</text>
          </g>
        );
      })}
      {vis && <text data-role="label" x="80" y="222" textAnchor="middle" style={{ fill: pageCol("n"), fontSize: 14, fontWeight: 800 }}>k = 2</text>}
      {vis && <line data-role="line" x1="225" y1="54" x2="225" y2="75" style={liste(valgtW)} />}
      {vis && <line data-role="line" x1="225" y1="109" x2="225" y2="130" style={liste(valgtW)} />}
      {vis && <line data-role="line" x1="225" y1="164" x2="225" y2="185" style={liste(valgtY)} />}
      {vis && Object.keys(W).map(t => (
        <g key={"w" + t}>
          <rect x={W[t][0] - 40} y={W[t][1]} width="80" height="34" rx="6" style={{ fill: "var(--surface)", stroke: ferdig ? SOLID.ok : pageCol("B"), strokeWidth: 2 }} />
          <text data-role="label" x={W[t][0]} y={W[t][1] + 22} textAnchor="middle" style={{ fill: pageCol("B"), fontSize: 14, fontWeight: 800 }}>{t}</text>
        </g>
      ))}
      {sel && <line data-role="line" x1="286" y1="37" x2="265" y2="37" style={ferdig ? grønn : grå} />}
      {sel && <line data-role="line" x1="286" y1="202" x2="265" y2="202" style={ferdig ? grønn : grå} />}
      {sel && [["1", 37], ["2", 202]].map(([t, y]) => (
        <g key={"s" + t}>
          <circle cx="300" cy={y} r="14" style={{ fill: "var(--surface)", stroke: pageCol("m3"), strokeWidth: 2.5 }} />
          <text data-role="label" x="300" y={y + 5} textAnchor="middle" style={{ fill: pageCol("m3"), fontSize: 14, fontWeight: 800 }}>{t}</text>
        </g>
      ))}
    </svg>
  );
}

export function N14VcHamStepper() {
  return (
    <N14Sim title="VERTEX-COVER → HAM-CYCLE" rules={R14_VCHAM} steps={N14_VCHAM_STEPS} fig={i => (i <= 3 ? <N14WidgetFig step={i} /> : <N14VcHamFig step={i} />)} />
  );
}

// ---------- HAM-CYCLE: sykel, sti og Hamilton-sykel ----------
// Grafen fra lysark 127 (samme som lysark 83): noder 1–6, og hamiltonsykelen 3–6–2–5–4–1–3 besøker alle nodene.
const HAM_CYCLE = ["2|6", "2|5", "4|5", "1|4", "1|3", "3|6"];
export function N14CycleCompareFig() {
  const panels = [
    { t: "Hamiltonsykel", note: "alle 6 noder, og tilbake til start", edges: HAM_CYCLE, col: NODE.ok, dash: false },
    { t: "Sykel, ikke Hamilton", note: "bare 1, 4 og 5. Nodene 2, 3 og 6 mangler", edges: ["1|4", "4|5", "1|5"], col: NODE.bad, dash: false },
    { t: "Hamiltonsti", note: "alle noder, men ingen kant tilbake til start", edges: ["2|6", "2|5", "4|5", "1|4", "1|3"], col: NODE.slate, dash: true }
  ];
  const key = (a, b) => (a < b ? a + "|" + b : b + "|" + a);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
      {panels.map((p, i) => {
        const he = {};
        p.edges.forEach(k => { he[k] = p.col; });
        const hi = {};
        p.edges.forEach(k => { const [a, b] = k.split("|"); hi[a] = p.col; hi[b] = p.col; });
        const ew = N14_G.map(([a, b]) => (p.dash && p.edges.includes(key(a, b)) ? "dash" : undefined));
        return (
          <div key={i} style={{ width: 200, textAlign: "center" }}>
            <div className="small" style={{ fontWeight: 800, color: p.col }}>{p.t}</div>
            <N14Graph nodes={N14_P} edges={N14_G} hi={hi} he={he} ew={ew} w={300} h={250} />
            <div className="small muted">{p.note}</div>
          </div>
        );
      })}
    </div>
  );
}

// ---------- HAM-CYCLE → TSP ----------
export const N14_TSP_STEPS = [
  { eq: "$G$ fra lysark 127 har hamiltonsykelen $3 - 6 - 2 - 5 - 4 - 1 - 3$", txt: "Spørsmålet er om HAM-CYCLE gir ja, altså om denne sykelen finnes i $G$." },
  { eq: "Kantene i $G$ får kostnad $0$", txt: "De grønne kantene er kantene i $G$. Alle får kostnad 0." },
  { eq: "Alle andre par av noder får kostnad $1$", txt: "De stiplede buene er parene som ikke er kanter i $G$. De får kostnad 1 og legges til i den komplette grafen." },
  { eq: "Hamiltonsykelen i $G$ har kostnad $0$", txt: "Rundturen $3 - 6 - 2 - 5 - 4 - 1 - 3$ bruker bare kanter i $G$, så den har kostnad 0. Den er markert i tykt grønt." },
  { eq: "Rundtur med kostnad $\\leq k = 0$ ⇔ hamiltonsykel i $G$", txt: "Ja ⇐: en rundtur med kostnad 0 bruker bare kanter i $G$, og besøker hver node én gang. Da er det en hamiltonsykel i $G$.", final: true, q: "Finnes en rundtur med kostnad [[n:$\\leq k = 0$]]?", cond: "Ja" }
];

// Buen for en kant med kostnad 1: av de to sidene og tre bøyene velges den som holder seg lengst fra andre noder.
function N14TspBue(N, a, b) {
  const k = N14Kant(N[a], N[b], 17);
  const dx = k.x2 - k.x1, dy = k.y2 - k.y1, len = Math.hypot(dx, dy);
  const mx = (k.x1 + k.x2) / 2, my = (k.y1 + k.y2) / 2;
  let best = null;
  for (const s of [1, -1]) for (const f of [0.12, 0.2, 0.28]) {
    const cx = mx + (-dy / len) * f * len * s * 2, cy = my + (dx / len) * f * len * s * 2;
    let klarest = Infinity;
    for (let t = 0.05; t <= 0.951; t += 0.05) {
      const x = (1 - t) * (1 - t) * k.x1 + 2 * (1 - t) * t * cx + t * t * k.x2;
      const y = (1 - t) * (1 - t) * k.y1 + 2 * (1 - t) * t * cy + t * t * k.y2;
      for (const id of Object.keys(N)) { if (id === a || id === b) continue; klarest = Math.min(klarest, Math.hypot(N[id][0] - x, N[id][1] - y)); }
    }
    if (!best || klarest > best.klarest) best = { klarest, cx, cy };
  }
  return { k, cx: best.cx, cy: best.cy };
}

function N14TspFig({ step }) {
  const N = N14_P;
  const key = (a, b) => (a < b ? a + "|" + b : b + "|" + a);
  const Gset = new Set(N14_G.map(([a, b]) => key(a, b)));
  const Sykel = new Set(HAM_CYCLE);
  const alle = [];
  for (const a of Object.keys(N)) for (const b of Object.keys(N)) if (a < b && !Gset.has(key(a, b))) alle.push([a, b]);
  return (
    <svg viewBox="0 0 330 260" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Komplett graf med kostnad 0 for kantene i G og kostnad 1 for de andre parene">
      {step === 2 && alle.map(([a, b], i) => {
        const bue = N14TspBue(N, a, b);
        return <path key={"c" + i} data-role="line" d={"M" + bue.k.x1 + "," + bue.k.y1 + " Q" + bue.cx + "," + bue.cy + " " + bue.k.x2 + "," + bue.k.y2} style={{ stroke: "var(--muted)", strokeWidth: 1.5, strokeDasharray: "5 4", fill: "none" }} />;
      })}
      {N14_G.map(([a, b], i) => {
        const k = N14Kant(N[a], N[b], 17);
        const sykel = step >= 3 && Sykel.has(key(a, b));
        if (step === 4 && !sykel) return null;
        const col = step >= 1 ? SOLID.ok : "#94a3b8";
        return <line key={"g" + i} data-role="line" x1={k.x1} y1={k.y1} x2={k.x2} y2={k.y2} style={{ stroke: sykel ? SOLID.ok : col, strokeWidth: sykel ? 5 : step >= 1 ? 3 : 1.6, opacity: step >= 3 && !sykel ? 0.35 : 1 }} />;
      })}
      {Object.keys(N).map(id => (
        <g key={id}>
          <circle cx={N[id][0]} cy={N[id][1]} r="17" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
          <text data-role="label" x={N[id][0]} y={N[id][1] + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>{id}</text>
        </g>
      ))}
      {step === 4 && <text data-role="label" x="165" y="18" textAnchor="middle" style={{ fontSize: 13, fontWeight: 800 }}><tspan style={{ fill: SOLID.ok }}>total kostnad 0 ≤ </tspan><tspan style={{ fill: pageCol("n") }}>k = 0</tspan></text>}
    </svg>
  );
}

export function N14TspStepper() {
  return <N14Sim title="HAM-CYCLE → TSP" rules={R14_TSP} steps={N14_TSP_STEPS} fig={i => <N14TspFig step={i} />} />;
}

// ---------- 3-CNF-SAT → SUBSET-SUM ----------
// Tabellen fra lysark 136–148: formelen (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ ¬x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3).
// Kolonnene x1, x2, x3 er variabeldelen. (4)–(7) er leddene C1–C4.
export const SS_ROWS = [
  { n: "x1", v: [1, 0, 0, 1, 0, 0, 1], sel: true },
  { n: "¬x1", v: [1, 0, 0, 0, 1, 1, 0] },
  { n: "x2", v: [0, 1, 0, 0, 0, 0, 1] },
  { n: "¬x2", v: [0, 1, 0, 1, 1, 1, 0], sel: true },
  { n: "x3", v: [0, 0, 1, 0, 0, 1, 1], sel: true },
  { n: "¬x3", v: [0, 0, 1, 1, 1, 0, 0] },
  { n: "slakk (4): 1", v: [0, 0, 0, 1, 0, 0, 0] },
  { n: "slakk (4): 2", v: [0, 0, 0, 2, 0, 0, 0], sel: true },
  { n: "slakk (5): 1", v: [0, 0, 0, 0, 1, 0, 0], sel: true },
  { n: "slakk (5): 2", v: [0, 0, 0, 0, 2, 0, 0], sel: true },
  { n: "slakk (6): 1", v: [0, 0, 0, 0, 0, 1, 0] },
  { n: "slakk (6): 2", v: [0, 0, 0, 0, 0, 2, 0], sel: true },
  { n: "slakk (7): 1", v: [0, 0, 0, 0, 0, 0, 1] },
  { n: "slakk (7): 2", v: [0, 0, 0, 0, 0, 0, 2], sel: true }
];
export const SS_T = [1, 1, 1, 4, 4, 4, 4];

export function N14SubsetTable() {
  const sum = SS_T.map((_, j) => SS_ROWS.filter(r => r.sel).reduce((a, r) => a + r.v[j], 0));
  const ok = sum.every((s, j) => s === SS_T[j]);
  return (
    <div style={{ overflowX: "auto", margin: "8px 0" }}>
      <table className="tab" style={{ width: "auto", margin: "0 auto" }}>
        <thead><tr><th>Tall</th>{["x1", "x2", "x3", "(4)", "(5)", "(6)", "(7)"].map(h => <th key={h} style={{ textAlign: "center" }}>{h}</th>)}<th>valgt</th></tr></thead>
        <tbody>
          {SS_ROWS.map((r, i) => (
            <tr key={i} style={{ background: r.sel ? "var(--green-soft)" : "transparent" }}>
              <td className={r.n.startsWith("slakk") ? "c-orange" : undefined} style={{ whiteSpace: "nowrap", fontSize: 12 }}>{r.n}</td>
              {r.v.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: v ? 800 : 400, color: v ? "inherit" : "var(--muted)", minWidth: 22 }}>{v}</td>)}
              <td style={{ textAlign: "center", color: K.ok, fontWeight: 800 }}>{r.sel ? "✓" : ""}</td>
            </tr>
          ))}
          <tr>
            <td style={{ fontWeight: 800 }}>t</td>
            {SS_T.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: 800 }}>{v}</td>)}
            <td />
          </tr>
          <tr>
            <td style={{ fontSize: 12 }}>sum av valgte</td>
            {sum.map((v, j) => <td key={j} style={{ textAlign: "center", color: v === SS_T[j] ? K.ok : K.bad, fontWeight: 800 }}>{v}</td>)}
            <td style={{ fontSize: 12 }}>{ok ? "stemmer med t" : "stemmer ikke"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

// Lokale farger for tekst og figurtekst i forelesning 14. Globale tokens for oransje og rosa er for lyse på hvitt
// (oransje 3,1:1). Reglene gjelder bare innenfor .n14-root, og følger samme mønster som forelesninger.css.
const N14_CSS = `
.n14-root .c-orange { color: #c2410c; }
.n14-root .c-pink { color: #be185d; }
.n14-root .n14-t-npc { fill: #9d174d; }
.n14-root .n14-t-nph { fill: #9a3412; }
:root[data-theme="dark"] .n14-root .c-orange { color: var(--orange); }
:root[data-theme="dark"] .n14-root .c-pink { color: var(--pink); }
:root[data-theme="dark"] .n14-root .n14-t-npc { fill: #f9a8d4; }
:root[data-theme="dark"] .n14-root .n14-t-nph { fill: #fdba74; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .n14-root .c-orange { color: var(--orange); }
  :root:not([data-theme="light"]) .n14-root .c-pink { color: var(--pink); }
  :root:not([data-theme="light"]) .n14-root .n14-t-npc { fill: #f9a8d4; }
  :root:not([data-theme="light"]) .n14-root .n14-t-nph { fill: #fdba74; }
}
`;
function N14Css() {
  return <style>{N14_CSS}</style>;
}
function withN14(C) {
  return function N14Tema() {
    return <div className="n14-root"><N14Css />{C()}</div>;
  };
}

// ---------- 3-CNF-SAT → SUBSET-SUM: tabellen bygges steg for steg (lysark 137–148) ----------
export const SS_STEG = [
  { eq: "$\\varphi$ har fire [[k:ledd]] over $x_1$, $x_2$ og $x_3$", txt: "Spørsmålet er om $\\varphi$ kan være sann. Vi bygger en tabell med tall, der en delmengde med sum $t$ svarer til en tilordning." },
  { eq: "En rad per literal: $x_i$ og $\\neg x_i$", txt: "Raden har $1$ i variabelens kolonne. Velger vi den ene raden, har vi valgt en sannhetsverdi for variabelen." },
  { eq: "En kolonne per [[k:ledd]]: [[k:(4)]], [[k:(5)]], [[k:(6)]] og [[k:(7)]]", txt: "En literal har $1$ i kolonnen for hvert [[k:ledd]] den står i. For eksempel står $x_1$ i [[k:(4)]] og [[k:(7)]]." },
  { eq: "[[p:Slakk]]: to tall per [[k:ledd]], $1$ og $2$", txt: "Slakket skal fylle opp leddsifferet til $4$. Er én literal sann, trengs slakk $3$. Er to sanne, trengs $2$, og er tre sanne, trengs $1$. Det kan vi få fra $1$ og $2$." },
  { eq: "Målet: $t = 1114444$", txt: "$1$ på variabelsifrene: velg nøyaktig én av $x_i$ og $\\neg x_i$. $4$ på [[k:leddsifrene]]." },
  { eq: "Velg én literal per variabel: $x_1 = 1$, $x_2 = 0$, $x_3 = 1$", txt: "De valgte radene er $x_1$, $\\neg x_2$, $x_3$ og fem [[p:slakktall]]. De er markert i grønt." },
  { eq: "Summen av de valgte radene er $t$ i hver kolonne", txt: "Da finnes en delmengde med sum $t$, og tilordningen fra steg 6 gjør $\\varphi$ sann.", final: true, q: "Finnes en delmengde med sum [[n:$t$]]?", cond: "Ja" }
];

function N14SubsetBuild({ step }) {
  // Tallene vises etter hvert som de kommer til. Cellene finnes fra steg 0, så tabellen ikke hopper.
  const vis = (r, j) => (r < 6 ? (j < 3 ? step >= 1 : step >= 2) : step >= 3);
  const valgt = SS_ROWS.filter(r => r.sel);
  const sum = SS_T.map((_, j) => valgt.reduce((a, r) => a + r.v[j], 0));
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="tab" style={{ width: "auto", margin: "0 auto", fontSize: 13 }}>
        <thead>
          <tr>
            <th></th>
            {["x1", "x2", "x3"].map(h => <th key={h} style={{ textAlign: "center", color: pageCol("i") }}>{h}</th>)}
            {["(4)", "(5)", "(6)", "(7)"].map(h => <th key={h} style={{ textAlign: "center", color: pageCol("k") }}>{h}</th>)}
            <th></th>
          </tr>
        </thead>
        <tbody>
          {SS_ROWS.map((row, r) => {
            const on = row.sel && step >= 5;
            return (
              <tr key={r} style={{ background: on ? "var(--green-soft)" : "transparent" }}>
                <td className={row.n.startsWith("slakk") ? "c-orange" : undefined} style={{ whiteSpace: "nowrap", fontSize: 12, color: row.n.startsWith("slakk") ? undefined : pageCol("i") }}>{row.n}</td>
                {row.v.map((v, j) => (
                  <td key={j} style={{ textAlign: "center", fontWeight: 800, minWidth: 22, opacity: vis(r, j) ? 1 : 0, color: v ? (j < 3 ? pageCol("i") : pageCol("k")) : "var(--muted)" }}>{v}</td>
                ))}
                <td style={{ textAlign: "center", color: K.ok, fontWeight: 800, minWidth: 18 }}>{on ? "✓" : ""}</td>
              </tr>
            );
          })}
          <tr>
            <td style={{ fontWeight: 800, color: pageCol("n") }}>t</td>
            {SS_T.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: 800, color: pageCol("n"), opacity: step >= 4 ? 1 : 0 }}>{v}</td>)}
            <td />
          </tr>
          <tr>
            <td style={{ fontSize: 12 }}>sum av valgte</td>
            {sum.map((v, j) => <td key={j} style={{ textAlign: "center", fontWeight: 800, opacity: step >= 6 ? 1 : 0, color: v === SS_T[j] ? K.ok : K.bad }}>{v}</td>)}
            <td />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function N14SubsetStepper() {
  return (
    <N14Sim title="3-CNF-SAT → SUBSET-SUM" rules={R14_SUBSET} steps={SS_STEG} fig={i => (
      <div>
        <N14SubsetBuild step={i} />
        <div className="small muted" style={{ textAlign: "center", marginTop: 6 }}>{rt("$\\varphi = (x_1 \\vee \\neg x_2 \\vee \\neg x_3) \\wedge (\\neg x_1 \\vee \\neg x_2 \\vee \\neg x_3) \\wedge (\\neg x_1 \\vee \\neg x_2 \\vee x_3) \\wedge (x_1 \\vee x_2 \\vee x_3)$")}</div>
      </div>
    )} />
  );
}

// ---------- Metoden for NP-kompletthet (lysark 8–13) ----------
export const METODE_STEG = [
  { eq: "Vi vil vise at et problem $L$ er NP-komplett", txt: "Vi starter med et problem $L$ som vi vil klassifisere." },
  { eq: "Steg 1: vis at $L \\in NP$", txt: "Et sertifikat for ja-svar skal kunne sjekkes i polynomisk tid." },
  { eq: "Steg 2: velg et kjent NP-komplett språk $L'$", txt: "Det er det vi reduserer fra. Pilen går fra det kjente $L'$ til det nye $L$." },
  { eq: "Steg 3: algoritmen $f$ oversetter hver instans $x$ av $L'$ til $f(x)$", txt: "$f(x)$ er en instans av $L$." },
  { eq: "Steg 4: $x \\in L'$ ⇔ $f(x) \\in L$, for alle $x$", txt: "Svaret bevares begge veier. Da er $L' \\leq_P L$." },
  { eq: "Steg 5: $f$ kjører i polynomisk tid", txt: "Da er $L$ NP-hard, og med steg 1 er $L$ NP-komplett.", final: true }
];

function N14MetodeFig({ step }) {
  const ny = step >= 1, kjent = step >= 2, f = step >= 3, ekv = step >= 4, poly = step >= 5;
  return (
    <svg viewBox="0 0 360 180" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Reduksjon fra det kjente NP-komplette språket L' til det nye språket L">
      <defs>
        <marker id="n14mf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" style={{ fill: K.red }} /></marker>
      </defs>
      {kjent && <rect x="16" y="50" width="120" height="50" rx="10" style={{ fill: "var(--pink-soft)", stroke: SOLID.A, strokeWidth: 2.5 }} />}
      {kjent && <text data-role="label" x="76" y="81" textAnchor="middle" style={{ fill: pageCol("A"), fontSize: 18, fontWeight: 800 }}>{"L′"}</text>}
      {kjent && <text data-role="label" x="76" y="122" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 700 }}>NP-komplett</text>}
      <rect x="224" y="50" width="120" height="50" rx="10" style={{ fill: "var(--surface)", stroke: ny ? pageCol("B") : GRA, strokeWidth: 2.5, strokeDasharray: ny ? "none" : "5 4" }} />
      <text data-role="label" x="284" y="81" textAnchor="middle" style={{ fill: pageCol("B"), fontSize: 18, fontWeight: 800 }}>{"L"}</text>
      {ny && <text data-role="label" x="284" y="122" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 700 }}>{"i NP ✓"}</text>}
      {f && <line data-role="arrow" x1="140" y1="75" x2="220" y2="75" style={{ stroke: K.red, strokeWidth: 3 }} markerEnd="url(#n14mf)" />}
      {f && <text data-role="label" x="180" y="66" textAnchor="middle" style={{ fill: K.red, fontSize: 14, fontWeight: 800 }}>{"f"}</text>}
      {ekv && <text data-role="label" x="180" y="146" textAnchor="middle" style={{ fontSize: 12 }}><tspan style={{ fill: pageCol("A") }}>x ∈ L′</tspan><tspan style={{ fill: "var(--fg)" }}> ⇔ </tspan><tspan style={{ fill: K.red }}>f</tspan><tspan style={{ fill: "var(--fg)" }}>(</tspan><tspan style={{ fill: pageCol("A") }}>x</tspan><tspan style={{ fill: "var(--fg)" }}>) ∈ </tspan><tspan style={{ fill: pageCol("B") }}>L</tspan></text>}
      {poly && <text data-role="label" x="180" y="166" textAnchor="middle" style={{ fontSize: 12 }}><tspan style={{ fill: K.red }}>f</tspan><tspan style={{ fill: "var(--fg)" }}> kjører i polynomisk tid · </tspan><tspan style={{ fill: pageCol("B") }}>L</tspan><tspan style={{ fill: "var(--fg)" }}> er NP-komplett</tspan></text>}
    </svg>
  );
}

export function N14MethodStepper() {
  return <N14Sim title="Bevisoppskriften" rules={R14_METODE} steps={METODE_STEG} fig={i => <N14MetodeFig step={i} />} />;
}


// ---------- Eksempelgrafen fra lysark 83–87 (CLIQUE og VERTEX-COVER) ----------
// G har 6 noder og 10 kanter. En klikk med 4 noder er {1, 2, 4, 5}. Komplementet Ḡ har 5 kanter.
// Et nodedekke med 2 noder i Ḡ er {3, 6}. Komplementet av klikken er den uavhengige mengden i Ḡ.
export const N14_P = { "4": [40, 25], "5": [125, 25], "3": [20, 95], "6": [146, 85], "2": [40, 145], "1": [125, 145] };
export const N14_G = [["4", "5"], ["4", "3"], ["4", "2"], ["4", "1"], ["5", "1"], ["5", "2"], ["3", "6"], ["3", "1"], ["6", "2"], ["2", "1"]];
export const N14_GBAR = [["1", "6"], ["2", "3"], ["3", "5"], ["4", "6"], ["5", "6"]];
export const N14_CLIQUE_G = ["1", "2", "4", "5"];
export const N14_COVER = ["3", "6"];

export function N14CliqueVcFig({ mode }) {
  // G: klikken {1, 2, 4, 5} er grønn, og kantene mellom dem er grønne.
  // Ḡ: nodedekket {3, 6} er rosa, og kantene de dekker er rosa.
  const H = mode === "G"
    ? Object.fromEntries(N14_CLIQUE_G.map(v => [v, NODE.ok]))
    : Object.fromEntries(N14_COVER.map(v => [v, NODE.npc]));
  const E = {};
  if (mode === "G") {
    for (let i = 0; i < N14_CLIQUE_G.length; i++) for (let j = i + 1; j < N14_CLIQUE_G.length; j++) {
      const a = N14_CLIQUE_G[i], b = N14_CLIQUE_G[j];
      E[a < b ? a + "|" + b : b + "|" + a] = K.ok;
    }
  } else {
    N14_GBAR.forEach(([a, b]) => { if (N14_COVER.includes(a) || N14_COVER.includes(b)) E[a < b ? a + "|" + b : b + "|" + a] = K.npc; });
  }
  return <N14Graph nodes={N14_P} edges={mode === "G" ? N14_G : N14_GBAR} hi={H} he={E} w={170} h={170} />;
}

// Figur 6 fra øving/eksamen 2016: w er bare naboer med u og v, og u og v er naboer.
export function N14DomFig() {
  const P = { u: [60, 40], v: [180, 40], w: [120, 130] };
  const E = [["u", "v"], ["u", "w"], ["v", "w"]];
  return (
    <svg viewBox="0 0 240 170" width="100%" style={{ display: "block", maxWidth: 260, margin: "0 auto" }} role="img" aria-label="Trekant med u, v og w">
      {E.map(([a, b], i) => <line key={i} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} stroke="var(--line)" strokeWidth="2.5" />)}
      {Object.keys(P).map(id => (
        <g key={id}>
          <circle cx={P[id][0]} cy={P[id][1]} r="17" style={{ fill: id === "w" ? NODE.amber : "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
          <text x={P[id][0]} y={P[id][1] + 5} textAnchor="middle" style={{ fill: id === "w" ? "#ffffff" : "var(--fg)", fontSize: 13, fontWeight: 800 }}>{id}</text>
        </g>
      ))}
      <text x="120" y="165" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>Figur 6: w har bare naboene u og v.</text>
    </svg>
  );
}

// Reduksjonskartet. Pilene går fra det kjente problemet til det nye. Tallene er lysarkene.
export function N14ChainFig() {
  const box = (x, y, t, cls, soft, col) => (
    <g key={t + x + y}>
      <rect x={x} y={y} width="96" height="36" rx="10" style={{ fill: soft, stroke: col, strokeWidth: 2 }} />
      <text className={cls} x={x + 48} y={y + 23} textAnchor="middle" style={{ fontSize: 10.5, fontWeight: 800 }}>{t}</text>
    </g>
  );
  const npc = { col: K.npc, soft: "var(--pink-soft)", cls: "n14-t-npc" };
  const nph = { col: K.nph, soft: "var(--orange-soft)", cls: "n14-t-nph" };
  const arrow = (x1, y1, x2, y2, label, lx, ly) => (
    <g key={x1 + "," + y1 + "," + x2 + "," + y2}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: K.red }} strokeWidth="2.5" markerEnd="url(#n14ch)" />
      <text x={lx} y={ly} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 10 }}>{label}</text>
    </g>
  );
  return (
    <figure style={{ margin: "8px 0" }}>
      <svg viewBox="0 0 360 344" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Reduksjonskart for NP-komplette problemer i forelesning 14">
        <defs>
          <marker id="n14ch" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" style={{ fill: K.red }} /></marker>
        </defs>
        {box(6, 20, "CIRCUIT-SAT", npc.cls, npc.soft, npc.col)}
        {box(132, 20, "SAT", npc.cls, npc.soft, npc.col)}
        {box(258, 20, "3-CNF-SAT", npc.cls, npc.soft, npc.col)}
        {box(132, 96, "SUBSET-SUM", npc.cls, npc.soft, npc.col)}
        {box(6, 96, "RYGGSEKK", nph.cls, nph.soft, nph.col)}
        {box(258, 96, "CLIQUE", npc.cls, npc.soft, npc.col)}
        {box(258, 172, "VERTEX-COVER", npc.cls, npc.soft, npc.col)}
        {box(258, 248, "HAM-CYCLE", npc.cls, npc.soft, npc.col)}
        {box(132, 248, "TSP", npc.cls, npc.soft, npc.col)}
        {box(258, 304, "LONG-PATH", nph.cls, nph.soft, nph.col)}
        {arrow(103, 38, 131, 38, "lys. 32–40", 117, 14)}
        {arrow(229, 38, 257, 38, "lys. 42–60", 243, 14)}
        {arrow(262, 57, 200, 95, "lys. 133–148", 176, 84)}
        {arrow(131, 114, 103, 114, "lys. 150", 117, 90)}
        {arrow(306, 57, 306, 95, "lys. 64–72", 332, 80)}
        {arrow(306, 133, 306, 171, "lys. 74–87", 332, 156)}
        {arrow(306, 209, 306, 247, "lys. 94–119", 332, 232)}
        {arrow(257, 266, 229, 266, "lys. 124–128", 243, 240)}
        {arrow(306, 285, 306, 303, "F13", 332, 298)}
      </svg>
      <figcaption className="small muted" style={{ textAlign: "center" }}>{rt("Pilene går fra det kjente problemet til det nye. F13 er forelesning 13. [[pink:Rosa]] er NP-komplette problemer. [[orange:Oransje]] er NP-harde problemer i pensum (N4, N5), som ikke er vist NP-komplette her.")}</figcaption>
    </figure>
  );
}

// ---------- Hjelp: linjer som starter og slutter ved kanten av nodene ----------
// Linjer går ikke over bokstavene i nodene. Radien er den samme som nodene i figuren (r).
function N14Kant(p, q, r) {
  const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy);
  return { x1: p[0] + dx / d * r, y1: p[1] + dy / d * r, x2: q[0] - dx / d * r, y2: q[1] - dy / d * r };
}

// ---------- Kapitlene ----------
export const LECTURE14 = {
  no: "14", title: "NP-komplette problemer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "CIRCUIT-SAT", C: function T14t1() {
        return (
          <div>
            <p>{rt("Forelesning 13 viste at alt i NP reduserer til CIRCUIT-SAT (Cook-Levin). Nå viser vi at andre problemer er NP-komplette ved å redusere videre fra et problem vi allerede vet er NP-komplett. Hver reduksjon bevarer svaret begge veier.")}</p>
            <h3>Repetisjon: slik viser vi NP-kompletthet</h3>
            <N14MethodStepper />
            <div className="rule"><b>Retningen:</b> {rt("$L' \\leq_P L$ betyr at vi reduserer fra det kjente $L'$ til det nye $L$. Derfor viser vi at $L$ er NP-hard.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("om vi vil vise at $X$ er vanskelig, må vi redusere til $X$ fra noe vi vet er vanskelig. En reduksjon fra det nye problemet sier ingenting om hardheten til det.")}</div>
            <h3>CIRCUIT-SAT</h3>
            <div className="rule"><b>CIRCUIT-SAT:</b> {rt("instans: en krets med logiske porter og én utgang. Spørsmål: kan utgangen bli $1$? Sertifikatet er innverdiene, og vi sjekker dem ved å simulere kretsen.")}</div>
            <p>{rt("Alt i NP kan simuleres med en krets. Sertifikatet blir innverdiene, og kretsen gir $1$ ut hvis og bare hvis verifikasjonsalgoritmen sier ja. Det er Cook-Levin-ideen fra forelesning 13.")}</p>
            <N13CookFig />
            <N14Table head={["Problem", "Spørsmål", "Sertifikat"]} rows={[
              ["[[pink:CIRCUIT-SAT]]", "Kan utverdien bli $1$?", "innverdiene"],
              ["[[pink:SAT]]", "Kan formelen være sann?", "sannhetsverdiene"],
              ["[[pink:3-CNF-SAT]]", "Kan formelen være sann? Hvert ledd har $3$ literaler.", "sannhetsverdiene"],
              ["[[pink:CLIQUE]]", "Finnes en klikk med $k$ noder?", "$k$ noder"],
              ["[[pink:VERTEX-COVER]]", "Finnes et nodedekke med $k$ noder?", "$k$ noder"],
              ["[[pink:HAM-CYCLE]]", "Finnes en sykel som besøker alle nodene?", "en rekkefølge av nodene"],
              ["[[pink:TSP]]", "Finnes en rundtur med kostnad $\\leq k$?", "en rekkefølge av nodene"],
              ["[[pink:SUBSET-SUM]]", "Finnes en delmengde med sum $t$?", "delmengden"],
              ["[[orange:Binært ryggsekkproblem]] (N4)", "Finnes et valg med verdi $\\geq k$ og vekt $\\leq W$?", "valget"],
              ["[[orange:Lengste enkle vei]] (N5)", "Finnes en enkel sti med minst $k$ kanter?", "stien"]
            ]} />
            <div className="rule"><b>Beslutning og optimering:</b> {rt("en reduksjon gjelder beslutningsproblemer, altså ja/nei-spørsmål. Optimeringsproblemer, som «finn den største klikken», er ikke språk. Vi bruker beslutningsversjonen: «finnes det en klikk med minst $k$ noder?».")}</div>
            <h3>Reduksjonskartet</h3>
            <p className="small muted">{rt("Hver pil er én reduksjon fra det kjente problemet til det nye. Tallene er lysarkene.")}</p>
            <N14ChainFig />
            <ExamSection ids={["e23a-18"]} title="Eksamensoppgave: input til kretsen i Cook-Levin" />
          </div>
        );
      }
    },
    {
      id: 2, title: "SAT", C: function T14t2() {
        return (
          <div>
            <h3>CIRCUIT-SAT (repetisjon)</h3>
            <p>{rt("Alt i NP reduserer til CIRCUIT-SAT (Cook-Levin, forelesning 13). Nå reduserer vi videre fra CIRCUIT-SAT til SAT.")}</p>
            <div className="rule"><b>SAT:</b> {rt("instans: en logisk formel $\\varphi$. Spørsmål: finnes det en tilordning der $\\varphi$ er sann? Sertifikatet er tilordningen.")}</div>
            <h3>Symbolene</h3>
            <p className="small muted">{rt("$\\wedge$ er OG, $\\vee$ er ELLER, og $\\neg$ er IKKE. Sannhetstabellene under gjelder for alle reduksjonene.")}</p>
            <N14LogicFig />
            <h3>Reduksjon: CIRCUIT-SAT ≤ SAT</h3>
            <N14CircuitStepper />
            <N14Red navn="CIRCUIT-SAT ≤ SAT" rows={[
              "CIRCUIT-SAT: en krets med porter og én utgang $x_{10}$. Spørsmålet er om utgangen kan bli 1.",
              "Kretsen fra lysark 33–40, med innverdiene $x_1, x_2, x_3$ og portene $x_4, \\ldots, x_{10}$.",
              "Én variabel per port, og ett lite ledd per port: $x_4 \\leftrightarrow \\neg x_3$, $x_5 \\leftrightarrow (x_1 \\vee x_2)$, $x_6 \\leftrightarrow \\neg x_4$, $x_7 \\leftrightarrow (x_1 \\wedge x_2 \\wedge x_4)$, $x_8 \\leftrightarrow (x_5 \\vee x_6)$, $x_9 \\leftrightarrow (x_6 \\vee x_7)$ og $x_{10} \\leftrightarrow (x_7 \\wedge x_8 \\wedge x_9)$.",
              "En formel $\\varphi$ som er konjunksjonen av disse leddene og leddet $x_{10}$.",
              "Kretsen kan gi 1 ut ⇔ det finnes innverdier der alle likhetene holder og $x_{10} = 1$ ⇔ $\\varphi$ er sann.",
              "Hver port gir et konstant antall ledd, så størrelsen er proporsjonal med antall porter.",
              "SAT er NP-hard og i NP, fordi tilordningen er et sertifikat. Dermed er SAT NP-komplett."
            ]} />
            <div className="warn"><b>Snubletråd:</b> {rt("vi kan ikke bare skrive kretsen ut som en formel. En port kan brukes av flere andre porter, og hvis vi kopierer uttrykket hver gang, vokser formelen eksponentielt. En port som bruker den forrige to ganger, dobler formelen, så etter $n$ slike porter er den $2^n$ lang. Derfor gir vi hver port en egen variabel: da blir det ett lite ledd per port, og formelen vokser lineært.")}</div>
            <p className="small muted">{rt("Eksempel: uten navn blir $x_{10}$ til $(x_1 \\wedge x_2 \\wedge \\neg x_3) \\wedge ((x_1 \\vee x_2) \\vee \\neg\\neg x_3) \\wedge (\\neg\\neg x_3 \\vee (x_1 \\wedge x_2 \\wedge \\neg x_3))$. Delformelen $x_1 \\wedge x_2 \\wedge \\neg x_3$ står to ganger, og den skrives ut igjen hver gang den brukes.")}</p>
          </div>
        );
      }
    },
    {
      id: 3, title: "3-CNF-SAT", C: function T14t3() {
        return (
          <div>
            <h3>CNF og 3-CNF</h3>
            <N14ThreeCnfFig />
            <div className="rule"><b>Ledd (klausul):</b> {rt("en ELLER-sammenheng av literaler, for eksempel $x \\vee \\neg y \\vee z$. En literal er en variabel eller dens negasjon.")}</div>
            <div className="rule"><b>CNF:</b> {rt("en konjunksjon av ledd. Leddene er koblet med OG.")}</div>
            <div className="rule"><b>3-CNF:</b> {rt("CNF der hvert ledd har nøyaktig tre literaler. SAT tillater ledd av alle størrelser, og 3-CNF-SAT gjør det strengere.")}</div>
            <div className="rule"><b>3-CNF-SAT:</b> {rt("instans: en formel på 3-CNF-form. Spørsmål: kan den være sann? Sertifikatet er tilordningen, og den sjekkes i polynomisk tid.")}</div>
            <h3>Reduksjon: SAT ≤ 3-CNF-SAT</h3>
            <N14SatStepper />
            <N14Red navn="SAT ≤ 3-CNF-SAT" rows={[
              "SAT: en logisk formel $\\varphi$, med ¬, ∧, ∨, → og ↔.",
              "Eksempelet fra lysark 30: $\\varphi = ((x_1 \\to x_2) \\vee \\neg((\\neg x_1 \\leftrightarrow x_3) \\vee x_4)) \\wedge \\neg x_2$.",
              "Ny variabel for hver delformel i syntakstreet. Hver delformel gjøres om til CNF med sannhetstabell. Et ledd med to literaler, $(a \\vee b)$, fylles ut med en hjelpevariabel $p$: $(a \\vee b \\vee p) \\wedge (a \\vee b \\vee \\neg p)$.",
              "En formel $\\varphi'$ på 3-CNF-form.",
              "$\\varphi$ er sann ⇔ $\\varphi'$ er sann, fordi hjelpevariablene er bestemt av $x$-verdiene.",
              "Hver delformel gir et konstant antall ledd. Størrelsen er polynomisk i størrelsen på $\\varphi$.",
              "3-CNF-SAT er NP-komplett: i NP, og SAT reduserer til det."
            ]} />
            <div className="warn"><b>Snubletråd:</b> {rt("å bruke sannhetstabell på hele formelen gir eksponentiell størrelse. Vi bruker sannhetstabell bare for én likhet om gangen, med høyst tre variabler, slik at størrelsen forblir polynomisk.")}</div>
          </div>
        );
      }
    },
    {
      id: 4, title: "CLIQUE", C: function T14t4() {
        return (
          <div>
            <h3>Et konkret eksempel først</h3>
            <N14CliqueVcFig mode="G" />
            <p className="small muted">{rt("Klikken {1, 2, 4, 5} er markert i [[green:grønt]]. Alle de 6 parene er kanter i G, så den er en 4-klikk.")}</p>
            <div className="rule"><b>CLIQUE:</b> {rt("instans: en urettet graf $G$ og et heltall $k$. Spørsmål: finnes en klikk med $k$ noder? En klikk er noder der alle parene er kanter.")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("mengden av $k$ noder. Vi sjekker at alle $\\binom{k}{2}$ parene er kanter. Dermed er CLIQUE i NP.")}</div>
            <h3>Reduksjon: 3-CNF-SAT ≤ CLIQUE</h3>
            <N14CliqueStepper />
            <N14Red navn="3-CNF-SAT ≤ CLIQUE" rows={[
              "3-CNF-SAT: en formel med $k$ ledd, der hvert ledd har tre literaler.",
              "$\\varphi = (x_1 \\vee \\neg x_2 \\vee \\neg x_3) \\wedge (\\neg x_1 \\vee x_2 \\vee x_3) \\wedge (x_1 \\vee x_2 \\vee x_3)$, med $k = 3$.",
              "Én node per literal, 9 noder. Kant mellom literaler i ulike ledd, unntatt motsatte literaler. Ingen kant innen et ledd. Vi setter $k$ lik antall ledd.",
              "En graf $G$ med 9 noder og målet $k = 3$.",
              "Ja ⇒: en tilordning gir én sann literal per ledd, og de sanne literalene er ikke motsatte, så de danner en klikk. Ja ⇐: en 3-klikk har én literal per ledd, og de er ikke motsatte, så de kan settes sanne samtidig.",
              "Med $3k$ noder er det høyst $\\binom{3k}{2}$ kanter, altså polynomisk.",
              "CLIQUE er NP-komplett: i NP, og 3-CNF-SAT reduserer til det."
            ]} />
            <div className="warn"><b>Snubletråd:</b> {rt("kanter mellom motsatte literaler, som $x_1$ og $\\neg x_1$, må fjernes. Ellers kan en klikk velge $x_1$ og $\\neg x_1$ sammen, og da finnes ingen tilordning.")}</div>
          </div>
        );
      }
    },
    {
      id: 5, title: "VERTEX-COVER", C: function T14t5() {
        return (
          <div>
            <h3>Nodedekke og uavhengig mengde</h3>
            <div className="rule"><b>Nodedekke:</b> {rt("en mengde noder der hver kant har minst ett endepunkt i mengden.")}</div>
            <div className="rule"><b>Uavhengig mengde:</b> {rt("en mengde noder der det ikke er kanter mellom to av dem. Komplementet av et nodedekke er en uavhengig mengde.")}</div>
            <div className="rule"><b>VERTEX-COVER:</b> {rt("instans: en urettet graf $G$ og et heltall $k$. Spørsmål: finnes et nodedekke med $k$ noder?")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("mengden av $k$ noder. Vi sjekker at hver kant dekkes. Dermed er VERTEX-COVER i NP.")}</div>
            <h3>Reduksjon: CLIQUE ≤ VERTEX-COVER</h3>
            <N14VcStepper />
            <N14Red navn="CLIQUE ≤ VERTEX-COVER" rows={[
              "CLIQUE: en graf $G$ og et tall $k$.",
              "Grafen $G$ med klikken $\\{1, 2, 4, 5\\}$ for $k = 4$.",
              "Komplementgrafen $\\bar{G}$: der $G$ har en kant, har $\\bar{G}$ ingen, og omvendt. Vi setter $k' = |V| - k$.",
              "Grafen $\\bar{G}$ og målet $k' = 2$.",
              "Ja ⇒: en klikk i $G$ er en uavhengig mengde i $\\bar{G}$, og nodene utenfor den dekker alle kantene i $\\bar{G}$. Ja ⇐: nodene utenfor et dekk med høyst $|V|-k$ noder er minst $k$ uavhengige noder i komplementet. De er parvis naboer i $G$.",
              "Komplementet bygges på $O(|V|^2)$ tid.",
              "VERTEX-COVER er NP-komplett: i NP, og CLIQUE reduserer til det."
            ]} />
            <div className="warn"><b>Snubletråd:</b> {rt("riktig mål er $k' = |V| - k$, ikke $k$. Ellers blir reduksjonen feil.")}</div>
            <ExamSection title="Eksamensoppgaver: nodedekke og dominerende mengde" ids={["e24a-11", "e16d-20", "e23a-20"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "HAM-CYCLE", C: function T14t6() {
        return (
          <div>
            <h3>Sykel, sti og Hamilton-sykel</h3>
            <p className="small muted">{rt("Grafen er lysark 127-grafen med 6 noder. En hamiltonsykel besøker hver node én gang og kommer tilbake til start. En sti stopper uten å komme tilbake.")}</p>
            <N14CycleCompareFig />
            <div className="rule"><b>HAM-CYCLE:</b> {rt("instans: en urettet graf. Spørsmål: finnes en sykel som besøker hver node nøyaktig én gang?")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("en rekkefølge av nodene. Vi sjekker at hver node forekommer én gang og at etterfølgende noder, også siste og første, er naboer. Dermed er HAM-CYCLE i NP.")}</div>
            <h3>Reduksjon: VERTEX-COVER ≤ HAM-CYCLE</h3>
            <N14VcHamStepper />
            <N14Red navn="VERTEX-COVER ≤ HAM-CYCLE (idé)" rows={[
              "VERTEX-COVER: en graf $G$ og et tall $k$.",
              "Grafen $G$ med målet $k$.",
              "En widget per kant, med tre måter å gå gjennom den på. En liste per node, av widgetene til kantene ut av noden. $k$ selektornoder, som gjør at sykelen velger akkurat $k$ nodelister.",
              "Grafen $G'$ som består av widgetene, listene og selektorene.",
              "Ja ⇒: et nodedekke med $k$ noder gir en sykel som går gjennom listene til de valgte nodene, og dekker alle widgetene. Ja ⇐: en hamiltonsykel velger én av de tre måtene i hver widget, og det gir et nodedekke med $k$ noder.",
              "Antall widgeter er lik antall kanter, og listene og selektorene er lineære i størrelsen på $G$.",
              "HAM-CYCLE er NP-komplett: i NP, og VERTEX-COVER reduserer til det. Den fulle konstruksjonen (12 noder per kant) står i CLRS 34.5.3."
            ]} />
            <h3>Videre: lengste enkle vei (N5)</h3>
            <p>{rt("Forelesningen fortsetter fra HAM-CYCLE: vi reduserer videre til lengste enkle vei (lysark 120).")}</p>
            <N14Red navn="HAM-CYCLE ≤ LONG-PATH (N5)" rows={[
              "HAM-CYCLE: en graf $G$ med $n$ noder.",
              "En graf $G$ med $n$ noder, for eksempel grafen fra eksemplet over.",
              "Vi kopierer node 1 til en ny node $1'$ med de samme naboene. Vi spør om det finnes en enkel sti fra 1 til $1'$ med minst $n$ kanter.",
              "Grafen $G'$ med én ekstra node, og målet $k = n$.",
              "Ja ⇒: en hamiltonsykel $1 \\to \\dots \\to 1$ i $G$ blir en sti $1 \\to \\dots \\to 1'$ med $n$ kanter. Ja ⇐: stien besøker alle de $n$ nodene i $G$ én gang, og siste kant går til en nabo av 1, så vi kan lukke sykelen.",
              "Kopier grafen og legg til én kant per nabo av den dupliserte noden. Det tar lineær tid med kantliste.",
              "LONG-PATH er NP-hard (N5). Den er også i NP, så den er NP-komplett."
            ]} />
            <ExamSection title="Eksamensoppgaver: HAM-CYCLE og lengste enkle vei" ids={["e23a-8", "e26a-20", "e24a-8"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "TSP", C: function T14t7() {
        return (
          <div>
            <h3>Rundtur med kostnad</h3>
            <div className="rule"><b>TSP:</b> {rt("instans: en komplett graf med heltallige kantkostnader og terskel $k$. Spørsmål: finnes en rundtur som besøker hver node én gang før den går tilbake til start, med total kostnad $\\leq k$?")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("en rekkefølge av nodene. Vi summerer kostnadene langs rundturen. Dermed er TSP i NP.")}</div>
            <h3>Reduksjon: HAM-CYCLE ≤ TSP</h3>
            <N14TspStepper />
            <N14Red navn="HAM-CYCLE ≤ TSP" rows={[
              "HAM-CYCLE: en urettet graf $G$.",
              "Grafen $G$ fra lysark 127, med 6 noder.",
              "Komplett graf på de samme nodene. Kanter i $G$ får kostnad $0$, og andre kanter får kostnad $1$. Vi setter $k = 0$.",
              "En komplett graf med kostnader 0 og 1, og $k = 0$.",
              "Ja ⇒: hamiltonsykelen i $G$ gir en rundtur med kostnad 0. Ja ⇐: en rundtur med kostnad 0 bruker bare kanter i $G$, og den besøker hver node én gang.",
              "Den komplette grafen har $\\binom{V}{2}$ kanter, altså polynomisk mange.",
              "TSP er NP-komplett: i NP, og HAM-CYCLE reduserer til det."
            ]} />
            <div className="warn"><b>Snubletråd:</b> {rt("TSP i reduksjonen er en komplett graf, så vi må legge til kanter med kostnad $1$. Ellers finnes ikke rundturen.")}</div>
            <p className="small muted">{rt("Lysark 129: det er ukjent om euklidsk TSP (punkter i planet) er i NP. Det er uavklart om vi kan sjekke en sum av kvadratrøtter mot en grense i polynomisk tid.")}</p>
            <ExamSection title="Eksamensoppgaver: TSP" ids={["e19n-17", "e25a-7"]} />
          </div>
        );
      }
    },
    {
      id: 8, title: "SUBSET-SUM", C: function T14t8() {
        return (
          <div>
            <h3>Et konkret eksempel først</h3>
            <div className="rule"><b>SUBSET-SUM:</b> {rt("instans: en liste med ikke-negative heltall $a_1, \\ldots, a_n$ og et mål $t$. Spørsmål: finnes en delmengde med sum $t$?")}</div>
            <p className="small muted">{rt("Eksempel: $S = \\{1, 2, 4, 7, 9\\}$ og $t = 12$. Svaret er ja, for $1 + 2 + 9 = 12$.")}</p>
            <div className="rule"><b>Sertifikat:</b> {rt("indeksene til de valgte tallene. Sjekk at de er gyldige og ulike, og summer tallene i polynomisk tid. Dermed er SUBSET-SUM i NP.")}</div>
            <h3>Reduksjon: 3-CNF-SAT ≤ SUBSET-SUM</h3>
            <p>{rt("Vi antar to enkle ting om formelen (lysark 133–135): ingen ledd inneholder både $x$ og $\\neg x$, og hver variabel står i minst ett ledd.")}</p>
            <div className="rule"><b>Tallene:</b> {rt("hver literal har ett tall. Tallet har et siffer per variabel, og et siffer per ledd. Tallet for $x_i$ har $1$ i sifferet til $x_i$, og $1$ i sifferet til hvert ledd der $x_i$ står. Tallet for $\\neg x_i$ gjør det samme med $\\neg x_i$.")}</div>
            <div className="rule"><b>Slakk:</b> {rt("hvert ledd har to slakktall, med verdiene $1$ og $2$. Sifferet for leddet i målet er $4$. Et ledd får $1$, $2$ eller $3$ fra de sanne literalene, og slakket fyller opp til $4$.")}</div>
            <N14SubsetStepper />
            <N14Red navn="3-CNF-SAT ≤ SUBSET-SUM" rows={[
              "3-CNF-SAT: en formel med variabler $x_1, \\ldots, x_n$ og ledd $C_1, \\ldots, C_k$.",
              "Formelen over, med $n = 3$ og $k = 4$ (variabler i kolonner, ledd i kolonnene (4)–(7)).",
              "To tall per variabel ($x_i$ og $\\neg x_i$), og to slakktall per ledd. Målet har $1$ på variabelsifrene og $4$ på leddsifrene.",
              "Mengden $S$ med tallene og målet $t = 1114444$.",
              "Ja ⇒: velg $x_i$ eller $\\neg x_i$ etter tilordningen, og slakk for å fylle opp til 4. Det går hvis minst én literal er sann i hvert ledd. Ja ⇐: sifferet for hver variabel tvinger én av $x_i$ og $\\neg x_i$, og hvert ledd tvinger minst én sann literal.",
              "Hver kolonne har sum under 10 selv om alle tall velges, så ingen mente blander kolonnene. Det er $2n+2k$ tall med $n+k$ sifre hver. Det er polynomisk, men tallene er store.",
              "SUBSET-SUM er NP-komplett: i NP, og 3-CNF-SAT reduserer til det."
            ]} />
            <div className="warn"><b>Snubletråd:</b> {rt("tallene blir store, og for at reduksjonen skal fungere må vi kunne håndtere dem. Lysark 149 peker på dette: tallene har polynomisk mange siffer, og det er ikke konstant størrelse i RAM-modellen.")}</div>
            <h3>Reduksjon videre: SUBSET-SUM ≤ binært ryggsekkproblem (N4)</h3>
            <N14Red navn="SUBSET-SUM ≤ binært ryggsekkproblem" rows={[
              "SUBSET-SUM: tallene $a_1, \\ldots, a_n$ og målet $t$.",
              "Tallene og målet fra eksempelet: $S = \\{1, 2, 4, 7, 9\\}$, $t = 12$.",
              "Verdi lik vekt for hver gjenstand: $v_i = w_i = a_i$. Kapasitet $W = t$, og verdimål $k = t$.",
              "Gjenstander med $v_i = w_i = a_i$, kapasitet $W = 12$ og verdimål $k = 12$.",
              "Ja ⇒: en delmengde med sum $t$ gir et valg med vekt $t$ og verdi $t$. Ja ⇐: et valg med vekt $\\leq t$ og verdi $\\geq t$ har vekt og verdi lik $t$, altså delsum $t$.",
              "Polynomisk i bitlengden. Vi kopierer de binærkodede tallene til vekter, verdier og grenser.",
              "Det binære ryggsekkproblemet er NP-hardt (N4)."
            ]} />
            <div className="warn"><b>Snubletråd:</b> {rt("tabellmetoden for binær ryggsekk tar $\\Theta(nW)$ for $n$ gjenstander og positiv heltallskapasitet $W$. Tiden er pseudopolynomisk fordi $W$ kan være eksponentielt stor i bitlengden.")}</div>
            <ExamSection title="Eksamensoppgave: spilleliste og SUBSET-SUM" ids={["e23d-9a"]} />
          </div>
        );
      }
    },
    {
      id: 9, title: "Eksamensrepetisjon", C: function T14t9() {
        return (
          <div>
            <h3>Hva må du kunne?</h3>
            <N14Table head={["Kategori", "Innhold"]} rows={[
              ["[[green:Må kunne til eksamen]]", "bevisoppskriften i fem steg (N1, N6). Listen over de NP-komplette problemene (N2). Retningen i hver reduksjon. Knapsack og lengste enkle vei er NP-harde (N4, N5)."],
              ["[[pink:Må forstå]]", "ideen i hver reduksjon: hvilke ledd, noder, kanter eller tall som svarer til hva i det andre problemet, og hvorfor svaret bevares begge veier."],
              ["[[orange:Trenger ikke i detalj]]", "den interne konstruksjonen av hver gadget og de fulle NP-kompletthetsbevisene."]
            ]} />
            <h3>Reduksjonene i én tabell</h3>
            <N14Table head={["Fra (kjent)", "Til (nytt)", "Konstruksjon i ett ord"]} rows={[
              ["CIRCUIT-SAT", "SAT", "ett ledd per port"],
              ["SAT", "3-CNF-SAT", "hjelpevariabler per delformel"],
              ["3-CNF-SAT", "CLIQUE", "én node per literal"],
              ["CLIQUE", "VERTEX-COVER", "komplement, med $|V| − k$"],
              ["VERTEX-COVER", "HAM-CYCLE", "widgets og selektorer (idé)"],
              ["HAM-CYCLE", "TSP", "kostnad $0$ og $1$, grense $k = 0$"],
              ["3-CNF-SAT", "SUBSET-SUM", "tall per literal, og slakk per ledd"],
              ["SUBSET-SUM", "binært ryggsekkproblem", "verdi lik vekt"],
              ["HAM-CYCLE", "lengste enkle vei", "dupliser én node (forelesning 13)"]
            ]} />
            <h3>Problemene i én tabell</h3>
            <N14Table head={["Problem", "Sertifikat", "Reduser fra", "Husk"]} rows={[
              ["[[pink:CIRCUIT-SAT]]", "innverdier", "alt i NP (Cook-Levin)", "første NPC"],
              ["[[pink:SAT]]", "sanne verdier", "CIRCUIT-SAT", "ett ledd per port"],
              ["[[pink:3-CNF-SAT]]", "sanne verdier", "SAT", "hvert ledd har $3$ literaler"],
              ["[[pink:CLIQUE]]", "$k$ noder", "3-CNF-SAT", "ingen kant mellom motsatte literaler"],
              ["[[pink:VERTEX-COVER]]", "$k$ noder", "CLIQUE", "komplement, med $|V| - k$"],
              ["[[pink:HAM-CYCLE]]", "rekkefølge", "VERTEX-COVER", "widgets og selektorer"],
              ["[[pink:TSP]]", "rundtur", "HAM-CYCLE", "kostnad $0$ og $1$, grense $k = 0$"],
              ["[[pink:SUBSET-SUM]]", "delmengde", "3-CNF-SAT", "slakk, sifferet $4$ i målet"],
              ["[[orange:Binært ryggsekkproblem]]", "valg", "SUBSET-SUM", "verdi = vekt"],
              ["[[orange:Lengste enkle vei]]", "sti", "HAM-CYCLE", "dupliser én node (forelesning 13)"]
            ]} />
            <div className="rule"><b>Retning:</b> {rt("hver pil går fra et kjent NPC-problem til et nytt. Kjeden viser at alle problemene er like vanskelige.")}</div>
            <div className="rule"><b>Huskeregel:</b> reduser fra det vanskelige problemet, og sjekk ja og nei i begge retninger.</div>
            <div className="warn"><b>Eksamensfeller:</b> {rt("retningen (reduser fra kjent NPC). Klikk i $G$ gir nodedekke med $|V| - k$, ikke $k$. NP-harde problemer trenger ikke være i NP. $P = NP$ er åpent. Pseudopolynomisk er ikke polynomisk.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("$A\\le_P B$ betyr at en polynomisk løsning for $B$ gir en polynomisk løsning for $A$. For å slutte motsatt vei trenger vi en reduksjon fra $B$ til $A$. En polynomisk løsning for ett NP-komplett problem gir $P=NP$.")}</div>
          </div>
        );
      }
    }
  ]
};

LECTURE14.themes = LECTURE14.themes.map(t => ({ ...t, C: withN14(t.C) }));
export const LECTURE_ENTRY_14 = LECTURE14;
