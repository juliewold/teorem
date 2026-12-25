import type { AlgorithmFacts } from "../fakta";

export const FIND_PATH_FACTS = {
  summary: "Bruker et beslutningsproblem til å finne en sti. Stien bygges én node om gangen, eller korteste lengde finnes ved å prøve k = 0, 1, … (lysark 173–178).",
  problem: "Gitt graf, start og mål, finn en sti eller meld at det ikke finnes noen. Terskelvarianten spør om det finnes en sti innenfor en gitt lengde.",
  idea: "En funnet sti svarer ja på tilhørende beslutningsspørsmål. For å bygge en sti fra beslutning, velg en nabo som fortsatt kan nå målet, og fjern nodene som allerede er brukt. Stopp ved målet. For korteste uvektede sti kan tersklene $0,\\ldots,V-1$ prøves. Motsatt vei er enklere: et søkeprogram svarer også ja eller nei. Optimal verdi kan finnes med terskelspørsmål, for eksempel ved binærsøk.",
  requirements: [
    "Pseudokoden kaller beslutningsprosedyren som en subrutine. Kjøretiden er antall kall ganger tiden per kall, pluss eget arbeid i reduksjonen. Reduksjonen sier ikke noe om hvor raskt beslutningsproblemet kan løses.",
  ],
  runtimes: [
    { case: "HAS-SHORT-PATH", time: "$O(V+E)$", why: "Ett BFS-søk med nabolister, deretter ett oppslag." },
    { case: "FIND-SHORTEST-PATH", time: "$O(V\\cdot T)$", why: "Opptil $V$ terskler med ett kall i tid $T$ per terskel. Pensumheftet skriver $\\Theta(V)$ ganger $T$ for verste tilfelle." },
    { case: "FIND-SHORTEST-WEIGHTED-PATH", time: "$O(\\lg w)$ kall", why: "Binærsøk over ikke-negative heltallsvekter fra 0 til vekten $w$ av den første stien." },
    { case: "FIND-PATH rekursivt", time: "Polynomisk", why: "Hvis beslutningen kan tas i polynomisk tid. Hvert nivå fjerner $s$ og prøver bare kantene ut fra den, så en rettet graf gir høyst $E$ beslutningskall og $V-1$ rekursive kall. Å lage $G-s$ tar polynomisk tid." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter, $T$ = tid per beslutningskall",
  correctness: { claim: "Et positivt fullføringssvar bevarer muligheten til å nå målet etter neste valg. Det rekursive kallet søker i $G-s$, grafen uten $s$ og kantene til og fra den, så ingen node brukes to ganger. Uten dette kan rekursjonen gå i ring: har vi kantene $s\\to a$, $a\\to s$ og $s\\to t$, og prøver $a$ først, kan $a$ nå $t$ bare via $s$, og vi går $s,a,s,a,\\ldots$ Testen $s=t$ stopper rekursjonen. Lysark 178 utelater både $G-s$ og denne testen, så her følger vi pensumheftet (B.2). For begrenset lengde må fullføringsspørsmålet også bruke gjenværende budsjett." },
} satisfies AlgorithmFacts;
