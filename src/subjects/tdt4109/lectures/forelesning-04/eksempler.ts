// Programmene og oppgavene i forelesning 4. De ligger samlet her, slik at tests/tdt4109-python.test.mjs kan kjøre dem i
// ekte Python og sammenligne utskrift, typer og feil med det forelesningen viser. Eksemplene er laget for Teorem.

export const PROGRAM = {
  // 4.1
  okning: `poeng = 10
poeng = poeng + 5
print(poeng)`,
  kortform: `poeng = 10
poeng += 5
print(poeng)`,
  alleOperatorer: `x = 20
x -= 6
x *= 3
x //= 4
x %= 7
x **= 2`,
  finnesIkke: `besok += 1`,
  helehoyre: `x = 10
x *= 2 + 3
print(x)`,
  feilRekkefolge: `x = 10
x =+ 5
print(x)`,
  medTekst: `latter = "ha"
latter += "ha"
latter += "!"
print(latter)`,
  prov1: `a = 7
b = 2
a += b
b *= a
a -= 1
print(a, b)`,

  // 4.2
  nedtelling: `n = 3
while n > 0:
    print(n)
    n -= 1
print("Start!")`,
  sparing: `saldo = 1000
aar = 0
while saldo < 2000:
    saldo *= 1.25
    aar += 1
print(aar)`,
  ingenRunder: `n = 0
while n > 0:
    print(n)
    n -= 1
print("Start!")`,
  midtI: `x = 1
while x < 10:
    x *= 4
    print(x)`,
  utskriftForst: `i = 0
while i < 3:
    print(i)
    i += 1`,
  okningForst: `i = 0
while i < 3:
    i += 1
    print(i)`,
  prov2: `n = 20
runder = 0
while n > 2:
    n //= 2
    runder += 1
print(n, runder)`,

  // 4.3
  forTekst: `for tegn in "sol":
    print(tegn)`,
  forListe: `for by in ["Bodø", "Oslo", "Voss"]:
    print("Hei,", by)
print("Ferdig")`,
  altInni: `for by in ["Bodø", "Oslo", "Voss"]:
    print("Hei,", by)
    print("Ferdig")`,
  etterLokken: `for x in [4, 8]:
    print(x)
print("Etter:", x)`,
  endreVariabel: `for x in [1, 2, 3]:
    x = x * 10
    print(x)`,
  medIf: `for alder in [15, 22, 17, 40]:
    if alder >= 18:
        print(alder, "kan stemme")`,
  ikkeSamling: `for x in 5:
    print(x)`,
  prov3: `svar = ""
for t in "abc":
    svar = t + svar
    print(svar)
print("Slutt", t)`,

  // 4.4
  range4: `for i in range(4):
    print(i)`,
  gjenta: `for i in range(3):
    print("Hurra!")`,
  nedover: `for i in range(5, 0, -1):
    print(i, end=" ")
print("Start!")`,
  indekser: `navn = "Kari"
for i in range(len(navn)):
    print(i, navn[i])`,
  naboer: `t = "balltre"
for i in range(len(t) - 1):
    if t[i] == t[i + 1]:
        print("Dobbel", t[i], "på plass", i)`,
  naboerFeil: `t = "hei"
for i in range(len(t)):
    print(t[i], t[i + 1])`,
  sammeFor: `for i in range(4):
    print(i, end=" ")`,
  sammeWhile: `i = 0
while i < 4:
    print(i, end=" ")
    i += 1`,

  // 4.5
  summer: `tall = [4, 1, 7]
total = 0
for t in tall:
    total += t
print(total)`,
  nullstiller: `tall = [4, 1, 7]
for t in tall:
    total = 0
    total += t
print(total)`,
  produkt: `n = 5
produkt = 1
for i in range(1, n + 1):
    produkt *= i
print(produkt)`,
  vokaler: `antall = 0
for tegn in "eksamen":
    if tegn in "aeiouyæøå":
        antall += 1
print(antall)`,
  byggTekst: `ny = ""
for tegn in "hallo":
    if tegn == "l":
        ny += "L"
    else:
        ny += tegn
print(ny)`,
  storst: `tall = [12, 31, 8, 40, 25]
storst = tall[0]
for t in tall:
    if t > storst:
        storst = t
print(storst)`,
  storstFeil: `tall = [-5, -2, -9]
storst = 0
for t in tall:
    if t > storst:
        storst = t
print(storst)`,
  storstOdde: `tall = [12, 31, 8, 40, 25]
storst = None
for t in tall:
    if t % 2 == 1:
        if storst is None or t > storst:
            storst = t
print(storst)`,
  snittOver: `def snitt_over(tall, grense):
    total = 0
    antall = 0
    for t in tall:
        if t > grense:
            total += t
            antall += 1
    if antall == 0:
        return None
    return total / antall

print(snitt_over([5, 12, 20], 10))
print(snitt_over([5, 12, 20], 50))`,

  // 4.6
  tilMinusEn: `total = 0
tall = int(input("Tall: "))
while tall != -1:
    total += tall
    tall = int(input("Tall: "))
print("Sum:", total)`,
  medSluttverdi: `total = 0
tall = 0
while tall != -1:
    tall = int(input("Tall: "))
    total += tall
print("Sum:", total)`,
  gyldig: `alder = int(input("Alder: "))
while alder < 0 or alder > 120:
    print("Må være fra 0 til 120")
    alder = int(input("Alder: "))
print("Takk")`,
  whileTrue: `total = 0
while True:
    tall = int(input("Tall: "))
    if tall == -1:
        break
    total += tall
print("Sum:", total)`,
  gjett: `hemmelig = 37
gjett = int(input("Gjett: "))
forsok = 1
while gjett != hemmelig:
    if gjett < hemmelig:
        print("For lavt")
    else:
        print("For høyt")
    gjett = int(input("Gjett: "))
    forsok += 1
print("Riktig på", forsok, "forsøk")`,
  prov6: `antall = 0
total = 0
pris = float(input("Pris: "))
while pris != 0:
    antall += 1
    total += pris
    pris = float(input("Pris: "))
print(f"{antall} varer, {total:.2f} kr")`,

  // 4.7
  medBreak: `for t in [4, 9, 15, 3, 20]:
    if t > 10:
        print("Fant", t)
        break
print("Ferdig")`,
  medContinue: `for t in [3, -1, 5, -2]:
    if t < 0:
        continue
    print(t)`,
  utenContinue: `for t in [3, -1, 5, -2]:
    if t >= 0:
        print(t)`,
  forsteOver: `def forste_over(tall, grense):
    for t in tall:
        if t > grense:
            return t
    return None

print(forste_over([4, 9, 15, 20], 10))
print(forste_over([4, 9], 10))`,
  alleFeil: `def alle_positive(tall):
    for t in tall:
        if t > 0:
            return True
        else:
            return False`,
  alleRiktig: `def alle_positive(tall):
    for t in tall:
        if t <= 0:
            return False
    return True`,
  medFlagg: `tall = [3, 8, -2, 6]
alle = True
for t in tall:
    if t <= 0:
        alle = False
print(alle)`,
  medFlaggFeil: `tall = [3, 8, -2, 6]
alle = True
for t in tall:
    if t <= 0:
        alle = False
    else:
        alle = True
print(alle)`,
  prov7: `def har_siffer(tekst):
    for tegn in tekst:
        if tegn.isdigit():
            return True
    return False`,

  // 4.8
  par: `for i in range(3):
    for j in range(2):
        print(i, j)`,
  gangetabell: `for i in range(1, 4):
    for j in range(1, 6):
        print(i * j, end=" ")
    print()`,
  trekant: `for rad in range(1, 5):
    for k in range(rad):
        print("*", end="")
    print()`,
  delsummer: `kast = [[2, 3], [4, 1, 5]]
for runde in kast:
    delsum = 0
    for k in runde:
        delsum += k
    print(delsum)`,
  delsummerFeil: `kast = [[2, 3], [4, 1, 5]]
delsum = 0
for runde in kast:
    for k in runde:
        delsum += k
    print(delsum)`,
  innerBreak: `for i in range(3):
    for j in range(5):
        if j == 2:
            break
        print(i, j)`,
  prov8: `x = 0
for i in range(4):
    for j in range(i):
        x += j
print(x)`,

  // 4.9
  tverrsum: `n = 4072
total = 0
while n > 0:
    total += n % 10
    n //= 10
print(total)`,
  tverrsumTekst: `total = 0
for siffer in str(4072):
    total += int(siffer)
print(total)`,
  binar: `n = 13
bits = ""
while n > 0:
    bits = str(n % 2) + bits
    n //= 2
print(bits)`,
  fibonacci: `a = 0
b = 1
while b < 20:
    print(b, end=" ")
    ny = a + b
    a = b
    b = ny`,
  rekke: `total = 0
fortegn = 1
for i in range(1, 5):
    total += fortegn / i
    fortegn = -fortegn
print(f"{total:.3f}")`,
  faktorer: `n = 84
d = 2
while n > 1:
    while n % d == 0:
        print(d, end=" ")
        n //= d
    d += 1`,
  primtall: `def er_primtall(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True`,
  siffer: `def antall_siffer(n):
    if n == 0:
        return 1
    antall = 0
    while n > 0:
        n //= 10
        antall += 1
    return antall`,

  // 4.10
  loop: `def loop(x, y):
    n = 0
    while x > y:
        x = x // y
        n += 1
    return n`,
  loopSvar1: `def loop(x, y):
    n = 0
    while x > y:
        x = x // y
        n += 1
    return n

loop(20, 3)`,
  skjul: `def skjul(tekst):
    ny = ""
    for tegn in tekst:
        if tegn.isdigit():
            ny += "#"
        else:
            ny += tegn
    return ny`,
  stigende1: `def stigende(t):
    for i in range(len(t)):
        if t[i] >= t[i + 1]:
            return False
    return True`,
  stigende2: `def stigende(t):
    for i in range(len(t) - 1):
        if t[i] >= t[i + 1]:
            return False
        return True`,
  stigende3: `def stigende(t):
    for i in range(1, len(t)):
        if t[i - 1] >= t[i]:
            return False
    return True`,
  bakfra: `def f(s):
    ut = ""
    for i in range(len(s) - 1, -1, -2):
        ut += s[i]
    return ut

print(f("programmer"))`,
  kodeforstaelse: `a = 1
b = 0
for i in range(1, 6):
    if i % 2 == 0:
        a *= i
    elif a > 5:
        b += a
    else:
        b += i
print(a, b)`,
  trening: `def dager(maal, start, okning):
    total = 0
    tur = start
    antall = 0
    while total < maal:
        total += tur
        tur += okning
        antall += 1
    return antall`,
} as const;

export const SVAR: Partial<Record<keyof typeof PROGRAM, string[]>> = {
  tilMinusEn: ["5", "8", "-1"],
  medSluttverdi: ["5", "8", "-1"],
  whileTrue: ["5", "8", "-1"],
  gyldig: ["-4", "200", "35"],
  gjett: ["50", "20", "37"],
  prov6: ["49.9", "120", "0"],
};

/** Løkker som aldri stopper. De vises uten utskrift og blir ikke kjørt. */
export const EVIG = {
  glemt: `i = 0
while i < 3:
    print(i)`,
  innrykk: `i = 0
while i < 3:
    print(i)
i += 1`,
  hopp: `i = 0
while i < 5:
    if i == 2:
        continue
    print(i)
    i += 1`,
};

/** Kall med riktig svar. Kjøres i tabellen «Skal gi» og «Gir». */
export const TESTER = {
  alle: [["alle_positive([3, 8, 6])", "True"], ["alle_positive([3, 8, -2])", "False"], ["alle_positive([-1, 4])", "False"]],
  siffer: [["har_siffer('rom 12')", "True"], ["har_siffer('aula')", "False"], ["har_siffer('')", "False"]],
  primtall: [["er_primtall(1)", "False"], ["er_primtall(2)", "True"], ["er_primtall(9)", "False"], ["er_primtall(13)", "True"]],
  antallSiffer: [["antall_siffer(7)", "1"], ["antall_siffer(4072)", "4"], ["antall_siffer(0)", "1"]],
  skjul: [["skjul('rom 214')", "'rom ###'"], ["skjul('aula')", "'aula'"], ["skjul('')", "''"]],
  stigende: [["stigende([1, 4, 9])", "True"], ["stigende([1, 9, 4])", "False"], ["stigende([5, 5])", "False"]],
  loop: [["loop(20, 3)", "2"], ["loop(3, 5)", "0"], ["loop(5, -1)", "1"]],
  trening: [["dager(20, 5, 1)", "4"], ["dager(5, 5, 1)", "1"], ["dager(0, 5, 1)", "0"]],
} as const;

/** Programmer som bygges av delene over. Testen kjører også disse i ekte Python. */
export const EKSTRA: string[] = ([[PROGRAM.alleFeil, TESTER.alle], [PROGRAM.alleRiktig, TESTER.alle], [PROGRAM.prov7, TESTER.siffer], [PROGRAM.primtall, TESTER.primtall],
  [PROGRAM.siffer, TESTER.antallSiffer], [PROGRAM.skjul, TESTER.skjul], [PROGRAM.stigende1, [["stigende([1, 4, 9])", ""]]], [PROGRAM.stigende2, TESTER.stigende],
  [PROGRAM.stigende3, TESTER.stigende], [PROGRAM.loop, [...TESTER.loop, ["loop(5, 0)", ""]]], [PROGRAM.trening, TESTER.trening]] as const)
  .map(([kode, tester]) => `${kode}\n${tester.map(([kall]) => `print(${kall})`).join("\n")}`);

export const EKSAMEN = {
  range: [
    { vis: "range(5)", regn: "len(range(5))" },
    { vis: "range(2, 6)", regn: "len(range(2, 6))" },
    { vis: "range(1, 10, 3)", regn: "len(range(1, 10, 3))" },
    { vis: "range(6, 2)", regn: "len(range(6, 2))" },
    { vis: "range(6, 2, -1)", regn: "len(range(6, 2, -1))" },
    { vis: "range(10, 0, -4)", regn: "len(range(10, 0, -4))" },
  ],
};
