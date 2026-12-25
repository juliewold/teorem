import type { AlgorithmFacts } from "../fakta";

export const FORD_FULKERSON_FACTS = {
  summary: "Finner maksimal flyt ved å øke flyten langs forøkende stier i restnettet. Stiene kan velges fritt.",
  problem: "Gitt et rettet nett med kilde $s$, sluk $t$ og ikke-negative kapasiteter, finn en flyt med størst mulig netto utstrøm fra $s$. Hver kant må holde seg innenfor kapasiteten. Ved andre noder enn $s,t$ skal innflyt være lik utflyt.",
  idea: "Start med nullflyt. Finn en $s$–$t$-sti i restnettet. Ta minste restkapasitet langs stien som flaskehals. Legg den til på framoverkanter og trekk den fra på bakoverkanter. Gjenta fra det nye restnettet.",
  requirements: [
    "Ved antiparallelle kanter kan den ene deles med en hjelpenode og samme kapasitet på begge delkantene. Flere kilder og sluk kan kobles til én superkilde og ett supersluk.",
  ],
  runtimes: [
    { case: "Heltallskapasiteter", time: "$O(E \\cdot |f^*|)$", why: "Med nabolister koster hvert søk og hver oppdatering $O(V+E)$. Heltall gir høyst $|f^*|$ økninger, pluss siste søk. Når $V=O(E)$ og $|f^*|\\ge 1$, blir grensen $O(E|f^*|)$. Med irrasjonale kapasiteter terminerer metoden ikke nødvendigvis." },
  ],
  variables: "$V$ = antall noder, $E$ = antall kanter, $f^*$ = maks-flyten",
  correctness: { claim: "Flaskehalsen sikrer kapasitetsgrensene, og hver indre node på stien får samme netto endring inn og ut. Når ingen sti gjenstår, er nåbare noder fra $s$ den ene siden av et snitt der nettoflyt er lik kapasiteten. Det beviser optimalitet." },
  properties: [
    { text: "Med heltallskapasiteter forblir alle flyter heltall og hver runde øker verdien med minst 1. Rasjonale kapasiteter kan skaleres til heltall. Vilkårlig stivalg kan gi mange runder, og med irrasjonale kapasiteter kan metoden fortsette uten å stoppe." },
  ],
} satisfies AlgorithmFacts;
