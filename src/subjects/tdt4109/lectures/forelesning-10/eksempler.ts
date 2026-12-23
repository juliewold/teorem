// Programmene og oppgavene i forelesning 10. De ligger samlet her, slik at tests/tdt4109-python.test.mjs kan kjøre dem i
// ekte Python og sammenligne utskrift, typer og feil med det forelesningen viser. Eksemplene er laget for Teorem.

export const PROGRAM = {
  // 10.1
  les: `with open("dikt.txt", encoding="utf-8") as fil:
    tekst = fil.read()
print(tekst)
print(type(tekst), len(tekst))`,
  mangler: `with open("dikkt.txt") as fil:
    tekst = fil.read()`,
  lukket: `with open("dikt.txt") as fil:
    print("Leser")
print(fil.read())`,
  utenWith: `fil = open("dikt.txt")
tekst = fil.read()
fil.close()
print(len(tekst))`,
  tallTekst: `with open("antall.txt") as fil:
    antall = fil.read()
print(antall + antall)
print(int(antall) + int(antall))`,
  prov1: `with open("kode.txt") as fil:
    innhold = fil.read()
print(innhold * 2)
print(len(innhold))
print(innhold + 1)`,

  // 10.2
  forLinje: `with open("navn.txt") as fil:
    for linje in fil:
        print(linje)`,
  forStrip: `with open("navn.txt") as fil:
    for linje in fil:
        navn = linje.strip()
        print(navn, len(linje), len(navn))`,
  readlines: `with open("navn.txt") as fil:
    linjer = fil.readlines()
print(linjer)
print(linjer[1].strip())
print(len(linjer))`,
  readline: `with open("navn.txt") as fil:
    forste = fil.readline()
    andre = fil.readline()
print([forste, andre])`,
  toGanger: `with open("navn.txt") as fil:
    a = fil.readlines()
    b = fil.readlines()
print(len(a), len(b))`,
  hoppForste: `with open("navn.txt") as fil:
    fil.readline()
    for linje in fil:
        print(linje.strip())`,
  sammenlign: `with open("navn.txt") as fil:
    for linje in fil:
        if linje == "Bo":
            print("Uten strip")
        if linje.strip() == "Bo":
            print("Med strip")`,
  prov2: `antall = 0
with open("ord.txt") as fil:
    fil.readline()
    for linje in fil:
        if len(linje) > 4:
            antall += 1
print(antall)`,

  // 10.3
  deler: `linje = "Ada;17;4.5\\n"
deler = linje.strip().split(";")
print(deler)
navn = deler[0]
alder = int(deler[1])
snitt = float(deler[2])
print(navn, alder + 1, snitt / 2)`,
  lesTabell: `def les_malinger(filnavn):
    malinger = []
    with open(filnavn) as fil:
        for linje in fil:
            sted, temp = linje.strip().split(";")
            malinger.append([sted, float(temp)])
    return malinger

print(les_malinger("temp.csv"))`,
  overskrift: `with open("salg.csv") as fil:
    fil.readline()
    total = 0
    for linje in fil:
        vare, antall, pris = linje.strip().split(";")
        total += int(antall) * float(pris)
print(total)`,
  utenHopp: `with open("salg.csv") as fil:
    for linje in fil:
        vare, antall, pris = linje.strip().split(";")
        print(int(antall))`,
  tilOrdbok: `lager = {}
with open("lager.csv") as fil:
    for linje in fil:
        vare, antall = linje.strip().split(",")
        lager[vare] = lager.get(vare, 0) + int(antall)
print(lager)`,
  tomLinje: `with open("tom.csv") as fil:
    for linje in fil:
        linje = linje.strip()
        if linje == "":
            continue
        vare, antall = linje.split(",")
        print(vare, int(antall))`,
  tomFeil: `with open("tom.csv") as fil:
    for linje in fil:
        vare, antall = linje.strip().split(",")
        print(vare, int(antall))`,
  prov3: `def eldste(filnavn):
    best_navn = None
    best_alder = -1
    with open(filnavn) as fil:
        fil.readline()
        for linje in fil:
            navn, alder = linje.strip().split(",")
            if int(alder) > best_alder:
                best_navn = navn
                best_alder = int(alder)
    return best_navn

print(eldste("personer.csv"))`,

  // 10.4
  skriv: `with open("handel.txt", "w") as fil:
    fil.write("melk\\n")
    fil.write("brød\\n")

with open("handel.txt") as fil:
    print(fil.read())`,
  utenSkift: `with open("handel.txt", "w") as fil:
    fil.write("melk")
    fil.write("brød")

with open("handel.txt") as fil:
    print(fil.read())`,
  skrivTall: `with open("poeng.txt", "w") as fil:
    fil.write(42)`,
  skrivTallRiktig: `poeng = {"Ada": 42, "Bo": 17}
with open("poeng.txt", "w") as fil:
    for navn, p in poeng.items():
        fil.write(f"{navn};{p}\\n")

with open("poeng.txt") as fil:
    print(fil.read())`,
  modus: `with open("logg.txt", "a") as fil:
    fil.write("tirsdag\\n")
with open("logg.txt") as fil:
    print(fil.read())

with open("logg.txt", "w") as fil:
    fil.write("onsdag\\n")
with open("logg.txt") as fil:
    print(fil.read())`,
  joinSkriv: `rader = [["Ada", 3], ["Bo", 5]]
linjer = []
for navn, antall in rader:
    linjer.append(f"{navn},{antall}")
with open("ut.csv", "w") as fil:
    fil.write("\\n".join(linjer))

with open("ut.csv") as fil:
    print(fil.readlines())`,
  feilModus: `with open("logg.txt") as fil:
    fil.write("onsdag\\n")`,
  prov4: `with open("tall.txt", "w") as fil:
    fil.write("1\\n")
    fil.write("2")
with open("tall.txt", "a") as fil:
    fil.write("3\\n")
with open("tall.txt") as fil:
    print(fil.readlines())`,

  // 10.5
  krasj: `svar = "tolv"
alder = int(svar)
print("Om ti år:", alder + 10)
print("Ferdig")`,
  forsteTry: `svar = "tolv"
try:
    alder = int(svar)
    print("Om ti år:", alder + 10)
except ValueError:
    print("Bruk siffer.")
print("Ferdig")`,
  sporTry: `def del_likt(kroner, personer):
    try:
        andel = kroner / personer
        return andel
    except ZeroDivisionError:
        return 0

print(del_likt(90, 0))`,
  isdigit: `for tekst in ["12", "-3", " 7 ", "2.5"]:
    print([tekst], tekst.isdigit())`,
  erHeltall: `def er_heltall(tekst):
    try:
        int(tekst)
        return True
    except ValueError:
        return False

for tekst in ["12", "-3", " 7 ", "2.5", ""]:
    print([tekst], er_heltall(tekst))`,
  prov5: `def f(a, b):
    try:
        print("start")
        svar = a / b
        print("delt")
    except ZeroDivisionError:
        svar = -1
    return svar

print(f(6, 3))
print(f(6, 0))`,

  // 10.6
  feilType: `try:
    tall = [4, 8]
    print(tall[2])
except ValueError:
    print("Ikke et tall")
print("Ferdig")`,
  flere: `def hent(priser, vare, antall):
    try:
        return priser[vare] * int(antall)
    except KeyError:
        return "ukjent vare"
    except ValueError:
        return "ugyldig antall"

priser = {"te": 30, "kaffe": 45}
print(hent(priser, "te", "2"))
print(hent(priser, "kakao", "2"))
print(hent(priser, "te", "to"))`,
  sammen: `def les(tekst, plass):
    try:
        return int(tekst.split(";")[plass])
    except (ValueError, IndexError):
        return None

print(les("4;x;9", 0), les("4;x;9", 1), les("4;x;9", 7))`,
  somE: `try:
    print(int("3,5"))
except ValueError as feil:
    print("Noe gikk galt:", feil)`,
  rekkefolge: `try:
    int("abc")
except Exception:
    print("En eller annen feil")
except ValueError:
    print("Ikke et tall")`,
  skjuler: `priser = [30, 45, 20]
try:
    total = sum(prisr)
    print(total)
except:
    print("Prisene er ikke tall")`,
  prov6: `def test(d, k):
    try:
        x = d[k]
        y = 10 // x
        return y
    except KeyError:
        return "A"
    except ZeroDivisionError:
        return "B"
    except Exception:
        return "C"

d = {"a": 5, "b": 0, "c": "2"}
print(test(d, "a"), test(d, "b"), test(d, "c"), test(d, "d"))`,

  // 10.7
  utenfor: `tekster = ["4", "x", "6"]
total = 0
try:
    for tekst in tekster:
        total += int(tekst)
except ValueError:
    print("Hopper over", tekst)
print(total)`,
  inni: `tekster = ["4", "x", "6"]
total = 0
for tekst in tekster:
    try:
        total += int(tekst)
    except ValueError:
        print("Hopper over", tekst)
print(total)`,
  spor: `while True:
    svar = input("Alder: ")
    try:
        alder = int(svar)
        break
    except ValueError:
        print("Skriv et heltall.")
print("Du er", alder)`,
  ellers: `def vis_antall(filnavn):
    try:
        with open(filnavn) as fil:
            linjer = fil.readlines()
    except FileNotFoundError:
        print("Fant ikke", filnavn)
    else:
        print(filnavn, "har", len(linjer), "linjer")
    finally:
        print("Ferdig med", filnavn)

vis_antall("navn.txt")
vis_antall("nvan.txt")`,
  prov7: `gyldige = []
for t in ["3", "", "8", "4.0", "-1"]:
    try:
        n = int(t)
    except ValueError:
        continue
    if n > 0:
        gyldige.append(n)
print(gyldige)`,

  // 10.8
  stille: `def sett_inn(saldo, belop):
    return saldo + belop

print(sett_inn(100, -500))`,
  raise: `def sett_inn(saldo, belop):
    if belop <= 0:
        raise ValueError("Beløpet må være positivt")
    return saldo + belop

print(sett_inn(100, 50))
print(sett_inn(100, -500))
print("Hit kommer ikke programmet")`,
  raiseFanget: `def sett_inn(saldo, belop):
    if belop <= 0:
        raise ValueError("Beløpet må være positivt")
    return saldo + belop

saldo = 100
for belop in [50, -500, 25]:
    try:
        saldo = sett_inn(saldo, belop)
    except ValueError as feil:
        print("Avvist:", feil)
print(saldo)`,
  meldPaa: `def meld_paa(kurs, navn, plasser):
    if navn in kurs:
        raise ValueError(f"{navn} er allerede påmeldt")
    if len(kurs) >= plasser:
        raise RuntimeError("Kurset er fullt")
    kurs.append(navn)

kurs = []
for navn in ["Ada", "Bo", "Ada", "Cam"]:
    try:
        meld_paa(kurs, navn, 2)
    except (ValueError, RuntimeError) as feil:
        print(feil)
print(kurs)`,
  prov8: `def rom(nummer):
    if nummer < 100:
        raise ValueError("for lavt")
    return nummer // 100

def etasje(tekst):
    try:
        return rom(int(tekst))
    except ValueError as feil:
        return str(feil)

print(etasje("214"))
print(etasje("14"))`,

  // 10.9
  robust: `def les_poeng(filnavn):
    poeng = {}
    with open(filnavn) as fil:
        for linje in fil:
            deler = linje.strip().split(";")
            try:
                poeng[deler[0]] = int(deler[1])
            except (ValueError, IndexError):
                print("Hopper over:", linje.strip())
    return poeng

print(les_poeng("poeng.csv"))`,
  reserve: `def les_innstillinger(filnavn):
    try:
        with open(filnavn) as fil:
            return fil.read().split()
    except FileNotFoundError:
        return []

print(les_innstillinger("valg.txt"))`,
  blokker: `def les_turer(filnavn):
    turer = []
    tur = {}
    with open(filnavn) as fil:
        for linje in fil:
            linje = linje.strip()
            if linje == "":
                turer.append(tur)
                tur = {}
            else:
                navn, verdi = linje.split(": ")
                tur[navn] = verdi
    turer.append(tur)
    return turer

print(les_turer("turer.txt"))`,
  blokkerFeil: `def les_turer(filnavn):
    turer = []
    tur = {}
    with open(filnavn) as fil:
        for linje in fil:
            linje = linje.strip()
            if linje == "":
                turer.append(tur)
                tur = {}
            else:
                navn, verdi = linje.split(": ")
                tur[navn] = verdi
    return turer

print(les_turer("turer.txt"))`,
  prov9: `def snitt_fra_fil(filnavn):
    tall = []
    try:
        with open(filnavn) as fil:
            for linje in fil:
                try:
                    tall.append(float(linje))
                except ValueError:
                    pass
        return sum(tall) / len(tall)
    except FileNotFoundError:
        return None
    except ZeroDivisionError:
        return 0

print(snitt_fra_fil("maalt.txt"))
print(snitt_fra_fil("borte.txt"))`,

  // 10.10
  hent: `import requests

svar = requests.get("https://hytter.example/api/hytter/2")
print(svar)
print(svar.status_code)
print(svar.text)
print(type(svar.text))`,
  tolk: `import requests

svar = requests.get("https://hytter.example/api/hytter/2")
hytte = svar.json()
print(type(hytte))
print(hytte["navn"], hytte["senger"] + 1)`,
  loads: `import json
import requests

svar = requests.get("https://hytter.example/api/hytter/2")
a = json.loads(svar.text)
b = svar.json()
print(a == b)`,
  textIndeks: `import requests

svar = requests.get("https://hytter.example/api/hytter/2")
print(svar.text["navn"])`,
  glemtJson: `import requests

svar = requests.get("https://hytter.example/api/hytter/2")
print(svar.navn)`,
  lagre: `import requests

svar = requests.get("https://hytter.example/regler.txt")
with open("regler.txt", "w", encoding="utf-8") as fil:
    fil.write(svar.text)

with open("regler.txt", encoding="utf-8") as fil:
    print(len(fil.readlines()))`,
  prov10: `import requests

svar = requests.get("https://hytter.example/api/antall")
tall = svar.text
data = svar.json()
print(tall * 2)
print(data * 2)`,

  // 10.11
  liste: `import requests

svar = requests.get("https://hytter.example/api/hytter")
hytter = svar.json()
print(type(hytter), len(hytter))
print(hytter[0])
for hytte in hytter:
    print(hytte["navn"], hytte["senger"])`,
  sti: `import requests

nummer = 3
svar = requests.get(f"https://hytter.example/api/hytter/{nummer}")
print(svar.json()["navn"])`,
  params: `import requests

valg = {"fylke": "Troms", "maks": 2}
svar = requests.get("https://hytter.example/api/hytter", params=valg)
print(svar.url)
for hytte in svar.json():
    print(hytte["navn"])`,
  norskeTegn: `import requests

valg = {"fylke": "Møre og Romsdal"}
svar = requests.get("https://hytter.example/api/hytter", params=valg)
print(svar.url)
print(svar.json())`,
  dumps: `import json
import requests

svar = requests.get("https://hytter.example/api/hytter/2/vaer")
data = svar.json()
print(json.dumps(data, indent=2, ensure_ascii=False))`,
  steg: `import requests

svar = requests.get("https://hytter.example/api/hytter/2/vaer")
data = svar.json()
varsel = data["varsel"]
i_morgen = varsel[1]
print(i_morgen["temp"])

kaldest = varsel[0]
for time in varsel:
    if time["temp"] < kaldest["temp"]:
        kaldest = time
print(kaldest["dag"], kaldest["temp"])`,
  prov11: `import requests

valg = {"fylke": "Troms", "maks": 2}
svar = requests.get("https://hytter.example/api/hytter", params=valg)
navn = []
for hytte in svar.json():
    if hytte["senger"] >= 20:
        navn.append(hytte["navn"])
print(navn)`,

  // 10.12
  ikkeFunnet: `import requests

svar = requests.get("https://hytter.example/api/hytter/99")
print(svar.status_code)
hytte = svar.json()
print(hytte)
print(hytte["navn"])`,
  sjekk: `import requests

svar = requests.get("https://hytter.example/api/hytter/99")
if svar.status_code == 200:
    print(svar.json()["navn"])
else:
    print("Fikk ikke hytta. Status:", svar.status_code)`,
  ikkeKontakt: `import requests

svar = requests.get("https://borte.example/api")
print(svar.status_code)`,
  timeout: `import requests

try:
    svar = requests.get("https://hytter.example/api/treg", timeout=5)
    print(svar.status_code)
except requests.exceptions.Timeout:
    print("Tjeneren brukte for lang tid.")
except requests.exceptions.ConnectionError:
    print("Fikk ikke kontakt.")`,
  ikkeJson: `import requests

svar = requests.get("https://hytter.example/")
print(svar.status_code)
print(svar.text)
data = svar.json()`,
  hentFunksjon: `import requests

def hent_json(adresse, valg=None):
    try:
        svar = requests.get(adresse, params=valg, timeout=5)
    except requests.exceptions.RequestException:
        return None
    if svar.status_code != 200:
        return None
    try:
        return svar.json()
    except ValueError:
        return None

API = "https://hytter.example/api"
print(hent_json(f"{API}/hytter/2"))
print(hent_json(f"{API}/hytter/99"))
print(hent_json(f"{API}/treg"))
print(hent_json("https://borte.example/api"))`,
  tomListe: `import requests

valg = {"fylke": "Oslo"}
svar = requests.get("https://hytter.example/api/hytter", params=valg)
print(svar.status_code, svar.json())`,
  prov12: `import requests

API = "https://hytter.example/api"
for sti in ["/hytter/2", "/hytter/99", "/treg"]:
    try:
        svar = requests.get(API + sti, timeout=5)
        print(svar.status_code)
        print(svar.json()["navn"])
    except KeyError:
        print("A")
    except requests.exceptions.RequestException:
        print("B")`,

  // 10.13
  hele: `import requests

API = "https://hytter.example/api/hytter"

def hent_hytter(fylke):
    valg = {"fylke": fylke}
    try:
        svar = requests.get(API, params=valg, timeout=5)
    except requests.exceptions.RequestException:
        return None
    if svar.status_code != 200:
        return None
    return svar.json()

def plukk_ut(hytter, minst):
    utvalg = []
    for hytte in hytter:
        if hytte["senger"] >= minst:
            ny = {"navn": hytte["navn"], "senger": hytte["senger"]}
            utvalg.append(ny)
    return utvalg

def skriv_csv(filnavn, hytter):
    with open(filnavn, "w", encoding="utf-8") as fil:
        fil.write("navn;senger\\n")
        for hytte in hytter:
            fil.write(f"{hytte['navn']};{hytte['senger']}\\n")

hytter = hent_hytter("Troms")
if hytter is None:
    print("Fikk ikke hentet hyttene.")
else:
    skriv_csv("troms.csv", plukk_ut(hytter, 20))

with open("troms.csv", encoding="utf-8") as fil:
    print(fil.read())`,
  manglerNokkel: `hytter = [
    {"navn": "Bjørkebu", "tlf": "555 01 234"},
    {"navn": "Snøstua"},
]
for hytte in hytter:
    print(hytte["navn"], hytte.get("tlf", "ukjent"))`,
  prov13: `def snitt_senger(hytter):
    if hytter is None or len(hytter) == 0:
        return None
    total = 0
    for hytte in hytter:
        total += hytte["senger"]
    return total / len(hytter)

print(snitt_senger([{"senger": 12}, {"senger": 24}]))
print(snitt_senger([]))
print(snitt_senger(None))`,

  // 10.14
  kolonne: `def les_celle(filnavn, sok, kolonne):
    try:
        with open(filnavn) as fil:
            for linje in fil:
                deler = linje.strip().split(",")
                if deler[0] == sok:
                    return int(deler[kolonne])
        return "ingen treff"
    except IndexError:
        return "feil 1"
    except ValueError:
        return "feil 2"
    except FileNotFoundError:
        return "feil 3"

print(les_celle("bygg.csv", "Nord", 1))
print(les_celle("bygg.csv", "Nord", 2))
print(les_celle("bygg.csv", "Nord", 3))
print(les_celle("bygg.csv", "nord", 1))
print(les_celle("bygg.csv", "Øst", 1))
print(les_celle("bygg", "Nord", 1))`,
  hvaGjor: `def g(verdi):
    try:
        return float(verdi)
    except ValueError:
        return verdi

print([g(x) for x in "4;Ada;2.5".split(";")])`,
  forslag1: `def summer(filnavn):
    total = 0
    with open(filnavn) as fil:
        for linje in fil:
            try:
                total += int(linje)
            except ValueError:
                return total
    return total`,
  forslag2: `def summer(filnavn):
    total = 0
    with open(filnavn) as fil:
        try:
            for linje in fil:
                total += int(linje)
        except ValueError:
            pass
    return total`,
  forslag3: `def summer(filnavn):
    total = 0
    with open(filnavn) as fil:
        for linje in fil:
            try:
                total += int(linje)
            except ValueError:
                pass
    return total`,
  utlaan: `def laan_ut(boker, laan, tittel, navn):
    if tittel not in boker:
        raise ValueError(f"Ukjent bok: {tittel}")
    if boker[tittel] == 0:
        raise RuntimeError(f"Ingen ledige: {tittel}")
    boker[tittel] -= 1
    laan.append((navn, tittel))

def les_laan(filnavn, boker):
    laan = []
    with open(filnavn, encoding="utf-8") as fil:
        for linje in fil:
            deler = linje.strip().split(",")
            if len(deler) != 2:
                continue
            navn, tittel = deler
            try:
                laan_ut(boker, laan, tittel, navn)
            except (ValueError, RuntimeError):
                continue
    return laan

boker = {"Fjord": 1, "Tinde": 2}
print(les_laan("laan.csv", boker))
print(boker)`,
  statuser: `import requests

svar = requests.get("https://hytter.example/api/hytter/7")
print(svar.status_code == "404")
print(svar.status_code == 404)
data = svar.json()
print("navn" in data, len(data))`,
  feilNett: `import requests

def sengeplasser(nummer):
    svar = requests.get("https://hytter.example/api/hytter/" + nummer)
    hytte = svar.text
    return hytte["senger"]`,
  riktigNett: `import requests

def sengeplasser(nummer):
    svar = requests.get(f"https://hytter.example/api/hytter/{nummer}")
    if svar.status_code != 200:
        return None
    hytte = svar.json()
    return hytte["senger"]

print(sengeplasser(2))
print(sengeplasser(99))`,
};

/** Den samme koden med ulike startlinjer i Veier. */
export const VEIER = {
  veierTry: `try:
    alder = int(svar)
    print("Om ti år:", alder + 10)
except ValueError:
    print("Bruk siffer.")
print("Ferdig")`,
};

export const SVAR: Partial<Record<keyof typeof PROGRAM, string[]>> = {
  spor: ["tjue", "", "20"],
};

const DIKT = "Vinden snur.\nBåten ligger stille.\n";
const NAVN = "Ada\nBo\nCam\n";
const HYTTER = {
  bjorkebu: { id: 1, navn: "Bjørkebu", senger: 12, fylke: "Innlandet" },
  toppen: { id: 2, navn: "Toppen", senger: 24, fylke: "Troms" },
  lyngstua: { id: 3, navn: "Lyngstua", senger: 8, fylke: "Troms" },
  isbreen: { id: 4, navn: "Isbreen", senger: 30, fylke: "Troms" },
};
// Slik Python skriver JSON, med mellomrom etter komma og kolon.
const json = (data: unknown): string => JSON.stringify(data, null, 1).replace(/\n\s*/g, " ").replace(/([[{]) /g, "$1").replace(/ ([\]}])/g, "$1");
const { bjorkebu, toppen, lyngstua, isbreen } = HYTTER;
const API = "https://hytter.example/api";

/** Svarene fra tjeneren i eksemplene. Den finnes ikke på ordentlig: adresser som slutter på .example, er satt av til eksempler. */
export const TJENER: Record<string, string> = {
  [`${API}/hytter`]: `200 ${json([bjorkebu, toppen, lyngstua, isbreen])}`,
  [`${API}/hytter/2`]: `200 ${json(toppen)}`,
  [`${API}/hytter/3`]: `200 ${json(lyngstua)}`,
  [`${API}/hytter/2/vaer`]: `200 ${json({ sted: "Toppen", varsel: [{ dag: "mandag", temp: -4 }, { dag: "tirsdag", temp: -9 }, { dag: "onsdag", temp: 1 }] })}`,
  [`${API}/hytter?fylke=Troms&maks=2`]: `200 ${json([toppen, lyngstua])}`,
  [`${API}/hytter?fylke=Troms`]: `200 ${json([toppen, lyngstua, isbreen])}`,
  [`${API}/hytter?fylke=M%C3%B8re+og+Romsdal`]: "200 []",
  [`${API}/hytter?fylke=Oslo`]: "200 []",
  [`${API}/antall`]: "200 21",
  [`${API}/treg`]: "Timeout",
  "https://hytter.example/regler.txt": "200 Vask opp etter deg.\nBær inn ved.\nLukk døra.\n",
  "https://hytter.example/": "200 <html><h1>Hytter</h1></html>",
};

/** Filene hvert program kan lese, og svarene fra tjeneren. Programmene kjører i en egen mappe. */
export const FILER: Partial<Record<keyof typeof PROGRAM, Record<string, string>>> = {
  les: { "dikt.txt": DIKT }, lukket: { "dikt.txt": DIKT }, utenWith: { "dikt.txt": DIKT },
  tallTekst: { "antall.txt": "12" },
  prov1: { "kode.txt": "307" },
  forLinje: { "navn.txt": NAVN }, forStrip: { "navn.txt": NAVN }, readlines: { "navn.txt": NAVN }, readline: { "navn.txt": NAVN }, toGanger: { "navn.txt": NAVN },
  hoppForste: { "navn.txt": NAVN }, sammenlign: { "navn.txt": NAVN }, ellers: { "navn.txt": NAVN },
  prov2: { "ord.txt": "ordliste\nbil\nbuss\ntre\ntrikk\n" },
  lesTabell: { "temp.csv": "Oslo;4.5\nBodø;-1.0\nVardø;-6.5\n" },
  overskrift: { "salg.csv": "vare;antall;pris\nte;3;30\nkaffe;2;45.5\n" }, utenHopp: { "salg.csv": "vare;antall;pris\nte;3;30\nkaffe;2;45.5\n" },
  tilOrdbok: { "lager.csv": "eple,5\nbanan,8\neple,2\n" },
  tomLinje: { "tom.csv": "eple,5\n\nbanan,8\n" }, tomFeil: { "tom.csv": "eple,5\n\nbanan,8\n" },
  prov3: { "personer.csv": "navn,alder\nEva,41\nFinn,67\nGro,67\n" },
  modus: { "logg.txt": "mandag\n" }, feilModus: { "logg.txt": "mandag\n" },
  robust: { "poeng.csv": "Ada;12\nBo;syv\nCam\nDag;9\n" },
  blokker: { "turer.txt": "sted: Lyngen\nkm: 14\n\nsted: Senja\nkm: 9\n" }, blokkerFeil: { "turer.txt": "sted: Lyngen\nkm: 14\n\nsted: Senja\nkm: 9\n" },
  prov9: { "maalt.txt": "2.5\n\nfeil\n3.5\n" },
  hent: TJENER, tolk: TJENER, loads: TJENER, textIndeks: TJENER, glemtJson: TJENER, lagre: TJENER, prov10: TJENER, liste: TJENER, sti: TJENER, params: TJENER, norskeTegn: TJENER,
  dumps: TJENER, steg: TJENER, prov11: TJENER, ikkeFunnet: TJENER, sjekk: TJENER, timeout: TJENER, ikkeKontakt: TJENER, ikkeJson: TJENER, hentFunksjon: TJENER, tomListe: TJENER, prov12: TJENER,
  hele: TJENER, statuser: TJENER, riktigNett: TJENER,
  kolonne: { "bygg.csv": "navn,etasjer,rom\nNord,4,80\nSør,3\nØst,to,55\n" },
  utlaan: { "laan.csv": "Ada,Fjord\nBo,Fjord\n\nCam,Tinde\nDag,Skog\n" },
};

/** Filen forslagene i den siste gruppen oppgaver leser. */
export const SUMFIL = { "sum.txt": "4\nx\n6\n" };
export const TESTER = {
  summer: [["summer('sum.txt')", "10"]],
} as const;

/** Koden i Veier og Testtabell, satt sammen slik figurene kjører den. */
export const EKSTRA: string[] = [
  ...["12", "tolv"].map(svar => `svar = "${svar}"\n${VEIER.veierTry}`),
  ...[PROGRAM.forslag1, PROGRAM.forslag2, PROGRAM.forslag3].map(kode => `with open("sum.txt", "w") as f:\n    f.write("4\\nx\\n6\\n")\n${kode}\nprint(summer("sum.txt"))`),
];

export const EKSAMEN: Record<string, { vis: string; regn?: string }[]> = {
  linje: [
    { vis: "linje.split(';')[0]" }, { vis: "linje.split(';')[1]" }, { vis: "linje.strip().split(';')[1]" }, { vis: "int(linje.split(';')[1])" },
    { vis: "linje[-1]" }, { vis: "int(linje.split(';')[0])" }, { vis: "linje.split(';')[2]" },
  ],
  svar: [
    { vis: "tekst['id']" }, { vis: "json.loads(tekst)['id']" }, { vis: "json.loads(tekst)['navn'][0]" }, { vis: "json.loads(tekst)['senger']" }, { vis: "json.loads(tekst).get('senger')" }, { vis: "tekst[0]" }, { vis: "len(json.loads(tekst))" },
  ],
};
