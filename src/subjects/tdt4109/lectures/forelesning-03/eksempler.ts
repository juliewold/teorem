// Programmene og oppgavene i forelesning 3, Boolske uttrykk. Utskriftene regnes ut av tolken i nettleseren, og de er kontrollert
// mot Python 3 før de ble skrevet inn her.

export const PROGRAM = {
  sammenlign: `alder = 17
print(alder >= 18)
print(alder == 17)`,

  tenaaring: `alder = 15
print(alder >= 13 and alder < 20)
print(alder < 13 or alder >= 20)`,

  stopp: `antall = 0
print(antall > 0 and 100 / antall > 20)`,

  stoppFeil: `antall = 0
print(100 / antall > 20 and antall > 0)`,

  snu: `fornyet = False
print(not fornyet)
print(not (3 > 5))`,

  utenParentes: `alder = 25
print(not alder >= 13 and alder < 20)
print(not (alder >= 13 and alder < 20))`,

  parentes: `print((True or True) and False)
print(True or True and False)`,

  sannhet: `print(bool(0), bool(""), bool([]), bool(None))
print(bool(3.5), bool("hei"), bool([0]))`,

  verdi: `print(0 or "ukjent")
print(3 and 0)
print(1 or (0 and 1) or 0)`,

  felle: `dag = "onsdag"
if dag == "lørdag" or "søndag":
    print("Helg")`,

  riktig: `dag = "onsdag"
if dag == "lørdag" or dag == "søndag":
    print("Helg")
print("Ferdig")`,
};

// Oppgavene i eksamensformat: hvert uttrykk får ett kryss, True, False eller Error. Error betyr at uttrykket gir en feil, enten en syntaksfeil eller en feil under utregningen. Variablene
// står i `med`, slik at fasiten regnes ut med samme verdier som oppgaven viser.
export const OVING = {
  med: 'a = 3; b = 0; navn = "Ola"',
  uttrykk: [
    { vis: 'a > b and navn == "Ola"' },
    { vis: 'a < b or navn == "Kari"' },
    { vis: 'b == "0"' },
    { vis: '"ol" in navn' },
    { vis: "a =< b" },
    { vis: "not a == 3 or b == 0" },
  ],
};

export const EKSAMEN = {
  uttrykk: [
    { vis: "dager > 14 and not fornyet" },
    { vis: "dager > 14 or fornyet" },
    { vis: "not dager > 14 and fornyet" },
    { vis: "not (dager > 14 and fornyet)" },
    { vis: "antall == 0 or 10 / antall > 2" },
    { vis: "antall > 0 and 10 / antall > 2" },
    { vis: "dager => 15" },
    { vis: "dager is None" },
  ],
};
