// Programmene og oppgavene i forelesning 5. De ligger samlet her, slik at tests/tdt4109-python.test.mjs kan kjøre dem i
// ekte Python og sammenligne utskrift, typer og feil med det forelesningen viser. Eksemplene er laget for Teorem.

const SFF = `def sff(a, b):
    while b != 0:
        rest = a % b
        a = b
        b = rest
    return a`;
const FORKORT = `def forkort(teller, nevner):
    felles = sff(teller, nevner)
    return teller // felles, nevner // felles`;
const KILO = `def startede_kilo(gram):
    """Gir antall påbegynte kilo."""
    kilo = gram // 1000
    if gram % 1000 > 0:
        kilo += 1
    return kilo`;
const PRIS = `def pris(gram):
    """Gir prisen i kroner for én pakke."""
    kilo = startede_kilo(gram)
    if kilo <= 5:
        return 60
    return min(60 + (kilo - 5) * 12, 150)`;

export const PROGRAM = {
  // 5.1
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

  // 5.2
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
  glemtSvar: `def med_bonus(poeng):
    return poeng + 5

poeng = 10
med_bonus(poeng)
print(poeng)`,
  prov2: `a = 1
b = 2

def f(a):
    b = a + 10
    return b

c = f(b)
print(a, b, c)`,

  // 5.3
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
  prov3: `def grenser(tall):
    lavest = tall[0]
    hoyest = tall[0]
    for t in tall:
        if t < lavest:
            lavest = t
        if t > hoyest:
            hoyest = t
    return lavest, hoyest

lav, hoy = grenser([12, 4, 31, 9])
print("Forskjell:", hoy - lav)`,

  // 5.4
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

  // 5.5
  skrivUt: `def dobbel(x):
    print(x * 2)

svar = dobbel(4)
print(svar)`,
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
  omvei: `def er_voksen(alder):
    if alder >= 18:
        return True
    else:
        return False`,
  direkte: `def er_voksen(alder):
    return alder >= 18`,
  prov5: `def f(x):
    if x > 10:
        return "stor"
    x += 5
    if x > 10:
        return "middels"

print(f(12))
print(f(7))
print(f(2))`,

  // 5.6
  sffKall: `${SFF}

sff(48, 36)`,
  sff: SFF,
  forkort: `${SFF}

${FORKORT}

t, n = forkort(36, 48)
print(t, "/", n)`,
  forkortKort: FORKORT,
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
  brok: `${SFF}

${FORKORT}

def legg_sammen(a, b, c, d):
    teller = a * d + c * b
    nevner = b * d
    return forkort(teller, nevner)

print(legg_sammen(1, 2, 1, 6))`,

  // 5.7
  altIEtt: `gram = 3200
kilo = gram // 1000
if gram % 1000 > 0:
    kilo += 1
if kilo <= 5:
    kr = 60
else:
    kr = min(60 + (kilo - 5) * 12, 150)
print("Ida:", kr, "kr")

gram = 7400
kilo = gram // 1000
if gram % 1000 > 0:
    kilo += 1
if kilo <= 5:
    kr = 60
else:
    kr = min(60 + (kilo - 5) * 12, 150)
print("Omar:", kr, "kr")`,
  kilo: KILO,
  pris: PRIS,
  ferdig: `${KILO}

${PRIS}

def kvittering(navn, gram):
    """Skriver ut én linje for én pakke."""
    print(f"{navn}: {pris(gram)} kr")

kvittering("Ida", 3200)
kvittering("Omar", 7400)
kvittering("Liv", 30000)`,
  rektangel: `def areal(b, h):
    return b * h

def maling(b, h, strok=2):
    return areal(b, h) * strok / 8

def kostnad(b, h, literpris):
    return maling(b, h) * literpris

print(kostnad(4, 3, 150))`,

  // 5.8
  prisRiktig: `${KILO}

${PRIS}`,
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
  lengst: `def lengst(ordliste):
    beste = ""
    for o in ordliste:
        if len(o) > len(beste):
            beste = o
    return beste`,
  lengstFeil: `def lengst(ordliste):
    beste = ""
    for o in ordliste:
        if o > beste:
            beste = o
    return beste`,

  // 5.9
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
  strom: `def snitt(tall):
    total = 0
    for t in tall:
        total += t
    return total / len(tall)

def dyre_timer(priser):
    grense = snitt(priser)
    antall = 0
    for p in priser:
        if p > grense:
            antall += 1
    return grense, antall`,
} as const;

/** Kall med riktig svar. Kjøres i tabellen «Skal gi» og «Gir». */
export const TESTER = {
  lange: [["tell_lange(['buss', 'sykkel', 'trikk'])", "2"], ["tell_lange(['sykkel', 'buss'])", "1"], ["tell_lange(['buss', 'bil'])", "0"]],
  pris: [["pris(1)", "60"], ["pris(5000)", "60"], ["pris(5001)", "72"], ["pris(7400)", "96"], ["pris(30000)", "150"]],
  lengst: [["lengst(['bil', 'trikk', 'buss'])", "'trikk'"], ["lengst(['ape', 'ku'])", "'ape'"], ["lengst([])", "''"]],
  strom: [["dyre_timer([2, 4, 9])", "(5.0, 1)"], ["dyre_timer([3, 3])", "(3.0, 0)"]],
} as const;

/** Programmer som bygges av delene over. Testen kjører også disse i ekte Python. */
export const EKSTRA: string[] = ([[PROGRAM.inniIf, TESTER.lange], [PROGRAM.inniFor, TESTER.lange], [PROGRAM.etterFor, TESTER.lange], [PROGRAM.prisRiktig, TESTER.pris],
  [PROGRAM.prisFeil, TESTER.pris], [PROGRAM.lengst, TESTER.lengst], [PROGRAM.lengstFeil, TESTER.lengst], [PROGRAM.strom, TESTER.strom]] as const)
  .map(([kode, tester]) => `${kode}\n${tester.map(([kall]) => `print(${kall})`).join("\n")}`);
