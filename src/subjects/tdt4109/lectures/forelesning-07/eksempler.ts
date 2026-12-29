// Programmene i forelesning 7. Lagt sammen av temaene som bruker dem. Testene i tests/tdt4109-python.test.mjs kjører dem i ekte Python.

export const PROGRAM = {
  indeks: `by = "Tromsø"
print(by[0])
print(by[1])
print(by[-1])`,
  sisteTegn: `sesong = "vinter"
siste = len(sesong) - 1
print(siste, sesong[siste], sesong[-1])`,
  utenfor: `by = "Tromsø"
print(by[6])`,
  flyttIndeks: `sesong = "vinter"
print(sesong[len(sesong) / 2])`,
  flyttIndeksRiktig: `sesong = "vinter"
print(sesong[len(sesong) // 2])`,
  sammeStart: `navn1 = "Ada"
navn2 = "Aksel"
if navn1[0] == navn2[0]:
    print("Samme forbokstav")`,
  rekke: `ord = "fjellet"
print(ord[0], ord[-1])
print(ord[0:5])
print(len(ord))`,
  klipp: `fil = "feriebilde.png"
print(fil[:-4])
print(fil[-3:])`,
  kanIkke: `navn = "mona"
navn[0] = "M"`,
  nyTekst: `navn = "mona"
navn = "M" + navn[1:]
print(navn)`,
  storForbokstav: `navn = "mona"
print(navn[0].upper() + navn[1:])`,
  prov1: `s = "nordlys"
print(s[4:] + s[:4])
print(s[1:-1])
print(s[5:0:-1])`,
  storLiten: `svar = "JA"
if svar == "ja":
    print("Vi fortsetter")
else:
    print("Vi stopper")`,
  lower: `svar = "JA"
if svar.lower() == "ja":
    print("Vi fortsetter")
else:
    print("Vi stopper")`,
  lowerUendret: `svar = "JA"
svar.lower()
print(svar)
svar = svar.lower()
print(svar)`,
  inni: `epost = "mia@example.com"
if "@" in epost:
    print("Ser ut som en adresse")`,
  unicode: `print(ord("A"), ord("Z"))
print(ord("a"), ord("z"))
print(chr(65))`,
  norske: `print("å" < "ø")
print("ø" < "å")`,
  linjeskift: `print("Hei\\nog hopp")
print("navn\\talder")`,
  omvendt: `print("Filen ligger i C:\\\\bilder")
print("Hun sa \\"hei\\"")`,
  raa: `print("C:\\nytt")
print(r"C:\\nytt")`,
  gjenta: `print("-" * 12)
for i in range(1, 5):
    print("*" * i)`,
  pyramide: `hoyde = 4
for i in range(hoyde):
    print(" " * (hoyde - 1 - i) + "*" * (2 * i + 1))`,
  kolonner: `varer = [("eple", 4), ("banan", 12)]
for vare, antall in varer:
    print(vare.ljust(8) + str(antall).rjust(3))`,
  prov2: `t = "a\\nb\\\\n"
print(len(t))
print(t)`,
  glemt: `s = "Trondheim"
s.upper()
print(s)`,
  husket: `s = "Trondheim"
s = s.upper()
print(s)`,
  byttAlle: `s = "ha ha ha"
print(s.replace("ha", "ho"))
print(s.replace(" ", ""))
print(s.replace("x", "y"))
print(s)`,
  rens: `svar = "  Ja!  "
svar = svar.strip()
svar = svar.strip("!")
svar = svar.lower()
print(svar == "ja")`,
  prov3: `s = "Banan"
t = s.lower().replace("a", "o")
s.replace("B", "K")
print(s, t)`,
  finn: `epost = "ida@skole.no"
print(epost.find("@"))
print(epost.find("#"))
print(epost.index("#"))`,
  klippUt: `epost = "ida@skole.no"
i = epost.find("@")
print(epost[:i])
print(epost[i + 1:])`,
  mellom: `linje = "Temp: [21.5] grader"
start = linje.find("[") + 1
slutt = linje.find("]")
print(float(linje[start:slutt]))`,
  endelse: `fil = "min.ferie.jpg"
print(fil[fil.find("."):])
print(fil[fil.rfind("."):])`,
  minusEn: `s = "ida.skole.no"
i = s.find("@")
print(i)
print(s[:i])`,
  sjekkForst: `def brukernavn(epost):
    i = epost.find("@")
    if i == -1:
        return ""
    return epost[:i]

print(brukernavn("ida@skole.no"))
print(brukernavn("ida.skole.no"))`,
  prov4: `s = "to og to er 4"
print(s.count("to"))
print(s.find("er"), s.rfind("to"))
print("fem" in s, s.find("fem"))`,
  siffer: `svar = "42"
if svar.isdigit():
    print(int(svar) + 1)
else:
    print("Skriv et heltall")`,
  kode: `def gyldig_kode(kode):
    if len(kode) != 6:
        return False
    return kode[:2].isalpha() and kode[2:].isdigit()

print(gyldig_kode("AB1234"))
print(gyldig_kode("A12345"))
print(gyldig_kode("AB123"))`,
  minstEtt: `def har_siffer(tekst):
    for tegn in tekst:
        if tegn.isdigit():
            return True
    return False

print(har_siffer("rom B12"))
print("rom B12".isdigit())`,
  forTidlig: `def har_siffer(tekst):
    for tegn in tekst:
        if tegn.isdigit():
            return True
        else:
            return False

print(har_siffer("rom B12"))`,
  prov5: `def sterkt(passord):
    siffer = 0
    store = 0
    for tegn in passord:
        if tegn.isdigit():
            siffer += 1
        elif tegn.isupper():
            store += 1
    return len(passord) >= 8 and siffer > 0 and store > 0

print(sterkt("Sommer2026"))
print(sterkt("sommer2026"))
print(sterkt("Sol1"))`,
  tell: `ordet = "eksamen"
vokaler = 0
for tegn in ordet:
    if tegn in "aeiouyæøå":
        vokaler += 1
print(vokaler)`,
  fjernVokaler: `ordet = "eksamen"
ny = ""
for tegn in ordet:
    if tegn not in "aeiouyæøå":
        ny += tegn
print(ny)`,
  snu: `ordet = "sol"
ny = ""
for tegn in ordet:
    ny = tegn + ny
print(ny)`,
  bytt: `def skjul(kort):
    ny = ""
    for i in range(len(kort)):
        if i < len(kort) - 4:
            ny += "*"
        else:
            ny += kort[i]
    return ny

print(skjul("1234567890"))`,
  flytt: `def flytt(tekst, n):
    ny = ""
    for tegn in tekst:
        nummer = ord(tegn) - ord("a")
        nummer = (nummer + n) % 26
        ny += chr(nummer + ord("a"))
    return ny

print(flytt("xyz", 2))
print(flytt("zab", -2))`,
  allePlasser: `def plasser(tekst, tegn):
    ut = []
    for i in range(len(tekst)):
        if tekst[i] == tegn:
            ut.append(i)
    return ut

print(plasser("banan", "a"))`,
  vindu: `s = "banan"
for i in range(len(s) - 2):
    print(i, s[i:i + 3])`,
  alleTreff: `def treff(tekst, ordet):
    ut = []
    for i in range(len(tekst) - len(ordet) + 1):
        if tekst[i:i + len(ordet)] == ordet:
            ut.append(i)
    return ut

print(treff("anananas", "ana"))
print("anananas".count("ana"))`,
  forskjell: `def forste_ulikhet(a, b):
    kortest = min(len(a), len(b))
    for i in range(kortest):
        if a[i] != b[i]:
            return i
    if len(a) != len(b):
        return kortest
    return -1

print(forste_ulikhet("katt", "kart"))
print(forste_ulikhet("sol", "solen"))
print(forste_ulikhet("sol", "sol"))`,
  palindrom: `def palindrom(s):
    for i in range(len(s) // 2):
        if s[i] != s[-1 - i]:
            return False
    return True

print(palindrom("radar"))
print(palindrom("radio"))`,
  del: `linje = "Ada;21;Oslo"
deler = linje.split(";")
print(deler)
print(deler[1])`,
  pakkUt: `linje = "Ada;21;Oslo"
navn, alder, by = linje.split(";")
print(navn, int(alder) + 1)`,
  forFaa: `navn, alder = "Ada".split(";")`,
  ordene: `s = "  det  var en   gang "
print(s.split())
print(s.split(" "))`,
  tallListe: `linje = "4,8,15"
tall = []
for bit in linje.split(","):
    tall.append(int(bit))
print(tall, sum(tall))`,
  mapTall: `skjerm = "60x120"
bredde, hoyde = map(int, skjerm.split("x"))
print(bredde * hoyde)`,
  mapProv: `tid = "08:30"
timer, minutter = map(int, tid.split(":"))
print(timer * 60 + minutter)`,
  linjer: `data = "Ada;21\\nBo;34"
for linje in data.split("\\n"):
    navn, alder = linje.split(";")
    print(navn, "er", alder)`,
  prov8: `s = "2 kg mel, 5 dl melk"
for post in s.split(", "):
    ordene = post.split()
    print(ordene[2], int(ordene[0]) * 2, ordene[1])`,
  sett: `navn = ["Ada", "Bo", "Cam"]
print(", ".join(navn))
print("".join(navn))
print("-".join("abc"))`,
  medKomma: `navn = ["Ada", "Bo", "Cam"]
ut = ""
for n in navn:
    ut += n + ", "
print(ut)`,
  bareTekst: `print(",".join([4, 8]))`,
  tilTekst: `tall = [4, 8, 15]
tekster = []
for t in tall:
    tekster.append(str(t))
print(",".join(tekster))`,
  splittJoin: `s = "det   var  en gang"
print(" ".join(s.split()))`,
  tittel: `def initialer(navn):
    ut = []
    for n in navn.split():
        ut.append(n[0].upper())
    return ".".join(ut) + "."

print(initialer("ada marie lovelace"))`,
  prov9: `s = "2026-12-24"
deler = s.split("-")
deler.reverse()
print(".".join(deler))
print("/".join(deler[:2]))`,
  enhet: `maal = "42 km"
tall, enhet = maal.split()
print(float(tall) * 1000, "m")`,
  sekunder: `def til_sekunder(tid):
    minutter, sekunder = tid.split(":")
    return int(minutter) * 60 + int(sekunder)

print(til_sekunder("3:45"))
print(til_sekunder("0:09"))`,
  tomTall: `print("3:".split(":"))
print(int(""))`,
  hjelper: `def tall(s):
    if s == "":
        return 0
    return int(s)

def til_sekunder(tid):
    minutter, sekunder = tid.split(":")
    return tall(minutter) * 60 + tall(sekunder)

print(til_sekunder("3:"))
print(til_sekunder(":20"))`,
  utenMellomrom: `def skill(maal):
    i = 0
    while i < len(maal) and (maal[i].isdigit() or maal[i] == "."):
        i += 1
    return float(maal[:i]), maal[i:]

print(skill("2.5kg"))
print(skill("300g"))`,
  tilbake: `def som_tid(sekunder):
    return f"{sekunder // 60}:{sekunder % 60:02d}"

print(som_tid(225))
print(som_tid(9))`,
  prov10: `def pris(tekst):
    tekst = tekst.replace("kr", "").strip()
    tekst = tekst.replace(",", ".")
    return float(tekst)

print(pris("kr 49,90") + pris("10 kr"))`,
  lesKode: `def f(s):
    ut = ""
    for i in range(len(s) - 1, -1, -1):
        if s[i] not in ut:
            ut += s[i]
    return ut

print(f("hallo"))
print(f("ananas"))`,
  gram1: `def gram(maal):
    return int(maal[:2]) * 1000`,
  gram2: `def gram(maal):
    return int(maal.split("kg")) * 1000`,
  gram3: `def gram(maal):
    return int(maal[:maal.find("kg")]) * 1000`,
  gram4: `def gram(maal):
    return int(maal[maal.find("kg"):]) * 1000`,
  tid: `def tall(s):
    if s == "":
        return 0
    return int(s)

def til_minutter(varighet):
    deler = varighet.split("t")
    return tall(deler[0]) * 60 + tall(deler[1])`,
  tid2: `def til_minutter(varighet):
    i = varighet.find("t")
    timer = 0
    minutter = 0
    if i > 0:
        timer = int(varighet[:i])
    if i < len(varighet) - 1:
        minutter = int(varighet[i + 1:])
    return timer * 60 + minutter`,
  feilOrd: `def unike_ord(tekst):
    ut = []
    tekst.lower()
    for tegn in ".,!?":
        tekst = tekst.replace(tegn, " ")
    for ordet in tekst.split(" "):
        if ordet not in ut:
            ut += ordet
    return ut`,
  unikeOrd: `def unike_ord(tekst):
    ut = []
    tekst = tekst.lower()
    for tegn in ".,!?":
        tekst = tekst.replace(tegn, " ")
    for ordet in tekst.split():
        if ordet not in ut:
            ut.append(ordet)
    return ut`,
  liste: `def liste_med_og(navn):
    if len(navn) == 0:
        return ""
    if len(navn) == 1:
        return navn[0]
    return ", ".join(navn[:-1]) + " og " + navn[-1]`,
  prov6: `s = "abcde"
ny = ""
for i in range(len(s)):
    if i % 2 == 0:
        ny += s[i].upper()
    else:
        ny = s[i] + ny
print(ny)`,

  // 7.7
  prov7: `def dobbelt(s):
    antall = 0
    for i in range(len(s) - 1):
        if s[i] == s[i + 1]:
            antall += 1
    return antall

print(dobbelt("skolleedd"))`,

  // 7.8
  tegnProv: `s = "eksamen"
print(s[0] + s[3] + s[-1])
print(s[1] == s[-6])
print(s[len(s) - 2])`,
  // 3.7
  teksttestProv: `print("Bodø" < "bodø")
print("fjell" < "fjord")
print("hav" < "havn")
print("9" > "10")`,
  // 3.8
} as const;

export const METODER = {
  form: { start: "'God Dag'", kall: [["s.upper()", "bare store bokstaver"], ["s.lower()", "bare små bokstaver"], ["s.capitalize()", "stor forbokstav i teksten"], ["s.title()", "stor forbokstav i hvert ord"]] },
  rens: { start: "'  xx data x '", kall: [["s.strip()", "fjerner luft i begge ender"], ["s.lstrip()", "bare foran"], ["s.rstrip()", "bare bak"], ["s.strip(' x')", "fjerner alle x-er og mellomrom i endene"], ["s.replace('x', '')", "fjerner x overalt"]] },
  sok: { start: "'anananas'", kall: [["s.find('na')", "plassen til det første treffet"], ["s.rfind('na')", "plassen til det siste treffet"], ["s.find('na', 2)", "det første treffet fra plass 2"], ["s.count('na')", "hvor mange treff"], ["s.startswith('an')", "starter teksten slik?"], ["s.endswith('an')", "slutter den slik?"]] },
} as const;

export const TESTER = {
  gram: [["gram('2kg')", "2000"], ["gram('15kg')", "15000"]],
  tid: [["til_minutter('2t30')", "150"], ["til_minutter('45t')", "2700"], ["til_minutter('t20')", "20"]],
  ord: [["unike_ord('Sol, sol og regn!')", "['sol', 'og', 'regn']"], ["unike_ord('')", "[]"]],
  liste: [["liste_med_og(['Ada', 'Bo', 'Cam'])", "'Ada, Bo og Cam'"], ["liste_med_og(['Ada', 'Bo'])", "'Ada og Bo'"], ["liste_med_og(['Ada'])", "'Ada'"], ["liste_med_og([])", "''"]],
  komprimer: [["komprimer('aaabcc')", "'a3b1c2'"], ["komprimer('x')", "'x1'"], ["komprimer('')", "''"]],
} as const;

export const EKSAMEN = {
  utdrag: [
    { vis: "s[2]" },
    { vis: "s[-2:]" },
    { vis: "s[1:4]" },
    { vis: "s[4:0:-1]" },
    { vis: "s[::3]" },
    { vis: "s[3:1]" },
    { vis: "s[6]" },
  ],
  typer: [
    { vis: "s.split(':')" },
    { vis: "s.split(':')[0]" },
    { vis: "int(s.split(':')[1])" },
    { vis: "s.find(':')" },
    { vis: "s.isdigit()" },
    { vis: "s.replace(':', '')" },
    { vis: "int(s)" },
    { vis: "s.index('x')" },
    { vis: "s.append('0')" },
    { vis: "s < '9'" },
  ],
};


// Eksamensnivå: indeksering i en tekst.
export const EKSAMEN_INDEKS = {
  indeksering: [
    { vis: "t[0]" },
    { vis: "t[-2]" },
    { vis: "t[5]" },
    { vis: "t[len(t) - 1]" },
    { vis: "t[4 / 2]" },
    { vis: "t[1 + 2]" },
    { vis: "t[t]" },
  ],
};