// Programmene og oppgavene i forelesning 8. De ligger samlet her, slik at tests/tdt4109-python.test.mjs kan kjøre dem i
// ekte Python og sammenligne utskrift, typer og feil med det forelesningen viser. Eksemplene er laget for Teorem.

// Vises som kode uten kjøring: tolken i Teorem kjenner ikke funksjonen np.resize.
// Vises som kode uten kjøring: tolken i Teorem kjenner ikke axis i np.append. Utskriften står i teksten.
export const NP_AKSE = `import numpy as np

m = np.array([[1, 2, 3], [4, 5, 6]])
print(np.sum(m))
print(np.sum(m, axis=0))
print(np.sum(m, axis=1))
print(np.append(m, [[7, 8, 9]], axis=0))
print(np.append(m, [[7], [8]], axis=1))`;

export const NP_RESIZE = `import numpy as np

a = np.arange(6)
print(np.resize(a, (2, 4)))
print(a)`;

export const PROGRAM = {
  // 8.1
  diagonal: `m = [[1, 2, 3], [4, 5, 6], [7, 8, 0]]
hoved = 0
bak = 0
for i in range(len(m)):
    hoved += m[i][i]
    bak += m[i][len(m) - 1 - i]
print(hoved, bak)`,
  diagonalProv: `m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
hoved = 0
bak = 0
for i in range(len(m)):
    hoved += m[i][i]
    bak += m[i][len(m) - 1 - i]
print(hoved, bak)`,
  utenArray: `priser = [100, 250, 80]
nye = []
for p in priser:
    nye.append(p * 1.5)
print(nye)`,
  forste: `import numpy as np

priser = np.array([100, 250, 80])
print(priser * 1.5)`,
  plussListe: `a = [1, 2, 3]
print(a + a)
print(a * 2)`,
  plussArray: `import numpy as np

b = np.array([1, 2, 3])
print(b + b)
print(b * 2)`,
  listeMinus: `a = [1, 2, 3]
print(a - 1)`,
  sammeType: `import numpy as np

print(np.array([1, 2, 3]))
print(np.array([1, 2.5, 3]))
print(np.array([1, "to", 3]))`,
  prov1: `import numpy as np

x = [2, 4]
y = np.array([2, 4])
print(x * 3)
print(y * 3)
print(y + [10, 20])`,

  // 8.2
  arange: `import numpy as np

print(np.arange(5))
print(np.arange(2, 11, 3))
print(np.arange(0, 1, 0.25))`,
  rangeFlyt: `for x in range(0, 1, 0.25):
    print(x)`,
  linspace: `import numpy as np

print(np.linspace(0, 1, 5))
print(np.linspace(0, 1, 4))`,
  zeros: `import numpy as np

print(np.zeros(4))
print(np.ones(3))
print(np.zeros(3, dtype=int))`,
  prov2: `import numpy as np

print(np.arange(1, 10, 4))
print(np.linspace(1, 9, 3))
print(len(np.arange(0, 2, 0.5)))`,

  // 8.3
  toArrays: `import numpy as np

pris = np.array([20, 35, 50])
antall = np.array([3, 0, 2])
print(pris * antall)
print(np.sum(pris * antall))`,
  formler: `import numpy as np

celsius = np.array([-10, 0, 20])
print(celsius * 9 / 5 + 32)`,
  egenFunksjon: `import numpy as np

def f(x):
    return x ** 2 - 1

print(f(3))
print(f(np.array([0, 1, 2, 3])))`,
  sammendrag: `import numpy as np

t = np.array([4, 9, 1, 6])
print(np.sum(t), np.max(t), np.min(t), np.mean(t))
print(np.sqrt(np.array([1, 4, 9])))`,
  mathFeil: `import math
import numpy as np

print(math.sqrt(np.array([1, 4, 9])))`,
  sammenlign: `import numpy as np

t = np.array([4, 9, 1, 6])
print(t > 5)
print(np.sum(t > 5))
print(t[t > 5])`,
  ulikLengde: `import numpy as np

a = np.array([1, 2, 3])
print(a + np.array([10, 20]))`,
  prov3: `import numpy as np

x = np.array([1, 2, 3, 4])
y = 10 - x
print(y)
print(x * y)
print(np.sum(y > x))`,

  // 8.4
  ingenAppend: `import numpy as np

a = np.array([1, 2, 3])
a.append(4)`,
  npAppend: `import numpy as np

a = np.array([1, 2, 3])
b = np.append(a, 4)
print(a, b)`,
  avkortet: `import numpy as np

a = np.array([1, 2, 3])
a[0] = 9.8
print(a)`,
  forstFloat: `import numpy as np

a = np.array([1.0, 2, 3])
a[0] = 9.8
print(a)`,
  ifArray: `import numpy as np

a = np.array([1, 2, 3])
if a > 2:
    print("stor")`,
  byggListe: `import numpy as np

maalinger = []
for i in range(4):
    maalinger.append(i * 5)
a = np.array(maalinger)
print(a / 10)`,
  prov4: `import numpy as np

a = np.array([5, 7])
b = a
b = np.append(b, 9)
a[1] = 0.9
print(a, b)`,

  // 8.5
  rutenett: `import numpy as np

m = np.array([[3, 8, 1, 5], [7, 2, 9, 4], [6, 0, 2, 8]])
print(m)
print(m[1, 2])
print(m[1][2])`,
  form: `import numpy as np

m = np.array([[3, 8, 1, 5], [7, 2, 9, 4], [6, 0, 2, 8]])
print(m.shape)
rader, kolonner = m.shape
print(rader, kolonner)
print(len(m), len(m[0]), m.size)`,
  listeKomma: `t = [[3, 8], [7, 2]]
print(t[1][0])
print(t[1, 0])`,
  lagTo: `import numpy as np

print(np.zeros((2, 3)))
m = np.zeros((2, 3), dtype=int)
m[0, 2] = 7
print(m)`,
  utenforRad: `import numpy as np

m = np.array([[3, 8, 1], [7, 2, 9]])
print(m[2, 0])`,
  prov5: `import numpy as np

m = np.array([[1, 2], [3, 4], [5, 6]])
print(m.shape)
print(m[2, 0] + m[0, 1])
print(m[-1, -1])`,

  // 8.6
  radKolonne: `import numpy as np

m = np.array([[3, 8, 1, 5], [7, 2, 9, 4], [6, 0, 2, 8]])
print(m[1])
print(m[:, 2])
print(m[0:2, 1:3])`,
  dobbelFelle: `import numpy as np

m = np.array([[3, 8, 1, 5], [7, 2, 9, 4], [6, 0, 2, 8]])
print(m[:, 0])
print(m[:][0])`,
  settUtdrag: `import numpy as np

m = np.zeros((4, 4), dtype=int)
m[0] = 1
m[:, 0] = 2
m[1:3, 1:3] = 5
print(m)`,
  kolonneListe: `t = [[3, 8, 1], [7, 2, 9]]
kolonne = []
for rad in t:
    kolonne.append(rad[1])
print(kolonne)`,
  radKolonneRegning: `import numpy as np

poeng = np.array([[4, 6, 5], [9, 3, 6]])
print(np.sum(poeng[0]))
print(np.max(poeng[:, 1]))
poeng[:, 2] += 1
print(poeng)`,
  prov6: `import numpy as np

m = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(m[2])
print(m[:, 0])
print(m[1:, :2])
print(m[0, ::-1])`,

  // 8.7
  alle: `m = [[3, 8, 1], [7, 2, 9]]
for r in range(len(m)):
    for k in range(len(m[0])):
        print(r, k, m[r][k])`,
  radsummer: `m = [[3, 8, 1], [7, 2, 9]]
summer = []
for r in range(len(m)):
    s = 0
    for k in range(len(m[0])):
        s += m[r][k]
    summer.append(s)
print(summer)`,
  kolonnesummer: `m = [[3, 8, 1], [7, 2, 9]]
summer = []
for k in range(len(m[0])):
    s = 0
    for r in range(len(m)):
        s += m[r][k]
    summer.append(s)
print(summer)`,
  gange: `tabell = []
for r in range(1, 4):
    rad = []
    for k in range(1, 6):
        rad.append(r * k)
    tabell.append(rad)
for rad in tabell:
    for tall in rad:
        print(str(tall).rjust(3), end="")
    print()`,
  adder: `def adder(a, b):
    if len(a) != len(b) or len(a[0]) != len(b[0]):
        return None
    ut = []
    for r in range(len(a)):
        rad = []
        for k in range(len(a[0])):
            rad.append(a[r][k] + b[r][k])
        ut.append(rad)
    return ut

print(adder([[1, 2], [3, 4]], [[10, 20], [30, 40]]))
print(adder([[1, 2]], [[1], [2]]))`,
  adderArray: `import numpy as np

print(np.array([[1, 2], [3, 4]]) + np.array([[10, 20], [30, 40]]))`,
  prov7: `m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
a = 0
b = 0
for i in range(len(m)):
    a += m[i][i]
    b += m[i][len(m) - 1 - i]
print(a, b)`,

  // 8.8
  finn: `def finn(m, verdi):
    for r in range(len(m)):
        for k in range(len(m[0])):
            if m[r][k] == verdi:
                return r, k
    return None

m = [[3, 8, 1], [7, 2, 9]]
print(finn(m, 2))
print(finn(m, 5))`,
  tellRader: `def fulle_rader(m):
    antall = 0
    for rad in m:
        full = True
        for celle in rad:
            if celle == 0:
                full = False
        if full:
            antall += 1
    return antall

print(fulle_rader([[1, 1, 1], [1, 0, 1], [1, 1, 1]]))`,
  paaRad: `def to_paa_rad(m, verdi):
    for r in range(len(m)):
        for k in range(len(m[0]) - 1):
            if m[r][k] == verdi and m[r][k + 1] == verdi:
                return True
    return False

m = [[1, 0, 1], [1, 0, 0]]
print(to_paa_rad(m, 0))
print(to_paa_rad(m, 1))`,
  paaKolonne: `def to_nedover(m, verdi):
    for k in range(len(m[0])):
        for r in range(len(m) - 1):
            if m[r][k] == verdi and m[r + 1][k] == verdi:
                return True
    return False

m = [[1, 0, 1], [1, 0, 0]]
print(to_nedover(m, 1))`,
  naboer: `def sum_naboer(m, r, k):
    s = 0
    for i in range(r - 1, r + 2):
        for j in range(k - 1, k + 2):
            inni = 0 <= i < len(m) and 0 <= j < len(m[0])
            if inni and (i, j) != (r, k):
                s += m[i][j]
    return s

m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
print(sum_naboer(m, 1, 1))
print(sum_naboer(m, 0, 0))`,
  prov8: `def mystisk(m):
    for k in range(len(m[0])):
        s = 0
        for r in range(len(m)):
            s += m[r][k]
        if s > 10:
            return k
    return -1

print(mystisk([[3, 8, 1], [7, 2, 9]]))
print(mystisk([[3, 9, 1], [7, 2, 9]]))`,

  // 8.9
  deler: `import numpy as np

m = np.array([[1, 2, 3], [4, 5, 6]])
rad = m[0]
rad[0] = 99
print(m)`,
  medKopi: `import numpy as np

m = np.array([[1, 2, 3], [4, 5, 6]])
rad = m[0].copy()
rad[0] = 99
print(m)`,
  listeUtdrag: `a = [1, 2, 3]
b = a[0:2]
b[0] = 99
print(a, b)`,
  arrayUtdrag: `import numpy as np

a = np.array([1, 2, 3])
b = a[0:2]
b[0] = 99
print(a, b)`,
  byttFeil: `import numpy as np

m = np.array([[1, 2], [3, 4]])
m[0], m[1] = m[1], m[0]
print(m)`,
  byttRiktig: `import numpy as np

m = np.array([[1, 2], [3, 4]])
gammel = m[0].copy()
m[0] = m[1]
m[1] = gammel
print(m)`,
  grunnKopi: `a = [[1, 2], [3, 4]]
b = a.copy()
b[0][0] = 99
print(a)`,
  dypKopi: `import copy

a = [[1, 2], [3, 4]]
b = copy.deepcopy(a)
b[0][0] = 99
print(a)
print(b)`,
  prov9: `import numpy as np

m = np.array([[1, 2], [3, 4]])
k = m[:, 1]
c = m.copy()
k[0] = 7
c[1, 1] = 8
print(m)
print(c)`,

  // 8.10
  reshape: `import numpy as np

a = np.arange(6)
b = a.reshape(2, 3)
print(a)
print(b)`,
  reshapeFeil: `import numpy as np

a = np.arange(6)
print(a.reshape(2, 4))`,
  resize: `import numpy as np

a = np.arange(6)
svar = a.resize((2, 4))
print(svar)
print(a)`,
  resizeMindre: `import numpy as np

a = np.arange(6)
a.resize((2, 2))
print(a)`,
  reshapeDeler: `import numpy as np

a = np.arange(6)
b = a.reshape(2, 3)
b[0, 0] = 99
print(a)`,
  tolist: `import numpy as np

m = np.array([[1, 2], [3, 4]])
print(m.tolist())
print(list(m))`,
  snu: `import numpy as np

m = np.array([[1, 2, 3], [4, 5, 6]])
print(m.T)`,
  prov10: `import numpy as np

a = np.array([4, 5, 6, 7])
print(a.reshape(2, 2).shape)
c = a.resize(5)
print(a)
print(c)`,

  // 8.11
  last: `import numpy as np

data = np.loadtxt("nedbor.txt")
print(data)
print(data.shape)`,
  lastKomma: `import numpy as np

data = np.loadtxt("temp.csv", delimiter=",", skiprows=1)
print(data)
print(np.max(data[:, 1]))`,
  endreRad: `import numpy as np

data = np.loadtxt("nedbor.txt")
for rad in data:
    rad[0] = 0
print(data)`,
  endreVerdi: `import numpy as np

data = np.loadtxt("nedbor.txt")
for rad in data:
    for verdi in rad:
        verdi = 0
print(data)`,
  endrePlass: `import numpy as np

data = np.loadtxt("nedbor.txt")
for rad in data:
    minst = np.min(rad)
    for k in range(len(rad)):
        rad[k] -= minst
print(data)`,
  prov11: `import numpy as np

data = np.loadtxt("nedbor.txt")
for k in range(len(data[0])):
    data[:, k] = data[:, k] / np.max(data[:, k])
print(data)`,

  // 8.14
  former: `import numpy as np

a = np.array([1, 2, 3, 4, 5, 6])
b = a.reshape(3, 2)
c = b.tolist()
c.append([7, 8])
print(b.shape)
print(len(c))
print(c[2][0] + c[3][1])`,
  lesFil: `import numpy as np

data = np.loadtxt("tall.txt")
for rad in data:
    snitt = np.mean(rad)
    for k in range(len(rad)):
        if rad[k] < snitt:
            rad[k] = 0
print(data)`,
  kol1: `def har_kolonne(m, verdi):
    for r in range(len(m)):
        for k in range(len(m[0])):
            if m[r][k] != verdi:
                return False
    return True`,
  kol2: `def har_kolonne(m, verdi):
    for k in range(len(m[0])):
        lik = True
        for r in range(len(m)):
            if m[r][k] != verdi:
                lik = False
        if lik:
            return True
    return False`,
  kol3: `def har_kolonne(m, verdi):
    for r in range(len(m)):
        lik = True
        for k in range(len(m[0])):
            if m[r][k] != verdi:
                lik = False
        if lik:
            return True
    return False`,
  kol4: `def har_kolonne(m, verdi):
    lik = True
    for k in range(len(m[0])):
        for r in range(len(m)):
            if m[r][k] != verdi:
                lik = False
        if lik:
            return True
    return False`,
  speil: `def speil(m):
    ut = []
    for rad in m:
        ut.append(rad[::-1])
    return ut`,
  beste: `def beste_dag(salg):
    beste = 0
    hoyest = 0
    for k in range(len(salg[0])):
        s = 0
        for r in range(len(salg)):
            s += salg[r][k]
        if k == 0 or s > hoyest:
            hoyest = s
            beste = k
    return beste`,
} as const;

const NEDBOR = "4 0 12\n7 3 5\n";
/** Filene programmene leser. Testen lager de samme filene før den kjører programmene i ekte Python. */
export const FILER: Partial<Record<keyof typeof PROGRAM, Record<string, string>>> = {
  last: { "nedbor.txt": NEDBOR },
  lastKomma: { "temp.csv": "time,temp\n6,11.5\n12,18\n18,16.5\n" },
  endreRad: { "nedbor.txt": NEDBOR },
  endreVerdi: { "nedbor.txt": NEDBOR },
  endrePlass: { "nedbor.txt": NEDBOR },
  prov11: { "nedbor.txt": "4 0 10\n8 3 5\n" },
  lesFil: { "tall.txt": "2 4 9\n6 1 5\n" },
};

/** Programmer som tegner. Figurene ved siden av er tegnet av Teorem ut fra de samme tallene. */
export const PLOTT = {
  enkel: `import matplotlib.pyplot as plt

dag = [1, 2, 3, 4, 5]
temp = [4, 7, 6, 9, 12]
plt.plot(dag, temp)
plt.show()`,
  medTekst: `import matplotlib.pyplot as plt

dag = [1, 2, 3, 4, 5]
temp = [4, 7, 6, 9, 12]
fig, ax = plt.subplots()
ax.plot(dag, temp)
ax.set_title("Temperatur i uke 15")
ax.set_xlabel("Dag")
ax.set_ylabel("Grader")
plt.show()`,
  funksjon: `import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-2, 2, 50)
y = x ** 2 - 1
fig, ax = plt.subplots()
ax.plot(x, y)
plt.show()`,
  grov: `import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-2, 2, 5)
y = x ** 2 - 1
fig, ax = plt.subplots()
ax.plot(x, y)
plt.show()`,
  to: `import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(0, 6, 60)
y1 = np.sin(x)
y2 = np.cos(x)
fig, ax = plt.subplots()
ax.plot(x, y1, "b-", label="sin")
ax.plot(x, y2, "g--", label="cos")
ax.legend()
plt.show()`,
  soyler: `import matplotlib.pyplot as plt

frukt = ["eple", "pære", "banan", "druer"]
antall = [12, 7, 15, 4]
fig, ax = plt.subplots()
ax.bar(frukt, antall)
ax.set_ylabel("Antall solgt")
plt.show()`,
  liggende: `import matplotlib.pyplot as plt

frukt = ["eple", "pære", "banan", "druer"]
antall = [12, 7, 15, 4]
fig, ax = plt.subplots()
ax.barh(frukt, antall)
plt.show()`,
  kake: `import matplotlib.pyplot as plt

transport = ["buss", "sykkel", "gange", "bil"]
antall = [45, 30, 15, 10]
fig, ax = plt.subplots()
ax.pie(antall, labels=transport, autopct="%1.0f%%")
plt.show()`,
  histogram: `import matplotlib.pyplot as plt

alder = [19, 20, 20, 21, 21, 21, 22, 22, 23, 24, 25, 27, 29]
fig, ax = plt.subplots()
ax.hist(alder, bins=5)
ax.set_xlabel("Alder")
ax.set_ylabel("Antall")
plt.show()`,
  terninger: `import random
import matplotlib.pyplot as plt

antall = [0] * 13
for i in range(5000):
    antall[random.randint(1, 6) + random.randint(1, 6)] += 1
fig, ax = plt.subplots()
ax.bar(range(2, 13), antall[2:])
plt.show()`,
  oppgave: `import numpy as np
import matplotlib.pyplot as plt

t = np.linspace(0, 2.5, 100)
h = 20 + 5 * t - 4.9 * t ** 2
fig, ax = plt.subplots()
ax.plot(t, h, "r-")
ax.set_xlabel("Tid (s)")
ax.set_ylabel("Høyde (m)")
plt.show()`,
};

export const TESTER = {
  kolonne: [["har_kolonne([[1, 0], [0, 0]], 0)", "True"], ["har_kolonne([[0, 0], [1, 1]], 0)", "False"], ["har_kolonne([[1, 0], [1, 0]], 0)", "True"]],
  speil: [["speil([[1, 2, 3], [4, 5, 6]])", "[[3, 2, 1], [6, 5, 4]]"], ["speil([[7]])", "[[7]]"]],
  beste: [["beste_dag([[3, 9, 1], [4, 2, 5]])", "1"], ["beste_dag([[-3, -1], [-2, -1]])", "1"]],
} as const;

/** Programmer som bygges av delene over. Testen kjører også disse i ekte Python. */
export const EKSTRA: string[] = ([[PROGRAM.kol1, TESTER.kolonne], [PROGRAM.kol2, TESTER.kolonne], [PROGRAM.kol3, TESTER.kolonne], [PROGRAM.kol4, TESTER.kolonne], [PROGRAM.speil, TESTER.speil], [PROGRAM.beste, TESTER.beste]] as const)
  .flatMap(([kode, tester]) => tester.map(([kall]) => `${kode}\nprint(${kall})`));

export const EKSAMEN = {
  operatorer: [
    { vis: "a + a" },
    { vis: "b + b" },
    { vis: "a * 2" },
    { vis: "b * 2" },
    { vis: "a - 1" },
    { vis: "b - 1" },
    { vis: "a + b" },
    { vis: "a / 2" },
  ],
  indekser: [
    { vis: "m[1]" },
    { vis: "m[1, 0]" },
    { vis: "m[1][0]" },
    { vis: "m[:, 1]" },
    { vis: "m[:][1]" },
    { vis: "m[0, 1:]" },
    { vis: "m[:, 1][0]" },
    { vis: "m[2]" },
  ],
};
