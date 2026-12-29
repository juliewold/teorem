// Programmene i forelesning 4. Lagt sammen av temaene som bruker dem. Testene i tests/tdt4109-python.test.mjs kjører dem i ekte Python.

export const PROGRAM = {
  innrykkUt: `beholdning = 12
if beholdning < 5:
    print("Snart tomt")
    print("Bestill mer")
print("Ferdig sjekket")`,
  innrykkInn: `beholdning = 12
if beholdning < 5:
    print("Snart tomt")
print("Bestill mer")
print("Ferdig sjekket")`,
  oppdater: `pris = 200
student = True
if student:
    pris = pris * 0.75
print(pris)`,
  manglerKolon: `grader = -4
if grader < 0
    print("Det er glatt")`,
  manglerInnrykk: `grader = -4
if grader < 0:
print("Det er glatt")`,
  enkeltLik: `grader = 0
if grader = 0:
    print("Frysepunktet")`,
  prov2: `x = 8
if x % 2 == 0:
    x = x // 2
    print("Delt")
else:
    x = x * 3 + 1
print(x)
if x % 2 == 0:
    x = x // 2
print(x)`,
  utenElse: `poeng = 30
if poeng >= 80:
    karakter = "A"
elif poeng >= 60:
    karakter = "B"
print(karakter)`,
  prov3: `x = 15
if x > 10:
    x = x - 10
elif x > 3:
    x = x + 100
if x > 3:
    x = x * 2
print(x)`,
  nostetEllerAnd: `alder = 25
sertifikat = True
if alder >= 18:
    if sertifikat:
        print("Kan leie bil")

if alder >= 18 and sertifikat:
    print("Kan leie bil")`,
  logikk: `a = True or False and False
b = not a
c = (a or b) and not b
if b and c:
    print(1)
elif c and not a:
    print(2)
elif a or b:
    print(3)
else:
    print(4)`,
  dagdel: `time = 23
if not (5 < time < 22):
    del_av_dag = "natt"
elif time < 12:
    del_av_dag = "morgen"
elif time < 18:
    del_av_dag = "ettermiddag"
else:
    del_av_dag = "kveld"
print(del_av_dag)`,
} as const;

export const VEIER = {
  frost: {
    kode: `if grader < 0:
    print("Det er glatt")
print("God tur")`,
    starter: ["grader = -4", "grader = 6"],
  },
  frostElse: {
    kode: `if grader < 0:
    print("Ta på brodder")
else:
    print("Ta på joggesko")
print("God tur")`,
    starter: ["grader = -4", "grader = 6"],
  },
  vind: {
    kode: `if vind >= 21:
    print("Storm")
elif vind >= 11:
    print("Kuling")
elif vind >= 2:
    print("Bris")
else:
    print("Vindstille")`,
    starter: ["vind = 25", "vind = 14", "vind = 11", "vind = 1"],
  },
  vindFeil: {
    kode: `if vind >= 2:
    print("Bris")
elif vind >= 11:
    print("Kuling")
elif vind >= 21:
    print("Storm")
else:
    print("Vindstille")`,
    starter: ["vind = 25", "vind = 14", "vind = 1"],
  },
  bareIf: {
    kode: `if vind >= 21:
    print("Storm")
if vind >= 11:
    print("Kuling")
if vind >= 2:
    print("Bris")`,
    starter: ["vind = 25", "vind = 14", "vind = 1"],
  },
  nostet: {
    kode: `if medlem:
    if timer > 2:
        print("Halv pris")
    else:
        print("Medlemspris")
else:
    print("Full pris")`,
    starter: ["medlem = True\ntimer = 3", "medlem = True\ntimer = 1", "medlem = False\ntimer = 3"],
  },
} as const;


