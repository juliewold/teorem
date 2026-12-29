import type { Kodeoppgave } from "../../../../components/code-exercise/types";

/** Tema 13.3: sammenligne en array med et tall, og telle. Ingen løkke. */
export const ANTALL_OVER: Kodeoppgave = {
  id: "f8-antall-over",
  tittel: "Tell tall over en grense",
  oppgave: "Skriv funksjonen `antall_over(tall, grense)`. `tall` er en NumPy-array. Funksjonen skal returnere hvor mange elementer som er større enn `grense`. Bruk en sammenligning på hele arrayen, ikke en løkke.",
  startkode: `import numpy as np

def antall_over(tall, grense):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: "antall_over(np.array([4, 9, 1, 6]), 5)", forventet: "2" },
    { kall: "antall_over(np.array([1, 2]), 5)", forventet: "0" },
    { kall: "antall_over(np.array([6, 6, 6]), 5)", forventet: "3" },
  ],
  hint: [
    "tall > grense gir en array med True og False, én per element.",
    "True teller som 1 i np.sum. Pakk svaret inn i int(...), så får du et vanlig heltall.",
  ],
  losning: `import numpy as np

def antall_over(tall, grense):
    return int(np.sum(tall > grense))`,
};

/** Eksamensstil, Tema 13.10: én sum per dag, velg den beste. */
export const BESTE_DAG: Kodeoppgave = {
  id: "f8-beste-dag",
  tittel: "Den beste dagen",
  oppgave: "`salg` har én rad per butikk og én kolonne per dag. Skriv `beste_dag(salg)`, som gir nummeret på dagen med høyest samlet salg. Er to dager like, velges den første. Tallene kan være negative.",
  startkode: `def beste_dag(salg):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: "beste_dag([[3, 9, 1], [4, 2, 5]])", forventet: "1" },
    { kall: "beste_dag([[-3, -1], [-2, -1]])", forventet: "1", beskrivelse: "Negative tall" },
    { kall: "beste_dag([[2, 2], [2, 2]])", forventet: "0", beskrivelse: "Like dager: den første vinner" },
  ],
  hint: [
    "Hvilken løkke skal stå ytterst? Du trenger én sum per dag, og dagene er kolonnene.",
    "Hold styr på den beste summen og dagen der den står. Start med dag 0, og bytt bare når en sum er større, med > og ikke >=.",
  ],
  losning: `def beste_dag(salg):
    beste = 0
    hoyest = 0
    for k in range(len(salg[0])):
        s = 0
        for r in range(len(salg)):
            s += salg[r][k]
        if k == 0 or s > hoyest:
            hoyest = s
            beste = k
    return beste`,
};
