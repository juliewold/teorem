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

/** Tema 6.2: bygg en liste med append i en løkke. */
export const KVADRATER: Kodeoppgave = {
  id: "f6-kvadrater",
  tittel: "Kvadrater i en liste",
  oppgave: "Skriv funksjonen `kvadrater(n)`. Den skal returnere en ny liste med kvadratene av tallene 1 til og med `n`. For `n = 0` skal den returnere en tom liste. Bruk `append` i en løkke.",
  startkode: `def kvadrater(n):
    # Skriv koden din her.
    return []`,
  tester: [
    { kall: "kvadrater(3)", forventet: "[1, 4, 9]" },
    { kall: "kvadrater(1)", forventet: "[1]" },
    { kall: "kvadrater(0)", forventet: "[]" },
    { kall: "kvadrater(5)", forventet: "[1, 4, 9, 16, 25]" },
  ],
  hint: [
    "Start med en tom liste før løkken, og legg til ett element i hver runde.",
    "Hvilke tall skal løkken gå gjennom? Hvis du vil ha 1 til og med n, må range stoppe på n + 1.",
  ],
  losning: `def kvadrater(n):
    ut = []
    for i in range(1, n + 1):
        ut.append(i * i)
    return ut`,
};

/** Tema 6.3: sort endrer listen, sorted gir en ny. Oppgaven er å la originalen være urørt. */
export const SORTER_KOPI: Kodeoppgave = {
  id: "f6-sorter-kopi",
  tittel: "Sortert kopi",
  oppgave: "Skriv funksjonen `sorter_kopi(tall)`. Den skal returnere en sortert liste med tallene, men listen `tall` som ble sendt inn, skal være uendret etterpå.",
  startkode: `def sorter_kopi(tall):
    # Skriv koden din her.
    return tall`,
  tester: [
    { kall: "sorter_kopi([3, 1, 2])", forventet: "[1, 2, 3]" },
    { kall: "sorter_kopi([])", forventet: "[]" },
    { kall: "[sorter_kopi(lag) and lag for lag in [[5, 2, 8]]][0]", forventet: "[5, 2, 8]", beskrivelse: "Den opprinnelige listen er uendret" },
  ],
  hint: [
    "sort() endrer listen og gir None. Hvilken metode gir en ny liste i stedet?",
    "sorted(tall) lager en ny sortert liste og lar tall være uendret.",
  ],
  losning: `def sorter_kopi(tall):
    return sorted(tall)`,
};

/** Tema 6.5: utdrag med steg -1. Tekst og lister virker likt. */
export const ER_PALINDROM: Kodeoppgave = {
  id: "f6-er-palindrom",
  tittel: "Palindrom",
  oppgave: "Skriv funksjonen `er_palindrom(tekst)`. Den skal returnere `True` hvis teksten er lik både forlengs og baklengs, og `False` ellers. Bruk utdrag med steg −1.",
  startkode: `def er_palindrom(tekst):
    # Skriv koden din her.
    return False`,
  tester: [
    { kall: 'er_palindrom("anna")', forventet: "True" },
    { kall: 'er_palindrom("python")', forventet: "False" },
    { kall: 'er_palindrom("ere")', forventet: "True" },
    { kall: 'er_palindrom("a")', forventet: "True" },
    { kall: 'er_palindrom("")', forventet: "True" },
  ],
  hint: [
    "tekst[::-1] er teksten snudd. Hva vil du sammenligne den med?",
    "Sammenlign teksten med den snudde versjonen med ==.",
  ],
  losning: `def er_palindrom(tekst):
    return tekst == tekst[::-1]`,
};

/** Tema 6.8: fjern alle like verdier uten å hoppe over noen. Funksjonen endrer listen, og returnerer ingenting. */
export const FJERN_ALLE: Kodeoppgave = {
  id: "f6-fjern-alle",
  tittel: "Fjern alle like verdier",
  oppgave: "Skriv funksjonen `fjern_alle(tall, verdi)`. Den skal fjerne alle forekomster av `verdi` fra listen `tall`, og endre listen. Den skal ikke returnere noe. Ingen andre verdier skal fjernes.",
  startkode: `def fjern_alle(tall, verdi):
    # Skriv koden din her.
    pass`,
  tester: [
    { kall: "[lag := [1, 1, 2, 1], fjern_alle(lag, 1), lag][2]", forventet: "[2]" },
    { kall: "[lag := [3, 3, 3], fjern_alle(lag, 3), lag][2]", forventet: "[]" },
    { kall: "[lag := [1, 2, 1, 4], fjern_alle(lag, 4), lag][2]", forventet: "[1, 2, 1]" },
    { kall: "[lag := [5, 6], fjern_alle(lag, 9), lag][2]", forventet: "[5, 6]" },
  ],
  hint: [
    "Når du fjerner et element, flytter resten av listen seg ett hakk. Skal plassen da telles videre?",
    "Gå med en while-løkke, og øk i bare når elementet på plass i ikke er verdi.",
  ],
  losning: `def fjern_alle(tall, verdi):
    i = 0
    while i < len(tall):
        if tall[i] == verdi:
            tall.pop(i)
        else:
            i += 1`,
};

/** Tema 6.10: en liste der hvert element er en liste. */
export const RAD_SUMMER: Kodeoppgave = {
  id: "f6-rad-summer",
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

/** Tema 6.12, eksamensstil: funksjon som bruker lister av navn og tall, og returnerer tupler. */
export const SNITTLISTE: Kodeoppgave = {
  id: "f6-snittliste",
  tittel: "Gjennomsnitt per person",
  oppgave: "Hver rad i `data` er et navn fulgt av minst ett tall, for eksempel `[\"Ali\", 4, 6]`. Skriv funksjonen `snittliste(data)`, som returnerer en liste med tupler på formen `(navn, gjennomsnitt)`, i samme rekkefølge. For en tom liste skal svaret være en tom liste.",
  startkode: `def snittliste(data):
    # Skriv koden din her.
    return []`,
  tester: [
    { kall: 'snittliste([["Ali", 4, 6]])', forventet: "[('Ali', 5.0)]" },
    { kall: 'snittliste([["Bo", 3], ["Cem", 1, 2]])', forventet: "[('Bo', 3.0), ('Cem', 1.5)]" },
    { kall: "snittliste([])", forventet: "[]" },
  ],
  hint: [
    "Navnet er rad[0], og tallene er rad[1:]. Summen av tallene deler du på len(tallene).",
    "Husk de doble parentesene i append: ut.append((navn, snitt)). Returner listen etter løkken.",
  ],
  losning: `def snittliste(data):
    ut = []
    for rad in data:
        navn = rad[0]
        tall = rad[1:]
        ut.append((navn, sum(tall) / len(tall)))
    return ut`,
};
