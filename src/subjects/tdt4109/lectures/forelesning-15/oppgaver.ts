import type { Kodeoppgave } from "../../../../components/code-exercise/types";

/** Tema 15.3: dager_over med det motsatte kravet. Samme steg, et nytt krav. */
export const DAGER_UNDER: Kodeoppgave = {
  id: "f12-dager-under",
  tittel: "Dager under grensen",
  oppgave: "Skriv funksjonen `dager_under(forbruk, grense)`. `forbruk` er en ordbok med dager som nøkler og kWh som verdier. Verdien kan være `None` når forbruket ikke er målt. Funksjonen skal returnere en liste med dagene der forbruket var under grensen. Dager som ikke er målt, skal ikke være med, og forbruk lik grensen heller ikke.",
  startkode: `def dager_under(forbruk, grense):
    # Skriv koden din her.
    return []`,
  tester: [
    { kall: "dager_under({'man': 12, 'tir': None, 'ons': 19, 'tor': 9}, 14)", forventet: "['man', 'tor']" },
    { kall: "dager_under({'man': 14}, 14)", forventet: "[]" },
    { kall: "dager_under({}, 14)", forventet: "[]" },
  ],
  hint: [
    "Start med svar = []. Gå gjennom dagene med for dag in forbruk:, og slå opp kwh = forbruk[dag].",
    "Sjekk at kwh er målt før du sammenligner, og bruk < og ikke <=. Returner svar etter løkken.",
  ],
  losning: `def dager_under(forbruk, grense):
    svar = []
    for dag in forbruk:
        kwh = forbruk[dag]
        if kwh is not None and kwh < grense:
            svar.append(dag)
    return svar`,
};
