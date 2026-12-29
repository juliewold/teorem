import type { Kodeoppgave } from "../../../../components/code-exercise/types";

/** Tema 9.1: en liste der hvert element er en liste. */
export const RAD_SUMMER: Kodeoppgave = {
  id: "f9-rad-summer",
  tittel: "Summen av hver rad",
  oppgave: "Skriv funksjonen `rad_summer(tabell)`. `tabell` er en liste der hver rad er en liste med tall. Funksjonen skal returnere en liste med summen av hver rad, i samme rekkefølge. En tom rad har sum 0.",
  startkode: `def rad_summer(tabell):
    # Skriv koden din her.
    return []`,
  tester: [
    { kall: "rad_summer([[1, 2, 3], [4, 5, 6]])", forventet: "[6, 15]" },
    { kall: "rad_summer([])", forventet: "[]" },
    { kall: "rad_summer([[7]])", forventet: "[7]" },
    { kall: "rad_summer([[], [2]])", forventet: "[0, 2]" },
  ],
  hint: [
    "Gå gjennom radene med en for-løkke. Hver rad er en vanlig liste, så sum(rad) virker.",
    "Legg summen av hver rad til i en tom liste med append, og returner listen til slutt.",
  ],
  losning: `def rad_summer(tabell):
    ut = []
    for rad in tabell:
        ut.append(sum(rad))
    return ut`,
};
