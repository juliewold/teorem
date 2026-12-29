// Programmene og oppgavene i forelesning 3. De ligger samlet her, slik at tests/tdt4109-python.test.mjs kan kjøre dem i
// ekte Python og sammenligne utskrift, typer og feil med det forelesningen viser. Eksemplene er laget for Teorem.

/** if-kjeder som vises med flere startverdier. Hver av dem kjøres med alle startverdiene sine. */
export const VEIER = {
  frost: {
    kode: `if grader < 0:
    print("Det er glatt")
print("God tur")`,
    starter: ["grader = -4", "grader = 6"],
  },
  frostElse: {
    kode: `if grader < 0:
    print("Ta på brodder")
else:
    print("Ta på joggesko")
print("God tur")`,
    starter: ["grader = -4", "grader = 6"],
  },
  vind: {
    kode: `if vind >= 21:
    print("Storm")
elif vind >= 11:
    print("Kuling")
elif vind >= 2:
    print("Bris")
else:
    print("Vindstille")`,
    starter: ["vind = 25", "vind = 14", "vind = 11", "vind = 1"],
  },
  vindFeil: {
    kode: `if vind >= 2:
    print("Bris")
elif vind >= 11:
    print("Kuling")
elif vind >= 21:
    print("Storm")
else:
    print("Vindstille")`,
    starter: ["vind = 25", "vind = 14", "vind = 1"],
  },
  bareIf: {
    kode: `if vind >= 21:
    print("Storm")
if vind >= 11:
    print("Kuling")
if vind >= 2:
    print("Bris")`,
    starter: ["vind = 25", "vind = 14", "vind = 1"],
  },
  nostet: {
    kode: `if medlem:
    if timer > 2:
        print("Halv pris")
    else:
        print("Medlemspris")
else:
    print("Full pris")`,
    starter: ["medlem = True\ntimer = 3", "medlem = True\ntimer = 1", "medlem = False\ntimer = 3"],
  },
} as const;

export const PROGRAM = {
  // 3.1
  spor: `print(7 > 5)
print(7 < 5)
print(5 >= 5)`,
  likhet: `x = 5
print(x == 5)
x = 6
print(x == 5)`,
  lagre: `temperatur = -3
frost = temperatur < 0
print(frost)`,
  partall: `tall = 18
print(tall % 2 == 0)`,
  galtTegn: `alder = 20
print(alder => 18)`,
  tekstTall: `print("5" == 5)
print("5" < 5)`,
  prov1: `a = 4
b = 9
c = a + 5 == b
print(c, a != b, b >= 9, a > b)`,
  // 3.2
  manglerKolon: `grader = -4
if grader < 0
    print("Det er glatt")`,
  manglerInnrykk: `grader = -4
if grader < 0:
print("Det er glatt")`,
  enkeltLik: `grader = 0
if grader = 0:
    print("Frysepunktet")`,
  innrykkUt: `beholdning = 12
if beholdning < 5:
    print("Snart tomt")
    print("Bestill mer")
print("Ferdig sjekket")`,
  innrykkInn: `beholdning = 12
if beholdning < 5:
    print("Snart tomt")
print("Bestill mer")
print("Ferdig sjekket")`,
  oppdater: `pris = 200
student = True
if student:
    pris = pris * 0.75
print(pris)`,
  prov2: `x = 8
if x % 2 == 0:
    x = x // 2
    print("Delt")
else:
    x = x * 3 + 1
print(x)
if x % 2 == 0:
    x = x // 2
print(x)`,
  // 3.3
  utenElse: `poeng = 30
if poeng >= 80:
    karakter = "A"
elif poeng >= 60:
    karakter = "B"
print(karakter)`,
  prov3: `x = 15
if x > 10:
    x = x - 10
elif x > 3:
    x = x + 100
if x > 3:
    x = x * 2
print(x)`,
  // 3.4
  ungdom: `alder = 16
if alder >= 13 and alder < 20:
    print("Ungdomsbillett")`,
  orFelle: `dag = "onsdag"
if dag == "lørdag" or "søndag":
    print("Helg")`,
  orRiktig: `dag = "onsdag"
if dag == "lørdag" or dag == "søndag":
    print("Helg")
else:
    print("Hverdag")`,
  vern: `antall = 0
if antall > 0 and 100 / antall > 20:
    print("Mye per person")
else:
    print("Lite, eller ingen")`,
  utenVern: `antall = 0
if 100 / antall > 20 and antall > 0:
    print("Mye per person")`,
  sjekkNone: `def finn_pris(vare, priser):
    if vare in priser:
        return priser[vare]
    return None

pris = finn_pris("brød", {"brød": 30})
if pris is None:
    print("Finnes ikke")
else:
    print(pris * 2)`,
  prov4: `a = True
b = False
c = not a or b
d = a and not c
print(c, d, not (c or d))`,
  // 3.5
  nostetEllerAnd: `alder = 25
sertifikat = True
if alder >= 18:
    if sertifikat:
        print("Kan leie bil")

if alder >= 18 and sertifikat:
    print("Kan leie bil")`,
  returnGren: `def billett(alder):
    if alder < 6:
        return 0
    elif alder < 18:
        return 60
    else:
        return 120

print(billett(4), billett(6), billett(40))`,
  utenElseReturn: `def fortegn(x):
    if x > 0:
        return "positivt"
    elif x < 0:
        return "negativt"

print(fortegn(5))
print(fortegn(0))`,
  returBool: `def er_partall(tall):
    if tall % 2 == 0:
        return True
    else:
        return False

print(er_partall(6), er_partall(7))`,
  returBoolKort: `def er_partall(tall):
    return tall % 2 == 0

print(er_partall(6), er_partall(7))
if er_partall(6):
    print("6 er et partall")`,
  tidligReturn: `def snittfart(km, timer):
    if timer == 0:
        return 0
    return km / timer

print(snittfart(90, 2))
print(snittfart(90, 0))`,
  prov5: `def f(x, y):
    if x > y:
        if x > 10:
            return "A"
        return "B"
    return "C"

print(f(12, 5), f(7, 5), f(5, 7), f(5, 5))`,
  // 3.6
  indeks: `by = "Tromsø"
print(by[0])
print(by[1])
print(by[-1])`,
  utenfor: `by = "Tromsø"
print(by[6])`,
  sisteTegn: `sesong = "vinter"
siste = len(sesong) - 1
print(siste, sesong[siste], sesong[-1])`,
  flyttIndeks: `sesong = "vinter"
print(sesong[len(sesong) / 2])`,
  flyttIndeksRiktig: `sesong = "vinter"
print(sesong[len(sesong) // 2])`,
  sammeStart: `navn1 = "Ada"
navn2 = "Aksel"
if navn1[0] == navn2[0]:
    print("Samme forbokstav")`,
  prov6: `s = "eksamen"
print(s[0] + s[3] + s[-1])
print(s[1] == s[-6])
print(s[len(s) - 2])`,
  // 3.7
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
  prov7: `print("Bodø" < "bodø")
print("fjell" < "fjord")
print("hav" < "havn")
print("9" > "10")`,
  // 3.8
  billettKrav: `def pris(alder, student):
    if alder < 6:
        return 0
    elif alder < 18 or alder >= 67:
        return 50
    elif student:
        return 80
    else:
        return 110`,
  billettFeil: `def pris(alder, student):
    if alder < 6:
        return 0
    elif student:
        return 80
    elif alder < 18 and alder >= 67:
        return 50
    else:
        return 110`,
  uavhengige: `total = 640
medlem = True
frakt = 79
if total > 500:
    frakt = 0
if medlem:
    total = total * 0.9
print(total + frakt)`,
  // 3.9
  trinn1: `def g(x):
    if x < 0:
        return -1
    if x == 0:
        return 0
    return 1`,
  trinn2: `def g(x):
    if x > 0:
        return 1
    elif x < 0:
        return -1`,
  trinn3: `def g(x):
    if x >= 0:
        return 1
    elif x == 0:
        return 0
    else:
        return -1`,
  trinn4: `def g(x):
    svar = 0
    if x > 0:
        svar = 1
    else:
        svar = -1
    return svar`,
  logikk: `a = True or False and False
b = not a
c = (a or b) and not b
if b and c:
    print(1)
elif c and not a:
    print(2)
elif a or b:
    print(3)
else:
    print(4)`,
  dagdel: `time = 23
if not (5 < time < 22):
    del_av_dag = "natt"
elif time < 12:
    del_av_dag = "morgen"
elif time < 18:
    del_av_dag = "ettermiddag"
else:
    del_av_dag = "kveld"
print(del_av_dag)`,
  passord: `def godkjent(passord):
    if len(passord) < 8:
        return False
    if passord == passord.lower():
        return False
    return "!" in passord or "?" in passord`,
} as const;

/** Prøver av funksjonene i tema 3.8 og 3.9: kallet, og det det skal gi. */
export const TESTER = {
  billett: [["pris(5, False)", "0"], ["pris(6, False)", "50"], ["pris(17, True)", "50"], ["pris(18, True)", "80"], ["pris(18, False)", "110"], ["pris(66, False)", "110"], ["pris(67, False)", "50"]],
  trinn: [["g(-3)", "-1"], ["g(0)", "0"], ["g(3)", "1"]],
  passord: [["godkjent('Kort!')", "False"], ["godkjent('langtnok!')", "False"], ["godkjent('LangtNok')", "False"], ["godkjent('LangtNok!')", "True"]],
} as const;

/** Programmer som bygges av delene over. Testen kjører også disse i ekte Python. */
export const EKSTRA: string[] = [
  ...Object.values(VEIER).flatMap(v => v.starter.map(start => `${start}\n${v.kode}`)),
  ...([[PROGRAM.billettKrav, TESTER.billett], [PROGRAM.billettFeil, TESTER.billett], [PROGRAM.trinn1, TESTER.trinn], [PROGRAM.trinn2, TESTER.trinn],
    [PROGRAM.trinn3, TESTER.trinn], [PROGRAM.trinn4, TESTER.trinn], [PROGRAM.passord, TESTER.passord]] as const)
    .map(([kode, tester]) => `${kode}\n${tester.map(([kall]) => `print(${kall})`).join("\n")}`),
];

/** Tilfeldige tall gir nytt svar hver gang. Derfor vises koden uten utskrift. */
export const TILFELDIG = `import random

terning = random.randint(1, 6)
if terning == 6:
    print("Du fikk en sekser!")
else:
    print("Du fikk", terning)`;

// Oppgavene i tema 3.9, laget for Teorem, med egne verdier.
export const EKSAMEN = {
  logikk: [
    { vis: "a and b or x > 3" },
    { vis: "not a or b and x == 4" },
    { vis: "(a or b) and x == 4" },
    { vis: "not x > 3 and a" },
    { vis: "x => 4" },
    { vis: "b or x > 9" },
  ],
  relasjoner: [
    { vis: "a + 2 == b" },
    { vis: "a =< b" },
    { vis: "a != b - 2" },
    { vis: "5 = b" },
    { vis: "a < b < 5" },
    { vis: "b > = 5" },
    { vis: "a == '3'" },
    { vis: "a < '5'" },
    { vis: "not a > b" },
    { vis: "a > 5 or b % 2 == 1" },
  ],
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
