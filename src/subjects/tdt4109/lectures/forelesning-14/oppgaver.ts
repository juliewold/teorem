import type { Kodeoppgave } from "../../../../components/code-exercise/types";

/** Tema 14.1: en funksjon som gir feil svar. Oppgaven er å finne feilen og rette den, ikke å skrive den på nytt. */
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

/** Tema 14.2: det siste tallet som oppfyller et krav, og None når ingen gjør det. Grensetilfellene er tom liste og ingen treff. */
export const SISTE_POSITIVE: Kodeoppgave = {
  id: "f12-siste-positive",
  tittel: "Det siste positive tallet",
  oppgave: "Skriv funksjonen `siste_positive(tall)`. Den skal returnere det siste tallet i listen som er større enn 0, eller `None` hvis det ikke finnes noe slikt. Det kan være det siste tallet i listen som er svaret.",
  startkode: `def siste_positive(tall):
    # Skriv koden din her.
    return None`,
  tester: [
    { kall: "siste_positive([3, -1, 5, -2])", forventet: "5" },
    { kall: "siste_positive([-1, 4])", forventet: "4" },
    { kall: "siste_positive([-1, -4])", forventet: "None" },
    { kall: "siste_positive([])", forventet: "None" },
  ],
  hint: [
    "Start med siste = None før løkken. Den siste verdien som passer, er den du skal returnere.",
    "Er x større enn 0, lagres x i siste. Returner siste etter løkken, ikke inne i den.",
  ],
  losning: `def siste_positive(tall):
    siste = None
    for x in tall:
        if x > 0:
            siste = x
    return siste`,
};
