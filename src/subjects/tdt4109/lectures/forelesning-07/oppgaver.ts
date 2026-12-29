import type { Kodeoppgave } from "../../../../components/code-exercise/types";

/** Tema 7.6: finn plassen til et tegn, og klipp ut det som står bak. */
export const DOMENE: Kodeoppgave = {
  id: "f7-domene",
  tittel: "Domenet i en e-postadresse",
  oppgave: "Skriv funksjonen `domene(epost)`. Den skal returnere teksten etter `@`, for eksempel `\"skole.no\"` for `\"ida@skole.no\"`. Har adressen ingen `@`, skal den returnere en tom tekst.",
  startkode: `def domene(epost):
    # Skriv koden din her.
    return ""`,
  tester: [
    { kall: 'domene("ida@skole.no")', forventet: '"skole.no"' },
    { kall: 'domene("kari@ntnu.no")', forventet: '"ntnu.no"' },
    { kall: 'domene("ida.skole.no")', forventet: '""', beskrivelse: "Ingen @ gir tom tekst" },
  ],
  hint: [
    "epost.find(\"@\") gir plassen til tegnet. Hva gir −1 når teksten ikke har noen @?",
    "Sjekk først om find gir −1. Klipp deretter ut alt etter plassen, med + 1 så @-tegnet ikke er med.",
  ],
  losning: `def domene(epost):
    i = epost.find("@")
    if i == -1:
        return ""
    return epost[i + 1:]`,
};

/** Tema 7.8: bygg en ny tekst tegn for tegn, og velg hvilke tegn som skal med. */
export const BARE_BOKSTAVER: Kodeoppgave = {
  id: "f7-bare-bokstaver",
  tittel: "Bare bokstavene",
  oppgave: "Skriv funksjonen `bare_bokstaver(tekst)`. Den skal returnere en ny tekst som bare har bokstavene fra `tekst`, i samme rekkefølge. Siffer, mellomrom og tegnsetting skal bort.",
  startkode: `def bare_bokstaver(tekst):
    # Skriv koden din her.
    return ""`,
  tester: [
    { kall: 'bare_bokstaver("a1 b2!")', forventet: '"ab"' },
    { kall: 'bare_bokstaver("Hei på deg 42")', forventet: '"Heipådeg"' },
    { kall: 'bare_bokstaver("123")', forventet: '""' },
  ],
  hint: [
    "Start med en tom tekst før løkken, og legg til tegnene du vil beholde.",
    "tegn.isalpha() er True for bokstaver. Legg bare til tegnet når det er True.",
  ],
  losning: `def bare_bokstaver(tekst):
    ny = ""
    for tegn in tekst:
        if tegn.isalpha():
            ny += tegn
    return ny`,
};

/** Tema 7.9: tell treff der de kan overlappe. find og count gjør det ikke på samme måte. */
export const ANTALL_TREFF: Kodeoppgave = {
  id: "f7-antall-treff",
  tittel: "Treff som overlapper",
  oppgave: "Skriv funksjonen `antall_treff(tekst, ordet)`. Den skal telle hvor mange ganger `ordet` finnes i `tekst`, også når to treff overlapper. `\"anananas\"` har tre treff på `\"ana\"`: på plass 0, 2 og 4. `count` finner bare to, så du skal ikke bruke `count`.",
  startkode: `def antall_treff(tekst, ordet):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: 'antall_treff("anananas", "ana")', forventet: "3" },
    { kall: 'antall_treff("banan", "nan")', forventet: "1" },
    { kall: 'antall_treff("aaaa", "aa")', forventet: "3" },
    { kall: 'antall_treff("sol", "x")', forventet: "0" },
    { kall: 'antall_treff("ab", "abc")', forventet: "0", beskrivelse: "Ordet er lengre enn teksten" },
  ],
  hint: [
    "Gå gjennom alle startplassene der ordet får plass. Hvor mange er det i en tekst på len(tekst) tegn?",
    "Bruk et vindu med len(ordet) tegn: range(len(tekst) - len(ordet) + 1), og tell når vinduet er lik ordet.",
  ],
  losning: `def antall_treff(tekst, ordet):
    antall = 0
    for i in range(len(tekst) - len(ordet) + 1):
        if tekst[i:i + len(ordet)] == ordet:
            antall += 1
    return antall`,
};

/** Tema 7.10: split og map(int, ...). Summen av et fast mønster av tall. */
export const SUM_KOMMA: Kodeoppgave = {
  id: "f7-sum-komma",
  tittel: "Summen av tall i en linje",
  oppgave: "Skriv funksjonen `summer(linje)`. `linje` er tall skilt med komma, for eksempel `\"4,8,15\"`. Funksjonen skal returnere summen som et heltall. Det kan være ett eller flere tall.",
  startkode: `def summer(linje):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: 'summer("4,8,15")', forventet: "27" },
    { kall: 'summer("7")', forventet: "7" },
    { kall: 'summer("10,-3")', forventet: "7", beskrivelse: "Negative tall" },
  ],
  hint: [
    "split(\",\") gir en liste med tekster. Hver tekst må gjøres om til tall før du legger sammen.",
    "map(int, linje.split(\",\")) gjør om hvert element til et heltall. sum() legger dem sammen.",
  ],
  losning: `def summer(linje):
    return sum(map(int, linje.split(",")))`,
};

/** Tema 7.11: del, gjør noe med delene, og sett sammen med join. */
export const OMVEND_ORD: Kodeoppgave = {
  id: "f7-omvend-ord",
  tittel: "Ordene i omvendt rekkefølge",
  oppgave: "Skriv funksjonen `omvend_ord(setning)`. Den skal returnere setningen med ordene i omvendt rekkefølge, og ett mellomrom mellom hvert ord. Ekstra mellomrom skal ikke være med.",
  startkode: `def omvend_ord(setning):
    # Skriv koden din her.
    return ""`,
  tester: [
    { kall: 'omvend_ord("en to tre")', forventet: '"tre to en"' },
    { kall: 'omvend_ord("ett")', forventet: '"ett"' },
    { kall: 'omvend_ord("")', forventet: '""' },
    { kall: 'omvend_ord("  en   to ")', forventet: '"to en"', beskrivelse: "Ekstra mellomrom" },
  ],
  hint: [
    "split() uten parentes gir ordene som en liste, og fjerner alt mellomrom.",
    "En liste snus med [::-1]. Sett ordene sammen igjen med \" \".join(...).",
  ],
  losning: `def omvend_ord(setning):
    deler = setning.split()
    return " ".join(deler[::-1])`,
};

/** Tema 7.12: hent tall ut av en tekst, og ignorer resten. */
export const SUM_AV_TALL: Kodeoppgave = {
  id: "f7-sum-av-tall",
  tittel: "Tall i en setning",
  oppgave: "Skriv funksjonen `sum_av_tall(tekst)`. Den skal legge sammen alle ordene i `tekst` som er hele tall, og returnere summen. Andre ord skal ignoreres.",
  startkode: `def sum_av_tall(tekst):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: 'sum_av_tall("Ola har 3 katter og 12 hunder")', forventet: "15" },
    { kall: 'sum_av_tall("ingen tall her")', forventet: "0" },
    { kall: 'sum_av_tall("7")', forventet: "7" },
  ],
  hint: [
    "Del teksten i ord med split(). Hvilke av ordene er hele tall?",
    "ordet.isdigit() sier om ordet bare har siffer. Legg til int(ordet) bare når det er True.",
  ],
  losning: `def sum_av_tall(tekst):
    total = 0
    for ordet in tekst.split():
        if ordet.isdigit():
            total += int(ordet)
    return total`,
};

/** Eksamensstil, Tema 7.14: en løkke som bygger en ny tekst, med to løkker etter hverandre. */
export const KOMPRIMER: Kodeoppgave = {
  id: "f7-komprimer",
  tittel: "Tell like tegn på rad",
  oppgave: "Skriv funksjonen `komprimer(s)`. Den skal skrive hvert tegn etterfulgt av hvor mange ganger det kommer på rad. `\"aaabcc\"` blir `\"a3b1c2\"`. Den tomme teksten skal gi en tom tekst.",
  startkode: `def komprimer(s):
    # Skriv koden din her.
    return ""`,
  tester: [
    { kall: 'komprimer("aaabcc")', forventet: '"a3b1c2"' },
    { kall: 'komprimer("x")', forventet: '"x1"' },
    { kall: 'komprimer("")', forventet: '""' },
  ],
  hint: [
    "Den ytre løkken går til starten av hver rekke. Den indre teller hvor lang rekken er.",
    "Bruk while med i + antall < len(s) først i betingelsen, så koden ikke leser utenfor teksten.",
  ],
  losning: `def komprimer(s):
    ut = ""
    i = 0
    while i < len(s):
        antall = 1
        while i + antall < len(s) and s[i + antall] == s[i]:
            antall += 1
        ut += s[i] + str(antall)
        i += antall
    return ut`,
};
