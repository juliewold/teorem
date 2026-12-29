// Programmene i forelesning 6. Lagt sammen av temaene som bruker dem. Testene i tests/tdt4109-python.test.mjs kjører dem i ekte Python.

const SFF = `def sff(a, b):
    while b != 0:
        rest = a % b
        a = b
        b = rest
    return a`;

const FORKORT = `def forkort(teller, nevner):
    felles = sff(teller, nevner)
    return teller // felles, nevner // felles`;

export const PROGRAM = {
  ferdige: `print(len("snøfall"))
print(abs(-12))
print(max(4, 19, 7))
print(min(4, 19, 7))`,
  svarBrukes: `lengde = len("fjelltur")
halv = lengde / 2
print(lengde, halv)`,
  round12: `print(round(8.764))
print(round(8.764, 2))`,
  rekkefolgeArg: `print(round(8.764, 2))
print(round(2, 8.764))`,
  lenTall: `antall_siffer = len(4500)`,
  lenRiktig: `antall_siffer = len(str(4500))
print(antall_siffer)`,
  importMath: `import math

print(math.sqrt(81))
print(math.pi)`,
  utenImport: `print(math.sqrt(81))`,
  prov5: `import math

a = 6
b = 8
c = math.sqrt(a ** 2 + b ** 2)
print(round(c), len("a" * b), max(a, b) - min(a, b))`,
  gjentatt: `print(20 * 9 / 5 + 32)
print(25 * 9 / 5 + 32)
print(-3 * 9 / 5 + 32)`,
  tilFahrenheit: `def til_fahrenheit(celsius):
    return celsius * 9 / 5 + 32

print(til_fahrenheit(20))
print(til_fahrenheit(25))
print(til_fahrenheit(-3))`,
  bareDef: `def dobbel(tall):
    return tall * 2`,
  defOgKall: `def dobbel(tall):
    return tall * 2

svar = dobbel(7)
print(svar)`,
  flereLinjer: `def snitt(a, b):
    total = a + b
    return total / 2

print(snitt(4, 7))`,
  rekkefolgeParam: `def igjen(penger, pris):
    return penger - pris

print(igjen(200, 149))
print(igjen(149, 200))`,
  forFaArg: `def igjen(penger, pris):
    return penger - pris

print(igjen(200))`,
  utenParam: `def ledetekst():
    return "Skriv et tall: "

print(ledetekst())`,
  forDef: `print(dobbel(7))

def dobbel(tall):
    return tall * 2`,
  innrykk: `def dobbel(tall):
return tall * 2`,
  prov6: `def sylinder(radius, hoyde):
    grunnflate = 3 * radius ** 2
    return grunnflate * hoyde

print(sylinder(2, 10))
print(sylinder(10, 2))`,
  returnerer: `def kvadrat(x):
    return x ** 2

svar = kvadrat(4)
print(svar + 1)`,
  skriver: `def kvadrat(x):
    print(x ** 2)

svar = kvadrat(4)
print(svar)`,
  skriverFeil: `def kvadrat(x):
    print(x ** 2)

print(kvadrat(4) + 1)`,
  snittRetur: `def snitt(a, b):
    return (a + b) / 2

print("Målt:", snitt(18, 20))
print(f"Prognose: {snitt(15, 21):.1f} grader")`,
  skalSkrive: `def vis_kvittering(vare, pris):
    print("Kvittering")
    print(f"{vare}: {pris:.2f} kr")

vis_kvittering("Skolebolle", 32)
vis_kvittering("Kakao", 28.5)`,
  etterReturn: `def kvadrat(x):
    return x ** 2
    print("Ferdig å regne")

print(kvadrat(4))`,
  prov7: `def f(x):
    print("f", x)
    return x + 1

a = f(1)
print("a", a)
print(f(a))`,
  kallflyt: `def moms(pris):
    return pris * 0.25

vare = 200
total = vare + moms(vare)
print(total)`,
  ulikeNavn: `def halver(x):
    x = x / 2
    return x

x = 10
y = halver(x)
print(x, y)`,
  kallerAnnen: `def grunnflate(r):
    return 3 * r ** 2

def volum(r, h):
    return grunnflate(r) * h

print(volum(2, 10))`,
  innenfra: `def pluss_en(x):
    return x + 1

def dobbel(x):
    return x * 2

print(dobbel(pluss_en(3)))
print(pluss_en(dobbel(3)))`,
  prov8: `def f(a):
    b = a + 1
    return b * 2

b = 5
c = f(b) + b
print(b, c)`,
  lokal: `def areal(b, h):
    svar = b * h
    return svar

print(areal(3, 4))
print(svar)`,
  sammeNavn: `def dobbel(x):
    x = x * 2
    return x

x = 5
y = dobbel(x)
print(x, y)`,
  toFunksjoner: `def f(a):
    t = a + 1
    return t

def g(a):
    t = a * 10
    return f(t) + t

t = 1
print(g(2), t)`,
  hvertKall: `def tell():
    antall = 0
    antall += 1
    return antall

tell()
tell()
print(tell())`,
  prov1: `def f(a, b):
    a = a + b
    return a * 2

a = 1
b = 4
b = f(b, a)
print(a, b)`,
  lese: `MVA = 0.25

def med_mva(pris):
    return pris * (1 + MVA)

print(med_mva(80))`,
  lagerLokal: `poeng = 10

def gi_bonus():
    poeng = 99
    print("inni:", poeng)

gi_bonus()
print("utenfor:", poeng)`,
  ubundet: `poeng = 10

def gi_bonus():
    poeng += 5

gi_bonus()`,
  medGlobal: `poeng = 10

def gi_bonus():
    global poeng
    poeng += 5

gi_bonus()
gi_bonus()
print(poeng)`,
  medRetur: `def med_bonus(poeng):
    return poeng + 5

poeng = 10
poeng = med_bonus(poeng)
print(poeng)`,
  prov2: `a = 1
b = 2

def f(a):
    b = a + 10
    return b

c = f(b)
print(a, b, c)`,
  toVerdier: `def timer_og_min(minutter):
    timer = minutter // 60
    rest = minutter % 60
    return timer, rest

t, m = timer_og_min(135)
print(t, "t og", m, "min")`,
  ettNavn: `def timer_og_min(minutter):
    return minutter // 60, minutter % 60

svar = timer_og_min(135)
print(svar)
print(type(svar))
print(svar[0])`,
  feilAntall: `def timer_og_min(minutter):
    return minutter // 60, minutter % 60

t, m, s = timer_og_min(135)`,
  toReturn: `def timer_og_min(minutter):
    return minutter // 60
    return minutter % 60

print(timer_og_min(135))`,
  bytt: `a = 3
b = 8
a, b = b, a
print(a, b)`,
  byttFeil: `a = 3
b = 8
a = b
b = a
print(a, b)`,
  standard: `def hils(navn, hilsen="Hei"):
    return f"{hilsen}, {navn}!"

print(hils("Ada"))
print(hils("Ada", "Morn"))`,
  navngitt: `def pris(belop, rabatt=0, frakt=49):
    return belop * (1 - rabatt) + frakt

print(pris(200))
print(pris(200, 0.1))
print(pris(200, frakt=0))
print(pris(frakt=0, belop=200, rabatt=0.5))`,
  mangler: `def pris(belop, rabatt=0, frakt=49):
    return belop * (1 - rabatt) + frakt

print(pris(frakt=0))`,
  feilRekkefolge: `def hils(hilsen="Hei", navn):
    return f"{hilsen}, {navn}!"`,
  bryter: `def summer(tall, hopp_over=False):
    total = 0
    for t in tall:
        if hopp_over and t < 0:
            continue
        total += t
    return total

print(summer([5, -2, 4]))
print(summer([5, -2, 4], hopp_over=True))`,
  prov4: `def f(a, b=2, c=3):
    return a + b * c

print(f(1))
print(f(1, 5))
print(f(1, c=10))
print(f(c=1, a=4))`,
  tidlig: `def snittfart(km, timer):
    if timer <= 0:
        return None
    return km / timer

print(snittfart(90, 1.5))
print(snittfart(90, 0))`,
  glemtGren: `def rabatt(alder):
    if alder < 18:
        return 0.5
    if alder >= 67:
        return 0.3

print(rabatt(40))
print(100 * (1 - rabatt(40)))`,
  inniIf: `def tell_lange(ordliste):
    antall = 0
    for o in ordliste:
        if len(o) > 4:
            antall += 1
            return antall`,
  inniFor: `def tell_lange(ordliste):
    antall = 0
    for o in ordliste:
        if len(o) > 4:
            antall += 1
        return antall`,
  etterFor: `def tell_lange(ordliste):
    antall = 0
    for o in ordliste:
        if len(o) > 4:
            antall += 1
    return antall`,
  skrivUt: `def dobbel(x):
    print(x * 2)

svar = dobbel(4)
print(svar)`,
  omvei: `def er_voksen(alder):
    if alder >= 18:
        return True
    else:
        return False`,
  direkte: `def er_voksen(alder):
    return alder >= 18`,
  sffKall: `${SFF}

sff(48, 36)`,
  forkort: `${SFF}

${FORKORT}

t, n = forkort(36, 48)
print(t, "/", n)`,
  rektangel: `def areal(b, h):
    return b * h

def maling(b, h, strok=2):
    return areal(b, h) * strok / 8

def kostnad(b, h, literpris):
    return maling(b, h) * literpris

print(kostnad(4, 3, 150))`,
  neste: `def er_primtall(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True

def neste_primtall(n):
    kandidat = n + 1
    while not er_primtall(kandidat):
        kandidat += 1
    return kandidat

print(neste_primtall(13))`,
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
  passord: `def godkjent(passord):
    if len(passord) < 8:
        return False
    if passord == passord.lower():
        return False
    return "!" in passord or "?" in passord`,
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
  omfang: `y = 4

def f(x):
    y = x * 2
    return y + 1

x = 3
z = f(y)
print(x, y, z)`,
  sekvens: `def p(x):
    print("p", x)
    return x + 1

def q(x):
    print("q", x)
    return p(x) * 2

print("start")
x = q(p(1))
print("slutt", x)`,
  fyllInn: `def analyser(tall, grense=0):
    antall = 0
    total = 0
    for t in tall:
        if t > grense:
            antall += 1
            total += t
    return antall, total

a, s = analyser([5, -2, 8, 3], grense=4)
print(a, s)`,
  narslutterProv: `def f(x):
    if x > 10:
        return "stor"
    x += 5
    if x > 10:
        return "middels"

print(f(12))
print(f(7))
print(f(2))`,
  valgProv: `def f(x, y):
    if x > y:
        if x > 10:
            return "A"
        return "B"
    return "C"

print(f(12, 5), f(7, 5), f(5, 7), f(5, 5))`,
} as const;

export const TESTER = {
  lange: [["tell_lange(['buss', 'sykkel', 'trikk'])", "2"], ["tell_lange(['sykkel', 'buss'])", "1"], ["tell_lange(['buss', 'bil'])", "0"]],
  billett: [["pris(5, False)", "0"], ["pris(6, False)", "50"], ["pris(17, True)", "50"], ["pris(18, True)", "80"], ["pris(18, False)", "110"], ["pris(66, False)", "110"], ["pris(67, False)", "50"]],
  trinn: [["g(-3)", "-1"], ["g(0)", "0"], ["g(3)", "1"]],
  passord: [["godkjent('Kort!')", "False"], ["godkjent('langtnok!')", "False"], ["godkjent('LangtNok')", "False"], ["godkjent('LangtNok!')", "True"]],
} as const;

export const TILFELDIG = `import random

terning = random.randint(1, 6)
if terning == 6:
    print("Du fikk en sekser!")
else:
    print("Du fikk", terning)`;

// Oppgavene i tema 6.14, laget for Teorem, med egne verdier.
