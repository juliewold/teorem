import type { Kodeoppgave } from "../../../../components/code-exercise/types";

// Kodeoppgavene i forelesning 5, i stigende vanskelighet. Hver står under temaet den øver. Løsningene er testet i ekte Python.
// Hjelpefunksjonene som gis i startkoden, er de samme som i forelesningen.

const SFF = `def sff(a, b):
    while b != 0:
        rest = a % b
        a = b
        b = rest
    return a

def forkort(teller, nevner):
    felles = sff(teller, nevner)
    return teller // felles, nevner // felles`;

const STARTEDE_KILO = `def startede_kilo(gram):
    kilo = gram // 1000
    if gram % 1000 > 0:
        kilo += 1
    return kilo`;

/** Tema 5.3: en løkke som returnerer to verdier samtidig. */
export const GRENSER: Kodeoppgave = {
  id: "f5-grenser",
  tittel: "Laveste og høyeste",
  oppgave: "Skriv funksjonen `grenser(tall)`. Den skal returnere både det laveste og det høyeste tallet i listen, som to verdier. Bruk én løkke, og ikke `min` og `max`.",
  startkode: `def grenser(tall):
    # Skriv koden din her.
    return 0, 0`,
  tester: [
    { kall: "grenser([12, 4, 31, 9])", forventet: "(4, 31)" },
    { kall: "grenser([7])", forventet: "(7, 7)" },
    { kall: "grenser([-2, -9, -4])", forventet: "(-9, -2)" },
    { kall: "grenser([3, 3, 3])", forventet: "(3, 3)" },
  ],
  hint: [
    "Start både lavest og høyest på det første tallet, og gå gjennom resten med én løkke.",
    "Sjekk hvert tall mot begge: er det mindre enn lavest, eller større enn høyest? Returner til slutt begge med komma mellom.",
  ],
  losning: `def grenser(tall):
    lavest = tall[0]
    hoyest = tall[0]
    for t in tall:
        if t < lavest:
            lavest = t
        if t > hoyest:
            hoyest = t
    return lavest, hoyest`,
};

/** Tema 5.5: return inne i en løkke, og et svar når ingen verdi passer. */
export const FORSTE_LANGE: Kodeoppgave = {
  id: "f5-forste-lange",
  tittel: "Første lange ord",
  oppgave: "Skriv funksjonen `forste_lange(ordliste, grense)`. Den skal returnere det første ordet i listen som har flere bokstaver enn `grense`. Finnes det ikke et slikt ord, skal den returnere `None`.",
  startkode: `def forste_lange(ordliste, grense):
    # Skriv koden din her.
    return None`,
  tester: [
    { kall: 'forste_lange(["hei", "python", "kode"], 4)', forventet: '"python"' },
    { kall: 'forste_lange(["sol", "trikk"], 2)', forventet: '"sol"' },
    { kall: 'forste_lange(["a", "bb"], 5)', forventet: "None" },
    { kall: "forste_lange([], 1)", forventet: "None" },
  ],
  hint: [
    "Gå gjennom ordene med en for-løkke. Når et ord er langt nok, kan du returnere det med en gang.",
    "Hva må skje etter løkken? Den er bare ferdig når ingen ord passet, så da må du returnere None.",
  ],
  losning: `def forste_lange(ordliste, grense):
    for ordet in ordliste:
        if len(ordet) > grense:
            return ordet
    return None`,
};

/** Tema 5.6: en funksjon som bruker en annen funksjon som byggekloss. */
export const LEGG_SAMMEN: Kodeoppgave = {
  id: "f5-legg-sammen",
  tittel: "Legg sammen brøker",
  oppgave: "Skriv funksjonen `legg_sammen(a, b, c, d)`, som regner ut brøken a/b + c/d i forkortet form og returnerer teller og nevner. Regelen er (a · d + c · b) / (b · d). Bruk `forkort`, som er gitt over.",
  startkode: `${SFF}

# Skriv koden din under.
def legg_sammen(a, b, c, d):
    return 0, 1`,
  tester: [
    { kall: "legg_sammen(1, 2, 1, 6)", forventet: "(2, 3)" },
    { kall: "legg_sammen(1, 4, 1, 4)", forventet: "(1, 2)" },
    { kall: "legg_sammen(1, 3, 1, 3)", forventet: "(2, 3)" },
    { kall: "legg_sammen(2, 5, 1, 5)", forventet: "(3, 5)" },
  ],
  hint: [
    "Regn ut teller og nevner først: teller = a * d + c * b, og nevner = b * d.",
    "forkort(teller, nevner) returnerer et tuppel. Returner det direkte.",
  ],
  losning: `${SFF}

def legg_sammen(a, b, c, d):
    return forkort(a * d + c * b, b * d)`,
};

/** Tema 5.7: en funksjon som bruker en annen, og der grensen står i selve regelen. */
export const PRIS_PAKKE: Kodeoppgave = {
  id: "f5-pris-pakke",
  tittel: "Prisen på en pakke",
  oppgave: "Skriv funksjonen `pris(gram)`. Den skal returnere prisen i kroner for én pakke. Pakker opp til 5 kilo koster 60 kroner. Hvert påbegynt kilo over det koster 12 kroner ekstra, men ingen pakke koster mer enn 150 kroner. Bruk `startede_kilo`, som er gitt over.",
  startkode: `${STARTEDE_KILO}

# Skriv koden din under.
def pris(gram):
    return 0`,
  tester: [
    { kall: "pris(1)", forventet: "60" },
    { kall: "pris(5000)", forventet: "60" },
    { kall: "pris(5001)", forventet: "72" },
    { kall: "pris(7400)", forventet: "96" },
    { kall: "pris(30000)", forventet: "150" },
  ],
  hint: [
    "Hvor mange påbegynte kilo er 5001 gram? Hvor mange er 5000 gram?",
    "Etter de første 5 kiloene: 60 + (kilo - 5) * 12. min(…, 150) gir aldri mer enn 150.",
  ],
  losning: `${STARTEDE_KILO}

def pris(gram):
    kilo = startede_kilo(gram)
    if kilo <= 5:
        return 60
    return min(60 + (kilo - 5) * 12, 150)`,
};

/** Tema 5.8: en funksjon som gir feil svar. Oppgaven er å finne feilen og rette den, ikke å skrive den på nytt. */
export const FINN_FEILEN: Kodeoppgave = {
  id: "f5-finn-feilen",
  tittel: "Finn feilen i snittet",
  oppgave: "Funksjonen `snitt(tall)` skal returnere gjennomsnittet av tallene i listen. Den gir feil svar nå. Finn feilen og rett den, slik at testene blir riktige. Du trenger bare å endre én linje.",
  startkode: `def snitt(tall):
    total = 0
    for t in tall:
        total = t
    return total / len(tall)`,
  tester: [
    { kall: "snitt([4, 6, 8])", forventet: "6.0" },
    { kall: "snitt([1])", forventet: "1.0" },
    { kall: "snitt([2, 2])", forventet: "2.0" },
    { kall: "snitt([0, 10])", forventet: "5.0" },
  ],
  hint: [
    "Se på linjen i løkken. Hva er total etter den siste runden, når den bare får verdien t?",
    "Summen skal øke med hvert tall, ikke erstattes av det. Endre linjen slik at tallet legges til.",
  ],
  losning: `def snitt(tall):
    total = 0
    for t in tall:
        total += t
    return total / len(tall)`,
};

/** Tema 5.9: to funksjoner, der den ene bruker den andre. Oppgaven er som på eksamen. */
export const SNITT_OG_DYRE_TIMER: Kodeoppgave = {
  id: "f5-snitt-dyre-timer",
  tittel: "Dyre timer",
  oppgave: "Skriv to funksjoner. `snitt(tall)` returnerer gjennomsnittet av en liste med minst ett tall. `dyre_timer(priser)` får en liste med strømpriser, én for hver time, og returnerer to verdier: gjennomsnittet, og hvor mange timer som var dyrere enn gjennomsnittet. Bruk `snitt` i `dyre_timer`, og regn ut gjennomsnittet bare én gang.",
  startkode: `def snitt(tall):
    # Skriv koden din her.
    return 0

def dyre_timer(priser):
    # Skriv koden din her.
    return 0, 0`,
  tester: [
    { kall: "snitt([2, 4, 9])", forventet: "5.0" },
    { kall: "snitt([1, 2])", forventet: "1.5" },
    { kall: "dyre_timer([2, 4, 9])", forventet: "(5.0, 1)" },
    { kall: "dyre_timer([3, 3])", forventet: "(3.0, 0)" },
  ],
  hint: [
    "Regn ut for hånd først: gjennomsnittet av [2, 4, 9] er 5. Hvor mange av verdiene er større enn 5?",
    "Kall snitt én gang før løkken, og lagre svaret i en variabel. Tell så de timene som er over den verdien.",
  ],
  losning: `def snitt(tall):
    total = 0
    for t in tall:
        total += t
    return total / len(tall)

def dyre_timer(priser):
    grense = snitt(priser)
    antall = 0
    for p in priser:
        if p > grense:
            antall += 1
    return grense, antall`,
};
