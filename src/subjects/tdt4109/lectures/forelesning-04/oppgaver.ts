import type { Kodeoppgave } from "../../../../components/code-exercise/types";

// Kodeoppgaven i forelesning 3. Den står under temaet den øver. Løsningen er testet i ekte Python.

/** Tema 4.2: elif med grenser. Testene sjekker tallene på begge sider av hver grense. */
export const KARAKTER: Kodeoppgave = {
  id: "f3-karakter",
  tittel: "Karakter fra poeng",
  oppgave: "Skriv funksjonen `karakter(poeng)`. Poengene er et tall fra 0 til 100, og funksjonen skal returnere karakteren som tekst: `A` fra 90, `B` fra 80, `C` fra 70, `D` fra 60, `E` fra 50 og `F` under 50. Bruk `if` og `elif`.",
  startkode: `def karakter(poeng):
    # Skriv koden din her.
    return "F"`,
  tester: [
    { kall: 'karakter(100)', forventet: '"A"' },
    { kall: 'karakter(90)', forventet: '"A"' },
    { kall: 'karakter(89)', forventet: '"B"' },
    { kall: 'karakter(79)', forventet: '"C"' },
    { kall: 'karakter(50)', forventet: '"E"' },
    { kall: 'karakter(49)', forventet: '"F"' },
    { kall: 'karakter(0)', forventet: '"F"' },
  ],
  hint: [
    "Sjekk den høyeste grensen først. Når den første betingelsen er usann, kommer Python til den neste.",
    "Grensene er med: `poeng >= 90` er sant for 90, og `poeng >= 80` er sant for alt fra 80 og opp til 89.",
  ],
  losning: `def karakter(poeng):
    if poeng >= 90:
        return "A"
    elif poeng >= 80:
        return "B"
    elif poeng >= 70:
        return "C"
    elif poeng >= 60:
        return "D"
    elif poeng >= 50:
        return "E"
    else:
        return "F"`,
};

/** Tema 4.4: flere regler etter hverandre. Rekkefølgen er viktig: den som sjekkes først, vinner. */
export const BILLETTPRIS: Kodeoppgave = {
  id: "f4-billettpris",
  tittel: "Billettpris med flere regler",
  oppgave: "Skriv funksjonen `pris(alder, student)`. Den returnerer prisen i kroner. Barn under 12 år betaler 50. Alle fra 67 år og opp betaler 80. Studenter mellom 12 og 66 år betaler 80. Alle andre mellom 12 og 66 år betaler 120.",
  startkode: `def pris(alder, student):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: "pris(5, False)", forventet: "50" },
    { kall: "pris(11, True)", forventet: "50" },
    { kall: "pris(12, True)", forventet: "80" },
    { kall: "pris(20, False)", forventet: "120" },
    { kall: "pris(66, False)", forventet: "120" },
    { kall: "pris(67, False)", forventet: "80" },
    { kall: "pris(70, True)", forventet: "80" },
  ],
  hint: [
    "Sjekk barn først med `alder < 12`. Bruk elif for de neste reglene, så kommer Python bare til dem når de første er usanne.",
    "`student` er True eller False, så `elif student:` er nok. Du trenger ikke skrive `student == True`.",
  ],
  losning: `def pris(alder, student):
    if alder < 12:
        return 50
    elif alder >= 67:
        return 80
    elif student:
        return 80
    else:
        return 120`,
};
