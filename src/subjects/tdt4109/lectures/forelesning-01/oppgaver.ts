import type { Kodeoppgave } from "../../../../components/code-exercise/types";

// Kodeoppgaven i forelesning 1. Den står under temaet den øver. Løsningen er testet i ekte Python.

/** Tema 1.7: tekst må gjøres om til tall før du kan regne med den. */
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
