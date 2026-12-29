// Programmene i forelesning 10. Lagt sammen av temaene som bruker dem. Testene i tests/tdt4109-python.test.mjs kjører dem i ekte Python.

export const PROGRAM = {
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
  fromkeys: `ant = dict.fromkeys(["eple", "kiwi"], 0)
ant["eple"] += 2
print(ant)

lister = dict.fromkeys(["eple", "kiwi"], [])
lister["eple"].append("Ada")
print(lister)`,
  prov3: `d = {}
for ordet in "ja nei ja kanskje ja".split():
    d[ordet] = d.get(ordet, 0) + 1
print(d["ja"], d.get("vet ikke", 0), len(d))`,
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
  snu: `rom = {"Ada": 214, "Bo": 108}
hvem = {}
for navn, nummer in rom.items():
    hvem[nummer] = navn
print(hvem[108])`,
  sortert: `poeng = {"Cam": 71, "Ada": 62, "Bo": 87}
for navn in sorted(poeng):
    print(navn, poeng[navn])`,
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
  mengde: `tall = {3, 1, 3, 2, 1}
print(len(tall))
print(sorted(tall))`,
  unike: `navn = ["Ada", "Bo", "Ada", "Cam", "Bo"]
print(sorted(set(navn)))
print(len(navn) == len(set(navn)))`,
  ikkeIndeks: `s = {1, 2, 3}
print(s[0])`,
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
  ikkeListe: `s = set()
s.add((1, 2))
print(s)
s.add([1, 2])`,
  prov7: `a = set("banan")
b = {"b", "x"}
a.add("x")
a.discard("n")
print(len(a), "n" in a, sorted(a))`,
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
  mangler: `trenger = {"mel", "egg", "melk"}
har = {"egg", "smør"}
print(sorted(trenger - har))
print(trenger <= har)`,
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
  prov8: `a = {1, 2, 3, 4, 5, 6}
partall = {2, 4, 6, 8}
stor = {5, 6, 7, 8}
print(a & partall & stor)
print(sorted((a - partall) | (partall - a)))
print(a & partall <= a)`,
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
} as const;

export const DICT_KOMP = `priser = {"brød": 30, "melk": 20, "ost": 75}
dobbel = {vare: pris * 2 for vare, pris in priser.items()}
print(dobbel)`;

export const TESTER = {
  slaa: [["slaa_sammen({'a': 1}, {'b': 2})", "{'a': 1, 'b': 2}"], ["slaa_sammen({'a': 1, 'b': 5}, {'b': 2})", "{'a': 1, 'b': 7}"]],
  ledige: [
    ["ledige({'Fossbu': {'senger': 28, 'opptatt': 26, 'åpen': True}, 'Tindhaug': {'senger': 12, 'opptatt': 4, 'åpen': True}}, 5)", "['Tindhaug']"],
    ["ledige({'Vidda': {'senger': 40, 'opptatt': 0, 'åpen': False}}, 1)", "[]"],
  ],
} as const;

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
};
