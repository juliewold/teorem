// Programmene i forelesning 1. Lagt sammen av temaene som bruker dem. Testene i tests/tdt4109-python.test.mjs kjører dem i ekte Python.

export const PROGRAM = {
  finnMetode: `navn = "  Kari  "
print(f"[{navn.strip()}]")`,
  tolkSignatur: `linje = "Kari;Hansen;Oslo"
print(linje.split(";"))
print(linje.split(";", 1))`,
  anvendMetode: `def by(linje):
    return linje.split(";")[2]

for linje in ["Kari;Hansen;Oslo", "Ola;Berg;Bergen"]:
    print(by(linje))`,
  hei: `print("Hei!")`,
  rekkefolge: `print("Kok vann")
print("Hell i kaffen")
print("Drikk")`,
  regningUttrykk: `print(3 + 4)`,
  regningTekst: `print("3 + 4")`,
  utenPrint: `3 + 4
print("Ferdig")`,
  kommentar: `# Minutter i ett døgn
print(24 * 60)  # 24 timer`,
  feilSyntaks: `print("Starter")
print("Ferdig"
print("Slutt")`,
  feilKjore: `print("Starter")
print(Hei)
print("Ferdig")`,
  feilLogisk: `print("Starter")
print("Sum:", 4 - 6)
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
  kopi: `x = 4
y = x
x = 9
print(x, y)`,
  byttFeil: `a = "kaffe"
b = "te"
a = b
b = a`,
  byttRiktig: `a = "kaffe"
b = "te"
lagret = a
a = b
b = lagret`,
  typeskifte: `x = 5
print(type(x))
x = "fem"
print(type(x))`,
  navnefeil: `radius = 5
print(Radius)`,
  prov2: `a = 7
b = a
b = b + 3
print(a, b)`,
  sporing1: `x = 6
y = x - 4
x = x + y
print(x, y)`,
  sporingProv1: `a = 3
b = a * 2
a = b + a
b = b - 4
print(a, b)`,
  sporingProv2: `t = 10
u = t - 3
t = u + 1
u = t - u
print(t, u)`,
} as const;
