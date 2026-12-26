// Programmene og oppgavene i forelesning 2. De ligger samlet her, slik at tests/tdt4109-python.test.mjs kan kjøre dem i
// ekte Python og sammenligne utskrift, typer og feil med det forelesningen viser. Eksemplene er laget for Teorem.

export const PROGRAM = {
  // 2.1
  flereVerdier: `by = "Bodø"
grader = 14
print("I", by, "er det", grader, "grader")`,
  kommaPluss: `print("Plass", 12)
print("Plass" + "12")
print("Plass" + 12)`,
  tomLinje: `print("Handleliste")
print()
print("Melk")`,
  linjeskift: `print("Melk\\nBrød\\nEpler")`,
  flerlinjet: `tekst = """Hei,
du er her."""
print(tekst)`,
  sep: `print(24, 12, 2026, sep=".")
print("T", "R", "D", sep="")`,
  end: `print("Laster", end="...")
print("ferdig")`,
  prov1: `a = 5
print("a", a, "a + 1")
print(a, a + 1, sep="/", end="!")
print("Slutt")`,
  // 2.2
  forsteInput: `navn = input("Hva heter du? ")
print("Hei,", navn)`,
  inputGlemt: `input("Favorittdyr? ")
print("Ferdig")`,
  inputInlinje: `print("Hyggelig å møte deg,", input("Hva heter du? "))
print("Ha en fin dag,", input("Hva heter du? "))`,
  inputNavn: `navn = input("Hva heter du? ")
print("Hyggelig å møte deg,", navn)
print("Ha en fin dag,", navn)`,
  inputTekst: `tall = input("Skriv et tall: ")
print(tall * 2)`,
  inputPluss: `tall = input("Skriv et tall: ")
print(tall + 2)`,
  inputInt: `tall = int(input("Skriv et tall: "))
print(tall * 2)
print(tall + 2)`,
  inputFloat: `km = float(input("Avstand i km: "))
print("Det er", km * 1000, "meter")`,
  inputFeil: `antall = int(input("Antall: "))
print(antall)`,
  innRegnUt: `# Les inn
pris = float(input("Pris per time: "))
timer = int(input("Antall timer: "))

# Regn ut
total = pris * timer

# Skriv ut
print("Du betaler", total, "kroner")`,
  toArgumenter: `alder = 19
input("Du er", alder)`,
  prov2: `a = input("Første tall: ")
b = input("Andre tall: ")
print("Summen er", a + b)`,
  prov2Riktig: `a = int(input("Første tall: "))
b = int(input("Andre tall: "))
print("Summen er", a + b)`,
  // 2.3
  treMater: `vare = "eple"
antall = 6
print("Du har", antall, vare + "r.")
print("Du har " + str(antall) + " " + vare + "r.")
print(f"Du har {antall} {vare}r.")`,
  fForst: `navn = "Sol"
print(f"Hei, {navn}!")`,
  utenF: `navn = "Sol"
print("Hei, {navn}!")
print(f"Hei, navn!")`,
  fUttrykk: `bredde = 4
lengde = 6
print(f"Arealet er {bredde * lengde} kvadratmeter.")`,
  fLagre: `poeng = 10
melding = f"Du har {poeng} poeng"
poeng = 25
print(melding)`,
  fAnforsel: `tittel = "Vinter"
print(f"Boka heter '{tittel}'.")`,
  fIkkeTall: `svar = f"{3 + 4}"
print(svar * 2)`,
  prov3: `x = 3
y = 4
print(f"{x} + {y} = {x + y}")
print("{x} + {y} =", x + y)`,
  // 2.4
  utenAvrunding: `sum_kr = 100
print(f"Hver betaler {sum_kr / 3} kr")
print(f"Hver betaler {sum_kr / 3:.2f} kr")`,
  uendret: `x = 2.71828
print(f"{x:.1f}")
print(x)`,
  roundEllerF: `pris = 12.5
print(round(pris, 2))
print(f"{pris:.2f}")`,
  kolonner: `print(f"|{'Te':<8}|{25:>6}|")
print(f"|{'Kaffe':<8}|{32:>6}|")
print(f"|{'Bolle':<8}|{7.5:>6.2f}|")`,
  kvittering: `pris = 89.9
antall = 3
rabatt = 0.15
total = pris * antall * (1 - rabatt)
print(f"{antall} x {pris:.2f} kr")
print(f"Rabatt: {rabatt:.0%}")
print(f"Å betale: {total:.2f} kr")`,
  feilType: `antall = "3"
print(f"{antall:.2f}")`,
  prov4: `tid = 9.876
print(f"Tid: {tid:.1f} s")
print(f"Tid: {tid:.0f} s")
print("Tid:", tid, "s")`,
  // 2.5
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
  fraMath: `from math import sqrt, pi

radius = sqrt(16)
print(pi * radius ** 2)`,
  prov5: `import math

a = 6
b = 8
c = math.sqrt(a ** 2 + b ** 2)
print(round(c), len("a" * b), max(a, b) - min(a, b))`,
  // 2.6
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
  forDef: `print(dobbel(7))

def dobbel(tall):
    return tall * 2`,
  innrykk: `def dobbel(tall):
return tall * 2`,
  utenParam: `def ledetekst():
    return "Skriv et tall: "

print(ledetekst())`,
  prov6: `def sylinder(radius, hoyde):
    grunnflate = 3 * radius ** 2
    return grunnflate * hoyde

print(sylinder(2, 10))
print(sylinder(10, 2))`,
  // 2.7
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
  svarBorte: `def kvadrat(x):
    return x ** 2

kvadrat(4)
print("Ferdig")`,
  etterReturn: `def kvadrat(x):
    return x ** 2
    print("Ferdig å regne")

print(kvadrat(4))`,
  skalSkrive: `def vis_kvittering(vare, pris):
    print("Kvittering")
    print(f"{vare}: {pris:.2f} kr")

vis_kvittering("Skolebolle", 32)
vis_kvittering("Kakao", 28.5)`,
  prov7: `def f(x):
    print("f", x)
    return x + 1

a = f(1)
print("a", a)
print(f(a))`,
  // 2.8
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
  lokal: `def areal(b, h):
    svar = b * h
    return svar

print(areal(3, 5))
print(svar)`,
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
  // 2.9
  eks1: `def f(a, b):
    return a * 2 - b

def g(x):
    y = f(x, 1)
    return y + x

print(g(3))
print(f(g(1), 4))`,
  gjettSvar: `import math

def hypotenus(a, b):
    return math.sqrt(a ** 2 + b ** 2)

def lag_svar(navn, tall):
    return f"{navn}: {tall:.1f}"

a = float(input("a: "))
b = float(input("b: "))
c = hypotenus(a, b)
print(lag_svar("Lengde", c))`,
  sekvens: `def f(x):
    return g(x) + 1

def g(x):
    return x * 10

y = f(2)
print(y)`,
  finnFeil: `def bensin(km):
    liter = km * 0.07
    print(liter)

km = input("Hvor langt? ")
pris = bensin(km) * 22
print(f"Turen koster {pris} kr")`,
  finnFeilRiktig: `def bensin(km):
    liter = km * 0.07
    return liter

km = float(input("Hvor langt? "))
pris = bensin(km) * 22
print(f"Turen koster {pris:.2f} kr")`,
  gjennomsnittEks: `def gjennomsnitt(a, b, c):
    return (a + b + c) / 3

print(gjennomsnitt(4, 5, 6))
print(gjennomsnitt(1, 2, 2))`,
  skrivSelv: `def per_person(total, tips, antall):
    med_tips = total * (1 + tips / 100)
    return med_tips / antall

total = float(input("Regning: "))
tips = float(input("Tips i prosent: "))
antall = int(input("Antall personer: "))
belop = per_person(total, tips, antall)
print(f"Hver betaler {belop:.2f} kr")`,
} as const;

/** Det brukeren skriver når programmet spør med input(). */
export const SVAR: Partial<Record<keyof typeof PROGRAM, string[]>> = {
  forsteInput: ["Mia"],
  inputGlemt: ["rev"],
  inputInlinje: ["Mia", "Mia"],
  inputNavn: ["Mia"],
  inputTekst: ["7"],
  inputPluss: ["7"],
  inputInt: ["7"],
  inputFloat: ["2.5"],
  inputFeil: ["tre"],
  innRegnUt: ["85.5", "4"],
  prov2: ["12", "30"],
  prov2Riktig: ["12", "30"],
  gjettSvar: ["3", "4"],
  finnFeil: ["100"],
  finnFeilRiktig: ["100"],
  skrivSelv: ["840", "10", "3"],
};

// Oppgavene i tema 2.9, laget for Teorem, med egne verdier.
export const EKSAMEN = {
  funksjoner: [
    { vis: "len('to' * 2)" },
    { vis: "round(4.6)" },
    { vis: "max(2, len('is'), 1)" },
    { vis: "len(4)" },
    { vis: "abs(3 - 7) / 1" },
    { vis: "f'{2 + 2}'" },
    { vis: "int(f'{4}')" },
  ],
};
