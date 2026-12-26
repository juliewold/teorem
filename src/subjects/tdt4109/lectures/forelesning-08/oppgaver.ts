import type { Kodeoppgave } from "../../../../components/code-exercise/types";

/** Tema 8.3: sammenligne en array med et tall, og telle. Ingen løkke. */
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

/** Tema 8.7: to løkker der kolonnene er ytterst. */
export const KOLONNESUMMER: Kodeoppgave = {
  id: "f8-kolonnesummer",
  tittel: "Summen av hver kolonne",
  oppgave: "Skriv funksjonen `kolonnesummer(m)`. `m` er en liste med rader, der hver rad er en liste med tall. Funksjonen skal returnere en liste med summen av hver kolonne, fra venstre mot høyre. Kolonnene skal være i den ytre løkken.",
  startkode: `def kolonnesummer(m):
    # Skriv koden din her.
    return []`,
  tester: [
    { kall: "kolonnesummer([[3, 8, 1], [7, 2, 9]])", forventet: "[10, 10, 10]" },
    { kall: "kolonnesummer([[1, 2], [3, 4]])", forventet: "[4, 6]" },
    { kall: "kolonnesummer([[5]])", forventet: "[5]" },
  ],
  hint: [
    "Den ytre løkken går over kolonnene: for k in range(len(m[0])). Den indre går over radene.",
    "Nullstill summen med s = 0 inne i den ytre løkken, men utenfor den indre. Legg den til i en liste med append etter den indre løkken.",
  ],
  losning: `def kolonnesummer(m):
    summer = []
    for k in range(len(m[0])):
        s = 0
        for r in range(len(m)):
            s += m[r][k]
        summer.append(s)
    return summer`,
};

/** Tema 8.8: søk i et rutenett, der den første av like verdier vinner. */
export const POS_MAKS: Kodeoppgave = {
  id: "f8-pos-maks",
  tittel: "Plassen til den største verdien",
  oppgave: "Skriv funksjonen `pos_maks(m)`. Den skal returnere et par `(rad, kolonne)` der det største tallet i rutenettet står. Er det flere like store, skal den første velges, altså den som kommer først når du leser rad for rad. Bruk løkker, ikke `max`.",
  startkode: `def pos_maks(m):
    # Skriv koden din her.
    return (0, 0)`,
  tester: [
    { kall: "pos_maks([[3, 8, 1], [7, 2, 9]])", forventet: "(1, 2)" },
    { kall: "pos_maks([[5, 5], [5, 4]])", forventet: "(0, 0)", beskrivelse: "Like verdier: den første vinner" },
    { kall: "pos_maks([[-3]])", forventet: "(0, 0)" },
    { kall: "pos_maks([[1, 2, 3], [4, 9, 6], [7, 8, 0]])", forventet: "(1, 1)" },
  ],
  hint: [
    "Hold styr på den største verdien du har sett så langt, og plassen der den sto.",
    "Start med m[0][0] og plass (0, 0). Bytt bare når verdien er større enn den største, med > og ikke >=.",
  ],
  losning: `def pos_maks(m):
    best = m[0][0]
    plass = (0, 0)
    for r in range(len(m)):
        for k in range(len(m[0])):
            if m[r][k] > best:
                best = m[r][k]
                plass = (r, k)
    return plass`,
};

/** Eksamensstil, tema 8.14: én sum per dag, velg den beste. */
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
