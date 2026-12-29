import type { Kodeoppgave } from "../../../../components/code-exercise/types";

// Kodeoppgaven i forelesning 1. Den står under temaet den øver. Løsningen er testet i ekte Python.

/** Tema 2.5: tekst må gjøres om til tall før du kan regne med den. */
export const PRIS_MED_MVA: Kodeoppgave = {
  id: "f1-pris-med-mva",
  tittel: "Pris med mva",
  oppgave: "Skriv funksjonen `pris_med_mva(tekst)`. Teksten er en pris som står som tekst, for eksempel `\"200\"`. Funksjonen skal gjøre prisen om til et tall, legge på 25 % mva og returnere det nye beløpet. Å legge på 25 % er det samme som å gange med 1.25.",
  startkode: `def pris_med_mva(tekst):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: 'pris_med_mva("200")', forventet: "250.0" },
    { kall: 'pris_med_mva("99.5")', forventet: "124.375" },
    { kall: 'pris_med_mva("0")', forventet: "0.0" },
    { kall: 'pris_med_mva("8")', forventet: "10.0" },
  ],
  hint: [
    "Du kan ikke gange tekst med 1.25. Hva må skje med teksten først?",
    "`float(tekst)` gjør teksten om til et desimaltall. Resultatet kan du gange med 1.25.",
  ],
  losning: `def pris_med_mva(tekst):
    pris = float(tekst)
    return pris * 1.25`,
};

// Kodeoppgaven i forelesning 2. Den står under temaet den øver. Løsningen er testet i ekte Python.

/** Tema 2.9: en f-streng der tallene har to desimaler, og et regnestykke står inne i den. */
export const KVITTERINGSLINJE: Kodeoppgave = {
  id: "f2-kvitteringslinje",
  tittel: "En kvitteringslinje",
  oppgave: "Skriv funksjonen `kvittering(vare, antall, pris)`. Den skal returnere en tekst på formen `Kaffe: 2 stk á 45.00 kr = 90.00 kr`. Både prisen og totalen skal ha to desimaler. Bruk en f-streng, og regn ut totalen inne i den.",
  startkode: `def kvittering(vare, antall, pris):
    # Skriv koden din her.
    return ""`,
  tester: [
    { kall: 'kvittering("Kaffe", 2, 45)', forventet: '"Kaffe: 2 stk á 45.00 kr = 90.00 kr"' },
    { kall: 'kvittering("Brød", 3, 27.5)', forventet: '"Brød: 3 stk á 27.50 kr = 82.50 kr"' },
    { kall: 'kvittering("Eple", 1, 9.999)', forventet: '"Eple: 1 stk á 10.00 kr = 10.00 kr"' },
  ],
  hint: [
    "Skriv `:.2f` etter uttrykket i krøllparentesen, så vises tallet med to desimaler.",
    "Totalen er `antall * pris`. Den kan stå rett inne i krøllparentesen, uten egen variabel.",
  ],
  losning: `def kvittering(vare, antall, pris):
    return f"{vare}: {antall} stk á {pris:.2f} kr = {antall * pris:.2f} kr"`,
};
