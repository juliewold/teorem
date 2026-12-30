import type { Kodeoppgave } from "../../../../components/code-exercise/types";

/** Tema 11.9: en fil der noen linjer er feil. try står inni løkken, så bare den dårlige linjen hoppes over. */
export const LES_POENG: Kodeoppgave = {
  id: "f10-les-poeng",
  tittel: "Les poeng, hopp over feil",
  oppgave: "Skriv funksjonen `les_poeng(filnavn)`. Filen har en linje per person, med navn og poeng adskilt med `;`. Funksjonen skal returnere en liste med par `(navn, poeng)`, der poeng er et heltall. Linjer som ikke kan leses, hoppes over. Det gjelder også overskriften.",
  startkode: `def les_poeng(filnavn):
    # Skriv koden din her.
    return []`,
  filer: {
    "poeng.csv": "navn;poeng\nAda;12\nBo;syv\nCam\nDag;9\n",
    "tom.csv": "",
  },
  tester: [
    { kall: "les_poeng('poeng.csv')", forventet: "[('Ada', 12), ('Dag', 9)]" },
    { kall: "les_poeng('tom.csv')", forventet: "[]" },
  ],
  hint: [
    "Åpne med with open(filnavn) as fil:, og gå gjennom linjene med en for-løkke.",
    "Sett linje.strip().split(';') og int(poeng) inni try. Ved ValueError: continue.",
  ],
  losning: `def les_poeng(filnavn):
    ut = []
    with open(filnavn) as fil:
        for linje in fil:
            try:
                navn, poeng = linje.strip().split(";")
                ut.append((navn, int(poeng)))
            except ValueError:
                continue
    return ut`,
};

/** Tema 11.7: try inni løkken, slik at en ugyldig verdi bare hopper over seg selv. */
export const SUM_GYLDIGE: Kodeoppgave = {
  id: "f10-sum-gyldige",
  tittel: "Summer det som er heltall",
  oppgave: "Skriv funksjonen `summer_gyldige(tekster)`. `tekster` er en liste med tekster. Funksjonen skal returnere summen av de tekstene som er heltall, og hoppe over resten. Teksten 4.0 og den tomme teksten er ikke heltall.",
  startkode: `def summer_gyldige(tekster):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: "summer_gyldige(['3', 'x', '6'])", forventet: "9" },
    { kall: "summer_gyldige(['-2', '', '4.0', '10'])", forventet: "8" },
    { kall: "summer_gyldige([])", forventet: "0" },
  ],
  hint: [
    "Start med total = 0, og gå gjennom tekstene med en for-løkke.",
    "Sett try rundt int(t) inni løkken. Ved ValueError: continue, så hoppes bare denne teksten over.",
  ],
  losning: `def summer_gyldige(tekster):
    total = 0
    for t in tekster:
        try:
            total += int(t)
        except ValueError:
            continue
    return total`,
};

/** Tema 11.4: legg til i en fil med "a", og tell linjene etterpå. */
export const SKRIV_LOGG: Kodeoppgave = {
  id: "f10-skriv-logg",
  tittel: "Legg til i loggen",
  oppgave: "Skriv funksjonen `skriv_logg(filnavn, hendelse)`. Den skal legge `hendelse` til som en ny linje sist i filen, og beholde det som allerede står der. Filen lages hvis den ikke finnes. Til slutt skal funksjonen returnere hvor mange linjer filen har.",
  startkode: `def skriv_logg(filnavn, hendelse):
    # Skriv koden din her.
    return 0`,
  filer: { "logg.txt": "mandag\n" },
  tester: [
    { kall: "skriv_logg('logg.txt', 'tirsdag')", forventet: "2" },
    { kall: "skriv_logg('ny.txt', 'første')", forventet: "1" },
    { kall: "skriv_logg('logg.txt', 'onsdag')", forventet: "2" },
  ],
  hint: [
    "Åpne filen med \"a\" for å legge til. Med \"w\" ville den gamle linjen forsvunnet.",
    "write skriver nøyaktig det du gir den, så linjeskiftet må du skrive selv.",
  ],
  losning: `def skriv_logg(filnavn, hendelse):
    with open(filnavn, "a") as fil:
        fil.write(hendelse + "\\n")
    with open(filnavn) as fil:
        return len(fil.readlines())`,
};

/** Tema 11.14: en trygg henting fra nettet. Feil statuskode og manglende svar gir None, ikke et stopp. */
export const HENT_NAVN: Kodeoppgave = {
  id: "f10-hent-navn",
  tittel: "Hent navnet fra nettet",
  oppgave: "Skriv funksjonen `hent_navn(nummer)`. Den henter `https://hytter.example/api/hytter/<nummer>` med `requests.get`, og bruker `timeout=5`. Gir tjeneren en feil statuskode, eller kommer det ikke noe svar, skal funksjonen returnere `None`. Ellers returneres navnet fra JSON-svaret, med nøkkelen `navn`.",
  startkode: `import requests

def hent_navn(nummer):
    # Skriv koden din her.
    return None`,
  nettsvar: {
    "https://hytter.example/api/hytter/2": { status: 200, json: { id: 2, navn: "Toppen" } },
    "https://hytter.example/api/hytter/3": { status: 200, json: { id: 3, navn: "Lyngstua" } },
    "https://hytter.example/api/hytter/99": { status: 404, json: { feil: "Finnes ikke" } },
  },
  tester: [
    { kall: "hent_navn(2)", forventet: "'Toppen'" },
    { kall: "hent_navn(3)", forventet: "'Lyngstua'" },
    { kall: "hent_navn(99)", forventet: "None" },
  ],
  hint: [
    "Sjekk status_code før du bruker svaret. Et 404 gir ingen unntak, bare en kode.",
    "Pakk requests.get inn i try. Ved requests.exceptions.RequestException: return None. Hent så navnet med json().",
  ],
  losning: `import requests

def hent_navn(nummer):
    try:
        svar = requests.get(f"https://hytter.example/api/hytter/{nummer}", timeout=5)
    except requests.exceptions.RequestException:
        return None
    if svar.status_code != 200:
        return None
    return svar.json()["navn"]`,
};


/** Tema 11.11: lese en JSON-fil med open og json.load, og summere med en ordbok. */
export const POENG_PER_NAVN: Kodeoppgave = {
  id: "f11-poeng-per-navn",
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
