// Programmene i forelesning 13. Lagt sammen av temaene som bruker dem. Testene i tests/tdt4109-python.test.mjs kjører dem i ekte Python.

const NEDBOR = "4 0 12\n7 3 5\n";

export const PROGRAM = {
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
  byggListe: `import numpy as np

maalinger = []
for i in range(4):
    maalinger.append(i * 5)
a = np.array(maalinger)
print(a / 10)`,
  ifArray: `import numpy as np

a = np.array([1, 2, 3])
if a > 2:
    print("stor")`,
  prov4: `import numpy as np

a = np.array([5, 7])
b = a
b = np.append(b, 9)
a[1] = 0.9
print(a, b)`,
  reshape: `import numpy as np

a = np.arange(6)
b = a.reshape(2, 3)
print(a)
print(b)`,
  reshapeFeil: `import numpy as np

a = np.arange(6)
print(a.reshape(2, 4))`,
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
b = a.reshape(2, 2)
b[0, 0] = 9
print(b.shape, a)`,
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
  formShape: `import numpy as np

a = np.array([[3, 8, 1], [7, 2, 9]])
print(a.shape)
print(a.shape[0], a.shape[1])`,
  tomRutenett: `import numpy as np

m = np.zeros((2, 3))
print(m)`,
  // 8.1
} as const;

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


export const FILER: Partial<Record<string, Record<string, string>>> = {
  last: { "nedbor.txt": NEDBOR },
  lastKomma: { "temp.csv": "time,temp\n6,11.5\n12,18\n18,16.5\n" },
  endreRad: { "nedbor.txt": NEDBOR },
  endreVerdi: { "nedbor.txt": NEDBOR },
  endrePlass: { "nedbor.txt": NEDBOR },
  prov11: { "nedbor.txt": "4 0 10\n8 3 5\n" },
  lesFil: { "tall.txt": "2 4 9\n6 1 5\n" },
};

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
} as const;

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
