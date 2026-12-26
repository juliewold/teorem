// Programmene og oppgavene i forelesning 6. De ligger samlet her, slik at tests/tdt4109-python.test.mjs kan kjøre dem i
// ekte Python og sammenligne utskrift, typer og feil med det forelesningen viser. Eksemplene er laget for Teorem.

export const PROGRAM = {
  // 6.1
  lag: `temp = [12, 15, 9]
print(temp)
print(temp[0])
print(temp[-1])
print(len(temp))`,
  utenfor: `temp = [12, 15, 9]
print(temp[3])`,
  finnes: `kurv = ["melk", "egg", "ost"]
if "egg" in kurv:
    print("Vi har egg")
print("te" in kurv)`,
  prov1: `a = [3, 8, 5]
b = a + [8]
print(b[-1], len(b), a[len(a) - 1])
print(sum(b) / len(b))`,

  // 6.2
  bytteVerdi: `temp = [12, 15, 9]
temp[1] = 20
temp[0] += 1
print(temp)`,
  tekstKanIkke: `navn = "Kari"
navn[0] = "M"`,
  byggListe: `kvadrater = []
for i in range(1, 5):
    kvadrater.append(i ** 2)
print(kvadrater)`,
  utenPlass: `kvadrater = []
kvadrater[0] = 1`,
  ferdigLengde: `antall = [0] * 4
antall[2] += 1
print(antall)`,
  byttPlass: `ko = ["Ali", "Bo", "Cam"]
ko[0], ko[2] = ko[2], ko[0]
print(ko)`,
  prov2: `a = [5, 1]
a.append(a[0] + a[1])
a[0] = a[2] * 2
a.append(len(a))
print(a)`,

  // 6.3
  tapt: `tall = [1, 2]
tall = tall.append(3)
print(tall)`,
  appendExtend: `a = [1, 2]
b = [1, 2]
a.append([3, 4])
b.extend([3, 4])
print(a, len(a))
print(b, len(b))`,
  sortSorted: `tall = [5, 2, 8]
ny = sorted(tall)
print(tall, ny)
svar = tall.sort()
print(tall, svar)`,
  popVerdi: `ko = ["Ali", "Bo", "Cam"]
neste = ko.pop(0)
print(neste, ko)`,
  ikkeDer: `tall = [5, 2, 8]
tall.remove(4)`,
  prov3: `x = [4, 7, 1, 7]
y = x.pop()
x.append(x.count(7))
z = x.pop(0) + x.index(1)
print(x, y, z)`,

  // 6.4
  medVerdi: `temp = [12, 15, 9]
for t in temp:
    t += 1
print(temp)`,
  medPlass: `temp = [12, 15, 9]
for i in range(len(temp)):
    temp[i] += 1
print(temp)`,
  nyListe: `temp = [12, 15, 9]
varmere = []
for t in temp:
    varmere.append(t + 1)
print(temp, varmere)`,
  filter: `alder = [15, 22, 17, 40]
voksne = []
for a in alder:
    if a >= 18:
        voksne.append(a)
print(voksne)`,
  medEnumerate: `ko = ["Ali", "Bo", "Cam"]
for i, navn in enumerate(ko):
    print(i, navn)`,
  parallelle: `navn = ["Ali", "Bo", "Cam"]
poeng = [40, 75, 62]
beste = 0
for i in range(len(poeng)):
    if poeng[i] > poeng[beste]:
        beste = i
print(navn[beste], poeng[beste])`,
  forskjeller: `hoyde = [3, 7, 6, 10]
endring = []
for i in range(len(hoyde) - 1):
    endring.append(hoyde[i + 1] - hoyde[i])
print(endring)`,
  kortform: `alder = [15, 22, 17, 40]
print([a + 1 for a in alder])
print([a for a in alder if a >= 18])`,
  enumerateProv: `poeng = [12, 7, 30]
for i, p in enumerate(poeng):
    if p > 10:
        print(i)`,
  lengder: `ordene = ["hei", "python", "kode", "ost"]
print([len(o) for o in ordene if len(o) >= 4])`,
  hoyePlasser: `def hoye_plasser(tall, grense):
    ut = []
    for i, t in enumerate(tall):
        if t > grense:
            ut.append(i)
    return ut

print(hoye_plasser([4, 9, 2, 7], 5))`,
  prov4: `def over_snitt(tall):
    snitt = sum(tall) / len(tall)
    ut = []
    for t in tall:
        if t > snitt:
            ut.append(t)
    return ut

print(over_snitt([2, 9, 4, 5]))`,

  // 6.5
  utenforGrensen: `s = "python"
print(s[2:100])
print(s[8:])
print(s[8])`,
  snu: `def er_palindrom(ordet):
    return ordet == ordet[::-1]

print(er_palindrom("regninger"))
print(er_palindrom("regning"))`,
  byttUtdrag: `a = [1, 2, 3, 4, 5]
a[1:3] = [20, 30, 40]
print(a)
del a[0]
print(a)
del a[-2:]
print(a)`,
  prov5: `s = "eksamen"
print(s[1:4])
print(s[-3:])
print(s[::3])
print(s[4:1:-1])`,

  // 6.6
  delt: `a = [1, 2]
b = a
b.append(3)
print(a, b)`,
  kopi: `a = [1, 2]
b = a.copy()
b.append(3)
print(a, b)`,
  nyttInnhold: `a = [1, 2]
b = a
b = [9]
b.append(3)
print(a, b)`,
  plussLik: `a = [1, 2]
b = a
b += [3]
print(a, b)`,
  plussNy: `a = [1, 2]
b = a
b = b + [3]
print(a, b)`,
  tallDeles: `x = 5
y = x
y += 1
print(x, y)`,
  prov6: `a = [1, 2]
b = a
c = a[:]
b[0] = 7
c[1] = 8
a = [0]
b.append(5)
print(a, b, c)`,

  // 6.7
  endrer: `def legg_til(kurv, vare):
    kurv.append(vare)

handel = ["melk"]
legg_til(handel, "egg")
print(handel)`,
  bytterNavn: `def tom_kurv(kurv):
    kurv = []

handel = ["melk", "egg"]
tom_kurv(handel)
print(handel)`,
  tommer: `def tom_kurv(kurv):
    kurv.clear()

handel = ["melk", "egg"]
tom_kurv(handel)
print(handel)`,
  returnererNy: `def dobbelt(tall):
    ny = []
    for t in tall:
        ny.append(t * 2)
    return ny

a = [1, 5]
b = dobbelt(a)
print(a, b)`,
  returnererSamme: `def dobbelt(tall):
    for i in range(len(tall)):
        tall[i] *= 2
    return tall

a = [1, 5]
b = dobbelt(a)
print(a, b)`,
  prov7: `def f(p, q):
    p.append(9)
    q = p
    q[0] = 0
    return q

a = [1]
b = [2]
c = f(a, b)
print(a, b, c)`,

  // 6.8
  hopperOver: `tall = [1, 1, 2, 1]
for t in tall:
    if t == 1:
        tall.remove(t)
print(tall)`,
  forLangt: `tall = [4, 7, 2]
for i in range(len(tall)):
    if tall[i] == 7:
        tall.pop(i)`,
  beholdResten: `tall = [1, 1, 2, 1]
ny = []
for t in tall:
    if t != 1:
        ny.append(t)
print(ny)`,
  medWhile: `tall = [1, 1, 2, 1]
i = 0
while i < len(tall):
    if tall[i] == 1:
        tall.pop(i)
    else:
        i += 1
print(tall)`,
  baklengs: `tall = [1, 1, 2, 1]
for i in range(len(tall) - 1, -1, -1):
    if tall[i] == 1:
        tall.pop(i)
print(tall)`,
  sletteAlle: `tall = [1, 1, 2, 1]
while 1 in tall:
    tall.remove(1)
print(tall)`,
  prov8: `tall = [2, 4, 5, 6]
for t in tall:
    if t % 2 == 0:
        tall.remove(t)
print(tall)`,

  // 6.9
  punkt: `punkt = (3, 7)
print(punkt[0], len(punkt))
x, y = punkt
print(x + y)`,
  laast: `punkt = (3, 7)
punkt[0] = 5`,
  ettElement: `a = (5)
b = (5,)
print(type(a), type(b))`,
  listeAvTupler: `resultat = []
resultat.append(("Ali", 40))
resultat.append(("Bo", 75))
for navn, poeng in resultat:
    print(navn, "fikk", poeng)`,
  toArgumenter: `resultat = []
resultat.append("Ali", 40)`,
  nyttTuppel: `punkt = (3, 7)
punkt = (5, punkt[1])
print(punkt)`,
  prov9: `def eldste(personer):
    beste = personer[0]
    for p in personer:
        if p[1] > beste[1]:
            beste = p
    return beste[0]

print(eldste([("Ali", 21), ("Bo", 34), ("Cam", 28)]))`,

  // 6.10
  tabell: `tabell = [[1, 2, 3], [4, 5, 6]]
print(tabell[1])
print(tabell[1][0])
print(len(tabell), len(tabell[0]))`,
  hverRad: `kast = [[5, 3, 4], [6, 6, 1], [2, 2, 3]]
for rad in kast:
    print(rad, sum(rad))`,
  alleVerdier: `kast = [[5, 3, 4], [6, 6, 1]]
antall = 0
for rad in kast:
    for k in rad:
        if k == 6:
            antall += 1
print(antall)`,
  snittPerRad: `data = [["Ali", 4, 6], ["Bo", 9, 3, 6]]
ut = []
for rad in data:
    navn = rad[0]
    tall = rad[1:]
    ut.append((navn, sum(tall) / len(tall)))
print(ut)`,
  byggTabell: `rader = []
for r in range(2):
    rad = []
    for k in range(3):
        rad.append(r * k)
    rader.append(rad)
print(rader)`,
  sammeRad: `t = [[0] * 2] * 2
t[0][0] = 5
print(t)`,
  prov10: `t = [[1, 2], [3], []]
t[1].append(4)
t[2] = t[0]
t[2][0] = 9
print(t, len(t[1]))`,

  // 6.11
  terning: `import random

random.seed(5)
for i in range(6):
    print(random.randint(1, 6), end=" ")`,
  velg: `import random

random.seed(5)
navn = ["Ada", "Cem", "Eva", "Jon"]
for uke in range(1, 5):
    print(uke, random.choice(navn))`,
  utvalg: `import random

random.seed(5)
navn = ["Ada", "Cem", "Eva", "Jon"]
print(random.sample(navn, 2))
print(random.sample(navn, 4))
print(navn)`,
  forMange: `import random

navn = ["Ada", "Cem", "Eva", "Jon"]
print(random.sample(navn, 5))`,
  stokk: `import random

random.seed(5)
navn = ["Ada", "Cem", "Eva", "Jon"]
random.shuffle(navn)
print(navn)
svar = random.shuffle(navn)
print(svar)`,
  vakter: `import random

def vaktdager(antall, siste_dag):
    dager = []
    while len(dager) < antall:
        dag = random.randint(1, siste_dag)
        if dag not in dager:
            dager.append(dag)
    dager.sort()
    return dager

random.seed(5)
print(vaktdager(4, 30))`,
  vakterKort: `import random

def vaktdager(antall, siste_dag):
    alle = list(range(1, siste_dag + 1))
    return sorted(random.sample(alle, antall))

random.seed(5)
print(vaktdager(4, 30))`,
  loddA: `import random

def trekk(n, m):
    ut = []
    for i in range(n):
        ut.append(random.randint(1, m))
    return sorted(ut)

random.seed(5)
print(trekk(4, 4))`,
  loddB: `import random

def trekk(n, m):
    alle = list(range(1, m + 1))
    return random.sample(alle, n)

random.seed(5)
print(trekk(4, 4))`,
  loddC: `import random

def trekk(n, m):
    alle = list(range(1, m))
    random.shuffle(alle)
    return sorted(alle[:n])

random.seed(5)
print(trekk(4, 4))`,
  loddD: `import random

def trekk(n, m):
    alle = list(range(1, m + 1))
    random.shuffle(alle)
    return sorted(alle[:n])

random.seed(5)
print(trekk(4, 4))`,

  // 6.12
  metoder: `x = [3, 1]
y = x.append(2)
z = sorted(x)
x.extend([z[0], z[-1]])
print(x)
print(y)
print(z)`,
  funksjon: `def f(a, b):
    a.append(4)
    b = b + [5]
    return b

x = [1]
y = [2]
z = f(x, y)
print(x, y, z)`,
  snittliste: `def snittliste(data):
    ut = []
    for rad in data:
        poeng = rad[1:]
        ut.append((rad[0], sum(poeng) / len(poeng)))
    return ut`,
  topp1: `def topp(tall, n):
    tall.sort(reverse=True)
    return tall[:n]`,
  topp2: `def topp(tall, n):
    ny = tall.sort(reverse=True)
    return ny[:n]`,
  topp3: `def topp(tall, n):
    ny = sorted(tall, reverse=True)
    return ny[:n + 1]`,
  topp4: `def topp(tall, n):
    ny = sorted(tall, reverse=True)
    return ny[:n]`,
  topp1Bruk: `def topp(tall, n):
    tall.sort(reverse=True)
    return tall[:n]

poeng = [3, 9, 5, 7]
print(topp(poeng, 2))
print(poeng)`,
  glatt: `def glatt(tall):
    ny = tall.copy()
    for i in range(1, len(tall) - 1):
        ny[i] = (tall[i - 1] + tall[i] + tall[i + 1]) / 3
    return ny`,
  glattFeil: `def glatt(tall):
    for i in range(1, len(tall) - 1):
        tall[i] = (tall[i - 1] + tall[i] + tall[i + 1]) / 3
    return tall`,
} as const;

/** Trekning uten gjentakelser. Tilfeldige tall gir nytt svar hver gang, så koden vises uten utskrift. */
export const TILFELDIG = {
  feil: `import random

def trekk(n, hoyeste):
    ut = []
    for i in range(n + 1):
        ut.append(random.randint(0, hoyeste))
    return ut`,
  riktig: `import random

def trekk(n, hoyeste):
    ut = []
    while len(ut) < n:
        tall = random.randint(1, hoyeste)
        if tall not in ut:
            ut.append(tall)
    return ut`,
};

/** Kallene i metodetabellen. Alle starter med den samme listen. */
export const METODER = {
  start: "[5, 2, 8, 2]",
  endrer: [["tall.append(9)", "legger én verdi bakerst"], ["tall.extend([9, 1])", "legger til alle verdiene i en annen liste"], ["tall.insert(1, 9)", "setter 9 inn på plass 1 og flytter resten"],
    ["tall.remove(2)", "fjerner den første 2-eren"], ["tall.sort()", "sorterer stigende"], ["tall.sort(reverse=True)", "sorterer synkende"], ["tall.reverse()", "snur rekkefølgen"], ["tall.clear()", "tømmer listen"]],
  gir: [["tall.pop()", "fjerner den siste og gir den"], ["tall.pop(0)", "fjerner den på plass 0 og gir den"], ["tall.index(2)", "plassen til den første 2-eren"], ["tall.count(2)", "hvor mange ganger 2 finnes"],
    ["tall.copy()", "en ny liste med samme innhold"], ["sorted(tall)", "en ny, sortert liste"]],
} as const;

/** Kall med riktig svar. Kjøres i tabellen «Skal gi» og «Gir». */
export const TESTER = {
  snittliste: [["snittliste([['Ali', 4, 6]])", "[('Ali', 5.0)]"], ["snittliste([])", "[]"]],
  topp: [["topp([3, 9, 5, 7], 2)", "[9, 7]"], ["topp([4], 1)", "[4]"]],
  glatt: [["glatt([0, 3, 9, 0])", "[0, 4.0, 4.0, 0]"], ["glatt([5, 1])", "[5, 1]"]],
} as const;

/** Programmer som bygges av delene over. Testen kjører også disse i ekte Python. */
export const EKSTRA: string[] = [
  ...([[PROGRAM.snittliste, TESTER.snittliste], [PROGRAM.topp1, TESTER.topp], [PROGRAM.topp2, TESTER.topp], [PROGRAM.topp3, TESTER.topp], [PROGRAM.topp4, TESTER.topp],
    [PROGRAM.glatt, TESTER.glatt], [PROGRAM.glattFeil, TESTER.glatt]] as const).map(([kode, tester]) => `${kode}\n${tester.map(([kall]) => `print(${kall})`).join("\n")}`),
  ...[...METODER.endrer, ...METODER.gir].map(([kall]) => `tall = ${METODER.start}\nsvar = ${kall}\nprint(tall, svar)`),
];

export const EKSAMEN = {
  typer: [
    { vis: "c + [4]" },
    { vis: "c + 4" },
    { vis: "c[0]" },
    { vis: "c[0:1]" },
    { vis: "c[5]" },
    { vis: "c[5:]" },
    { vis: "c[0], c[1]" },
    { vis: "c.append(4)" },
    { vis: "c.pop()" },
    { vis: "sorted((3, 1, 2))" },
  ],
  utdrag: [
    { vis: "s[:3]" },
    { vis: "s[3:6]" },
    { vis: "s[-3:]" },
    { vis: "s[::-1]" },
    { vis: "s[::2]" },
    { vis: "s[4:2]" },
    { vis: "s[3:100]" },
  ],
};

/** Generatoruttrykk i sum() vises som kode og kjøres ikke: tolken i kurset kjenner ikke denne skrivemåten ennå. */
export const GENERATOR = `tall = [4, -2, 7, 0, 5]
print(sum(t * 2 for t in tall if t > 0))
print(sum(1 for t in tall if t == 0))`;
