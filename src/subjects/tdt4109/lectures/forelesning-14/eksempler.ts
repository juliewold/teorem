// Programmene i forelesning 14. Lagt sammen av temaene som bruker dem. Testene i tests/tdt4109-python.test.mjs kjører dem i ekte Python.

export const PROGRAM = {
  prisFeil: `def pris(gram):
    kilo = gram // 1000 + 1
    if kilo <= 5:
        return 60
    return min(60 + (kilo - 5) * 12, 150)`,
  feilsok: `def snitt(tall):
    total = 0
    for t in tall:
        total = t
    return total / len(tall)

print(snitt([4, 6, 8]))`,
  feilsokPrint: `def snitt(tall):
    total = 0
    for t in tall:
        total = t
        print("t:", t, "total:", total)
    return total / len(tall)

print(snitt([4, 6, 8]))`,
  lengstFeil: `def lengst(ordliste):
    beste = ""
    for o in ordliste:
        if o > beste:
            beste = o
    return beste`,
  lengst: `def lengst(ordliste):
    beste = ""
    for o in ordliste:
        if len(o) > len(beste):
            beste = o
    return beste`,
  snittNaiv: `def snitt_over(tall, grense):
    total = 0
    antall = 0
    for t in tall:
        if t > grense:
            total += t
            antall += 1
    return total / antall`,
  snittOver: `def snitt_over(tall, grense):
    total = 0
    antall = 0
    for t in tall:
        if t > grense:
            total += t
            antall += 1
    if antall == 0:
        return None
    return total / antall`,
  storstNull: `def storst(tall):
    best = 0
    for t in tall:
        if t > best:
            best = t
    return best`,
  storstRiktig: `def storst(tall):
    if len(tall) == 0:
        return None
    best = tall[0]
    for t in tall:
        if t > best:
            best = t
    return best`,
  rekkerFeil: `def lengste_rekke(tekst, tegn):
    lengder = []
    naa = 0
    for t in tekst:
        if t == tegn:
            naa += 1
        else:
            lengder.append(naa)
            naa = 0
    return max(lengder)`,
  rekkerRiktig: `def lengste_rekke(tekst, tegn):
    lengder = []
    naa = 0
    for t in tekst:
        if t == tegn:
            naa += 1
        else:
            lengder.append(naa)
            naa = 0
    lengder.append(naa)
    return max(lengder)`,
  kontroll: `def vinner(poeng):
    best = None
    for navn in poeng:
        if best is None or poeng[navn] > poeng[best]:
            best = navn
    return best

print(vinner({"Bo": 3, "Ada": 5, "Cam": 5}))`,
  kontrollSpor: `poeng = {"Bo": 3, "Ada": 5, "Cam": 5}
best = None
for navn in poeng:
    if best is None or poeng[navn] > poeng[best]:
        best = navn`,
  medFeil: `def snitt_per_fag(resultater):
    fag = {}
    for navn, kode, poeng in resultater:
        if kode not in fag:
            fag[kode] = []
        fag[kode].append(poeng)
    for kode in fag:
        fag[kode] = sum(fag[kode]) / len(fag)
        return fag`,
  utenFeil: `def snitt_per_fag(resultater):
    fag = {}
    for navn, kode, poeng in resultater:
        if kode not in fag:
            fag[kode] = []
        fag[kode].append(poeng)
    for kode in fag:
        fag[kode] = sum(fag[kode]) / len(fag[kode])
    return fag`,
  prov8: `def fjern_korte(ordliste, minst):
    for o in ordliste:
        if len(o) < minst:
            ordliste.remove(o)
    return ordliste

print(fjern_korte(["på", "av", "tur"], 3))`,
  prov8Riktig: `def fjern_korte(ordliste, minst):
    svar = []
    for o in ordliste:
        if len(o) >= minst:
            svar.append(o)
    return svar

print(fjern_korte(["på", "av", "tur"], 3))`,
  brukObjekter: `navn = "ida"
print(type(navn))
print(navn.upper())
tall = [3, 1, 2]
tall.sort()
print(type(tall), tall)`,
  kiForslag: `def nest_storst(tall):
    return sorted(tall)[-2]`,
  kiEgen: `def nest_storst(tall):
    ulike = sorted(set(tall))
    if len(ulike) < 2:
        return None
    return ulike[-2]`,
  kiOppgave: `def fjern_tomme(linjer):
    for linje in linjer:
        if linje == "":
            linjer.remove(linje)
    return linjer`,
  kiRettet: `def fjern_tomme(linjer):
    ut = []
    for linje in linjer:
        if linje != "":
            ut.append(linje)
    return ut`,


} as const;

export const TESTER_GRENSER = {
  nest: [["nest_storst([4, 9, 7])", "7"], ["nest_storst([9, 9, 7])", "7"], ["nest_storst([4])", "None"]],
  tomme: [["fjern_tomme(['a', '', 'b'])", "['a', 'b']"], ["fjern_tomme(['a', '', '', 'b'])", "['a', 'b']"], ["fjern_tomme([])", "[]"]],
  dager: [["dager_over({'man': 12, 'ons': 19}, 14)", "['ons']"], ["dager_over({'man': 14}, 14)", "[]"], ["dager_over({'tir': None}, 14)", "[]"], ["dager_over({}, 14)", "[]"]],
  snitt: [["snitt_over([4, 8, 10], 5)", "9.0"], ["snitt_over([4, 5], 5)", "None"], ["snitt_over([], 5)", "None"]],
  storst: [["storst([3, 9, 2])", "9"], ["storst([-4, -2])", "-2"], ["storst([5])", "5"], ["storst([])", "None"]],
  rekker: [["lengste_rekke('abbba', 'b')", "3"], ["lengste_rekke('abab', 'b')", "1"], ["lengste_rekke('abbb', 'b')", "3"], ["lengste_rekke('', 'b')", "0"]],
  fag: [["snitt_per_fag([['Ida', 'M', 4], ['Bo', 'M', 6], ['Eva', 'M', 5], ['Bo', 'F', 3]])", "{'M': 5.0, 'F': 3.0}"], ["snitt_per_fag([])", "{}"]],
  ledige: [["ledige(saler, 'A')", "4"], ["ledige(saler, 'B')", "1"], ["ledige(saler, 'C')", "0"]],
  plasser_til: [["plasser_til(saler, 'Ida')", "[('A', 0, 1), ('B', 1, 1)]"], ["plasser_til(saler, 'Bo')", "[]"]],
  finn_plass: [["finn_plass(['Omar', None, None], 2)", "1"], ["finn_plass([None, 'Ida', None], 2)", "-1"], ["finn_plass([None], 1)", "0"], ["finn_plass([], 1)", "-1"]],
  bestill: [["bestill(saler, 'A', 'Eva', 2)", "(1, 1)"], ["bestill(saler, 'B', 'Eva', 2)", "ValueError"], ["bestill(saler, 'C', 'Eva', 1)", "ValueError"]],
  avbestill: [["avbestill(saler, 'Liv')", "2"], ["avbestill(saler, 'Bo')", "0"]],
  fullest: [["fullest(saler)", "'B'"], ["fullest({})", "None"], ["fullest({'D': [['Bo']], 'C': [['Bo']]})", "'C'"]],
  tell: [["tell(saler, 'A', lambda p: p is None)", "4"], ["tell(saler, 'B', lambda p: p == 'Liv')", "2"]],
  les_sal: [["len(les_sal('sal.txt'))", "2"], ["les_sal('sal.txt')[0]", "[None, 'Ida', None]"], ["les_sal('mangler.txt')", "[]"]],
} as const;


export const TESTER = {
  pris: [["pris(1)", "60"], ["pris(5000)", "60"], ["pris(5001)", "72"], ["pris(7400)", "96"], ["pris(30000)", "150"]],
  lengst: [["lengst(['bil', 'trikk', 'buss'])", "'trikk'"], ["lengst(['ape', 'ku'])", "'ape'"], ["lengst([])", "''"]],
} as const;

export const KLASSE = `class Tur:
    def __init__(self, navn, km):
        self.navn = navn
        self.km = km

    def er_lang(self):
        return self.km > 10`;

/** Funksjonene hver løsning i oppgavesettet bygger på. */
