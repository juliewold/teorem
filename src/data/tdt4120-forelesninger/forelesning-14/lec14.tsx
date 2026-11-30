// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
// ---------- Forelesning 14: NP-komplette problemer (ordinært eksamenspensum) ----------
// Pensum: CLRS kap. 34.4 og 34.5, og læringsmål N1–N6 i pensumheftet 2026 (side 16).
// Lysarkene forelesn14.pdf (153 sider) er kilden. Figurene for 3-CNF-SAT → CLIQUE (lysark 70), SAT (lysark 30)
// og SUBSET-SUM-tabellen (lysark 137–148) er sett som bilder. Reduksjonene er kontrollert mot lysarkene.
// Lysarkene har ingen pseudokode for NP-komplette problemer, så det finnes ingen pseudokode her.
// Grafen i tema 6 er samme graf som i forelesning 13, slik at HAM-CYCLE-eksemplet er det samme som før.
import * as React from "react";
import { SRC_23A, SRC_23D, SRC_25A, SRC_26A } from "../eksamen/lec1-eksamenskort";
import { ExamSection, rt } from "../shared/felles-komponenter";
import { N13_EDGES, N13_NODES } from "../forelesning-13/lec13";
import { ReservertHoyde } from "../shared/felles-stabil-hoyde";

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
    id: "e19n-17", lecture: 14, theme: 6, year: 2019, term: "november 2019", oppg: 17,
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
    id: "e23d-9a", lecture: 14, theme: 7, year: 2023, term: "12. desember 2023", oppg: 9,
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
      { t: "Finn størrelsen k med binærsøk på 1 … |V|. Fjern så en node v og spør A om resten har et nodedekke med k − 1 noder. Hvis ja, fjern v permanent. Hvis nei, behold v. Gjenta.", ok: true },
      { t: "Sjekk alle nodene én gang. Hvis en node dekker flere kanter enn en annen, ta den med.", ok: false },
      { t: "Kjør A på hele grafen med k = 1, 2, 3, … og ta med alle nodene som A sier ja til.", ok: false },
      { t: "Finn en maksimal klikk i komplementgrafen. Da er komplementet av klikken et minst mulig nodedekke.", ok: false }
    ],
    steps: [
      "A svarer bare ja eller nei. Først må vi finne den minste størrelsen k. Binærsøk på 1 … |V| gjør det med få kall til A.",
      "Fjern en node v og de tilstøtende kantene. Spør A om resten har et nodedekke med k − 1 noder.",
      "Hvis ja, må v være med i det minste dekket, så vi tar den med. Hvis nei, kan v ikke være med, og vi forkaster den.",
      "Når alle nodene er sjekket, er mengden av de tatt med noder et minst mulig nodedekke."
    ],
    thinking: ["Hva spør vi A om etter at vi har fjernet v?"],
    traps: [
      { t: "Grådig dekning", why: "Den nodene som dekker flest kanter, gir ikke alltid et minst mulig dekke. Vi må få ja/nei fra A." },
      { t: "Alle k", why: "Å kjøre A med alle k gir bare størrelsen, ikke et dekke." }
    ],
    answer: "[[green:Binærsøk på størrelsen k, og for hver node: fjern den og spør om resten har et dekke med k − 1 noder. Behold noden bare hvis svaret er nei.]]"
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
    id: "e23a-18", lecture: 14, theme: 2, year: 2023, term: "10. august 2023", oppg: 18,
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
    id: "e25a-7", lecture: 14, theme: 6, year: 2025, term: "5. august 2025", oppg: 7,
    title: "Euklidsk TSP der noder kan besøkes flere ganger", source: SRC_25A,
    text: [
      "Gløgsund spiller et spill der hun skal utforske et sett med landsbyer. Hun mener det er omtrent som handelsreiseproblemet (TSP), men det er to forskjeller: 1. nodene er punkter i planet, og kostnaden er avstanden i rett linje. 2. Hun kan besøke en node flere ganger.",
      "Hjelp Gløgsund, ved å enten finne en effektiv algoritme for problemet, eller ved å bruke en reduksjon til å vise at det er NP-hardt. Forklar svaret ditt. (Oppgave 8, der spillet også har teleportasjon, er ikke tatt med her.)"
    ],
    note: "Svaralternativene er laget for kortet. Fasit er fra løsningsforslaget: euklidsk TSP er NP-hardt, og det å besøke noder flere ganger endrer ikke svaret.",
    ownOptions: true,
    options: [
      { t: "Det er NP-hardt. Å besøke noder flere ganger lønner seg aldri, fordi trekantulikheten gjør at direkte veier ikke er lengre enn omveier. Reduksjonen fra TSP er derfor triviell.", ok: true },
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

// Forklaring av fargene i forelesningen. Vises én gang per tema, der fargene brukes.
export function N14Legend() {
  return (
    <p className="small" style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", margin: "6px 0" }}>
      {rt("[[pink:rosa]] NP-komplett · [[orange:oransje]] NP-hard · [[green:grønn]] valgt, gyldig eller sertifikat · [[red:rød]] ugyldig · [[amber:ravgul pil]] reduksjon")}
    </p>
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

// Stegvis figur: knapper for forrige og neste steg. Figuren og teksten endrer seg for hvert steg.
export function N14Stepper({ steps, render, label }) {
  const [i, setI] = React.useState(0);
  const n = steps.length;
  // Hvert steg med sin indeks, så figuren og teksten kan måles på forhånd (stabil høyde).
  const items = React.useMemo(() => steps.map((s, k) => ({ s, k })), [steps]);
  const btn = { padding: "6px 12px", borderRadius: 8, border: "1px solid var(--line)", background: "var(--surface)", color: "var(--fg)", fontWeight: 700, cursor: "pointer" };
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 12, padding: 12, margin: "10px 0", background: "var(--surface)" }}>
      <div className="small muted">{label + " · steg " + (i + 1) + " av " + n}</div>
      <div style={{ margin: "6px 0" }}>
        <ReservertHoyde steg={items} st={items[i]} vis={x => render(x.k)} />
      </div>
      <ReservertHoyde steg={items} st={items[i]} vis={x => <p style={{ margin: "6px 0", minHeight: 40 }}>{rt(x.s)}</p>} />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button style={btn} disabled={i === 0} onClick={() => setI(Math.max(0, i - 1))}>← Forrige</button>
        <button style={btn} disabled={i === n - 1} onClick={() => setI(Math.min(n - 1, i + 1))}>Neste →</button>
        <button style={btn} onClick={() => setI(0)}>Start på nytt</button>
      </div>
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
        return <line key={"e" + i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={c || "var(--line)"} strokeWidth={c ? 4 : 2} strokeDasharray={ew && ew[i] === "dash" ? "5 4" : undefined} />;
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

// ---------- Eksempelgrafen fra lysark 83–87 (CLIQUE og VERTEX-COVER) ----------
// G har 6 noder og 10 kanter. En klikk med 4 noder er {1, 2, 4, 5}. Komplementet Ḡ har 5 kanter.
// Et nodedekke med 2 noder i Ḡ er {3, 6}. Komplementet av klikken er den uavhengige mengden i Ḡ.
export const N14_P = { "4": [40, 25], "5": [125, 25], "3": [24, 85], "6": [146, 85], "2": [40, 145], "1": [125, 145] };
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
        {box(6, 96, "KNAPSACK", nph.cls, nph.soft, nph.col)}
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

// ---------- CIRCUIT-SAT og SAT ----------
// Krets for CIRCUIT-SAT. Den er et lite eksempel: y = (x1 ∨ x2) ∧ ¬x3.
export function N14SmallCircuitFig({ hi }) {
  const H = hi || {};
  const wire = { stroke: "#64748b", strokeWidth: 2, fill: "none" };
  const gate = (x, y, w, h, t, key) => (
    <g key={key}>
      <rect x={x} y={y} width={w} height={h} rx="8" style={{ fill: "var(--surface)", stroke: H[key] || "var(--fg)", strokeWidth: 2.5 }} />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>{t}</text>
    </g>
  );
  const sig = (x, y, t, key) => (
    <g key={key}>
      <circle cx={x} cy={y} r="15" style={{ fill: "var(--surface)", stroke: H[key] || "var(--fg)", strokeWidth: 2.5 }} />
      <text x={x} y={y + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 800 }}>{t}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 360 180" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Krets med OR, NOT og AND">
      {sig(24, 40, "x1", "x1")}
      {sig(24, 100, "x2", "x2")}
      {sig(24, 150, "x3", "x3")}
      {gate(110, 30, 60, 40, "OR", "g1")}
      {gate(110, 124, 60, 36, "NOT", "g2")}
      {gate(220, 70, 60, 40, "AND", "y")}
      <path d="M39,40 H110" style={wire} />
      <path d="M39,100 H100 V60 H110" style={wire} />
      <path d="M39,150 H110" style={wire} />
      <path d="M170,50 H190 V80 H220" style={wire} />
      <path d="M170,142 H195 V108 H220" style={wire} />
      <path d="M280,90 H330" style={{ stroke: K.ok, strokeWidth: 3, fill: "none" }} />
      <text x="338" y="95" style={{ fill: K.ok, fontSize: 14, fontWeight: 800 }}>y</text>
      <text x="140" y="22" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>g1</text>
      <text x="140" y="172" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>g2</text>
    </svg>
  );
}

// Trinn for CIRCUIT-SAT → SAT. Hvert signal blir en variabel, og hver port blir ett ledd.
export const N14_CIRC_STEPS = [
  "Kretsen $y = (x_1 \\vee x_2) \\wedge \\neg x_3$. Spørsmålet: finnes en inngang der utgangen $y$ blir $1$?",
  "Gi hvert signal sin egen variabel: $x_1, x_2, x_3, g_1, g_2$ og $y$. Hver port er nå en sammenheng mellom variablene.",
  "Hver port blir ett lite ledd: $g_1 \\leftrightarrow (x_1 \\vee x_2)$, $g_2 \\leftrightarrow \\neg x_3$ og $y \\leftrightarrow (g_1 \\wedge g_2)$.",
  "Krev at utgangen er $1$: legg til leddet $y$. Da er $\\varphi = y \\wedge (g_1 \\leftrightarrow (x_1 \\vee x_2)) \\wedge (g_2 \\leftrightarrow \\neg x_3) \\wedge (y \\leftrightarrow (g_1 \\wedge g_2))$.",
  "$\\varphi$ er sann nøyaktig når kretsen gir $1$ ut. Hver port gir bare et konstant antall ledd, så reduksjonen er polynomisk."
];

export function N14CircuitStepper() {
  const formulas = [
    <span key="a">{rt("$y = (x_1 \\vee x_2) \\wedge \\neg x_3$")}</span>,
    <span key="b">{rt("variablene: $x_1, x_2, x_3, g_1, g_2, y$")}</span>,
    <span key="c">{rt("$g_1 \\leftrightarrow (x_1 \\vee x_2)$, $g_2 \\leftrightarrow \\neg x_3$, $y \\leftrightarrow (g_1 \\wedge g_2)$")}</span>,
    <span key="d">{rt("$\\varphi = y \\wedge (g_1 \\leftrightarrow (x_1 \\vee x_2)) \\wedge (g_2 \\leftrightarrow \\neg x_3) \\wedge (y \\leftrightarrow (g_1 \\wedge g_2))$")}</span>,
    <span key="e">{rt("$\\varphi$ er sann nøyaktig når kretsen gir $1$ ut")}</span>
  ];
  const hi = [{}, { x1: K.ok, x2: K.ok, x3: K.ok }, { g1: K.nph, g2: K.nph }, { y: K.npc }, { y: K.ok }];
  return (
    <N14Stepper label="CIRCUIT-SAT → SAT" steps={N14_CIRC_STEPS} render={(i) => (
      <div>
        <N14SmallCircuitFig hi={hi[i]} />
        <div className="small" style={{ marginTop: 4, textAlign: "center" }}>{formulas[i]}</div>
      </div>
    )} />
  );
}

// ---------- SAT og 3-CNF-SAT ----------
// Tre små figurer for AND, OR og NOT, med sannhetsverdier. Brukes før CNF-definisjonen.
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

// Eksempelet fra lysark 30: φ = ((x1 → x2) ∨ ¬((¬x1 ↔ x3) ∨ x4)) ∧ ¬x2.
export const N14_SAT_STEPS = [
  "Formelen φ = ((x1 → x2) ∨ ¬((¬x1 ↔ x3) ∨ x4)) ∧ ¬x2 er ikke i CNF, fordi ∨ og ¬ ligger innpakket rundt andre ledd.",
  "Syntakstreet: gi hver delformel en ny variabel y1 … y6. Da blir φ′ en konjunksjon av likheter: y1 ∧ (y1 ↔ (y2 ∧ ¬x2)) ∧ (y2 ↔ (y3 ∨ y4)) ∧ (y3 ↔ (x1 → x2)) ∧ (y4 ↔ ¬y5) ∧ (y5 ↔ (y6 ∨ x4)) ∧ (y6 ↔ (¬x1 ↔ x3)).",
  "CNF: hver likhet har høyst tre variabler, så vi skriver den som CNF med sannhetstabell. Hver likhet får da et lite antall ledd.",
  "3-CNF: ledd med færre enn tre literaler får en ekstra variabel p, og vi bruker to ledd: (a ∨ b) blir (a ∨ b ∨ p) ∧ (a ∨ b ∨ ¬p). Da er φ‴ i 3-CNF, og den er sann nøyaktig når φ er sann."
];

export function N14SatStepper() {
  return (
    <N14Stepper label="SAT → 3-CNF-SAT" steps={N14_SAT_STEPS} render={(i) => (
      <div className="small" style={{ fontSize: 14, lineHeight: 1.6, textAlign: "center" }}>
        {i === 0 && rt("$\\varphi = ((x_1 \\to x_2) \\vee \\neg((\\neg x_1 \\leftrightarrow x_3) \\vee x_4)) \\wedge \\neg x_2$")}
        {i === 1 && rt("$y_1 \\wedge (y_1 \\leftrightarrow (y_2 \\wedge \\neg x_2)) \\wedge (y_2 \\leftrightarrow (y_3 \\vee y_4)) \\wedge (y_3 \\leftrightarrow (x_1 \\to x_2)) \\wedge (y_4 \\leftrightarrow \\neg y_5) \\wedge (y_5 \\leftrightarrow (y_6 \\vee x_4)) \\wedge (y_6 \\leftrightarrow (\\neg x_1 \\leftrightarrow x_3))$")}
        {i === 2 && rt("Hver likhet blir CNF med sannhetstabell, og hver likhet har høyst $3$ variabler.")}
        {i === 3 && rt("$(a \\vee b) \\to (a \\vee b \\vee p) \\wedge (a \\vee b \\vee \\neg p)$, der $p$ er en ny variabel")}
      </div>
    )} />
  );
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
export const N14_LIT = [
  { id: "A1", t: "x1", c: 0, p: [60, 40] }, { id: "A2", t: "¬x2", c: 0, p: [60, 110] }, { id: "A3", t: "¬x3", c: 0, p: [60, 180] },
  { id: "B1", t: "¬x1", c: 1, p: [180, 40] }, { id: "B2", t: "x2", c: 1, p: [180, 110] }, { id: "B3", t: "x3", c: 1, p: [180, 180] },
  { id: "C1", t: "x1", c: 2, p: [300, 40] }, { id: "C2", t: "x2", c: 2, p: [300, 110] }, { id: "C3", t: "x3", c: 2, p: [300, 180] }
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

export const N14_CLIQUE_STEPS = [
  "Formelen φ = (x1 ∨ ¬x2 ∨ ¬x3) ∧ (¬x1 ∨ x2 ∨ x3) ∧ (x1 ∨ x2 ∨ x3). Den har k = 3 ledd, så vi leter etter en klikk med 3 noder.",
  "Lag én node for hver literal, og grupper dem etter ledd. Det blir 9 noder. Ingen kanter innen samme ledd.",
  "Legg til kanter mellom literaler i ulike ledd, unntatt motsatte literaler som x1 og ¬x1. En klikk kan da bare velge literaler som kan være sanne samtidig.",
  "En klikk med 3 noder: ¬x2, x3 og x3. Den gir x2 = 0 og x3 = 1, og da er alle ledd sanne. Omvendt: en tilordning som gjør φ sann, gir én sann literal per ledd, og de danner en klikk."
];

export function N14CliqueStepper() {
  return (
    <N14Stepper label="3-CNF-SAT → CLIQUE" steps={N14_CLIQUE_STEPS} render={(i) => (
      <div>
        <N14Graph
          nodes={Object.fromEntries(N14_LIT.map(v => [v.id, v.p]))}
          edges={i >= 2 ? N14_LIT_EDGES : []}
          lab={Object.fromEntries(N14_LIT.map(v => [v.id, v.t]))}
          hi={i === 3 ? Object.fromEntries(N14_LIT_CLIQUE.map(v => [v, K.ok])) : {}}
          he={i === 3 ? { "A2|B3": K.ok, "A2|C3": K.ok, "B3|C3": K.ok } : {}}
          w={360} h={210}
        />
        <div className="small muted" style={{ display: "flex", justifyContent: "space-around", maxWidth: 380, margin: "0 auto" }}>
          <span>ledd 1</span><span>ledd 2</span><span>ledd 3</span>
        </div>
      </div>
    )} />
  );
}

// ---------- CLIQUE → VERTEX-COVER ----------
export const N14_VC_STEPS = [
  "G har en klikk med k = 4 noder: {1, 2, 4, 5}. Alle de 6 parene er kanter i G.",
  "Ḡ er komplementet: den har en kant der G ikke har det. Klikken i G er uavhengig i Ḡ, altså ingen kanter mellom dem i Ḡ.",
  "Da utgjør de andre nodene, {3, 6}, et nodedekke i Ḡ: hver kant i Ḡ må ha et endepunkt utenfor den uavhengige mengden.",
  "Generelt: G har en k-klikk hvis og bare hvis Ḡ har et nodedekke med |V| − k noder. Her er |V| − k = 6 − 4 = 2."
];

export function N14VcStepper() {
  return (
    <N14Stepper label="CLIQUE → VERTEX-COVER" steps={N14_VC_STEPS} render={(i) => (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div className="small muted">G</div>
          <N14CliqueVcFig mode="G" />
        </div>
        <div style={{ textAlign: "center" }}>
          <div className="small muted">Ḡ</div>
          <N14CliqueVcFig mode="GBAR" />
        </div>
      </div>
    )} />
  );
}

// ---------- VERTEX-COVER → HAM-CYCLE (idé) ----------
// Lysark 94–119. Hver kant uv blir en widget. En hamiltonsykel må gå gjennom widgeten, og den kan bare gjøre det
// på tre måter: via u-siden (vi velger u), via v-siden (vi velger v), eller via begge sider (vi velger begge).
// Figuren og den skriftlige forklaringen er et forenklet bilde av konstruksjonen. CLRS 34.5.3 har den fulle versjonen.
export const N14_HAM_STEPS = [
  "Vi reduserer fra VERTEX-COVER: har G et nodedekke med k noder? Her er svaret ja, med {3, 6} i Ḡ.",
  "En widget for hver kant uv. Hamiltonsykelen må gå gjennom widgeten. Den kan gjøre det via u-siden (velg u), via v-siden (velg v) eller via begge sider (velg begge).",
  "Hver node v får en liste med widgetene til kantene ut av v. Listen kobles i kjede, slik at sykelen kan gå gjennom hele listen. Da er alle kantene til v dekket.",
  "k selektornoder må besøkes av sykelen. Hver selektor velger én liste, og de valgte nodene blir et nodedekke.",
  "Ja ⇔ ja: en hamiltonsykel gir et nodedekke, og et nodedekke gir en hamiltonsykel. Konstruksjonen er polynomisk."
];

function N14WidgetFig({ step }) {
  const panels = [
    { t: "via u-siden", chosen: ["u"], left: true, right: false },
    { t: "via begge", chosen: ["u", "v"], left: true, right: true },
    { t: "via v-siden", chosen: ["v"], left: false, right: true }
  ];
  const hl = (on) => ({ stroke: on ? NODE.ok : "#64748b", strokeWidth: on ? 4 : 2, fill: "none" });
  return (
    <svg viewBox="0 0 360 200" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Widgeten dekket på tre måter: via u, begge eller v">
      {panels.map((p, i) => {
        const cx = 60 + i * 120;
        return (
          <g key={i}>
            <rect x={cx - 28} y="30" width="56" height="50" rx="8" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
            <text x={cx} y="60" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>uv</text>
            <path d={"M" + (cx - 18) + ",8 V30 M" + (cx - 18) + ",80 V98"} style={hl(p.left)} />
            <path d={"M" + (cx + 18) + ",8 V30 M" + (cx + 18) + ",80 V98"} style={hl(p.right)} />
            <circle cx={cx - 14} cy="125" r="11" style={{ fill: p.chosen.includes("u") ? NODE.ok : "var(--surface)", stroke: "var(--fg)", strokeWidth: 1.5 }} />
            <text x={cx - 14} y="129" textAnchor="middle" style={{ fill: p.chosen.includes("u") ? "#ffffff" : "var(--fg)", fontSize: 11, fontWeight: 800 }}>u</text>
            <circle cx={cx + 14} cy="125" r="11" style={{ fill: p.chosen.includes("v") ? NODE.ok : "var(--surface)", stroke: "var(--fg)", strokeWidth: 1.5 }} />
            <text x={cx + 14} y="129" textAnchor="middle" style={{ fill: p.chosen.includes("v") ? "#ffffff" : "var(--fg)", fontSize: 11, fontWeight: 800 }}>v</text>
            <text x={cx} y="162" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 700 }}>{p.t}</text>
            <text x={cx} y="182" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>{"velger " + p.chosen.join(" og ")}</text>
          </g>
        );
      })}
    </svg>
  );
}

function N14HamWidget({ mode }) {
  const wire = { stroke: "#64748b", strokeWidth: 2, fill: "none" };
  const on = { stroke: NODE.ok, strokeWidth: 4, fill: "none" };
  return (
    <svg viewBox="0 0 360 180" width="100%" style={{ display: "block", maxWidth: 380, margin: "0 auto" }} role="img" aria-label="Nabolister og selektorer for VERTEX-COVER-reduksjonen">
      {mode === "lists" && (
        <g>
          {[0, 1, 2].map(i => (
            <rect key={i} x={40 + i * 100} y="40" width="60" height="50" rx="8" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
          ))}
          <text x="70" y="70" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>uv</text>
          <text x="170" y="70" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>vx</text>
          <text x="270" y="70" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>xw</text>
          <path d="M100,65 H110 M200,65 H210" style={on} />
          <text x="180" y="120" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>nabolisten til x: sykelen går gjennom alle widgetene</text>
        </g>
      )}
      {mode === "selectors" && (
        <g>
          <circle cx="90" cy="50" r="18" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2.5 }} />
          <text x="90" y="55" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>1</text>
          <circle cx="270" cy="50" r="18" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2.5 }} />
          <text x="270" y="55" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>2</text>
          <rect x="60" y="100" width="240" height="40" rx="8" style={{ fill: "var(--surface)", stroke: "var(--fg)", strokeWidth: 2 }} />
          <text x="180" y="125" textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 800 }}>listen til én valgt node</text>
          <path d="M90,68 V100 M270,68 V100" style={on} />
        </g>
      )}
    </svg>
  );
}

export function N14HamStepper() {
  return (
    <N14Stepper label="VERTEX-COVER → HAM-CYCLE (idé)" steps={N14_HAM_STEPS} render={(i) => (
      <div>
        {i === 0 && <N14CliqueVcFig mode="GBAR" />}
        {i === 1 && <N14WidgetFig />}
        {i === 2 && <N14HamWidget mode="lists" />}
        {i === 3 && <N14HamWidget mode="selectors" />}
        {i === 4 && <N14CliqueVcFig mode="GBAR" />}
      </div>
    )} />
  );
}

// ---------- HAM-CYCLE: sykel, sti og Hamilton-sykel ----------
// Samme graf som forelesning 13. Hamiltonsykelen 1–2–4–5–7–6–3–1 besøker alle nodene og kommer tilbake til 1.
const HAM_CYCLE = ["1|2", "2|4", "4|5", "5|7", "6|7", "3|6", "1|3"];
export function N14CycleCompareFig() {
  const panels = [
    { t: "Hamiltonsykel", note: "alle 7 noder, og tilbake til start", edges: ["1|2", "2|4", "4|5", "5|7", "6|7", "3|6", "1|3"], col: NODE.ok, dash: false },
    { t: "Sykel, ikke Hamilton", note: "bare 2, 4, 5 og 6. Node 1, 3 og 7 mangler", edges: ["2|4", "4|6", "5|6", "2|5"], col: NODE.bad, dash: false },
    { t: "Hamiltonsti", note: "alle noder, men ingen kant tilbake til start", edges: ["1|2", "2|4", "4|5", "5|7", "6|7", "3|6"], col: NODE.slate, dash: true }
  ];
  const key = (a, b) => (a < b ? a + "|" + b : b + "|" + a);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
      {panels.map((p, i) => {
        const he = {};
        p.edges.forEach(k => { he[k] = p.col; });
        const hi = {};
        p.edges.forEach(k => { const [a, b] = k.split("|"); hi[a] = p.col; hi[b] = p.col; });
        const ew = N13_EDGES.map(([a, b]) => (p.dash && p.edges.includes(key(a, b)) ? "dash" : undefined));
        return (
          <div key={i} style={{ width: 200, textAlign: "center" }}>
            <div className="small" style={{ fontWeight: 800, color: p.col }}>{p.t}</div>
            <N14Graph nodes={N13_NODES} edges={N13_EDGES} hi={hi} he={he} ew={ew} w={300} h={250} />
            <div className="small muted">{p.note}</div>
          </div>
        );
      })}
    </div>
  );
}

// ---------- HAM-CYCLE → TSP ----------
export const N14_TSP_STEPS = [
  "G fra forelesning 13 har en hamiltonsykel 1–2–4–5–7–6–3–1. Spørsmålet er om den finnes.",
  "TSP-instans: komplett graf der kanter i G har kostnad 0 (grønne), og andre kanter har kostnad 1 (stiplede). Vi setter k = 0.",
  "Hamiltonsykelen i G gir en rundtur der hver kant har kostnad 0. Total kostnad er 0, så 0 ≤ k.",
  "Omvendt: en rundtur med kostnad 0 bruker bare kanter i G. Den besøker hver node én gang, så det er en hamiltonsykel i G."
];

export function N14TspStepper() {
  const N = N13_NODES;
  const allPairs = [];
  for (const a of Object.keys(N)) for (const b of Object.keys(N)) if (a < b) allPairs.push([a, b]);
  const isG = (a, b) => N13_EDGES.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  return (
    <N14Stepper label="HAM-CYCLE → TSP" steps={N14_TSP_STEPS} render={(i) => {
      const edges = i === 0 ? N13_EDGES : allPairs;
      const ew = i === 0 ? undefined : allPairs.map(([a, b]) => (isG(a, b) ? undefined : "dash"));
      const he = {};
      if (i >= 1) N13_EDGES.forEach(([a, b]) => { he[a < b ? a + "|" + b : b + "|" + a] = K.ok; });
      if (i === 2) HAM_CYCLE.forEach(k => { he[k] = K.ok; });
      return <N14Graph nodes={N13_NODES} edges={edges} he={he} ew={ew} w={360} h={250} />;
    }} />
  );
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

// ---------- Kapitlene ----------
export const LECTURE14 = {
  no: "14", title: "NP-komplette problemer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Oversikt og bevisoppskriften", C: function T14t1() {
        return (
          <div>
            <N14Legend />
            <h3>Hva vi skal vise</h3>
            <p>{rt("Forelesning 13 viste at CIRCUIT-SAT er NP-komplett. Nå viser vi at andre problemer er NP-komplette ved å [[amber:redusere]] fra et problem vi allerede vet er NP-komplett. Hver reduksjon bevarer svaret begge veier.")}</p>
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
            <h3>Beslutning og optimering</h3>
            <p>{rt("En reduksjon gjelder beslutningsproblemer, altså ja/nei-spørsmål. Optimeringsproblemer, som «finn den største klikken», er ikke språk. De er ikke NP-komplette i seg selv. Vi bruker beslutningsversjonen: «finnes det en klikk med minst $k$ noder?».")}</p>
            <h3>Hva pensum krever</h3>
            <div className="rule">
              <b>N1 (prioritert):</b> {rt("Forstå hvordan NP-kompletthet kan bevises ved én reduksjon.")}<br />
              <b>N2 (prioritert):</b> {rt("Kjenne de NP-komplette problemene CIRCUIT-SAT, SAT, 3-CNF-SAT, CLIQUE, VERTEX-COVER, HAM-CYCLE, TSP og SUBSET-SUM.")}<br />
              <b>N3:</b> {rt("Forstå NP-kompletthetsbevisene for disse problemene.")}<br />
              <b>N4:</b> {rt("Forstå at det binære ryggsekkproblemet er NP-hardt.")}<br />
              <b>N5:</b> {rt("Forstå at lengste-enkle-vei-problemet er NP-hardt.")}<br />
              <b>N6:</b> {rt("Kjenne generelle reduksjonsstrategier og kunne konstruere enkle bevis for NP-hardhet og NP-kompletthet.")}
            </div>
            <p className="small muted">{rt("Pensumheftet: «Det kreves ikke grundig forståelse av de ulike NP-kompletthetsbevisene.» Det viktigste er å forstå problemene og å se eksempler på reduksjoner.")}</p>
            <h3>Reduksjonskartet</h3>
            <p className="small muted">{rt("Hver pil er én reduksjon fra det kjente problemet til det nye. Tallene er lysarkene.")}</p>
            <N14ChainFig />
            <h3>Bevisoppskriften (lysark 8–13)</h3>
            <ol className="plain">
              <li><b>Vis at L ∈ NP.</b> {rt("Finn et [[green:sertifikat]] som kan sjekkes i polynomisk tid.")}</li>
              <li><b>Velg et kjent NP-komplett språk</b> {rt("$L'$.")}</li>
              <li><b>Lag en polynomisk algoritme</b> {rt("som beregner $f$, og oversetter instanser av $L'$ til instanser av $L$.")}</li>
              <li><b>Vis at svaret bevares:</b> {rt("$x \\in L'$ hvis og bare hvis $f(x) \\in L$, for alle $x$.")}</li>
            </ol>
            <div className="rule"><b>Retningen:</b> {rt("$L' \\leq_P L$ betyr at vi reduserer fra det kjente $L'$ til det nye $L$. Derfor viser vi at $L$ er NP-hard.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("om vi vil vise at $X$ er vanskelig, må vi redusere til $X$ fra noe vi vet er vanskelig. En reduksjon fra det nye problemet sier ingenting om hardheten til det.")}</div>
          </div>
        );
      }
    },
    {
      id: 2, title: "CIRCUIT-SAT og SAT", C: function T14t2() {
        return (
          <div>
            <N14Legend />
            <h3>CIRCUIT-SAT (repetisjon)</h3>
            <p>{rt("Alt i NP reduserer til CIRCUIT-SAT (Cook-Levin, forelesning 13). Nå reduserer vi videre fra CIRCUIT-SAT til SAT.")}</p>
            <div className="rule"><b>SAT:</b> {rt("instans: en logisk formel $\\varphi$. Spørsmål: finnes det en tilordning der $\\varphi$ er sann? Sertifikatet er tilordningen.")}</div>
            <h3>Symbolene</h3>
            <p className="small muted">{rt("$\\wedge$ er OG, $\\vee$ er ELLER, og $\\neg$ er IKKE. Sannhetstabellene under gjelder for alle reduksjonene.")}</p>
            <N14LogicFig />
            <h3>Reduksjon: CIRCUIT-SAT ≤ SAT</h3>
            <N14CircuitStepper />
            <N14Red navn="CIRCUIT-SAT ≤ SAT" rows={[
              "CIRCUIT-SAT: en krets med porter og én utgang $y$. Spørsmålet er om utgangen kan bli 1.",
              "En krets der porten $y$ er utgangen. Eksempel: $y = (x_1 \\vee x_2) \\wedge \\neg x_3$.",
              "Én variabel per signal, og ett lite ledd per port: $g_1 \\leftrightarrow (x_1 \\vee x_2)$, $g_2 \\leftrightarrow \\neg x_3$, $y \\leftrightarrow (g_1 \\wedge g_2)$. Vi legger til leddet $y$.",
              "En formel $\\varphi$ som er en konjunksjon av disse leddene.",
              "Kretsen kan gi 1 ut ⇔ det finnes innverdier der alle likhetene holder og $y = 1$ ⇔ $\\varphi$ er sann.",
              "Hver port gir bare et konstant antall ledd. Størrelsen er proporsjonal med antall porter.",
              "SAT er NP-hard. Den er i NP, fordi tilordningen er et sertifikat, så SAT er NP-komplett."
            ]} />
            <div className="warn"><b>Snubletråd:</b> {rt("en direkte oversettelse fra krets til formel kan bli eksponentielt stor, fordi en delkrets kan brukes mange ganger. Derfor gir vi hver port en egen variabel (lysark 32–40).")}</div>
            <ExamSection ids={["e23a-18"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "3-CNF-SAT", C: function T14t3() {
        return (
          <div>
            <N14Legend />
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
              "Ny variabel for hver delformel i syntakstreet. Hver likhet gjøres om til CNF med sannhetstabell, og ledd med færre enn tre literaler får en hjelpevariabel $p$.",
              "En formel $\\varphi'''$ på 3-CNF-form.",
              "$\\varphi$ er sann ⇔ $\\varphi'''$ er sann, fordi hjelpevariablene er bestemt av $x$-verdiene.",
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
            <N14Legend />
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
            <N14Legend />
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
              "Ja ⇒: en klikk i $G$ er en uavhengig mengde i $\\bar{G}$, og nodene utenfor den dekker alle kantene i $\\bar{G}$. Ja ⇐: samme argument i motsatt retning.",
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
      id: 6, title: "HAM-CYCLE og TSP", C: function T14t6() {
        return (
          <div>
            <N14Legend />
            <h3>Sykel, sti og Hamilton-sykel</h3>
            <p className="small muted">{rt("Samme graf som forelesning 13. En hamiltonsykel besøker hver node én gang og kommer tilbake til start. En sti stopper uten å komme tilbake.")}</p>
            <N14CycleCompareFig />
            <div className="rule"><b>HAM-CYCLE:</b> {rt("instans: en urettet graf. Spørsmål: finnes en sykel som besøker hver node nøyaktig én gang?")}</div>
            <div className="rule"><b>TSP:</b> {rt("instans: en komplett vektet graf og $k$. Spørsmål: finnes en rundtur som besøker hver node én gang, med total kostnad $\\leq k$?")}</div>
            <div className="rule"><b>Sertifikat:</b> {rt("for begge er det en rekkefølge av nodene. For HAM-CYCLE sjekker vi at etterfølgende noder, også siste og første, er naboer. For TSP summerer vi kostnadene.")}</div>
            <h3>Reduksjon: VERTEX-COVER ≤ HAM-CYCLE (idé)</h3>
            <N14HamStepper />
            <N14Red navn="VERTEX-COVER ≤ HAM-CYCLE (idé)" rows={[
              "VERTEX-COVER: en graf $G$ og et tall $k$.",
              "Grafen $G$ med målet $k$.",
              "En widget per kant, med tre måter å gå gjennom den på. En liste per node, av widgetene til kantene ut av noden. $k$ selektornoder.",
              "Grafen $G'$ som består av widgetene, listene og selektorene.",
              "Ja ⇒: et nodedekke med $k$ noder gir en sykel som går gjennom listene til de valgte nodene, og dekker alle widgetene. Ja ⇐: en hamiltonsykel velger én av de tre måtene i hver widget, og det gir et nodedekke med $k$ noder.",
              "Antall widgeter er lik antall kanter, og listene og selektorene er lineære i størrelsen på $G$.",
              "HAM-CYCLE er NP-komplett: i NP, og VERTEX-COVER reduserer til det. Den fulle konstruksjonen (12 noder per kant) står i CLRS 34.5.3."
            ]} />
            <h3>Reduksjon: HAM-CYCLE ≤ TSP</h3>
            <N14TspStepper />
            <N14Red navn="HAM-CYCLE ≤ TSP" rows={[
              "HAM-CYCLE: en urettet graf $G$.",
              "Grafen $G$ fra forelesning 13.",
              "Komplett graf på de samme nodene. Kanter i $G$ får kostnad $0$, og andre kanter får kostnad $1$. Vi setter $k = 0$.",
              "En komplett graf med kostnader 0 og 1, og $k = 0$.",
              "Ja ⇒: hamiltonsykelen i $G$ gir en rundtur med kostnad 0. Ja ⇐: en rundtur med kostnad 0 bruker bare kanter i $G$, og den besøker hver node én gang.",
              "Den komplette grafen har $\\binom{V}{2}$ kanter, altså polynomisk mange.",
              "TSP er NP-komplett: i NP, og HAM-CYCLE reduserer til det."
            ]} />
            <div className="warn"><b>Snubletråd:</b> {rt("TSP i reduksjonen er en komplett graf, så vi må legge til kanter med kostnad $1$. Ellers finnes ikke rundturen.")}</div>
            <ExamSection title="Eksamensoppgaver: HAM-CYCLE og TSP" ids={["e19n-17", "e25a-7", "e23a-8", "e26a-20"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "SUBSET-SUM og NP-harde problemer", C: function T14t7() {
        return (
          <div>
            <N14Legend />
            <h3>Et konkret eksempel først</h3>
            <div className="rule"><b>SUBSET-SUM:</b> {rt("instans: tall $a_1, \\ldots, a_n$ og et mål $t$. Spørsmål: finnes en delmengde med sum $t$?")}</div>
            <p className="small muted">{rt("Eksempel: $S = \\{1, 2, 4, 7, 9\\}$ og $t = 12$. Svaret er ja, for $1 + 2 + 9 = 12$.")}</p>
            <div className="rule"><b>Sertifikat:</b> {rt("delmengden. Vi summerer tallene i polynomisk tid. Dermed er SUBSET-SUM i NP.")}</div>
            <h3>Reduksjon: 3-CNF-SAT ≤ SUBSET-SUM</h3>
            <p>{rt("Vi antar to enkle ting om formelen (lysark 133–135): ingen ledd inneholder både $x$ og $\\neg x$, og hver variabel står i minst ett ledd.")}</p>
            <div className="rule"><b>Tallene:</b> {rt("hver literal har ett tall. Tallet har et siffer per variabel, og et siffer per ledd. Tallet for $x_i$ har $1$ i sifferet til $x_i$, og $1$ i sifferet til hvert ledd der $x_i$ står. Tallet for $\\neg x_i$ gjør det samme med $\\neg x_i$.")}</div>
            <div className="rule"><b>Slakk:</b> {rt("hvert ledd har to slakktall, med verdiene $1$ og $2$. Sifferet for leddet i målet er $4$. Hvert ledd kan da få $1$, $2$ eller $3$ fra slakken, i tillegg til de sanne literalene.")}</div>
            <p>{rt("Tabellen under er konstruert for formelen $(x_1 \\vee \\neg x_2 \\vee \\neg x_3) \\wedge (\\neg x_1 \\vee \\neg x_2 \\vee \\neg x_3) \\wedge (\\neg x_1 \\vee \\neg x_2 \\vee x_3) \\wedge (x_1 \\vee x_2 \\vee x_3)$. De valgte radene svarer til tilordningen $x_1 = 1$, $x_2 = 0$, $x_3 = 1$.")}</p>
            <N14SubsetTable />
            <N14Red navn="3-CNF-SAT ≤ SUBSET-SUM" rows={[
              "3-CNF-SAT: en formel med variabler $x_1, \\ldots, x_n$ og ledd $C_1, \\ldots, C_k$.",
              "Formelen over, med $n = 3$ og $k = 4$ (variabler i kolonner, ledd i kolonnene (4)–(7)).",
              "To tall per variabel ($x_i$ og $\\neg x_i$), og to slakktall per ledd. Målet har $1$ på variabelsifrene og $4$ på leddsifrene.",
              "Mengden $S$ med tallene og målet $t = 1114444$.",
              "Ja ⇒: velg $x_i$ eller $\\neg x_i$ etter tilordningen, og slakk for å fylle opp til 4. Det går hvis minst én literal er sann i hvert ledd. Ja ⇐: sifferet for hver variabel tvinger én av $x_i$ og $\\neg x_i$, og hvert ledd tvinger minst én sann literal.",
              "Tallene har $n + k$ siffer, og det er $2n + 2k$ tall. Det er polynomisk, men tallene er store.",
              "SUBSET-SUM er NP-komplett: i NP, og 3-CNF-SAT reduserer til det."
            ]} />
            <div className="warn"><b>Snubletråd:</b> {rt("tallene blir store, og for at reduksjonen skal fungere må vi kunne håndtere dem. Lysark 149 peker på dette: tallene har polynomisk mange siffer, og det er ikke konstant størrelse i RAM-modellen.")}</div>
            <h3>Reduksjon: SUBSET-SUM ≤ binært ryggsekkproblem (N4)</h3>
            <N14Red navn="SUBSET-SUM ≤ binært ryggsekkproblem" rows={[
              "SUBSET-SUM: tallene $a_1, \\ldots, a_n$ og målet $t$.",
              "Tallene og målet fra eksempelet: $S = \\{1, 2, 4, 7, 9\\}$, $t = 12$.",
              "Verdi lik vekt for hver gjenstand: $v_i = w_i = a_i$. Kapasitet $W = t$, og verdimål $k = t$.",
              "Gjenstander med $v_i = w_i = a_i$, kapasitet $W = 12$ og verdimål $k = 12$.",
              "Ja ⇒: en delmengde med sum $t$ gir et valg med vekt $t$ og verdi $t$. Ja ⇐: et valg med vekt $\\leq t$ og verdi $\\geq t$ har vekt og verdi lik $t$, altså delsum $t$.",
              "Lineær i antall tall.",
              "Det binære ryggsekkproblemet er NP-hardt (N4)."
            ]} />
            <div className="rule"><b>Konsekvens:</b> {rt("SUBSET-SUM har også en pseudopolynomisk løsning med tid $O(nt)$ (dynamisk programmering, forelesning 6). Den er ikke polynomisk, fordi $t$ kan være eksponentielt stor i antall bits.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("binært ryggsekkproblem har en tabellløsning med tid $\\Theta(nW)$. Det er ikke polynomisk, fordi $W$ kan være eksponentielt stor i antall bits (forelesning 13).")}</div>
            <N14Red navn="HAM-CYCLE ≤ LONG-PATH (N5)" rows={[
              "HAM-CYCLE: en graf $G$ med $n$ noder.",
              "Grafen $G$ fra forelesning 13.",
              "Vi kopierer node 1 til en ny node $1'$ med de samme naboene. Vi spør om det finnes en enkel sti fra 1 til $1'$ med minst $n$ kanter.",
              "Grafen $G'$ med én ekstra node, og målet $k = n$.",
              "Ja ⇒: en hamiltonsykel $1 \\to \\dots \\to 1$ i $G$ blir en sti $1 \\to \\dots \\to 1'$ med $n$ kanter. Ja ⇐: stien besøker alle de $n$ nodene i $G$ én gang, og siste kant går til en nabo av 1, så vi kan lukke sykelen.",
              "Én ekstra node og de samme kantene, så reduksjonen er lineær.",
              "LONG-PATH er NP-hard (N5). Den er også i NP, så den er NP-komplett."
            ]} />
            <ExamSection title="Eksamensoppgaver: SUBSET-SUM og spillelister" ids={["e23d-9a", "e24a-8"]} />
          </div>
        );
      }
    },
    {
      id: 8, title: "Reduksjonskjeden", C: function T14t8() {
        return (
          <div>
            <N14Legend />
            <h3>Hva må du kunne?</h3>
            <N14Table head={["Kategori", "Innhold"]} rows={[
              ["[[green:Må kunne til eksamen]]", "bevisoppskriften i fire steg (N1, N6). Listen over de NP-komplette problemene (N2). Retningen i hver reduksjon. Knapsack og lengste enkle vei er NP-harde (N4, N5)."],
              ["[[pink:Må forstå]]", "ideen i hver reduksjon: hvilke ledd, noder, kanter eller tall som svarer til hva i det andre problemet, og hvorfor svaret bevares begge veier."],
              ["[[orange:Trenger ikke i detalj]]", "gadgetene i VERTEX-COVER → HAM-CYCLE (lysark 94–119), MIP-kommentaren (lysark 152) og de fulle detaljene i NP-kompletthetsbevisene."]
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
            <h3>Hvordan reduksjonene henger sammen</h3>
            <p>{rt("En pil er en reduksjon. Hvis du kjenner én pil, kjenner du både hva som er vanskelig og hva som er lett å bevise.")}</p>
            <N14ChainFig />
            <div className="rule"><b>Retning:</b> {rt("hver pil går fra et kjent NPC-problem til et nytt. Kjeden viser at alle problemene er like vanskelige.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("reduksjoner viser bare at problemene er like vanskelige. De sier ingenting om hvor raskt en løsning finnes. Hvis én av dem løses i polynomisk tid, er alle det.")}</div>
          </div>
        );
      }
    },
    {
      id: 9, title: "Eksamensrepetisjon", C: function T14t10() {
        return (
          <div>
            <N14Legend />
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
            <div className="rule"><b>Huskeregel:</b> reduser fra det vanskelige problemet, og sjekk ja og nei i begge retninger.</div>
            <div className="warn"><b>Eksamensfeller:</b> {rt("retningen (reduser fra kjent NPC). Klikk i $G$ gir nodedekke med $|V| - k$, ikke $k$. NP-harde problemer trenger ikke være i NP. $P = NP$ er åpent. Pseudopolynomisk er ikke polynomisk.")}</div>
          </div>
        );
      }
    }
  ]
};

LECTURE14.themes = LECTURE14.themes.map(t => ({ ...t, C: withN14(t.C) }));
export const LECTURE_ENTRY_14 = LECTURE14;
