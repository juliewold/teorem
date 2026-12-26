import type { Kodeoppgave } from "../../../../components/code-exercise/types";

/** Tema 9.3: telle med en ordbok. Nøkkelen er det du teller, og get gir 0 første gang. */
export const TELL_BOKSTAVER: Kodeoppgave = {
  id: "f9-tell-bokstaver",
  tittel: "Tell bokstavene",
  oppgave: "Skriv funksjonen `tell_bokstaver(tekst)`. Den skal returnere en ordbok der nøkkelen er en bokstav og verdien er hvor mange ganger den står i `tekst`. Bruk `get`, så du slipper å sjekke om bokstaven finnes fra før.",
  startkode: `def tell_bokstaver(tekst):
    # Skriv koden din her.
    return {}`,
  tester: [
    { kall: "tell_bokstaver('banan')", forventet: "{'b': 1, 'a': 2, 'n': 2}" },
    { kall: "tell_bokstaver('aa')", forventet: "{'a': 2}" },
    { kall: "tell_bokstaver('')", forventet: "{}" },
  ],
  hint: [
    "Start med en tom ordbok, og gå gjennom hver bokstav i teksten med en for-løkke.",
    "d[bokstav] = d.get(bokstav, 0) + 1 gjør hele tellingen i én linje.",
  ],
  losning: `def tell_bokstaver(tekst):
    d = {}
    for bokstav in tekst:
        d[bokstav] = d.get(bokstav, 0) + 1
    return d`,
};

/** Tema 9.6: bygge en ordbok med lister. Første gang du ser en nøkkel, lager du den tomme listen. */
export const ORD_ETTER_LENGDE: Kodeoppgave = {
  id: "f9-ord-etter-lengde",
  tittel: "Grupper ord etter lengde",
  oppgave: "Skriv funksjonen `ord_etter_lengde(ordene)`. `ordene` er en liste med tekster. Funksjonen skal returnere en ordbok der nøkkelen er lengden på ordet, og verdien er en liste med alle ordene med den lengden, i samme rekkefølge som i `ordene`.",
  startkode: `def ord_etter_lengde(ordene):
    # Skriv koden din her.
    return {}`,
  tester: [
    { kall: "ord_etter_lengde(['ja', 'nei', 'kanskje', 'jo'])", forventet: "{2: ['ja', 'jo'], 3: ['nei'], 7: ['kanskje']}" },
    { kall: "ord_etter_lengde(['bil', 'bok', 'and'])", forventet: "{3: ['bil', 'bok', 'and']}" },
    { kall: "ord_etter_lengde([])", forventet: "{}" },
  ],
  hint: [
    "Nøkkelen er len(ordet). Den er et tall, ikke tekst.",
    "Finnes nøkkelen ikke fra før, lag en tom liste først. Så legger du til ordet med append.",
  ],
  losning: `def ord_etter_lengde(ordene):
    d = {}
    for o in ordene:
        if len(o) not in d:
            d[len(o)] = []
        d[len(o)].append(o)
    return d`,
};

const VENNER = "{'Ada': {'Bo', 'Cam'}, 'Bo': {'Ada', 'Cam', 'Dag'}, 'Cam': {'Ada', 'Bo'}, 'Dag': set()}";

/** Tema 9.8: snitt av mengder inni en ordbok. Verdiene er mengder, og svaret er det de har felles. */
export const FELLES_VENNER: Kodeoppgave = {
  id: "f9-felles-venner",
  tittel: "Felles venner",
  oppgave: "Skriv funksjonen `felles_venner(venner, a, b)`. `venner` er en ordbok der nøkkelen er et navn og verdien er en mengde med navnene på vennene til den personen. Funksjonen skal returnere en sortert liste med de vennene `a` og `b` har felles.",
  startkode: `def felles_venner(venner, a, b):
    # Skriv koden din her.
    return []`,
  tester: [
    { kall: `felles_venner(${VENNER}, 'Ada', 'Bo')`, forventet: "['Cam']" },
    { kall: `felles_venner(${VENNER}, 'Ada', 'Cam')`, forventet: "['Bo']" },
    { kall: `felles_venner(${VENNER}, 'Ada', 'Dag')`, forventet: "[]" },
  ],
  hint: [
    "Slå opp venner[a] og venner[b]. Hver av dem er en mengde.",
    "a & b gir snittet av to mengder. sorted(...) gir en liste sortert på navn.",
  ],
  losning: `def felles_venner(venner, a, b):
    return sorted(venner[a] & venner[b])`,
};

/** Tema 9.10: lese en JSON-fil med open og json.load, og summere med en ordbok. */
export const POENG_PER_NAVN: Kodeoppgave = {
  id: "f9-poeng-per-navn",
  tittel: "Summer poeng fra en JSON-fil",
  oppgave: "Skriv funksjonen `poeng_per_navn(filnavn)`. Filen inneholder en liste med ordbøker, der hver har nøklene `navn` og `poeng`. Funksjonen skal lese filen med `json.load`, og returnere en ordbok der nøkkelen er navnet og verdien er summen av alle poengene til personen.",
  startkode: `import json

def poeng_per_navn(filnavn):
    # Skriv koden din her.
    return {}`,
  filer: {
    "poeng.json": `[
    {"navn": "Ada", "poeng": 5},
    {"navn": "Bo", "poeng": 8},
    {"navn": "Ada", "poeng": 9}
]`,
    "tom.json": "[]",
  },
  tester: [
    { kall: "poeng_per_navn('poeng.json')", forventet: "{'Ada': 14, 'Bo': 8}" },
    { kall: "poeng_per_navn('tom.json')", forventet: "{}" },
  ],
  hint: [
    "Åpne filen med with open(filnavn) as fil:, og les den med json.load(fil).",
    "Summering med en ordbok: d[navn] = d.get(navn, 0) + poeng.",
  ],
  losning: `import json

def poeng_per_navn(filnavn):
    with open(filnavn) as fil:
        data = json.load(fil)
    d = {}
    for rad in data:
        d[rad["navn"]] = d.get(rad["navn"], 0) + rad["poeng"]
    return d`,
};
