// Programmene og oppgavene i forelesning 9. De ligger samlet her, slik at tests/tdt4109-python.test.mjs kan kjøre dem i
// ekte Python og sammenligne utskrift, typer og feil med det forelesningen viser. Eksemplene er laget for Teorem.

export const PROGRAM = {
  // 9.1
  toLister: `navn = ["Ada", "Bo", "Cam"]
rom = [214, 108, 305]
i = navn.index("Bo")
print(rom[i])`,
  forste: `rom = {"Ada": 214, "Bo": 108, "Cam": 305}
print(rom["Bo"])`,
  keyError: `rom = {"Ada": 214, "Bo": 108}
print(rom["Dag"])`,
  verdiNokkel: `rom = {"Ada": 214, "Bo": 108}
print("Ada" in rom)
print(214 in rom)
print(214 in rom.values())`,
  dobbel: `d = {"a": 1, "b": 2, "a": 3}
print(d)
print(len(d))`,
  prov1: `alder = {"Eva": 19, "Finn": 23}
print(alder["Finn"] - alder["Eva"])
print(len(alder), 19 in alder)
print(alder[0])`,

  // 9.2
  endre: `lager = {"eple": 5}
lager["banan"] = 8
lager["eple"] = 2
print(lager)`,
  endreMed: `lager = {"eple": 5}
lager["eple"] += 3
print(lager)
lager["kiwi"] += 1`,
  slett: `lager = {"eple": 5, "banan": 8, "kiwi": 1}
antall = lager.pop("banan")
del lager["kiwi"]
print(antall, lager)`,
  popMangler: `lager = {"eple": 5}
print(lager.pop("kiwi", 0))
print(lager.pop("kiwi"))`,
  ikkeNokkel: `d = {}
d[(3, 4)] = "skatt"
print(d)
d[[3, 4]] = "skatt"`,
  toNavn: `a = {"x": 1}
b = a
c = a.copy()
a["x"] = 9
print(b, c)`,
  prov2: `d = {"a": 1, "b": 2}
d["c"] = d["a"] + d["b"]
d["a"] = d.pop("b")
print(d)`,

  // 9.3
  get: `lager = {"eple": 5}
print(lager.get("eple", 0))
print(lager.get("kiwi", 0))
print(lager.get("kiwi"))
print(lager)`,
  sjekk: `lager = {"eple": 5}
vare = "kiwi"
if vare in lager:
    print(lager[vare])
else:
    print("Ikke på lager")`,
  tell: `antall = {}
for tegn in "banan":
    if tegn in antall:
        antall[tegn] += 1
    else:
        antall[tegn] = 1
print(antall)`,
  tellGet: `antall = {}
for tegn in "banan":
    antall[tegn] = antall.get(tegn, 0) + 1
print(antall)`,
  summer: `salg = [("eple", 3), ("kiwi", 1), ("eple", 4)]
totalt = {}
for vare, antall in salg:
    totalt[vare] = totalt.get(vare, 0) + antall
print(totalt)`,
  prov3: `d = {}
for ordet in "ja nei ja kanskje ja".split():
    d[ordet] = d.get(ordet, 0) + 1
print(d["ja"], d.get("vet ikke", 0), len(d))`,

  fromkeys: `ant = dict.fromkeys(["eple", "kiwi"], 0)
ant["eple"] += 2
print(ant)

lister = dict.fromkeys(["eple", "kiwi"], [])
lister["eple"].append("Ada")
print(lister)`,

  // 9.4
  forNokkel: `rom = {"Ada": 214, "Bo": 108}
for navn in rom:
    print(navn, rom[navn])`,
  forItems: `rom = {"Ada": 214, "Bo": 108}
for navn, nummer in rom.items():
    print(navn, "bor på", nummer)`,
  tre: `rom = {"Ada": 214, "Bo": 108}
print(list(rom.keys()))
print(list(rom.values()))
print(list(rom.items()))`,
  storst: `poeng = {"Ada": 62, "Bo": 87, "Cam": 71}
best = ""
for navn in poeng:
    if best == "" or poeng[navn] > poeng[best]:
        best = navn
print(best, poeng[best])`,
  filter: `poeng = {"Ada": 62, "Bo": 87, "Cam": 71}
over = {}
for navn, p in poeng.items():
    if p > 70:
        over[navn] = p
print(over)`,
  sortert: `poeng = {"Cam": 71, "Ada": 62, "Bo": 87}
for navn in sorted(poeng):
    print(navn, poeng[navn])`,
  snu: `rom = {"Ada": 214, "Bo": 108}
hvem = {}
for navn, nummer in rom.items():
    hvem[nummer] = navn
print(hvem[108])`,
  sletterILokke: `lager = {"eple": 0, "kiwi": 3}
for vare in lager:
    if lager[vare] == 0:
        del lager[vare]`,
  sletterRiktig: `lager = {"eple": 0, "kiwi": 3}
for vare in list(lager):
    if lager[vare] == 0:
        del lager[vare]
print(lager)`,
  prov4: `d = {"a": 3, "b": 1, "c": 5}
s = 0
for k in d:
    if d[k] > 2:
        s += d[k]
print(s, sum(d.values()), max(d))`,

  // 9.5
  nostet: `vaer = {
    "Oslo": {"temp": 4, "vind": 2},
    "Bodø": {"temp": -1, "vind": 9},
}
print(vaer["Bodø"])
print(vaer["Bodø"]["vind"])`,
  nostetEndre: `vaer = {"Oslo": {"temp": 4, "vind": 2}}
vaer["Oslo"]["temp"] = 6
vaer["Bodø"] = {"temp": -1, "vind": 9}
print(vaer)`,
  nostetFeil: `vaer = {}
vaer["Oslo"]["temp"] = 4`,
  nostetLokke: `vaer = {
    "Oslo": {"temp": 4, "vind": 2},
    "Bodø": {"temp": -1, "vind": 9},
}
for by, maaling in vaer.items():
    print(by, maaling["temp"])`,
  listeAv: `boker = [
    {"tittel": "Fjord", "år": 2019},
    {"tittel": "Tinde", "år": 2024},
]
print(boker[1]["tittel"])
for bok in boker:
    if bok["år"] > 2020:
        print(bok["tittel"], "er ny")`,
  steg: `data = {"kurs": [{"kode": "ABC1", "studenter": ["Ada", "Bo"]}]}
a = data["kurs"]
b = a[0]
c = b["studenter"]
print(c[1])
print(data["kurs"][0]["studenter"][1])`,
  prov5: `lag = {
    "blå": {"poeng": 3, "spillere": ["Ada", "Bo"]},
    "rød": {"poeng": 7, "spillere": ["Cam"]},
}
lag["blå"]["poeng"] += 4
lag["rød"]["spillere"].append("Dag")
print(lag["blå"]["poeng"], len(lag["rød"]["spillere"]))`,

  // 9.6
  grupper: `folk = [("Ada", "Oslo"), ("Bo", "Bodø"), ("Cam", "Oslo")]
grupper = {}
for navn, by in folk:
    if by not in grupper:
        grupper[by] = []
    grupper[by].append(navn)
print(grupper)`,
  utenSjekk: `grupper = {}
grupper["Oslo"].append("Ada")`,
  overskriver: `folk = [("Ada", "Oslo"), ("Bo", "Bodø"), ("Cam", "Oslo")]
grupper = {}
for navn, by in folk:
    grupper[by] = [navn]
print(grupper)`,
  fraTabell: `rader = [["Ada", 21, "Oslo"], ["Bo", 34, "Bodø"]]
folk = {}
for navn, alder, by in rader:
    folk[navn] = {"alder": alder, "by": by}
print(folk["Bo"]["by"])
print(folk)`,
  fraLinjer: `tekst = "eple:5\\nkiwi:3"
lager = {}
for linje in tekst.split("\\n"):
    vare, antall = linje.split(":")
    lager[vare] = int(antall)
print(lager)`,
  sumHandlekurv: `def totalpris(priser, kurv):
    s = 0
    for vare, antall in kurv.items():
        if vare not in priser:
            return -1
        s += priser[vare] * antall
    return s

priser = {"eple": 4, "brød": 35}
print(totalpris(priser, {"eple": 3, "brød": 1}))
print(totalpris(priser, {"ost": 1}))`,
  prov6: `ordene = ["and", "bil", "alke", "bok", "and"]
d = {}
for o in ordene:
    if o[0] not in d:
        d[o[0]] = []
    if o not in d[o[0]]:
        d[o[0]].append(o)
print(d)`,

  // 9.7
  mengde: `tall = {3, 1, 3, 2, 1}
print(len(tall))
print(sorted(tall))`,
  unike: `navn = ["Ada", "Bo", "Ada", "Cam", "Bo"]
print(sorted(set(navn)))
print(len(navn) == len(set(navn)))`,
  leggTil: `s = {1, 2}
s.add(3)
s.add(2)
s.update([4, 5])
print(len(s))`,
  fjern: `s = {1, 2}
s.discard(9)
s.remove(1)
print(s)
s.remove(9)`,
  trekk: `import random

random.seed(5)
tall = set()
while len(tall) < 3:
    nytt = random.randint(1, 5)
    print("trakk", nytt)
    tall.add(nytt)
print(sorted(tall))`,
  tom: `print(type({}))
print(type(set()))`,
  ikkeIndeks: `s = {1, 2, 3}
print(s[0])`,
  ikkeListe: `s = set()
s.add((1, 2))
print(s)
s.add([1, 2])`,
  prov7: `a = set("banan")
b = {"b", "x"}
a.add("x")
a.discard("n")
print(len(a), "n" in a, sorted(a))`,

  // 9.8
  operasjoner: `ada = {1, 2, 3, 4}
bo = {3, 4, 5}
print(ada & bo)
print(ada | bo)
print(ada - bo)
print(bo - ada)
print(ada ^ bo)`,
  metoder: `ada = {1, 2, 3, 4}
bo = {3, 4, 5}
print(ada.intersection(bo) == ada & bo)
print(ada.union(bo) == ada | bo)
print(ada)`,
  alleHar: `lister = [[1, 2, 3], [2, 3, 4], [3, 2, 9]]
felles = set(lister[0])
for l in lister:
    felles = felles & set(l)
print(felles)`,
  tomStart: `lister = [[1, 2, 3], [2, 3, 4], [3, 2, 9]]
felles = set()
for l in lister:
    felles = felles & set(l)
print(felles)`,
  mangler: `trenger = {"mel", "egg", "melk"}
har = {"egg", "smør"}
print(sorted(trenger - har))
print(trenger <= har)`,
  prov8: `a = {1, 2, 3, 4, 5, 6}
partall = {2, 4, 6, 8}
stor = {5, 6, 7, 8}
print(a & partall & stor)
print(sorted((a - partall) | (partall - a)))
print(a & partall <= a)`,

  // 9.9
  dumps: `import json

data = {"navn": "Ada", "alder": 21}
tekst = json.dumps(data)
print(tekst)
print(type(tekst))`,
  tekstIndeks: `tekst = '{"navn": "Ada", "alder": 21}'
print(tekst[0])
print(tekst["navn"])`,
  loads: `import json

tekst = '{"navn": "Ada", "alder": 21}'
data = json.loads(tekst)
print(type(data))
print(data["alder"] + 1)`,
  loadsFeil: `import json

tekst = "{'navn': 'Ada'}"
data = json.loads(tekst)`,
  verdier: `import json

print(json.dumps([True, False, None, 2.5]))
print(json.loads("[true, false, null, 2.5]"))`,
  rundtur: `import json

data = {1: "en", "par": (3, 4)}
ny = json.loads(json.dumps(data))
print(ny)
print(data == ny)`,
  nokkelTekst: `import json

data = json.loads('{"1": 2, "3": 4}')
for nokkel in data:
    print(nokkel * 2, int(nokkel) * 2, data[nokkel] * 2)`,
  prov9: `import json

a = json.dumps([1, 2])
b = json.loads(a)
print(a + a)
print(b + b)
print(len(a), len(b))`,

  // 9.10
  skriv: `import json

lager = {"eple": 5, "kiwi": 3}
with open("lager.json", "w") as fil:
    json.dump(lager, fil)`,
  les: `import json

with open("lager.json") as fil:
    lager = json.load(fil)
print(lager["kiwi"])`,
  oppdater: `import json

with open("lager.json") as fil:
    lager = json.load(fil)
lager["kiwi"] += 10
lager["mango"] = 2
with open("lager.json", "w") as fil:
    json.dump(lager, fil)
with open("lager.json") as fil:
    print(fil.read())`,
  glemtLagre: `import json

with open("lager.json") as fil:
    lager = json.load(fil)
lager["kiwi"] = 0
with open("lager.json") as fil:
    print(json.load(fil))`,
  indent: `import json

data = {"by": "Bodø", "temp": [4, -1]}
print(json.dumps(data))
print(json.dumps(data, indent=4, ensure_ascii=False))`,
  struktur: `import json

with open("turer.json") as fil:
    data = json.load(fil)
print(type(data), len(data))
print(data["turer"][0]["navn"])
for tur in data["turer"]:
    if "utstyr" in tur:
        print(tur["navn"], len(tur["utstyr"]))`,
  sumKm: `import json

with open("turer.json") as fil:
    data = json.load(fil)
km = 0
for tur in data["turer"]:
    km += tur["km"]
print(data["eier"], "har gått", km, "km")`,
  prov10: `import json

with open("poeng.json") as fil:
    data = json.load(fil)
beste = {}
for rad in data:
    navn = rad["navn"]
    if navn not in beste or rad["poeng"] > beste[navn]:
        beste[navn] = rad["poeng"]
print(json.dumps(beste))`,

  // 9.11
  somListe: `medlemmer = [["Ida", 2019], ["Omar", 2022], ["Liv", 2020]]

def finn_aar(medlemmer, navn):
    for m in medlemmer:
        if m[0] == navn:
            return m[1]
    return None

print(finn_aar(medlemmer, "Liv"))`,
  somOrdbok: `medlemmer = {"Ida": 2019, "Omar": 2022, "Liv": 2020}
print(medlemmer.get("Liv"))`,
  gjorOm: `turer = [["Ida", 12], ["Omar", 7], ["Ida", 5], ["Liv", 9]]
per_navn = {}
for navn, km in turer:
    if navn not in per_navn:
        per_navn[navn] = []
    per_navn[navn].append(km)
print(per_navn)`,
  gjester: `svar = {
    "Ida": {"mat": "taco", "allergi": ["nøtter"]},
    "Omar": {"mat": "suppe", "allergi": []},
    "Liv": {"mat": "taco", "allergi": ["melk", "egg"]},
}
antall = {}
for navn in svar:
    mat = svar[navn]["mat"]
    antall[mat] = antall.get(mat, 0) + 1
allergier = set()
for navn in svar:
    for a in svar[navn]["allergi"]:
        allergier.add(a)
print(antall)
print(sorted(allergier))`,

  // 9.12
  lesKode: `def f(tekst):
    d = {}
    for i in range(len(tekst)):
        if tekst[i] not in d:
            d[tekst[i]] = []
        d[tekst[i]].append(i)
    ut = {}
    for k, v in d.items():
        if len(v) > 1:
            ut[k] = v[-1] - v[0]
    return ut

print(f("abcab"))`,
  vei1: `def slaa_sammen(a, b):
    a.update(b)
    return a`,
  vei2: `def slaa_sammen(a, b):
    ny = a.copy()
    for vare in b:
        ny[vare] = b[vare]
    return ny`,
  vei3: `def slaa_sammen(a, b):
    ny = a.copy()
    for vare in b:
        ny[vare] = ny.get(vare, 0) + b[vare]
    return ny`,
  vei4: `def slaa_sammen(a, b):
    ny = a.copy()
    for vare in b:
        ny[vare] += b[vare]
    return ny`,
  hytter: `def ledige(hytter, minst):
    ut = []
    for navn, info in hytter.items():
        fri = info["senger"] - info["opptatt"]
        if info["åpen"] and fri >= minst:
            ut.append(navn)
    return ut`,
  karakterer: `import json

def per_fag(filnavn):
    with open(filnavn) as fil:
        data = json.load(fil)
    ut = {}
    for student in data:
        for fag, karakter in student["karakterer"].items():
            if fag not in ut:
                ut[fag] = []
            ut[fag].append(karakter)
    return ut

svar = per_fag("studenter.json")
print(svar)
with open("fag.json", "w") as fil:
    json.dump(svar, fil)`,
  feilJson: `def oek(filnavn, vare):
    with open(filnavn) as fil:
        lager = json.loads(fil)
    lager[vare] = lager[vare] + 1
    with open(filnavn) as fil:
        json.dump(fil, lager)`,
  riktigJson: `import json

def oek(filnavn, vare):
    with open(filnavn) as fil:
        lager = json.load(fil)
    lager[vare] = lager.get(vare, 0) + 1
    with open(filnavn, "w") as fil:
        json.dump(lager, fil)

oek("lager.json", "kiwi")
oek("lager.json", "mango")
with open("lager.json") as fil:
    print(fil.read())`,
} as const;

const LAGER = { "lager.json": '{"eple": 5, "kiwi": 3}' };
const TURER = { "turer.json": `{
    "eier": "Ada",
    "turer": [
        {"navn": "Fjellryggen", "km": 12.5, "utstyr": ["staver", "kart"]},
        {"navn": "Strandstien", "km": 4}
    ]
}` };
/** Filene programmene leser. Testen lager de samme filene før den kjører programmene i ekte Python. */
export const FILER: Partial<Record<keyof typeof PROGRAM, Record<string, string>>> = {
  les: LAGER, oppdater: LAGER, glemtLagre: LAGER, riktigJson: LAGER, struktur: TURER, sumKm: TURER,
  prov10: { "poeng.json": `[
    {"navn": "Ada", "poeng": 5},
    {"navn": "Bo", "poeng": 8},
    {"navn": "Ada", "poeng": 9}
]` },
  karakterer: { "studenter.json": `[
    {"navn": "Ada", "karakterer": {"matte": "B", "fysikk": "A"}},
    {"navn": "Bo", "karakterer": {"matte": "C"}}
]` },
};

export const TESTER = {
  slaa: [["slaa_sammen({'a': 1}, {'b': 2})", "{'a': 1, 'b': 2}"], ["slaa_sammen({'a': 1, 'b': 5}, {'b': 2})", "{'a': 1, 'b': 7}"]],
  ledige: [
    ["ledige({'Fossbu': {'senger': 28, 'opptatt': 26, 'åpen': True}, 'Tindhaug': {'senger': 12, 'opptatt': 4, 'åpen': True}}, 5)", "['Tindhaug']"],
    ["ledige({'Vidda': {'senger': 40, 'opptatt': 0, 'åpen': False}}, 1)", "[]"],
  ],
} as const;

/** Programmer som bygges av delene over. Testen kjører også disse i ekte Python. */
export const EKSTRA: string[] = ([[PROGRAM.vei1, TESTER.slaa], [PROGRAM.vei2, TESTER.slaa], [PROGRAM.vei3, TESTER.slaa], [PROGRAM.vei4, TESTER.slaa], [PROGRAM.hytter, TESTER.ledige]] as const)
  .flatMap(([kode, tester]) => tester.map(([kall]) => `${kode}\nprint(${kall})`));

export const EKSAMEN = {
  oppslag: [
    { vis: "d['b']" },
    { vis: "d.get('x', -1)" },
    { vis: "d.get('x')" },
    { vis: "d['x']" },
    { vis: "2 in d" },
    { vis: "'a' in d" },
    { vis: "len(d)" },
    { vis: "list(d)" },
    { vis: "list(d.values())" },
  ],
  mengder: [
    { vis: "a & b" },
    { vis: "a - b" },
    { vis: "a | b" },
    { vis: "a ^ b" },
    { vis: "a.add(9)" },
    { vis: "len(set([1, 1, 2]))" },
    { vis: "a[0]" },
    { vis: "sorted(b)" },
    { vis: "a + b" },
  ],
  json: [
    { vis: "json.dumps({'a': 1})" },
    { vis: "json.loads('[1, 2]')" },
    { vis: "json.loads('{\"a\": [1, 2]}')" },
    { vis: "json.loads('{\"a\": [1, 2]}')['a'][0]" },
    { vis: "json.dumps(5)" },
    { vis: "json.loads('5')" },
    { vis: "json.loads('true')" },
    { vis: "json.dumps([1, 2])[0]" },
    { vis: "json.loads(\"{'a': 1}\")" },
  ],
};

/** Ordbok-comprehension vises som kode og kjøres ikke: tolken i kurset kjenner ikke denne skrivemåten ennå. */
export const DICT_KOMP = `priser = {"brød": 30, "melk": 20, "ost": 75}
dobbel = {vare: pris * 2 for vare, pris in priser.items()}
print(dobbel)`;
