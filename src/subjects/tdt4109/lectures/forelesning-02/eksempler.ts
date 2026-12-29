// Programmene i forelesning 2. Lagt sammen av temaene som bruker dem. Testene i tests/tdt4109-python.test.mjs kjører dem i ekte Python.

export const PROGRAM = {
  sant: `print(3 > 2)
print(3 < 2)`,
  tall: `print(42)
print(42.0)`,
  type: `print(type(42))
print(type(42.0))
print(type("42"))
print(type(True))`,
  anforsel: `print("Det er 'nesten' sant")
print('Hun sa "hei"')`,
  tegnGjentatt: `print("4" * 2)`,
  film: `print(200 // 60)
print(200 % 60)`,
  rom: `print("rom" + 4)`,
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
  prov2: `a = input("Første tall: ")
b = input("Andre tall: ")
print("Summen er", a + b)`,
  prov2Riktig: `a = int(input("Første tall: "))
b = int(input("Andre tall: "))
print("Summen er", a + b)`,
  prisFeil: `banan_pris = 10.50
melk_pris = '23.50'
print(banan_pris + melk_pris)`,
  prisRiktig: `banan_pris = 10.50
melk_pris = '23.50'
melk_pris = float(melk_pris)
print(banan_pris + melk_pris)`,
  tekstsum: `print("12" + "30")
print(int("12") + int("30"))`,
  lagre: `alder = "20"
int(alder)
print(alder + "1")
alder = int(alder)
print(alder + 1)`,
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
  sep: `print(24, 12, 2026, sep=".")
print("T", "R", "D", sep="")`,
  end: `print("Laster", end="...")
print("ferdig")`,
  prov1: `a = 5
print("a", a, "a + 1")
print(a, a + 1, sep="/", end="!")
print("Slutt")`,
  flerlinjet: `tekst = """Hei,
du er her."""
print(tekst)`,
  fForst: `navn = "Sol"
print(f"Hei, {navn}!")`,
  treMater: `vare = "eple"
antall = 6
print("Du har", antall, vare + "r.")
print("Du har " + str(antall) + " " + vare + "r.")
print(f"Du har {antall} {vare}r.")`,
  fUttrykk: `bredde = 4
lengde = 6
print(f"Arealet er {bredde * lengde} kvadratmeter.")`,
  fLagre: `poeng = 10
melding = f"Du har {poeng} poeng"
poeng = 25
print(melding)`,
  fIkkeTall: `svar = f"{3 + 4}"
print(svar * 2)`,
  utenF: `navn = "Sol"
print("Hei, {navn}!")
print(f"Hei, navn!")`,
  fAnforsel: `tittel = "Vinter"
print(f"Boka heter '{tittel}'.")`,
  prov3: `x = 3
y = 4
print(f"{x} + {y} = {x + y}")
print("{x} + {y} =", x + y)`,
  utenAvrunding: `sum_kr = 100
print(f"Hver betaler {sum_kr / 3} kr")
print(f"Hver betaler {sum_kr / 3:.2f} kr")`,
  uendret: `x = 2.71828
print(f"{x:.1f}")
print(x)`,
  roundEllerF: `pris = 12.5
print(round(pris, 2))
print(f"{pris:.2f}")`,
  kvittering: `pris = 89.9
antall = 3
rabatt = 0.15
total = pris * antall * (1 - rabatt)
print(f"{antall} x {pris:.2f} kr")
print(f"Rabatt: {rabatt:.0%}")
print(f"Å betale: {total:.2f} kr")`,
  kolonner: `print(f"|{'Te':<8}|{25:>6}|")
print(f"|{'Kaffe':<8}|{32:>6}|")
print(f"|{'Bolle':<8}|{7.5:>6.2f}|")`,
  prov4: `tid = 9.876
print(f"Tid: {tid:.1f} s")
print(f"Tid: {tid:.0f} s")
print("Tid:", tid, "s")`,
  sporing1: `x = 6
y = x // 4
x = x + y
print(x, y)`,
  sporing2: `a = 7
b = a // 2
a = a - b
c = str(a) + str(b)
print(c * 2, a + b)`,
  sporing3: `x = 5
y = x * 2.0
x = y - x
y = int(y) % 4
print(x, y, x == 5)`,
  handleFeil: `pris = "49"
antall = 3
print("Sum: " + pris * antall)`,
  handleRiktig: `pris = "49"
antall = 3
total = int(pris) * antall
print("Sum: " + str(total))`,
} as const;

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
};

export const EKSAMEN = {
  uttrykk: [
    { vis: "2 + 3 * 2 ** 2" },
    { vis: "(2 + 3) * 2 // 3" },
    { vis: "17 % 5 ** 2" },
    { vis: "-2 ** 2 + 10" },
    { vis: "8 / 4 + 1" },
  ],
  konvertering: [
    { vis: "int(num)", regn: "int(6.85)" },
    { vis: "str(num)", regn: "str(6.85)" },
    { vis: "int(text)", regn: "int('6.85')" },
    { vis: "float(text)", regn: "float('6.85')" },
    { vis: "str(int(num))", regn: "str(int(6.85))" },
    { vis: "float(int(num))", regn: "float(int(6.85))" },
  ],
  typer: [
    { vis: "i * x", regn: "6 * 2.0" },
    { vis: "i // 4", regn: "6 // 4" },
    { vis: "i / 3", regn: "6 / 3" },
    { vis: "s + '!'", regn: "'kode' + '!'" },
    { vis: "s * x", regn: "'kode' * 2.0" },
    { vis: "i % 4 == x", regn: "6 % 4 == 2.0" },
    { vis: "s - 'e'", regn: "'kode' - 'e'" },
    { vis: "str(i) * 3", regn: "str(6) * 3" },
  ],
};
