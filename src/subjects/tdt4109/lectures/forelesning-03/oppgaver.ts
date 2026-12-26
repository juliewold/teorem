import type { Kodeoppgave } from "../../../../components/code-exercise/types";

// Kodeoppgaven i forelesning 3. Den står under temaet den øver. Løsningen er testet i ekte Python.

/** Tema 3.3: elif med grenser. Testene sjekker tallene på begge sider av hver grense. */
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
