import type { Kodeoppgave } from "../../../../components/code-exercise/types";

// Kodeoppgaven i forelesning 2. Den står under temaet den øver. Løsningen er testet i ekte Python.

/** Tema 2.4: en f-streng der tallene har to desimaler, og et regnestykke står inne i den. */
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
