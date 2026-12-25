import type { AlgorithmFacts } from "../fakta";

export const LCS_LENGTH_FACTS = {
  summary: "Finner lengden på den lengste felles delsekvensen, og lagrer pilene som trengs for å hente ut løsningen.",
  problem: "Gitt sekvenser $X[1:m]$ og $Y[1:n]$, finn lengden av deres lengste felles delsekvens. Tabellen $c$ lagrer lengdene og $b$ valgene for utskrift.",
  idea: "$c[i,j]$ gjelder de to prefiksene. Sett rad og kolonne 0 til 0. Ved like slutt-tegn bruk $c[i-1,j-1]+1$. Ellers ta maksimum av cellen over og til venstre. Fyll radvis slik at alle tre naboene er klare.",
  requirements: [
    "Tegn skal stå i samme rekkefølge i begge sekvenser. Mellomrom mellom valgte posisjoner er tillatt.",
  ],
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(mn)$", why: "Konstant arbeid per indre celle, pluss $m+n+1$ grunntilfeller. $\\Theta(mn)$ for positive lengder." },
  ],
  variables: "$m$, $n$ = lengdene på de to sekvensene",
  correctness: { claim: "Med lik slutt kan en optimal løsning ende med det felles tegnet. Resten må da være optimal for de to kortere prefiksene. Med ulik slutt må minst ett slutt-tegn utelates, så vi prøver begge mulige restproblemer." },
  properties: [
    { text: "Eksempel: for abc og acb gir $c[3,3]=\\max(2,2)=2$. Begge piler er gyldige ved lik verdi. Beslutningstabellen gir én løsning og bruker $\\Theta(mn)$ plass for ikke-tomme sekvenser." },
  ],
} satisfies AlgorithmFacts;
