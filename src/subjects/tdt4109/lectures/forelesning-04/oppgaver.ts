import type { Kodeoppgave } from "../../../../components/code-exercise/types";

// Kodeoppgavene i forelesning 4, i stigende vanskelighet. Hver står under temaet den øver. Løsningene er testet i ekte Python.

/** Tema 4.2: en while-løkke der du selv må huske hva som skal endres i hver runde. */
export const SUMMER_TIL: Kodeoppgave = {
  id: "f4-summer-til",
  tittel: "Summen til n",
  oppgave: "Skriv funksjonen `summer_til(n)`. Den skal returnere summen 1 + 2 + … + `n`, og du skal bruke en `while`-løkke. For `n = 0` skal svaret være 0.",
  startkode: `def summer_til(n):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: "summer_til(4)", forventet: "10" },
    { kall: "summer_til(1)", forventet: "1" },
    { kall: "summer_til(0)", forventet: "0" },
    { kall: "summer_til(10)", forventet: "55" },
  ],
  hint: [
    "Trenger du to variabler? Én for summen, og én for det tallet du legger til nå. Det tallet starter på 1.",
    "Legg til tallet i summen først, og øk det etterpå. Da blir hvert tall med én gang.",
  ],
  losning: `def summer_til(n):
    total = 0
    i = 1
    while i <= n:
        total += i
        i += 1
    return total`,
};

/** Tema 4.3: en for-løkke over tegnene i en tekst, med en betingelse inni. */
export const ANTALL_VOKALER: Kodeoppgave = {
  id: "f4-antall-vokaler",
  tittel: "Tell vokalene",
  oppgave: "Skriv funksjonen `antall_vokaler(tekst)`. Den skal returnere hvor mange tegn i `tekst` som er en av vokalene `a`, `e`, `i`, `o`, `u`, `æ`, `ø` eller `å`. Bare små bokstaver regnes. Bruk en `for`-løkke.",
  startkode: `def antall_vokaler(tekst):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: 'antall_vokaler("bil")', forventet: "1" },
    { kall: 'antall_vokaler("aeiou")', forventet: "5" },
    { kall: 'antall_vokaler("xyz")', forventet: "0" },
    { kall: 'antall_vokaler("")', forventet: "0" },
    { kall: 'antall_vokaler("hei på deg")', forventet: "4" },
  ],
  hint: [
    "Gå gjennom hvert tegn med for tegn in tekst.",
    "Sjekk om tegnet står i teksten med vokaler. Øk en teller bare når det gjør det.",
  ],
  losning: `def antall_vokaler(tekst):
    antall = 0
    for tegn in tekst:
        if tegn in "aeiouæøå":
            antall += 1
    return antall`,
};

/** Tema 4.4: range med start og grense, og summen av verdiene den gir. */
export const SUM_KVADRATER: Kodeoppgave = {
  id: "f4-sum-kvadrater",
  tittel: "Summen av kvadrater",
  oppgave: "Skriv funksjonen `sum_kvadrater(n)`. Den skal returnere summen 1² + 2² + … + `n`². For `n = 0` skal svaret være 0. Bruk `range`, og husk at grensen ikke er med.",
  startkode: `def sum_kvadrater(n):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: "sum_kvadrater(3)", forventet: "14" },
    { kall: "sum_kvadrater(1)", forventet: "1" },
    { kall: "sum_kvadrater(0)", forventet: "0" },
    { kall: "sum_kvadrater(4)", forventet: "30" },
  ],
  hint: [
    "Hvilke tall skal range gi? Hvis du vil ha 1 til og med n, må grensen være n + 1.",
    "Start summen på 0 før løkken, og legg til i * i i hver runde.",
  ],
  losning: `def sum_kvadrater(n):
    total = 0
    for i in range(1, n + 1):
        total += i * i
    return total`,
};

/** Tema 4.5: en løkke som husker en sum, med et krav på hvilke verdier som telles. */
export const SUMMER_ODDETALL: Kodeoppgave = {
  id: "f4-summer-oddetall",
  tittel: "Summen av oddetallene",
  oppgave: "Skriv funksjonen `summer_oddetall(tall)`. Den skal returnere summen av oddetallene i listen `tall`. Tallene kan være negative. Finnes det ingen oddetall, skal svaret være 0.",
  startkode: `def summer_oddetall(tall):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: "summer_oddetall([1, 2, 3, 4])", forventet: "4" },
    { kall: "summer_oddetall([])", forventet: "0" },
    { kall: "summer_oddetall([-3, 5])", forventet: "2" },
    { kall: "summer_oddetall([2, 4])", forventet: "0" },
    { kall: "summer_oddetall([7])", forventet: "7" },
  ],
  hint: [
    "Start med total = 0 før løkken, og legg bare til verdien når den passer.",
    "Et tall er et oddetall når resten ved deling på 2 ikke er 0. Det gjelder også negative tall.",
  ],
  losning: `def summer_oddetall(tall):
    total = 0
    for t in tall:
        if t % 2 != 0:
            total += t
    return total`,
};

/** Tema 4.7: en løkke som avslutter med return når svaret er funnet. */
export const FINN_INDEKS: Kodeoppgave = {
  id: "f4-finn-indeks",
  tittel: "Finn plassen",
  oppgave: "Skriv funksjonen `finn_indeks(tekst, tegn)`. Den skal returnere plassnummeret til den første gangen `tegn` står i `tekst`. Finnes ikke tegnet, skal den returnere `-1`. Bruk `range(len(tekst))` og `return` inne i løkken.",
  startkode: `def finn_indeks(tekst, tegn):
    # Skriv koden din her.
    return -1`,
  tester: [
    { kall: 'finn_indeks("sol", "o")', forventet: "1" },
    { kall: 'finn_indeks("banan", "n")', forventet: "2" },
    { kall: 'finn_indeks("banan", "a")', forventet: "1" },
    { kall: 'finn_indeks("sol", "x")', forventet: "-1" },
    { kall: 'finn_indeks("", "a")', forventet: "-1" },
  ],
  hint: [
    "Gå gjennom plassene med for i in range(len(tekst)), og sjekk tekst[i].",
    "Returner plassen med en gang du finner tegnet. Svaret -1 skal først returneres etter løkken, når alle plassene er sjekket.",
  ],
  losning: `def finn_indeks(tekst, tegn):
    for i in range(len(tekst)):
        if tekst[i] == tegn:
            return i
    return -1`,
};

/** Tema 4.8: to nøstede løkker, der den indre gjentas for hver verdi i den ytre. */
export const ANTALL_PAR: Kodeoppgave = {
  id: "f4-antall-par",
  tittel: "Par med partallssum",
  oppgave: "Skriv funksjonen `antall_par(n, m)`. Den skal telle par `(i, j)` der `i` går fra 1 til og med `n`, `j` går fra 1 til og med `m`, og `i + j` er et partall. Bruk to nøstede `for`-løkker.",
  startkode: `def antall_par(n, m):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: "antall_par(2, 2)", forventet: "2" },
    { kall: "antall_par(3, 1)", forventet: "2" },
    { kall: "antall_par(2, 3)", forventet: "3" },
    { kall: "antall_par(0, 5)", forventet: "0" },
    { kall: "antall_par(4, 4)", forventet: "8" },
  ],
  hint: [
    "Den ytre løkken går gjennom i, og den indre går gjennom j. Den indre må være inne i den ytre.",
    "Et tall er et partall når resten ved deling på 2 er 0. Sjekk (i + j) % 2 == 0.",
  ],
  losning: `def antall_par(n, m):
    antall = 0
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if (i + j) % 2 == 0:
                antall += 1
    return antall`,
};

/** Tema 4.10: en løkke som sammenligner naboer uten å gå utenfor teksten. Den vanskeligste oppgaven i forelesningen. */
export const DOBBEL_BOKSTAVER: Kodeoppgave = {
  id: "f4-dobbel-bokstaver",
  tittel: "Dobbeltbokstaver",
  oppgave: "Skriv funksjonen `dobbel_bokstaver(tekst)`. Den skal telle hvor mange ganger to tegn som står ved siden av hverandre er like. «hei» har ingen, «ssa» har én, og «mmmm» har tre. Tom tekst gir 0.",
  startkode: `def dobbel_bokstaver(tekst):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: 'dobbel_bokstaver("hei")', forventet: "0" },
    { kall: 'dobbel_bokstaver("ssa")', forventet: "1" },
    { kall: 'dobbel_bokstaver("mmmm")', forventet: "3" },
    { kall: 'dobbel_bokstaver("")', forventet: "0" },
    { kall: 'dobbel_bokstaver("bokkaake")', forventet: "2" },
  ],
  hint: [
    "Sammenlign tegn i med tegn i + 1. Hvilken plass må den siste runden ha, for at tegn i + 1 fortsatt finnes?",
    "Bruk range(len(tekst) - 1). Øk telleren bare når to naboer er like.",
  ],
  losning: `def dobbel_bokstaver(tekst):
    antall = 0
    for i in range(len(tekst) - 1):
        if tekst[i] == tekst[i + 1]:
            antall += 1
    return antall`,
};
