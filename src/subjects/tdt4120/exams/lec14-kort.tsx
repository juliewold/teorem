import { TriangleFigure } from "../bibliotek/np-kompletthet/Begrepsfigurer";
import { SRC_23D, SRC_25A } from "./eksamenKilder";
import { SRC_23A } from "./lec1-eksamenskort";

// Kilde for 2016 des. (oppgave 20 er bekreftet ved å rendere oppgavesiden, side 7 av 8.)
const SRC_16D = { oppg: "2016.des.tdt4120.oppg.no.pdf", losn: "2016.des.tdt4120.losn.no.pdf" };
// Kilde for 2019 nov. (oppgave 17 er bekreftet ved å rendere oppgavesiden, side 3 av 8.)
const SRC_19N = { oppg: "2019.nov.tdt4120.oppg.no.pdf", losn: "2019.nov.tdt4120.losn.no.pdf" };

// Eksamenskort for forelesning 14. Oppgavetekst og fasit er fra løsningsforslagene. Svaralternativene er laget for kortet.
export const EXAM_CARDS_PART_12 = [
  {
    id: "e19n-17", origin: { kind: "original" }, lecture: 14, theme: 7, year: 2019, term: "november 2019", oppg: 17,
    title: "Gløgsund: minimalt spenntre med vekt ≤ k via TSP", source: SRC_19N,
    text: [
      "Din venn Gløgsund vil vite om en graf har et minimalt spenntre med vekt mindre eller lik k, og mener hun har klart å redusere problemet i polynomisk tid til handelsreiseproblemet (TSP). Din andre venn Klokland klarer ikke helt å følge beviset hennes, men mener det umulig kan stemme. Tror du det er mulig? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "Ja, det er mulig. Spenntreproblemet er i NP, og TSP er NP-komplett, så alt i NP kan reduseres til TSP. Det sier ingenting om at spenntreproblemet er vanskelig." },
      { t: "Nei, det er umulig. Hvis spenntreproblemet kan reduseres til TSP, blir det NP-komplett, og da er P = NP." },
      { t: "Ja, og det viser at spenntreproblemet er NP-komplett, siden det reduseres til et NP-komplett problem." },
      { t: "Nei, fordi spenntreproblemet kan løses i polynomisk tid, og en reduksjon til TSP ville være umulig." }
    ]
  },
  {
    id: "e23d-9a", origin: { kind: "adapted", detail: "Bare deloppgave a er med. Deloppgave b spør hvordan problemet kan løses." }, lecture: 14, theme: 8, year: 2023, term: "12. desember 2023", oppg: 9,
    title: "Spilleliste: vis at problemet er vanskelig", source: SRC_23D,
    text: [
      "Du skal lage en spilleliste som er nøyaktig t sekunder lang. Du har n sanger å velge mellom. Du kan anta at alle sangene varer et helt antall sekunder.",
      "Hvordan kan du vise at dette er et vanskelig problem?"
    ],
    ownOptions: true,
    options: [
      { t: "Reduser fra SUBSET-SUM: sangenes lengder er tallene, og t er målsummen. Det finnes en spilleliste hvis og bare hvis det finnes en delmengde med sum t." },
      { t: "Reduser spillelisteproblemet til SUBSET-SUM. Da vet vi at det er NP-komplett." },
      { t: "Det er lett, fordi vi kan prøve alle sangene i polynomisk tid." },
      { t: "Det er lett, fordi grådig velger den lengste sangen som ikke overskrider t." }
    ]
  },
  {
    id: "e23a-8", origin: { kind: "original" }, lecture: 14, theme: 6, year: 2023, term: "10. august 2023", oppg: 8,
    title: "Lurvik og Smartnes om togruten", source: SRC_23A,
    text: [
      "Lurvik og Smartnes skal på togferie. Det går direktetog mellom mange av byene de skal besøke, og Lurvik vil finne en rute som går innom hver by nøyaktig én gang, om mulig. Smartnes mener det er urealistisk. Hva mener du?",
      "Det er her snakk om å lage en effektiv algoritme for å løse problemet generelt."
    ],
    ownOptions: true,
    options: [
      { t: "Det er realistisk, fordi en grådig rute alltid finner en slik rute." },
      { t: "Det er urealistisk. Å finne en slik rute er HAM-CYCLE, som er NP-komplett. Vi kjenner ingen polynomisk algoritme, og en slik ville gitt P = NP." },
      { t: "Det er urealistisk, fordi grafen alltid er for stor til at Dijkstra kan kjøres." },
      { t: "Det er realistisk, siden problemet kan løses med en enkel DFS." }
    ]
  },
  {
    id: "e23a-20", origin: { kind: "adapted", detail: "Kravene om lav kjøretid og få kall til A er utelatt." }, lecture: 14, theme: 5, year: 2023, term: "10. august 2023", oppg: 20,
    title: "Minst nodedekke med en beslutningsprosedyre", source: SRC_23A,
    text: [
      "Anta at du har en prosedyre A som avgjør beslutningsproblemet VERTEX-COVER i konstant tid. Beskriv hvordan du kan bruke A til å finne et minst mulig nodedekke. Du skal finne selve nodedekket, ikke bare størrelsen."
    ],
    ownOptions: true,
    options: [
      { t: "Finn størrelsen k med binærsøk på 1 … |V|. Fjern så en node v og spør A om resten har et nodedekke med k − 1 noder. Hvis ja, tas v med i løsningen. Hvis nei, forkastes v. Gjenta." },
      { t: "Sjekk alle nodene én gang. Hvis en node dekker flere kanter enn en annen, ta den med." },
      { t: "Kjør A på hele grafen med k = 1, 2, 3, … og ta med alle nodene som A sier ja til." },
      { t: "Finn en maksimal klikk i komplementgrafen. Da er komplementet av klikken et minst mulig nodedekke." }
    ]
  },
  {
    id: "e16d-20", origin: { kind: "adapted", detail: "Den formelle definisjonen er skrevet kortere, og figur 5 er ikke med." }, lecture: 14, theme: 5, year: 2016, term: "17. desember 2016", oppg: 20,
    title: "Dominerende mengde: reduser fra VERTEX-COVER", source: SRC_16D,
    text: [
      "En dominerende mengde (dominating set) i en urettet graf er en delmengde av nodene som tilsammen er naboer med alle de andre nodene. Problemet DOMINATING-SET = {⟨G, k⟩ : grafen G har en dominerende mengde med k noder}.",
      "Anta at du allerede vet at VERTEX-COVER er NP-komplett. Bruk denne kunnskapen til å vise at DOMINATING-SET er NP-komplett. For full uttelling må alle delene av et NP-kompletthetsbevis være med.",
      "Hint: Anta at noden w bare har u og v som naboer, og at u og v er naboer med hverandre, som i figur 6. Hvis w er med i løsningen, kan vi bytte den ut med u eller v."
    ],
    figure: <TriangleFigure />,
    ownOptions: true,
    options: [
      { t: "DOMINATING-SET er i NP fordi den dominerende mengden er et sertifikat. Reduser fra VERTEX-COVER: for hver kant (u, v) legg til en ny node w med kanter til u og v. Vis begge veier." },
      { t: "Reduser fra DOMINATING-SET til VERTEX-COVER, fordi DOMINATING-SET er det vanskeligste av de to." },
      { t: "Ingen reduksjon trengs: en dominerende mengde er et nodedekke, så DOMINATING-SET er NP-komplett med en gang." },
      { t: "Legg til en ny node for hver node i G, og koble den til alle naboene sine." }
    ]
  },
  {
    id: "e23a-18", origin: { kind: "original" }, lecture: 14, theme: 1, year: 2023, term: "10. august 2023", oppg: 18,
    title: "Hva er input til kretsen i Cook-Levin?", source: SRC_23A,
    text: [
      "I beviset for at CIRCUIT-SAT er NP-komplett konstrueres en logisk krets som simulerer en datamaskin som utfører en verifikasjonsalgoritme. Hva er input for denne kretsen? Her trenger du ikke beskrive konstante «inputs», bare dem man står fritt til å sette til 0 eller 1 for å løse oppfyllbarhetsproblemet. Du kan svare svært kort."
    ],
    ownOptions: true,
    options: [
      { t: "Sertifikatet y, altså den delen av inputen som vi står fritt til å velge. Instansen x er innbakt i kretsen som konstanter." },
      { t: "Den konkrete instansen x, fordi kretsen skal sjekke x." },
      { t: "Både x og y, og selve verifikasjonsalgoritmen A." },
      { t: "Tilstanden til en Turing-maskin etter hvert steg." }
    ]
  },
  {
    id: "e25a-7", origin: { kind: "adapted", detail: "Teksten er forkortet. Oppgave 8, der spillet også har teleportasjon, er ikke med." }, lecture: 14, theme: 7, year: 2025, term: "5. august 2025", oppg: 7,
    title: "Euklidsk TSP der noder kan besøkes flere ganger", source: SRC_25A,
    text: [
      "Gløgsund spiller et spill der hun skal utforske et sett med landsbyer. Hun mener det er omtrent som handelsreiseproblemet (TSP), men det er to forskjeller: 1. nodene er punkter i planet, og kostnaden er avstanden i rett linje. 2. Hun kan besøke en node flere ganger.",
      "Hjelp Gløgsund, ved å enten finne en effektiv algoritme for problemet, eller ved å bruke en reduksjon til å vise at det er NP-hardt. Forklar svaret ditt."
    ],
    ownOptions: true,
    options: [
      { t: "Det er NP-hardt. Å besøke noder flere ganger lønner seg aldri, fordi trekantulikheten gjør at direkte veier ikke er lengre enn omveier. Reduksjonen fra TSP er dermed triviell." },
      { t: "Det er polynomisk, fordi euklidsk TSP er et spesialtilfelle med en enkel grådig løsning." },
      { t: "Det er NP-hardt bare fordi vi tillater at noder besøkes flere ganger. Uten det er det polynomisk." },
      { t: "Vi vet ikke, fordi problemet ikke er i NP, så vi kan ikke si noe om vanskeligheten." }
    ]
  }
];
