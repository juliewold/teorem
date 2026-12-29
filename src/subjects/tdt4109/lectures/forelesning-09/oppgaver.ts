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

/** Tema 9.5: én løkke i en annen, en teller som nullstilles for hver rad, og en liste som bygges opp. */
export const ANTALL_OVER: Kodeoppgave = {
  id: "f9-antall-over",
  tittel: "Antall verdier over grensen per rad",
  oppgave: "Skriv funksjonen `antall_over(tabell, grense)`. `tabell` er en liste med rader, og hver rad er en liste med tall. Funksjonen skal returnere en liste der hvert tall er antall verdier i den raden som er større enn `grense`, i samme rekkefølge som radene. En tom rad gir 0.",
  startkode: `def antall_over(tabell, grense):
    # Skriv koden din her.
    return []`,
  tester: [
    { kall: "antall_over([[1, 5, 9], [2, 3]], 4)", forventet: "[2, 0]" },
    { kall: "antall_over([], 4)", forventet: "[]" },
    { kall: "antall_over([[7]], 7)", forventet: "[0]" },
    { kall: "antall_over([[], [5, 6]], 5)", forventet: "[0, 1]" },
  ],
  hint: [
    "Gå gjennom radene med en ytre løkke. Nullstill telleren rett før den indre løkken, så den ikke fortsetter fra forrige rad.",
    "Bruk `>` og ikke `>=`: verdien som er lik grensen, skal ikke telles med.",
  ],
  losning: `def antall_over(tabell, grense):
    svar = []
    for rad in tabell:
        teller = 0
        for verdi in rad:
            if verdi > grense:
                teller += 1
        svar.append(teller)
    return svar`,
};
