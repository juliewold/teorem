import type { AlgorithmFacts } from "../fakta";

export const TRANSITIVE_FACTS = {
  summary: "Finner om det finnes en vei mellom hvert par med noder: 1 eller 0 i matrisen, ikke lengden.",
  problem: "Gitt en rettet graf, returner en boolsk matrise der $T[i,j]=1$ akkurat når $j$ kan nås fra $i$. Den tomme stien gir alltid 1 på diagonalen.",
  idea: "Sett diagonalen og cellene for direkte kanter til 1, resten til 0. Prøv mellomnode $k$ for hvert par. Hvis $T[i,k]=T[k,j]=1$, sett $T[i,j]=1$. En eksisterende ener beholdes.",
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(n^3)$", why: "$n$ runder med $n^2$ celler. Én og/eller-oppdatering tar konstant tid. Den boolske matrisen bruker $\\Theta(n^2)$ plass." },
  ],
  variables: "$n$ = antall noder",
  correctness: {
    claim: "Etter runde $k$ viser matrisen stier med mellomnoder blant $1,\\ldots,k$. En sti kan finnes allerede, eller gå via $k$ og bestå av to stier som fantes i forrige runde. Derfor virker $t_{ij}\\vee(t_{ik}\\wedge t_{kj})$. En rute som gjentar noder kan forkortes til en sti, så det holder å vurdere ett besøk i $k$.",
  },
  properties: [
    { text: "Bruker direkte oppslag i en boolsk matrise. Kantvekter og negative sykler påvirker ikke nåbarheten. Resultatet gir ingen avstander eller forgjengere." },
  ],
} satisfies AlgorithmFacts;
