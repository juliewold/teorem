// Programmene i pensumoppsummeringen. De ligger samlet her, slik at tests/tdt4109-python.test.mjs kan kjøre dem i ekte
// Python og sammenligne utskriften med det siden viser. Eksemplene er laget for Teorem.

export const PROGRAM = {
  // 1 til 3
  bytt: `a = 3
b = 8
a, b = b, a
print(a, b)`,
  innUt: `def areal(bredde, hoyde):
    return bredde * hoyde

b = float(input("Bredde: "))
svar = areal(b, 2)
print(f"Areal: {svar:.2f} m2")`,
  kjede: `p = 95
if p >= 90:
    k = "A"
elif p >= 80:
    k = "B"
else:
    k = "C"
print(k)`,
  flereIf: `p = 95
if p >= 90:
    k = "A"
if p >= 80:
    k = "B"
if p < 80:
    k = "C"
print(k)`,

  // 4 og 5
  forLokke: `total = 0
for i in range(1, 4):
    total += i
print(total)`,
  whileLokke: `total = 0
i = 1
while i < 4:
    total += i
    i += 1
print(total)`,
  nostet: `for rad in range(1, 4):
    for kol in range(rad):
        print("*", end="")
    print()`,
  siffer: `n = 472
while n > 0:
    print(n % 10, end=" ")
    n = n // 10`,
  toSvar: `def snitt_og_maks(tall, des=1):
    snitt = sum(tall) / len(tall)
    return round(snitt, des), max(tall)

s, m = snitt_og_maks([4, 7, 8])
print(s, m)
print(snitt_og_maks([4, 7, 8], des=2))`,
  lokal: `x = 1
def f():
    x = 5
    return x
print(f(), x)`,
  endrerListe: `def f(tall):
    tall.append(9)
    tall = [0]
a = [1]
f(a)
print(a)`,

  // 6 og 7
  sammeListe: `a = [1, 2]
b = a
c = a.copy()
b.append(3)`,
  plassOgVerdi: `priser = [30, 45, 20]
for pris in priser:
    print(pris, end=" ")
print()
for i in range(len(priser)):
    priser[i] += 5
print(priser)`,
  uttrykk: `tall = [4, -1, 7, -3]
pluss = [t for t in tall if t > 0]
doble = [2 * t for t in tall]
print(pluss, doble)`,
  fjern: `tall = [4, -1, -3, 7]
for i in range(len(tall) - 1, -1, -1):
    if tall[i] < 0:
        tall.pop(i)
print(tall)`,
  delLinje: `linje = "Ida;12;Oslo\\n"
navn, alder, by = linje.strip().split(";")
alder = int(alder)
print(navn, alder + 1, by)`,
  byggTekst: `def uten_vokaler(tekst):
    ny = ""
    for tegn in tekst:
        if tegn.lower() not in "aeiouyæøå":
            ny += tegn
    return ny

print(uten_vokaler("Eksamen"))`,

  // 8
  radsum: `m = [[1, 2, 3], [4, 5, 6]]
for r in range(len(m)):
    s = 0
    for k in range(len(m[0])):
        s += m[r][k]
    print("rad", r, s)`,
  kolonnesum: `m = [[1, 2, 3], [4, 5, 6]]
for k in range(len(m[0])):
    s = 0
    for r in range(len(m)):
        s += m[r][k]
    print("kolonne", k, s)`,

  // 9
  tell: `stemmer = ["ja", "nei", "ja"]
antall = {}
for s in stemmer:
    antall[s] = antall.get(s, 0) + 1
print(antall)`,
  grupper: `par = [("A", 4), ("B", 2), ("A", 5)]
grupper = {}
for navn, x in par:
    if navn not in grupper:
        grupper[navn] = []
    grupper[navn].append(x)
print(grupper)`,
  gjennomOrdbok: `alder = {"Ida": 20, "Bo": 23}
for navn in alder:
    print(navn, alder[navn])
for navn, a in alder.items():
    print(navn, a)`,

  // 10
  lesFil: `def les(filnavn):
    poeng = {}
    with open(filnavn) as f:
        f.readline()
        for linje in f:
            navn, p = linje.strip().split(";")
            poeng[navn] = int(p)
    return poeng

print(les("poeng.csv"))`,
  skrivFil: `poeng = {"Ida": 7, "Bo": 5}
with open("ut.txt", "w") as f:
    for navn in poeng:
        f.write(f"{navn};{poeng[navn]}\\n")

with open("ut.txt") as f:
    print(f.read())`,
  hoppOver: `total = 0
for t in ["4", "x", "6"]:
    try:
        total += int(t)
    except ValueError:
        print("hopper over", t)
print(total)`,
  raise: `def kvrot(x):
    if x < 0:
        raise ValueError("Negativt")
    return x ** 0.5

try:
    print(kvrot(9))
    print(kvrot(-1))
except ValueError as e:
    print("Feil:", e)`,
  hent: `import requests

svar = requests.get("https://vaer.example/api/oslo")
if svar.status_code == 200:
    data = svar.json()
    print(data["temp"])
else:
    print("Feil", svar.status_code)`,

  // 11
  rekursiv: `def summer(tall):
    if len(tall) == 0:
        return 0
    return tall[0] + summer(tall[1:])

print(summer([4, 2, 5]))`,
  binaersok: `def finn(tall, maal):
    lav, hoy = 0, len(tall) - 1
    while lav <= hoy:
        midt = (lav + hoy) // 2
        if tall[midt] == maal:
            return midt
        if tall[midt] < maal:
            lav = midt + 1
        else:
            hoy = midt - 1
    return -1

print(finn([2, 5, 8, 11, 14], 11))`,
  sorterNokkel: `folk = [("Bo", 23), ("Ida", 20)]

def alder(person):
    return person[1]

print(sorted(folk, key=alder))
print(max(folk, key=lambda p: p[1]))`,
  funksjonInn: `def bruk(f, verdier):
    return [f(x) for x in verdier]

def kvadrat(x):
    return x ** 2

print(bruk(kvadrat, [1, 2, 3]))`,

  // Mønstre
  monsterTell: `def antall_over(tall, grense):
    antall = 0
    for t in tall:
        if t > grense:
            antall += 1
    return antall

print(antall_over([3, 8, 9], 5))`,
  monsterForste: `def forste_over(tall, grense):
    for t in tall:
        if t > grense:
            return t
    return None

print(forste_over([3, 8, 9], 5))`,
  monsterBrudd: `def alle_over(tall, grense):
    for t in tall:
        if t <= grense:
            return False
    return True

print(alle_over([3, 8, 9], 5))`,
  monsterPlukk: `def alle_som(tall, grense):
    svar = []
    for t in tall:
        if t > grense:
            svar.append(t)
    return svar

print(alle_som([3, 8, 9], 5))`,
  monsterBest: `def billigst(priser):
    best = None
    for vare in priser:
        if best is None or priser[vare] < priser[best]:
            best = vare
    return best

print(billigst({"brød": 42, "melk": 24, "ost": 95}))`,
  monsterNaboer: `def er_sortert(tall):
    for i in range(len(tall) - 1):
        if tall[i] > tall[i + 1]:
            return False
    return True

print(er_sortert([1, 4, 3]))`,
  monsterNostet: `lag = {
    "Blå": [{"navn": "Ida", "mål": 3}, {"navn": "Bo", "mål": 1}],
    "Rød": [{"navn": "Eva", "mål": 2}],
}
for navn in lag:
    total = 0
    for spiller in lag[navn]:
        total += spiller["mål"]
    print(navn, total)`,
};

/** Svarene leseren gir til input(). */
export const SVAR = { innUt: ["1.5"] };

export const FILER = {
  lesFil: { "poeng.csv": "navn;poeng\nIda;7\nBo;5\n" },
  hent: { "https://vaer.example/api/oslo": '200 {"temp": -4, "vind": 6}' },
};

/** Vises uten utskrift, siden resultatet er en graf. */
export const GRAF = `import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(0, 10, 100)
y = x ** 2
fig, ax = plt.subplots()
ax.plot(x, y, label="x i andre")
ax.set_xlabel("x")
ax.set_ylabel("y")
ax.legend()
plt.show()`;
