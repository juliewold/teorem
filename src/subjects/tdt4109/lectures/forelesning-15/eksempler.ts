// Programmene i forelesning 15. Lagt sammen av temaene som bruker dem. Testene i tests/tdt4109-python.test.mjs kjører dem i ekte Python.

const FORBRUK = `forbruk = {"man": 12, "tir": None, "ons": 19, "tor": 15}`;

const DAGER = `def dager_over(forbruk, grense):
    svar = []
    for dag in forbruk:
        kwh = forbruk[dag]
        if kwh is not None and kwh > grense:
            svar.append(dag)
    return svar`;

const TURER = `turer = [["Ida", 12], ["Omar", 7], ["Ida", 5], ["Liv", 9]]`;

const LINJER = `linjer = ["Ida;Varden;12", "Omar;Tinden;7", "Ida;Tinden;5"]`;

const RAPPORT = `def les(linje):
    deler = linje.split(";")
    return deler[0], int(deler[2])

def km_per_person(linjer):
    km = {}
    for linje in linjer:
        navn, lengde = les(linje)
        km[navn] = km.get(navn, 0) + lengde
    return km

def lengst(km):
    best = None
    for navn in km:
        if best is None or km[navn] > km[best]:
            best = navn
    return best

def rapport(linjer):
    km = km_per_person(linjer)
    best = lengst(km)
    for navn in km:
        if navn == best:
            print(navn, km[navn], "km *")
        else:
            print(navn, km[navn], "km")`;

export const DATA = `utstyr = {
    "telt": {"antall": 2, "pris": 80},
    "kajakk": {"antall": 1, "pris": 200},
    "primus": {"antall": 5, "pris": 30},
}
utlaan = [
    {"navn": "Ida", "ting": "telt", "fra": 3, "til": 5},
    {"navn": "Omar", "ting": "kajakk", "fra": 4, "til": None},
    {"navn": "Ida", "ting": "primus", "fra": 3, "til": 3},
    {"navn": "Liv", "ting": "telt", "fra": 5, "til": None},
]`;

export const KOSTNAD = `def kostnad(utstyr, laan):
    if laan["til"] is None:
        return 0
    dager = laan["til"] - laan["fra"] + 1
    return dager * utstyr[laan["ting"]]["pris"]`;

export const UTE = `def ute(utlaan, ting):
    antall = 0
    for laan in utlaan:
        if laan["ting"] == ting and laan["til"] is None:
            antall += 1
    return antall`;

export const LEDIG = `def er_ledig(utstyr, utlaan, ting):
    if ting not in utstyr:
        return False
    return ute(utlaan, ting) < utstyr[ting]["antall"]`;

export const LAAN_UT = `def laan_ut(utstyr, utlaan, navn, ting, dag):
    if not er_ledig(utstyr, utlaan, ting):
        raise ValueError("Ikke ledig")
    ny = {"navn": navn, "ting": ting, "fra": dag, "til": None}
    utlaan.append(ny)`;

export const LEVER = `def lever(utstyr, utlaan, navn, ting, dag):
    for laan in utlaan:
        riktig = laan["navn"] == navn and laan["ting"] == ting
        if riktig and laan["til"] is None:
            laan["til"] = dag
            return kostnad(utstyr, laan)
    raise ValueError("Fant ikke lånet")`;

export const SUM = `def sum_per_person(utstyr, utlaan):
    summer = {}
    for laan in utlaan:
        navn = laan["navn"]
        summer[navn] = summer.get(navn, 0) + kostnad(utstyr, laan)
    return summer`;

export const BESTE = `def beste_kunde(utstyr, utlaan):
    summer = sum_per_person(utstyr, utlaan)
    best = None
    for navn in sorted(summer):
        if best is None or summer[navn] > summer[best]:
            best = navn
    return best`;

export const LES = `def les_utlaan(filnavn):
    utlaan = []
    with open(filnavn) as f:
        for linje in f:
            navn, ting, fra, til = linje.strip().split(";")
            laan = {"navn": navn, "ting": ting, "fra": int(fra)}
            if til == "":
                laan["til"] = None
            else:
                laan["til"] = int(til)
            utlaan.append(laan)
    return utlaan`;

export const SALER = `saler = {
    "A": [[None, "Ida", None], ["Omar", None, None]],
    "B": [["Liv", "Liv"], [None, "Ida"]],
}`;

export const FASIT = {
  ledige: `def ledige(saler, sal):
    antall = 0
    for rad in saler.get(sal, []):
        for plass in rad:
            if plass is None:
                antall += 1
    return antall`,
  plasser_til: `def plasser_til(saler, navn):
    svar = []
    for sal in saler:
        for r in range(len(saler[sal])):
            for p in range(len(saler[sal][r])):
                if saler[sal][r][p] == navn:
                    svar.append((sal, r, p))
    return svar`,
  finn_plass: `def finn_plass(rad, n):
    paa_rad = 0
    for p in range(len(rad)):
        if rad[p] is None:
            paa_rad += 1
            if paa_rad == n:
                return p - n + 1
        else:
            paa_rad = 0
    return -1`,
  bestill: `def bestill(saler, sal, navn, n):
    if sal not in saler:
        raise ValueError("Ukjent sal")
    for r in range(len(saler[sal])):
        start = finn_plass(saler[sal][r], n)
        if start != -1:
            for p in range(start, start + n):
                saler[sal][r][p] = navn
            return r, start
    raise ValueError("Ikke plass")`,
  avbestill: `def avbestill(saler, navn):
    plasser = plasser_til(saler, navn)
    for sal, r, p in plasser:
        saler[sal][r][p] = None
    return len(plasser)`,
  fullest: `def fullest(saler):
    best = None
    mest = 0
    for sal in sorted(saler):
        antall = 0
        for rad in saler[sal]:
            antall += len(rad)
        andel = (antall - ledige(saler, sal)) / antall
        if best is None or andel > mest:
            best = sal
            mest = andel
    return best`,
  tell: `def tell(saler, sal, krav):
    antall = 0
    for rad in saler[sal]:
        for plass in rad:
            if krav(plass):
                antall += 1
    return antall`,
  les_sal: `def les_sal(filnavn):
    sal = []
    try:
        with open(filnavn) as f:
            for linje in f:
                rad = []
                for navn in linje.strip().split(","):
                    if navn == "-":
                        rad.append(None)
                    else:
                        rad.append(navn)
                sal.append(rad)
    except FileNotFoundError:
        return []
    return sal`,
};

export const PROGRAM = {
  // 12.1–12.3
  ferdig: `${DAGER}

${FORBRUK}
print(dager_over(forbruk, 14))`,
  skjelett: `def dager_over(forbruk, grense):
    svar = []
    return svar

${FORBRUK}
print(dager_over(forbruk, 14))`,
  alleDager: `def dager_over(forbruk, grense):
    svar = []
    for dag in forbruk:
        svar.append(dag)
    return svar

${FORBRUK}
print(dager_over(forbruk, 14))`,
  medKrav: `def dager_over(forbruk, grense):
    svar = []
    for dag in forbruk:
        if forbruk[dag] > grense:
            svar.append(dag)
    return svar

${FORBRUK}
print(dager_over(forbruk, 14))`,
  feilRekkefolge: `kwh = None
print(kwh is not None and kwh > 14)
print(kwh > 14 and kwh is not None)`,
  runder: `${FORBRUK}
grense = 14
svar = []
for dag in forbruk:
    kwh = forbruk[dag]
    if kwh is not None and kwh > grense:
        svar.append(dag)`,
  prov2: `def lengste_navn(navneliste, maks):
    best = None
    for navn in navneliste:
        if len(navn) <= maks:
            if best is None or len(navn) > len(best):
                best = navn
    return best

print(lengste_navn(["Bo", "Ingrid", "Omar", "Kari"], 5))
print(lengste_navn(["Ingrid"], 5))`,
  prov3: `def mest(forbruk):
    best = None
    for dag in forbruk:
        kwh = forbruk[dag]
        if kwh is not None:
            if best is None or kwh > forbruk[best]:
                best = dag
    return best

${FORBRUK}
print(mest(forbruk))
print(mest({"man": None}))
print(mest({}))`,

  // 12.4
  tell: `${TURER}
antall = 0
for navn, km in turer:
    if km > 8:
        antall += 1
print(antall)`,
  forste: `def forste_lange(turer, grense):
    for navn, km in turer:
        if km > grense:
            return navn
    return None

${TURER}
print(forste_lange(turer, 8), forste_lange(turer, 20))`,
  alle: `def alle_over(turer, grense):
    for navn, km in turer:
        if km <= grense:
            return False
    return True

${TURER}
print(alle_over(turer, 4), alle_over(turer, 8))`,
  plukk: `${TURER}
lange = []
for navn, km in turer:
    if km > 8:
        lange.append(navn)
print(lange)`,
  best: `${TURER}
best_navn = None
best_km = 0
for navn, km in turer:
    if best_navn is None or km > best_km:
        best_navn = navn
        best_km = km
print(best_navn, best_km)`,
  grupper: `${TURER}
summer = {}
for navn, km in turer:
    summer[navn] = summer.get(navn, 0) + km
print(summer)`,
  kombiner: `def antall_over(turer, grense):
    summer = {}
    for navn, km in turer:
        summer[navn] = summer.get(navn, 0) + km
    antall = 0
    for navn in summer:
        if summer[navn] > grense:
            antall += 1
    return antall

${TURER}
print(antall_over(turer, 8))`,

  // 12.5
  alt: `${LINJER}
km = {}
for linje in linjer:
    deler = linje.split(";")
    if deler[0] not in km:
        km[deler[0]] = 0
    km[deler[0]] += int(deler[2])
best = None
for navn in km:
    if best is None or km[navn] > km[best]:
        best = navn
for navn in km:
    if navn == best:
        print(navn, km[navn], "km *")
    else:
        print(navn, km[navn], "km")`,
  overst: `def rapport(linjer):
    km = km_per_person(linjer)
    best = lengst(km)
    for navn in km:
        if navn == best:
            print(navn, km[navn], "km *")
        else:
            print(navn, km[navn], "km")`,
  rapport: `${RAPPORT}

${LINJER}
rapport(linjer)`,

  // 12.6
  ukjent: `def mystisk(tall):
    ut = []
    for i in range(len(tall)):
        if tall[i] not in tall[:i]:
            ut.append(tall[i])
    return ut

print(mystisk([3, 1, 3, 2, 1]))`,
  ukjentProv: `def mystisk(tall):
    ut = []
    for i in range(len(tall)):
        if tall[i] not in tall[:i]:
            ut.append(tall[i])
    return ut

print(mystisk([2, 2, 2]))
print(mystisk([]))`,
  besteElev: `def beste_elev(filnavn):
    poeng = {}
    try:
        with open(filnavn, encoding="utf-8") as f:
            for linje in f:
                deler = linje.strip().split(",")
                if len(deler) < 2:
                    continue
                poeng[deler[0]] = sum([int(p) for p in deler[1:]])
    except FileNotFoundError:
        return None
    if not poeng:
        return None
    return sorted(poeng, key=lambda navn: (-poeng[navn], navn))[0]`,
  data: `${DATA}
print(utstyr["telt"])
print(utstyr["telt"]["pris"])
print(utlaan[1])
print(utlaan[1]["ting"])
print(utstyr[utlaan[1]["ting"]]["pris"])`,
  prov9: `${DATA}
for laan in utlaan:
    print(laan["navn"], utstyr[laan["ting"]]["antall"])`,

  // 12.9
  kostnad: `${KOSTNAD}

${DATA}
print(kostnad(utstyr, utlaan[0]))
print(kostnad(utstyr, utlaan[1]))
print(kostnad(utstyr, utlaan[2]))`,
  uteSpor: `${DATA}
ting = "telt"
antall = 0
for laan in utlaan:
    hva = laan["ting"]
    til = laan["til"]
    if hva == ting and til is None:
        antall += 1`,
  ledig: `${UTE}

${LEDIG}

${DATA}
print(er_ledig(utstyr, utlaan, "telt"))
print(er_ledig(utstyr, utlaan, "kajakk"))
print(er_ledig(utstyr, utlaan, "ski"))`,
  prov10: `${UTE}

def ledig_utstyr(utstyr, utlaan):
    svar = {}
    for ting in utstyr:
        antall = utstyr[ting]["antall"] - ute(utlaan, ting)
        if antall > 0:
            svar[ting] = antall
    return svar

${DATA}
print(ledig_utstyr(utstyr, utlaan))`,

  // 12.10
  laanUt: `${UTE}

${LEDIG}

${LAAN_UT}

${DATA}
laan_ut(utstyr, utlaan, "Eva", "telt", 6)
print(len(utlaan), utlaan[-1])
print(er_ledig(utstyr, utlaan, "telt"))
laan_ut(utstyr, utlaan, "Bo", "telt", 6)`,
  lever: `${KOSTNAD}

${LEVER}

${DATA}
print(lever(utstyr, utlaan, "Omar", "kajakk", 6))
print(utlaan[1])
lever(utstyr, utlaan, "Omar", "kajakk", 7)`,
  nyListe: `def legg_til(utlaan, laan):
    utlaan = utlaan + [laan]

a = [1, 2]
legg_til(a, 3)
print(a)`,
  sammeListe: `def legg_til(utlaan, laan):
    utlaan.append(laan)

a = [1, 2]
legg_til(a, 3)
print(a)`,
  prov11: `def sett_opp_pris(utstyr, prosent):
    for ting in utstyr:
        gammel = utstyr[ting]["pris"]
        utstyr[ting]["pris"] = round(gammel * (1 + prosent / 100))

${DATA}
sett_opp_pris(utstyr, 10)
print(utstyr["telt"])
print(utstyr["primus"]["pris"])`,

  // 12.11
  summer: `${KOSTNAD}

${SUM}

${DATA}
print(sum_per_person(utstyr, utlaan))`,
  beste: `${KOSTNAD}

${SUM}

${BESTE}

${DATA}
print(beste_kunde(utstyr, utlaan))
print(beste_kunde(utstyr, []))`,
  flereBeste: `def alle_beste(summer):
    if len(summer) == 0:
        return []
    mest = max(summer.values())
    svar = []
    for navn in summer:
        if summer[navn] == mest:
            svar.append(navn)
    return svar

print(alle_beste({"Ida": 270, "Omar": 600, "Eva": 600}))
print(alle_beste({}))`,
  deTo: `def topp(summer, n):
    navn = sorted(summer, key=lambda k: (-summer[k], k))
    return navn[:n]

print(topp({"Ida": 270, "Omar": 600, "Eva": 600}, 2))`,
  prov12: `def mest_utlaant(utlaan):
    antall = {}
    for laan in utlaan:
        ting = laan["ting"]
        antall[ting] = antall.get(ting, 0) + 1
    best = None
    for ting in sorted(antall):
        if best is None or antall[ting] > antall[best]:
            best = ting
    return best

${DATA}
print(mest_utlaant(utlaan))
print(mest_utlaant([]))`,

  // 12.12
  lesFil: `${LES}

utlaan = les_utlaan("utlaan.txt")
print(utlaan[0])
print(utlaan[1])`,
  helt: `${KOSTNAD}

${SUM}

${LES}

def skriv_rapport(filnavn, summer):
    with open(filnavn, "w") as f:
        for navn in sorted(summer):
            f.write(f"{navn}: {summer[navn]} kr\\n")

utstyr = {
    "telt": {"antall": 2, "pris": 80},
    "kajakk": {"antall": 1, "pris": 200},
}
utlaan = les_utlaan("utlaan.txt")
skriv_rapport("rapport.txt", sum_per_person(utstyr, utlaan))
with open("rapport.txt") as f:
    print(f.read())`,
  prov13: `def les_utstyr(filnavn):
    utstyr = {}
    with open(filnavn) as f:
        for linje in f:
            ting, antall, pris = linje.strip().split(";")
            utstyr[ting] = {"antall": int(antall), "pris": int(pris)}
    return utstyr

print(les_utstyr("utstyr.txt"))`,

  // 12.13
  antaAtVirker: `def beste_kunde(utstyr, utlaan):
    summer = sum_per_person(utstyr, utlaan)
    best = None
    for navn in sorted(summer):
        if best is None or summer[navn] > summer[best]:
            best = navn
    return best`,
  halvveis: `def beste_kunde(utstyr, utlaan):
    summer = sum_per_person(utstyr, utlaan)
    # finn navnet med størst sum
    # likt: først i alfabetet
    # tom ordbok: None`,
  prov14: `def frie_dager(utlaan, ting, siste_dag):
    svar = []
    for dag in range(1, siste_dag + 1):
        if not er_ute(utlaan, ting, dag):
            svar.append(dag)
    return svar

def er_ute(utlaan, ting, dag):
    for laan in utlaan:
        if laan["ting"] == ting and laan["fra"] <= dag:
            if laan["til"] is None or dag <= laan["til"]:
                return True
    return False

utlaan = [
    {"navn": "Ida", "ting": "kajakk", "fra": 2, "til": 3},
    {"navn": "Omar", "ting": "kajakk", "fra": 6, "til": None},
]
print(frie_dager(utlaan, "kajakk", 7))`,

  // 12.16
  settKall: `${Object.values(FASIT).join("\n\n")}

${SALER}
print(bestill(saler, "A", "Eva", 2))
print(saler["A"])
print(avbestill(saler, "Ida"))
print(saler["B"])
print(plasser_til(saler, "Eva"))`,
};

const UTLAAN_FIL = "Ida;telt;3;5\nOmar;kajakk;4;\nIda;kajakk;1;1\n";

export const FILER: Record<string, Record<string, string>> = {
  lesFil: { "utlaan.txt": UTLAAN_FIL },
  helt: { "utlaan.txt": UTLAAN_FIL },
  prov13: { "utstyr.txt": "telt;2;80\nkajakk;1;200\n" },
  sett: { "sal.txt": "-,Ida,-\nOmar,-,-\n" },
};

export const TESTER = {
  dager: [["dager_over({'man': 12, 'ons': 19}, 14)", "['ons']"], ["dager_over({'man': 14}, 14)", "[]"], ["dager_over({'tir': None}, 14)", "[]"], ["dager_over({}, 14)", "[]"]],
  ledige: [["ledige(saler, 'A')", "4"], ["ledige(saler, 'B')", "1"], ["ledige(saler, 'C')", "0"]],
  plasser_til: [["plasser_til(saler, 'Ida')", "[('A', 0, 1), ('B', 1, 1)]"], ["plasser_til(saler, 'Bo')", "[]"]],
  finn_plass: [["finn_plass(['Omar', None, None], 2)", "1"], ["finn_plass([None, 'Ida', None], 2)", "-1"], ["finn_plass([None], 1)", "0"], ["finn_plass([], 1)", "-1"]],
  bestill: [["bestill(saler, 'A', 'Eva', 2)", "(1, 1)"], ["bestill(saler, 'B', 'Eva', 2)", "ValueError"], ["bestill(saler, 'C', 'Eva', 1)", "ValueError"]],
  avbestill: [["avbestill(saler, 'Liv')", "2"], ["avbestill(saler, 'Bo')", "0"]],
  fullest: [["fullest(saler)", "'B'"], ["fullest({})", "None"], ["fullest({'D': [['Bo']], 'C': [['Bo']]})", "'C'"]],
  tell: [["tell(saler, 'A', lambda p: p is None)", "4"], ["tell(saler, 'B', lambda p: p == 'Liv')", "2"]],
  les_sal: [["len(les_sal('sal.txt'))", "2"], ["les_sal('sal.txt')[0]", "[None, 'Ida', None]"], ["les_sal('mangler.txt')", "[]"]],
} as const;




export const BYGGER_PAA: Partial<Record<keyof typeof FASIT, (keyof typeof FASIT)[]>> = {
  bestill: ["finn_plass"], avbestill: ["plasser_til"], fullest: ["ledige"],
};

export const settKode = (navn: keyof typeof FASIT) => [SALER, ...(BYGGER_PAA[navn] ?? []).map(n => FASIT[n]), FASIT[navn]].join("\n\n");


export const EKSAMEN: Record<string, { vis: string; regn?: string }[]> = {
  data: [
    { vis: "saler['A'][0][1]" }, { vis: "len(saler)" }, { vis: "len(saler['A'][0])" }, { vis: "saler['B'][1][0]" },
    { vis: "saler['A'][2]" }, { vis: "saler['C']" }, { vis: "saler.get('C')" }, { vis: "saler['A'][1][-1] is None" },
  ],
};
