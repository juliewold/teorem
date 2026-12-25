import type { AlgorithmFacts } from "../fakta";

export const FLOYD_FACTS = {
  summary: "Korteste vei mellom alle par med dynamisk programmering over mellomnoder. Tallet $d^{(k)}_{ij}$ er lengden på korteste vei fra $i$ til $j$ der bare nodene $1$ til $k$ kan være mellomnoder.",
  problem: "Gitt en rettet, vektet graf med $n=|V|$ noder, finn korteste avstand for hvert ordnet par. Rad $i$ er kilden og kolonne $j$ målet. $\\infty$ betyr at målet ikke kan nås.",
  idea: "Start med vektmatrisen: 0 på diagonalen, kantvekt der det er kant, og $\\infty$ ellers. For hvert $k$, sammenlign $D[i,j]$ med $D[i,k]+D[k,j]$. Hvis gammel verdi er 8 og delveiene veier 3 og 2, skriv inn 5. Ved forbedring kopieres $\\pi_{kj}$ til $\\pi_{ij}$: det siste steget inn i $j$ kommer fra delstien som starter i $k$.",
  requirements: [
    "Negative kanter er tillatt. For gyldige avstander og forgjengere for alle par må grafen være uten negative sykler. En negativ diagonalverdi avslører en slik sykel.",
  ],
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(n^3)$", why: "$n$ runder med $n^2$ celler og konstant arbeid per celle. Initialisering og plass til $D$ og $\\Pi$ er $\\Theta(n^2)$." },
  ],
  variables: "$n$ = antall noder",
  correctness: {
    claim: "Etter runde $k$ er $D[i,j]$ korteste avstand med mellomnoder blant $1,\\ldots,k$. Ved $k=0$ kan vi bare bruke direkte kanter eller den tomme stien. Uten negative sykler kan vi velge en korteste sti som bruker $k$ høyst én gang. Uten $k$ beholdes det gamle delproblemet. Via $k$ deles stien i to korteste delstier med mellomnoder fra forrige runde. Minimum av de to valgene gir invarianten og etter siste runde er alle mellomnoder tillatt.",
  },
  properties: [
    { text: "Én avstandsmatrise holder fordi $D[k,k]=0$ og dermed endres verken rad eller kolonne $k$ i runden. Metoden er gunstig for tette grafer og gjør kubisk arbeid også når det er få kanter." },
  ],
} satisfies AlgorithmFacts;
