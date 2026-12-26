import type { Kodeoppgave } from "../../../../components/code-exercise/types";

/** Kodeoppgave i tema 6.4: en funksjon som går gjennom en liste, og som testes. */
export const LANGE_ORD: Kodeoppgave = {
  id: "f6-lange-ord",
  tittel: "Lange ord",
  oppgave: "Skriv funksjonen `lange_ord(ordliste, minst)`. Den skal returnere en ny liste med ordene fra `ordliste` som har minst så mange bokstaver som `minst` sier. Ordene skal være i samme rekkefølge som i `ordliste`. Listen `ordliste` skal ikke endres.",
  startkode: `def lange_ord(ordliste, minst):
    # Skriv koden din her.
    return []`,
  tester: [
    { kall: 'lange_ord(["hei", "python", "kode", "ost"], 4)', forventet: '["python", "kode"]' },
    { kall: 'lange_ord(["a", "bb", "ccc"], 1)', forventet: '["a", "bb", "ccc"]' },
    { kall: 'lange_ord(["sol", "is"], 3)', forventet: '["sol"]' },
    { kall: "lange_ord([], 3)", forventet: "[]" },
    // Sjekker at listen ikke endres: lag er den samme listen som sendes inn, og den skal være uendret etterpå.
    {
      kall: '[lag := ["hei", "python", "kode", "ost"], lange_ord(lag, 4), lag][2]',
      forventet: '["hei", "python", "kode", "ost"]',
      beskrivelse: "Opprinnelig liste er uendret",
    },
  ],
  hint: [
    "Gå gjennom hvert ord i ordliste med en for-løkke.",
    "Bruk len(ordet) for å sjekke lengden. Legg ordene som er lange nok i en tom liste med append, og returner listen til slutt.",
  ],
  losning: `def lange_ord(ordliste, minst):
    resultat = []
    for ordet in ordliste:
        if len(ordet) >= minst:
            resultat.append(ordet)
    return resultat`,
};
