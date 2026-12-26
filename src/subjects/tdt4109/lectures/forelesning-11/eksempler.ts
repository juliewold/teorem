// Programmene og oppgavene i forelesning 11. De ligger samlet her, slik at tests/tdt4109-python.test.mjs kan kjøre dem i
// ekte Python og sammenligne utskrift, typer og feil med det forelesningen viser. Eksemplene er laget for Teorem.

export const PROGRAM = {
  // 11.1
  veksle: `def veksle(belop, mynter):
    brukt = []
    for mynt in mynter:
        while belop >= mynt:
            brukt.append(mynt)
            belop -= mynt
    return brukt

print(veksle(37, [20, 10, 5, 1]))`,
  veksleFeil: `def veksle(belop, mynter):
    brukt = []
    for mynt in mynter:
        while belop >= mynt:
            brukt.append(mynt)
            belop -= mynt
    return brukt

print(veksle(6, [4, 3, 1]))`,
  proevAlle: `def finn_par(priser, sum_onsket):
    for i in range(len(priser)):
        for j in range(i + 1, len(priser)):
            if priser[i] + priser[j] == sum_onsket:
                return priser[i], priser[j]
    return None

print(finn_par([45, 20, 80, 35], 100))
print(finn_par([45, 20, 80, 35], 90))`,
  prov1: `def hva(tall):
    a = tall[0]
    b = tall[0]
    for t in tall:
        if t < a:
            a = t
        if t > b:
            b = t
    return b - a

print(hva([7, 3, 9, 4]))
print(hva([5]))`,

  // 11.2
  lineaert: `def finn(tall, maal):
    for i in range(len(tall)):
        if tall[i] == maal:
            return i
    return -1

print(finn([8, 3, 5, 3], 3))
print(finn([8, 3, 5, 3], 6))`,
  binaert: `def finn(tall, maal):
    lav = 0
    hoy = len(tall) - 1
    while lav <= hoy:
        midt = (lav + hoy) // 2
        if tall[midt] == maal:
            return midt
        if tall[midt] < maal:
            lav = midt + 1
        else:
            hoy = midt - 1
    return -1

print(finn([3, 8, 12, 17, 23, 31, 40], 31))`,
  binaertMangler: `def finn(tall, maal):
    lav = 0
    hoy = len(tall) - 1
    while lav <= hoy:
        midt = (lav + hoy) // 2
        if tall[midt] == maal:
            return midt
        if tall[midt] < maal:
            lav = midt + 1
        else:
            hoy = midt - 1
    return -1

print(finn([3, 8, 12, 17, 23, 31, 40], 10))`,
  runder: `for antall in [10, 1000, 1000000]:
    runder = 0
    igjen = antall
    while igjen > 0:
        igjen = igjen // 2
        runder += 1
    print(antall, "verdier:", runder, "runder")`,
  usortert: `def finn(tall, maal):
    lav = 0
    hoy = len(tall) - 1
    while lav <= hoy:
        midt = (lav + hoy) // 2
        if tall[midt] == maal:
            return midt
        if tall[midt] < maal:
            lav = midt + 1
        else:
            hoy = midt - 1
    return -1

print(finn([31, 3, 40, 12, 8], 8))`,
  prov2: `def finn(tall, maal):
    lav = 0
    hoy = len(tall) - 1
    while lav <= hoy:
        midt = (lav + hoy) // 2
        if tall[midt] == maal:
            return midt
        if tall[midt] < maal:
            lav = midt + 1
        else:
            hoy = midt - 1
    return -1

print(finn([2, 5, 9, 14, 20], 5))`,

  // 11.3
  bytt: `a = [7, 2, 5]
a[0], a[1] = a[1], a[0]
print(a)`,
  byttFeil: `a = [7, 2, 5]
a[0] = a[1]
a[1] = a[0]
print(a)`,
  utvalg: `def sorter(tall):
    for i in range(len(tall) - 1):
        minst = i
        for j in range(i + 1, len(tall)):
            if tall[j] < tall[minst]:
                minst = j
        tall[i], tall[minst] = tall[minst], tall[i]

a = [7, 2, 9, 4, 1]
sorter(a)
print(a)`,
  boble: `def sorter(tall):
    for runde in range(len(tall) - 1):
        for j in range(len(tall) - 1 - runde):
            if tall[j] > tall[j + 1]:
                tall[j], tall[j + 1] = tall[j + 1], tall[j]

a = [7, 2, 9, 4]
sorter(a)
print(a)`,
  giNone: `def sorter(tall):
    for i in range(len(tall) - 1):
        for j in range(i + 1, len(tall)):
            if tall[j] < tall[i]:
                tall[i], tall[j] = tall[j], tall[i]

a = [3, 1, 2]
b = sorter(a)
print(a, b)`,
  prov3: `def hva(a):
    for i in range(len(a) - 1):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]

b = [5, 1, 4, 2]
hva(b)
print(b)`,

  // 11.4
  venter: `def pris(antall):
    return 40 * antall

def med_frakt(antall):
    return pris(antall) + 99

print(med_frakt(3))`,
  ned: `def tell_ned(n):
    if n == 0:
        print("Start!")
    else:
        print(n)
        tell_ned(n - 1)

tell_ned(3)`,
  opp: `def tell(n):
    if n > 0:
        tell(n - 1)
        print(n)

tell(3)`,
  begge: `def ut_og_hjem(n):
    if n == 0:
        print("snu")
    else:
        print("ut", n)
        ut_og_hjem(n - 1)
        print("hjem", n)

ut_og_hjem(2)`,
  prov4: `def f(n):
    if n > 1:
        f(n - 2)
    print(n, end=" ")

f(5)`,

  // 11.5
  fakLokke: `def fakultet(n):
    svar = 1
    for i in range(1, n + 1):
        svar *= i
    return svar

print(fakultet(4))`,
  fak: `def fakultet(n):
    if n == 1:
        return 1
    return n * fakultet(n - 1)

print(fakultet(4))`,
  fakSpor: `def fakultet(n):
    if n == 1:
        return 1
    return n * fakultet(n - 1)

print(fakultet(3))`,
  potens: `def potens(a, n):
    if n == 0:
        return 1
    return a * potens(a, n - 1)

print(potens(2, 3))`,
  prov5: `def f(n):
    if n <= 0:
        return 0
    return n + f(n - 2)

print(f(7))`,

  // 11.6
  sumListe: `def summer(tall):
    if len(tall) == 0:
        return 0
    return tall[0] + summer(tall[1:])

print(summer([4, 7, 2]))`,
  resten: `tall = [4, 7, 2]
print(tall[0], tall[1:])
print([2][1:])
print("hei"[0], "hei"[1:])`,
  snu: `def snu(tekst):
    if tekst == "":
        return ""
    return snu(tekst[1:]) + tekst[0]

print(snu("sol"))`,
  antall: `def antall(tekst, tegn):
    if tekst == "":
        return 0
    if tekst[0] == tegn:
        return 1 + antall(tekst[1:], tegn)
    return antall(tekst[1:], tegn)

print(antall("abba", "b"))`,
  storst: `def storst(tall):
    if len(tall) == 1:
        return tall[0]
    beste_av_resten = storst(tall[1:])
    if tall[0] > beste_av_resten:
        return tall[0]
    return beste_av_resten

print(storst([4, 9, 2]))`,
  tellBokstaver: `def tell_bokstaver(tekst, teller):
    if tekst == "":
        return teller
    bokstav = tekst[0]
    if bokstav in teller:
        teller[bokstav] += 1
    else:
        teller[bokstav] = 1
    return tell_bokstaver(tekst[1:], teller)

print(tell_bokstaver("bananas", {}))`,
  tellProv: `def tell_bokstaver(tekst, teller):
    if tekst == "":
        return teller
    bokstav = tekst[0]
    if bokstav in teller:
        teller[bokstav] += 1
    else:
        teller[bokstav] = 1
    return tell_bokstaver(tekst[1:], teller)

minst = {}
print(tell_bokstaver("aa", minst))
print(minst)`,
  prov6: `def bare_positive(tall):
    if len(tall) == 0:
        return []
    resten = bare_positive(tall[1:])
    if tall[0] > 0:
        return [tall[0]] + resten
    return resten

print(bare_positive([3, -1, 0, 8]))
print(bare_positive([]))`,

  // 11.7
  utenGrunn: `def fakultet(n):
    return n * fakultet(n - 1)

print(fakultet(3))`,
  utenGrunnListe: `def summer(tall):
    return tall[0] + summer(tall[1:])

print(summer([4, 7]))`,
  hopperOver: `def f(n):
    if n == 0:
        return 0
    return 1 + f(n - 2)

print(f(6))
print(f(5))`,
  sammeStorrelse: `def summer(tall):
    if len(tall) == 0:
        return 0
    return tall[0] + summer(tall)

print(summer([4, 7]))`,
  utenReturn: `def summer(tall):
    if len(tall) == 0:
        return 0
    tall[0] + summer(tall[1:])

print(summer([4, 7]))`,
  mistet: `def finnes(tall, maal):
    if len(tall) == 0:
        return False
    if tall[0] == maal:
        return True
    finnes(tall[1:], maal)

print(finnes([5, 8], 5))
print(finnes([5, 8], 8))`,
  mistetRiktig: `def finnes(tall, maal):
    if len(tall) == 0:
        return False
    if tall[0] == maal:
        return True
    return finnes(tall[1:], maal)

print(finnes([5, 8], 5))
print(finnes([5, 8], 8))
print(finnes([5, 8], 1))`,
  prov7: `def f(tekst):
    if len(tekst) == 1:
        return tekst
    return tekst[-1] + f(tekst[:-1])

print(f("abc"))
print(f(""))`,

  // 11.8
  trapp: `def veier(trinn):
    if trinn <= 1:
        return 1
    return veier(trinn - 1) + veier(trinn - 2)

print(veier(4))`,
  nostetLokke: `ting = [2, [3, 4], 5]
total = 0
for x in ting:
    total += x
print(total)`,
  nostet: `def summer(ting):
    total = 0
    for x in ting:
        if isinstance(x, list):
            total += summer(x)
        else:
            total += x
    return total

print(summer([2, [3, [4]], 5]))`,
  flett: `def flett(a, b):
    ut = []
    while len(a) > 0 and len(b) > 0:
        if a[0] <= b[0]:
            ut.append(a.pop(0))
        else:
            ut.append(b.pop(0))
    return ut + a + b

def sorter(tall):
    if len(tall) <= 1:
        return tall
    midt = len(tall) // 2
    venstre = sorter(tall[:midt])
    hoyre = sorter(tall[midt:])
    return flett(venstre, hoyre)

print(sorter([7, 2, 9, 4]))`,
  prov8: `def antall(ting):
    n = 0
    for x in ting:
        if isinstance(x, list):
            n += antall(x)
        else:
            n += 1
    return n

print(antall([1, [2, 3], [], [4, [5]]]))`,

  // 11.9
  tverrLokke: `def tverrsum(n):
    total = 0
    while n > 0:
        total += n % 10
        n = n // 10
    return total

print(tverrsum(472))`,
  tverr: `def tverrsum(n):
    if n < 10:
        return n
    return n % 10 + tverrsum(n // 10)

print(tverrsum(472))`,
  binaertRek: `def finn(tall, maal, lav, hoy):
    if lav > hoy:
        return -1
    midt = (lav + hoy) // 2
    if tall[midt] == maal:
        return midt
    if tall[midt] < maal:
        return finn(tall, maal, midt + 1, hoy)
    return finn(tall, maal, lav, midt - 1)

print(finn([3, 8, 12, 17, 23, 31, 40], 31, 0, 6))`,
  prov9: `def f(n):
    if n < 2:
        return str(n)
    return f(n // 2) + str(n % 2)

print(f(6))`,
  prov9Lokke: `def f(n):
    svar = ""
    while n >= 2:
        svar = str(n % 2) + svar
        n = n // 2
    return str(n) + svar

print(f(6))`,

  // 11.10
  verdi: `def dobbel(x):
    return 2 * x

f = dobbel
print(f(5))
print(dobbel(5))
print(type(f))`,
  glemtParentes: `def snitt(tall):
    return sum(tall) / len(tall)

print(snitt + 1)`,
  liste: `def dobbel(x):
    return 2 * x

def kvadrat(x):
    return x ** 2

for f in [dobbel, kvadrat, abs]:
    print(f(-3))`,
  ordbok: `def pluss(a, b):
    return a + b

def gange(a, b):
    return a * b

regn = {"+": pluss, "*": gange}
f = regn["*"]
print(f(4, 5))`,
  prov10: `def a(x):
    return x + 1

def b(x):
    return x * 10

f = a
g = b
f = g
print(f(2), a(2))`,

  // 11.11
  toGanger: `def dobbel(x):
    return 2 * x

def to_ganger(f, x):
    return f(f(x))

print(to_ganger(dobbel, 3))`,
  alle: `def alle(f, verdier):
    svar = []
    for v in verdier:
        svar.append(f(v))
    return svar

def rabatt(pris):
    return pris * 0.5

print(alle(rabatt, [100, 40]))
print(alle(len, ["ti", "elleve"]))
print(alle(str, [1, 2]))`,
  utvalgF: `def plukk(krav, verdier):
    svar = []
    for v in verdier:
        if krav(v):
            svar.append(v)
    return svar

def er_kald(temp):
    return temp < 0

print(plukk(er_kald, [4, -2, 0, -7]))
print(plukk(bool, ["12", "", "a"]))`,
  kallerForst: `def dobbel(x):
    return 2 * x

def to_ganger(f, x):
    return f(f(x))

print(to_ganger(dobbel(3), 3))`,
  prov11: `def f(x):
    return x + 2

def g(h, x):
    return h(x) * h(1)

print(g(f, 3))
print(g(abs, -4))`,

  // 11.12
  tabell: `def f(x):
    return x ** 2 - 4 * x

for x in [0, 1, 2, 3, 4]:
    print(x, f(x))`,
  overalt: `def f(x):
    return x ** 2 + 1

def g(x):
    return 2 * x

def alltid_over(f, g, x_verdier):
    for x in x_verdier:
        if f(x) <= g(x):
            return False
    return True

print(alltid_over(f, g, [2, 3, 4]))
print(alltid_over(f, g, [0, 1, 2]))`,
  synker: `def f(x):
    return x ** 2 - 4 * x

def synker(f, x_verdier):
    for i in range(len(x_verdier) - 1):
        if f(x_verdier[i + 1]) >= f(x_verdier[i]):
            return False
    return True

print(synker(f, [0, 1, 2]))
print(synker(f, [0, 1, 2, 3]))`,
  synkerSpor: `def f(x):
    return x ** 2 - 4 * x

x_verdier = [0, 1, 2, 3]
for i in range(len(x_verdier) - 1):
    naa = f(x_verdier[i])
    neste = f(x_verdier[i + 1])
    synker = neste < naa`,
  synkerFeil: `def f(x):
    return x ** 2 - 4 * x

def synker(f, x_verdier):
    for i in range(len(x_verdier)):
        if f(x_verdier[i + 1]) >= f(x_verdier[i]):
            return False
    return True

print(synker(f, [0, 1, 2]))`,
  krysser: `def f(x):
    return x ** 2

def g(x):
    return x + 1

def krysninger(f, g, x_verdier):
    antall = 0
    for i in range(len(x_verdier) - 1):
        a = x_verdier[i]
        b = x_verdier[i + 1]
        if (f(a) > g(a)) != (f(b) > g(b)):
            antall += 1
    return antall

print(krysninger(f, g, [-2, -1, 0, 1, 2]))`,
  lengst: `def lengste_over(f, grense, x_verdier):
    best = 0
    naa = 0
    for x in x_verdier:
        if f(x) > grense:
            naa += 1
            if naa > best:
                best = naa
        else:
            naa = 0
    return best

def temp(time):
    return [3, 6, 7, 2, 8, 9, 6][time]

print(lengste_over(temp, 5, range(7)))`,
  lengstSpor: `verdier = [3, 6, 7, 2, 8, 9, 6]
best = 0
naa = 0
for v in verdier:
    if v > 5:
        naa += 1
        if naa > best:
            best = naa
    else:
        naa = 0`,
  prov12: `def f(x):
    return x * (6 - x)

def storst_ved(f, x_verdier):
    beste_x = x_verdier[0]
    for x in x_verdier:
        if f(x) > f(beste_x):
            beste_x = x
    return beste_x

print(storst_ved(f, [0, 1, 2, 3, 4, 5]))
print(storst_ved(abs, [-7, 3, 7]))`,

  // 11.13
  lambda: `def kvadrat(x):
    return x ** 2

f = lambda x: x ** 2
print(kvadrat(5), f(5))`,
  lambdaArg: `def alle(f, verdier):
    svar = []
    for v in verdier:
        svar.append(f(v))
    return svar

print(alle(lambda t: t * 1.8 + 32, [0, 10, 100]))`,
  keyLen: `ord_liste = ["banan", "is", "eple"]
print(sorted(ord_liste))
print(sorted(ord_liste, key=len))
print(max(ord_liste, key=len))`,
  keyPar: `lag = [("Ada", 12), ("Bo", 30), ("Cam", 7)]

def poeng(par):
    return par[1]

print(sorted(lag, key=poeng))
print(sorted(lag, key=lambda par: par[1], reverse=True))`,
  keyBok: `boker = [
    {"tittel": "Tinde", "sider": 310},
    {"tittel": "Fjord", "sider": 120},
]
boker.sort(key=lambda bok: bok["sider"])
print(boker[0]["tittel"])`,
  keyTo: `lag = [("Bo", 7), ("Ada", 12), ("Cam", 7)]
print(sorted(lag, key=lambda par: (par[1], par[0])))
print(sorted(lag, key=lambda par: (-par[1], par[0])))`,
  prov13: `varer = [["te", 30], ["kaffe", 45], ["is", 25]]
a = sorted(varer, key=lambda v: v[1])
b = sorted(varer, key=lambda v: len(v[0]))
c = min(varer, key=lambda v: -v[1])
print(a[0][0], b[0][0], c[0])`,

  // 11.14
  mystisk: `def f(s):
    if len(s) < 2:
        return s
    return s[-1] + f(s[1:-1]) + s[0]

print(f("lakris"))`,
  mystiskListe: `def f(a, i=0):
    if i >= len(a):
        return []
    return [a[i]] + f(a, i + 2)

print(f([5, 6, 7, 8, 9]))
print(f([5, 6, 7, 8], 1))`,
  utenBasis: `def produkt(tall):
    return tall[0] * produkt(tall[1:])`,
  medBasis: `def produkt(tall):
    if len(tall) == 0:
        return 1
    return tall[0] * produkt(tall[1:])

print(produkt([2, 3, 4]))`,
  palindrom: `def er_palindrom(tekst):
    if len(tekst) <= 1:
        return True
    if tekst[0] != tekst[-1]:
        return False
    return er_palindrom(tekst[1:-1])`,
  bunner1: `def bunner(f, x_verdier):
    antall = 0
    for i in range(len(x_verdier)):
        y = f(x_verdier[i])
        venstre = f(x_verdier[i - 1])
        hoyre = f(x_verdier[i + 1])
        if y < venstre and y < hoyre:
            antall += 1
    return antall`,
  bunner2: `def bunner(f, x_verdier):
    y = [f(x) for x in x_verdier]
    antall = 0
    for i in range(1, len(y) - 1):
        if y[i] < y[i - 1] and y[i] < y[i + 1]:
            antall += 1
    return antall`,
  bunner3: `def bunner(f, x_verdier):
    antall = 0
    for i in range(1, len(x_verdier) - 1):
        x = x_verdier[i]
        if x < x_verdier[i - 1] and x < x_verdier[i + 1]:
            antall += 1
    return antall`,
  tellNostet: `def dybde(ting):
    dypest = 0
    for x in ting:
        if isinstance(x, list):
            d = dybde(x)
            if d > dypest:
                dypest = d
    return dypest + 1

print(dybde([1, 2]))
print(dybde([1, [2, [3]], [4]]))`,
  resultat: `def topp(resultater, n):
    i_orden = sorted(resultater, key=lambda r: (r["tid"], r["navn"]))
    navn = []
    for r in i_orden[:n]:
        navn.append(r["navn"])
    return navn

loep = [
    {"navn": "Bo", "tid": 52},
    {"navn": "Eva", "tid": 47},
    {"navn": "Ada", "tid": 52},
]
print(topp(loep, 2))
print(topp(loep, 5))`,
};

/** Funksjonene testene i eksamenstemaet bruker. */
export const DAL = `def dal(x):
    return [5, 2, 4, 1, 3][x]
`;

export const TESTER = {
  palindrom: [["er_palindrom('regninger')", "True"], ["er_palindrom('abca')", "False"], ["er_palindrom('')", "True"], ["er_palindrom('ab')", "False"]],
  bunner: [["bunner(dal, [0, 1, 2, 3, 4])", "2"], ["bunner(dal, [0, 1])", "0"], ["bunner(abs, [-2, 0, 2])", "1"]],
} as const;

/** Forslagene med testene, slik Testtabell kjører dem. */
export const EKSTRA: string[] = [
  ...TESTER.palindrom.map(([kall]) => `${PROGRAM.palindrom}\nprint(${kall})`),
  ...[PROGRAM.bunner1, PROGRAM.bunner2, PROGRAM.bunner3].flatMap(kode => TESTER.bunner.map(([kall]) => `${DAL}\n${kode}\nprint(${kall})`)),
];

export const EKSAMEN: Record<string, { vis: string; regn?: string }[]> = {
  funksjoner: [
    { vis: "f(3)" }, { vis: "g(f(3))" }, { vis: "f(g(3))" }, { vis: "f(f(2))" }, { vis: "f(g)" }, { vis: "g(2) + f(2)" }, { vis: "max([1, -5, 3], key=f)" }, { vis: "sorted([1, -5, 3], key=g)[0]" },
  ],
};
