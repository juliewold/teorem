import type { AlgorithmFacts } from "../fakta";

export const CUT_ROD_FACTS = {
  summary: "Prøver alle første biter og kaller seg selv på resten. Samme delproblem regnes ut flere ganger.",
  problem: "Gitt heltallslengden $n$ og pris $p[i]$ for hver lengde $1$ til $n$, finn maksimal salgsverdi for biter som til sammen har lengde $n$.",
  idea: "En tom stav gir 0. Prøv hver første bit $i$, også hele staven. Legg sammen $p[i]$ og resultatet for resten $n-i$.",
  requirements: [
    "Prisene er faste og summeres uten kuttekostnad.",
  ],
  runtimes: [
    { case: "Alle tilfeller", time: "$\\Theta(2^n)$", why: "Antall kall er $C(0)=1$ og $C(n)=1+\\sum_{j=0}^{n-1}C(j)=2C(n-1)$. Hver løkkerunde gir én kant i kalltreet, så totalt arbeid er proporsjonalt med antall kall." },
  ],
  variables: "$n$ = lengden på stangen",
  correctness: { claim: "Enhver oppdeling har en første bit. Når den er valgt, må resten være optimalt delt: ellers kunne vi byttet resten mot en mer lønnsom oppdeling. Maksimum over alle første biter finner derfor optimal verdi." },
  properties: [
    { text: "Beregner samme lengde flere ganger. Lengde 2 nås for eksempel fra 4 både direkte og via 3. Memoisering deler svarene." },
  ],
} satisfies AlgorithmFacts;
