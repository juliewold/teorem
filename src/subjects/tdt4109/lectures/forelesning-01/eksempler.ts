// Programmene og oppgavene i forelesning 1. De ligger samlet her, slik at tests/tdt4109-python.test.mjs kan kjøre dem i
// ekte Python og sammenligne utskrift, typer og feil med det forelesningen viser. Eksemplene er laget for Teorem.

export const PROGRAM = {
  // 1.1
  hei: `print("Hei!")`,
  rekkefolge: `print("Kok vann")
print("Hell i kaffen")
print("Drikk")`,
  regningUttrykk: `print(3 + 4)`,
  regningTekst: `print("3 + 4")`,
  utenPrint: `3 + 4
print("Ferdig")`,
  komma: `print("Summen er", 3 + 4)`,
  kommentar: `# Minutter i ett døgn
print(24 * 60)  # 24 timer`,
  feilSyntaks: `print("Starter")
print("Ferdig"
print("Slutt")`,
  feilKjore: `print("Starter")
print(Hei)
print("Ferdig")`,
  feilLogisk: `print("Starter")
print("Sum:", 4 * 6)
print("Ferdig")`,
  rettSyntaks: `print("Starter")
print("Ferdig")
print("Slutt")`,
  rettKjore: `print("Starter")
print("Hei")
print("Ferdig")`,
  rettLogisk: `print("Starter")
print("Sum:", 4 + 6)
print("Ferdig")`,
  prov1: `print("Start")
print("2 + 2")
print(2 + 2)
# print("Slutt")`,
  feilValg: `print("Sum:", 4 * 6)`,
  stopp: `print("Start")
print(8 / 0)
print("Slutt")`,
  // 1.2
  tall: `print(42)
print(42.0)`,
  tekst: `print("God morgen")
print("42")`,
  sant: `print(3 > 2)
print(3 < 2)`,
  gange: `print(7 * 3)
print(7.0 * 3)
print("7" * 3)`,
  type: `print(type(42))
print(type(42.0))
print(type("42"))
print(type(True))`,
  anforsel: `print("Det er 'nesten' sant")
print('Hun sa "hei"')`,
  flerlinjet: `tekst = """Hei,
du er her."""
print(tekst)
print('''Han sa "hei", og hun sa 'hei' tilbake.''')`,
  tegnGjentatt: `print("4" * 2)`,
  // 1.3
  film: `print(200 // 60)
print(200 % 60)`,
  // 1.5
  alder: `alder = 20
print(alder)`,
  areal: `bredde = 4
hoyde = 3
areal = bredde * hoyde
print(areal)`,
  formel: `pris = 50
antall = 3
total = pris * antall
pris = 80
print(total)`,
  oppdater: `poeng = 10
poeng = poeng + 5
print(poeng)`,
  kortform: `poeng = 10
poeng += 5
poeng *= 2
print(poeng)`,
  byttFeil: `a = "kaffe"
b = "te"
a = b
b = a`,
  byttRiktig: `a = "kaffe"
b = "te"
lagret = a
a = b
b = lagret`,
  navnefeil: `radius = 5
print(Radius)`,
  typeskifte: `x = 5
print(type(x))
x = "fem"
print(type(x))`,
  rom: `print("rom" + 4)`,
  prisFeil: `banan_pris = 10.50
melk_pris = '23.50'
print(banan_pris + melk_pris)`,
  prisRiktig: `banan_pris = 10.50
melk_pris = '23.50'
melk_pris = float(melk_pris)
print(banan_pris + melk_pris)`,
  kopi: `x = 4
y = x
x = 9
print(x, y)`,
  prov2: `a = 7
b = a
b = b + 3
print(a, b)`,
  // 1.7
  tekstsum: `print("12" + "30")
print(int("12") + int("30"))`,
  lagre: `alder = "20"
int(alder)
print(alder + "1")
alder = int(alder)
print(alder + 1)`,
  // 1.8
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

// Oppgavene i tema 1.8, laget for Teorem, med egne verdier.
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
