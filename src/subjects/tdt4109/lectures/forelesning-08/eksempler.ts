// Programmene i forelesning 8. Lagt sammen av temaene som bruker dem. Testene i tests/tdt4109-python.test.mjs kjører dem i ekte Python.

export const PROGRAM = {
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
  tapt: `tall = [1, 2]
tall = tall.append(3)
print(tall)`,
  popVerdi: `ko = ["Ali", "Bo", "Cam"]
neste = ko.pop(0)
print(neste, ko)`,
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
  ikkeDer: `tall = [5, 2, 8]
tall.remove(4)`,
  prov3: `x = [4, 7, 1, 7]
y = x.pop()
x.append(x.count(7))
z = x.pop(0) + x.index(1)
print(x, y, z)`,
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
  prov4: `def over_snitt(tall):
    snitt = sum(tall) / len(tall)
    ut = []
    for t in tall:
        if t > snitt:
            ut.append(t)
    return ut

print(over_snitt([2, 9, 4, 5]))`,
  medEnumerate: `ko = ["Ali", "Bo", "Cam"]
for i, navn in enumerate(ko):
    print(i, navn)`,
  enumerateProv: `poeng = [12, 7, 30]
for i, p in enumerate(poeng):
    if p > 10:
        print(i)`,
  kortform: `alder = [15, 22, 17, 40]
print([a + 1 for a in alder])
print([a for a in alder if a >= 18])`,
  lengder: `ordene = ["hei", "python", "kode", "ost"]
print([len(o) for o in ordene if len(o) >= 4])`,
  snu: `def er_palindrom(ordet):
    return ordet == ordet[::-1]

print(er_palindrom("regninger"))
print(er_palindrom("regning"))`,
  utenforGrensen: `s = "python"
print(s[2:100])
print(s[8:])
print(s[8])`,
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
  punkt: `punkt = (3, 7)
print(punkt[0], len(punkt))
x, y = punkt
print(x + y)`,
  laast: `punkt = (3, 7)
punkt[0] = 5`,
  nyttTuppel: `punkt = (3, 7)
punkt = (5, punkt[1])
print(punkt)`,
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
  prov9: `def eldste(personer):
    beste = personer[0]
    for p in personer:
        if p[1] > beste[1]:
            beste = p
    return beste[0]

print(eldste([("Ali", 21), ("Bo", 34), ("Cam", 28)]))`,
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
  hoyePlasser: `def hoye_plasser(tall, grense):
    ut = []
    for i, t in enumerate(tall):
        if t > grense:
            ut.append(i)
    return ut

print(hoye_plasser([4, 9, 2, 7], 5))`,
} as const;

export const METODER = {
  start: "[5, 2, 8, 2]",
  endrer: [["tall.append(9)", "legger én verdi bakerst"], ["tall.extend([9, 1])", "legger til alle verdiene i en annen liste"], ["tall.insert(1, 9)", "setter 9 inn på plass 1 og flytter resten"],
    ["tall.remove(2)", "fjerner den første 2-eren"], ["tall.sort()", "sorterer stigende"], ["tall.sort(reverse=True)", "sorterer synkende"], ["tall.reverse()", "snur rekkefølgen"], ["tall.clear()", "tømmer listen"]],
  gir: [["tall.pop()", "fjerner den siste og gir den"], ["tall.pop(0)", "fjerner den på plass 0 og gir den"], ["tall.index(2)", "plassen til den første 2-eren"], ["tall.count(2)", "hvor mange ganger 2 finnes"],
    ["tall.copy()", "en ny liste med samme innhold"], ["sorted(tall)", "en ny, sortert liste"]],
} as const;

export const GENERATOR = `tall = [4, -2, 7, 0, 5]
print(sum(t * 2 for t in tall if t > 0))
print(sum(1 for t in tall if t == 0))`;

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

export const TESTER = {
  topp: [["topp([3, 9, 5, 7], 2)", "[9, 7]"], ["topp([4], 1)", "[4]"]],
  glatt: [["glatt([0, 3, 9, 0])", "[0, 4.0, 4.0, 0]"], ["glatt([5, 1])", "[5, 1]"]],
} as const;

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
