// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { SRC_22D, SRC_23A, SRC_23D, SRC_24D, SRC_25D, SRC_26A } from "./lec1-eksamenskort";
import { MK } from "../forelesning-03/lec3-splitt-og-hersk-farger";

// 2017 desember: oppgavetekst og løsning er lest fra PDF-ene. Lenken til oppgaven mangler, fordi den ikke er i Drive-listen.
const SRC_19A = { oppg: "2019.aug.tdt4120.oppg.no.pdf", losn: "2019.aug.tdt4120.losn.no.pdf" };
const SRC_21D = { oppg: "2021.des.tdt4120.oppg.no.pdf", losn: "2021.des.tdt4120.losn.no.pdf" };
const SRC_17D = { oppg: "2017.des.tdt4120.oppg.no.pdf", losn: "2017.des.tdt4120.losn.no.pdf" };
// 2021 august: oppgavetekst og løsning er lest fra PDF-ene.
const SRC_21A = { oppg: "2021.aug.tdt4120.oppg.no.pdf", losn: "2021.aug.tdt4120.losn.no.pdf" };

// Eksamenskort for forelesning 3 (splitt og hersk). Oppgavetekst er hentet fra eksamensfilene og øving 3 på Google Disk.
// multi: true betyr at flere svar kan være riktige (avkrysningsbokser).
// ovNo: øvingsnummer for øvingskort (practice: true).
export const SRC_O3 = { oppg: "Øving 3, INGInious (arkiv)", oppgUrl: "https://drive.google.com/file/d/1E14SjWeQj8vDYzQggZ-XG2sneqe2SGJN/view", losn: "lf-03 (løsningsforslag til øving 3)" };

// Farger i matematikken i løsningene: samme skjema som masterteoremet i forelesning 3
export const XC_HEX = { ...MK, t3: MK.tot };  // samme farger som figurene (lec3-splitt-og-hersk-farger)
export const xc = (k, s) => "\\textcolor[rgb]{" + [1, 3, 5].map(i => (parseInt(XC_HEX[k].slice(i, i + 2), 16) / 255).toFixed(3)).join(",") + "}{" + s + "}";

export const EXAM_CARDS_PART_2 = [
  {
    id: "e26a-13", lecture: 3, theme: 6, year: 2026, term: "3. august 2026", oppg: 13,
    title: "Masterteoremet: T(n) = 3T(n/2) + n", source: SRC_26A,
    text: ["Løs rekurrensen T(n) = 3T(n/2) + n. Oppgi svaret i $\\Theta$-notasjon.", "Hint i oppgaven: log₂ 3 = 1.5496 …"],
    note: "Rettelse: hintet i eksamensoppgaven er feil, og riktig verdi er log₂ 3 ≈ 1.585. Kortet bruker riktig verdi. Svaralternativene er laget for denne siden, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [{ t: "$\\Theta(n \\lg n)$", ok: false }, { t: "$\\Theta(n^{\\log_2 3})$", ok: true }, { t: "$\\Theta(n^2)$", ok: false }, { t: "$\\Theta(n^3)$", ok: false }],
    vis: { type: "table", head: ["Størrelse", "Verdi", "Forklaring"], rows: [["a", "3", "antall delinstanser"], ["b", "2", "størrelsen deles på 2"], ["log_b a", "log₂ 3 ≈ 1.585", "kritisk eksponent"], ["f(n)", "n", "n = O(n^{1.585−ε}) for ε ≈ 0.58"]], hl: 3 },
    steps: [
      "Steg 1: Finn a, b, f(n), d og k. Standardformen rett over, og rekurrensen fra oppgaven under.",
      {m: "$T(n) = " + xc("a","a") + "\\,T\\!\\left(\\frac{n}{" + xc("b","b") + "}\\right) + " + xc("f","f(n)") + "$"},
      {m: "$T(n) = " + xc("a","3") + "\\,T\\!\\left(\\frac{n}{" + xc("b","2") + "}\\right) + " + xc("f","n") + "$"},
      "Verdiene leses av: $" + xc("a","a") + " = " + xc("a","3") + "$, $" + xc("b","b") + " = " + xc("b","2") + "$, $" + xc("f","f(n)") + " = " + xc("f","n") + "$.",
      {m: "$" + xc("f","f(n)") + " = n^{" + xc("d","d") + "}\\,\\lg^{" + xc("k","k") + "} n = n^{" + xc("d","1") + "}\\,\\lg^{" + xc("k","0") + "} n$, så $" + xc("d","d") + " = " + xc("d","1") + "$ og $" + xc("k","k") + " = " + xc("k","0") + "$."},
      "Steg 2: Regn ut $c = \\log_b a$. Regel: $b^c = a$.",
      {m: "$" + xc("c","c") + " = \\log_{" + xc("b","2") + "} " + xc("a","3") + " = \\frac{\\lg " + xc("a","3") + "}{\\lg " + xc("b","2") + "}$"},
      "Regel: $\\lg 2 = 1$, fordi $2^1 = 2$.",
      {m: "$" + xc("c","c") + " = \\frac{\\lg " + xc("a","3") + "}{1} = \\lg " + xc("a","3") + " \\approx " + xc("c","1{,}585") + "$"},
      "Steg 3: Sammenlign d og c. Tilfelle 1 krever $d < c$.",
      {m: "$" + xc("d","1") + " < " + xc("c","1{,}585") + "$, altså tilfelle 1."},
      "Betingelsen for tilfelle 1: $f(n) = O(n^{c-\\varepsilon})$ med $\\varepsilon > 0$. Velg $\\varepsilon = 0{,}5$.",
      {m: "$" + xc("c","c") + " - " + xc("e","\\varepsilon") + " = " + xc("c","1{,}585") + " - " + xc("e","0{,}5") + " = " + xc("c","1{,}085") + "$"},
      {m: "$" + xc("f","n") + " = O(n^{" + xc("c","1{,}085") + "})$, fordi $n \\le n^{1{,}085}$ for $n \\ge 1$."},
      "Steg 4: Svar for tilfelle 1: $T(n) = \\Theta(n^{c})$.",
      {m: "$T(n) = \\Theta(n^{" + xc("c","\\lg 3") + "}) \\approx \\Theta(n^{" + xc("c","1{,}585") + "})$"}
    ],
    thinking: ["Er f(n) mindre enn den kritiske funksjonen n^{log_b a}? Hvis ja, vinner rekursjonen, og svaret er den kritiske funksjonen."],
    traps: [
      { t: "$\\Theta(n \\lg n)$", why: "Det ligner på T(n) = 2T(n/2) + n. Der er a = 2, så log₂ 2 = 1, og vi får tilfelle 2. Her er a = 3." },
      { t: "$\\Theta(n^2)$", why: "Det er en for stor eksponent. Hintet gir log₂ 3 ≈ 1.585, ikke 2." }
    ],
    answer: "$" + xc("t3", "\\Theta(n^{" + xc("c", "\\log_{" + xc("b", "2") + "} " + xc("a", "3")) + "})") + "$. Tilfelle 1 i masterteoremet, siden $" + xc("f", "f(n)") + " = " + xc("f", "n") + "$ vokser saktere enn $n^{" + xc("c", "c") + "}$."
  },
  {
    id: "e26a-14", lecture: 3, theme: 2, year: 2026, term: "3. august 2026", oppg: 14,
    title: "Rekursjonstre: T(n) = T(n/5) + T(4n/5) + n", source: SRC_26A,
    text: ["Løs rekurrensen T(n) = T(n/5) + T(4n/5) + n.", "Bruk et rekursjonstre og gi en kort, overordnet forklaring på hvordan treet gir både en øvre og nedre grense. Oppgi svaret i $\\Theta$-notasjon.", "Du trenger ikke tegne opp selve treet."],
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$", ok: false }, { t: "$\\Theta(n \\lg n)$", ok: true }, { t: "$\\Theta(n^2)$", ok: false }, { t: "$\\Theta(\\lg n)$", ok: false }],
    steps: [
      "Rekurrens: $T(n) = T(\\frac{n}{5}) + T(\\frac{4n}{5}) + n$. Hvert nivå i treet får to barn, der størrelsene summerer til forelderens størrelse.",
      "Nivå 0: én boks med størrelse $n$. Kostnaden er $n$, fordi vi må slå sammen de to delene.",
      "Nivå 1: to bokser, $\\frac{n}{5}$ og $\\frac{4n}{5}$. Kostnaden for nivået er $\\frac{n}{5} + \\frac{4n}{5} = n$.",
      "Nivå 2: fire bokser, $\\frac{n}{25}$, $\\frac{4n}{25}$, $\\frac{4n}{25}$ og $\\frac{16n}{25}$. Kostnaden er $\\frac{1 + 4 + 4 + 16}{25} n = n$.",
      "Hvert nivå koster altså $n$. Spørsmålet er: hvor mange nivåer er det?",
      "Lengste sti: alltid det største barnet, $\\frac{4}{5}$ av forrige størrelse. Vi stopper når størrelsen er 1: $\\left(\\frac{4}{5}\\right)^k n = 1$, så $k = \\log_{5/4} n$ nivåer. Dette gir en øvre grense: $n \\cdot \\log_{5/4} n = O(n \\lg n)$.",
      "Korteste sti: alltid det minste barnet, $\\frac{1}{5}$ av forrige størrelse. Vi stopper når størrelsen er 1: $\\left(\\frac{1}{5}\\right)^k n = 1$, så $k = \\log_5 n$ nivåer. Dette gir en nedre grense: $n \\cdot \\log_5 n = \\Omega(n \\lg n)$.",
      "Begge grensene er $n \\lg n$ opp til en konstant, fordi $\\log_{5/4} n$ og $\\log_5 n$ bare skiller seg med en konstant faktor. Altså er $T(n) = \\Theta(n \\lg n)$.",
    ],
    thinking: ["Kostnaden per nivå er alltid n, fordi størrelsene i barna summerer til størrelsen i forelderen. Spørsmålet er bare hvor dypt treet er."],
    traps: [
      { t: "$\\Theta(n)$", why: "Det ser ut som om kostnaden i hvert nivå avtar. Men barna deler opp hele input, så hvert nivå koster n." },
      { t: "$\\Theta(n^2)$", why: "Dybden er logaritmisk, ikke lineær. Den største stien krymper med en konstant faktor per nivå." }
    ],
    answer: "[[green:$\\Theta(n \\lg n)$]]. Hvert nivå koster $\\Theta(n)$, og treet har dybde $\\Theta(\\lg n)$."
  },
  {
    id: "e26a-4", lecture: 3, theme: 5, year: 2026, term: "3. august 2026", oppg: 4,
    title: "Quicksort på like elementer", source: SRC_26A,
    text: ["Om du utfører Quicksort (som beskrevet i læreboka) på en tabell der alle n elementer er like, hva blir kjøretiden, i $\\Theta$-notasjon?", "Hjelper det å bruke den randomiserte utgaven, Randomized-Quicksort? Forklar kort."],
    ownOptions: true,
    options: [{ t: "$\\Theta(n \\lg n)$, og randomisering hjelper", ok: false }, { t: "$\\Theta(n^2)$, og randomisering hjelper ikke", ok: true }, { t: "$\\Theta(n)$, og randomisering hjelper ikke", ok: false }, { t: "$\\Theta(n^2)$, og randomisering hjelper", ok: false }],
    code: ["Partition(A, p, r)", "1  x = A[r]", "2  i = p − 1", "3  for j = p to r − 1", "4    if A[j] ≤ x", "5      i = i + 1", "6      exchange A[i] with A[j]", "7  exchange A[i + 1] with A[r]", "8  return i + 1"],
    steps: [
      "Alle elementene er like, så $A[j] \\le x$ er alltid sann. Da øker [[purple:i]] hver gang, og delingen blir [[teal:q = r]].",
      "Den ene delen får $n - 1$ elementer, og den andre er tom. Derfor er $T(n) = T(n - 1) + \\Theta(n)$.",
      "Utrullet: $T(n) = n + (n - 1) + (n - 2) + \\ldots + 1 = \\frac{n(n+1)}{2}$, altså $\\Theta(n^2)$.",
      "Randomisering hjelper ikke: alle pivotene er like, så delingen blir alltid $n - 1$ og $0$.",
    ],
    thinking: ["Når alle elementene er like, er ingen av dem større enn pivoten. Hva skjer med partisjonen?"],
    traps: [
      { t: "Randomisering hjelper", why: "Randomized-Quicksort velger tilfeldig pivot, men da blir partisjonen fortsatt [n−1, 0] fordi alle er like." }
    ],
    answer: "[[green:$\\Theta(n^2)$]]. Randomisering hjelper ikke, siden alle elementene er like og partisjonen alltid blir helt ubalansert."
  },
  {
    id: "e25d-15", lecture: 3, theme: 6, year: 2025, term: "15. desember 2025", oppg: 15,
    title: "Ligningssett: T(n) = 2S(n/2) + (n lg n)²", source: SRC_25D,
    text: ["Hva blir T(n), om du løser følgende rekursive ligningssett?", "T(n) = 2S(n/2) + (n lg n)²", "S(n) = 8T(n/2) + n²", "Oppgi svaret i $\\Theta$-notasjon. Forklar kort.", "Bruk vanlige antagelser for algoritmiske rekurrenser."],
    ownOptions: true,
    options: [{ t: "$\\Theta(n^2 \\lg^2 n)$", ok: false }, { t: "$\\Theta(n^2 \\lg^3 n)$", ok: true }, { t: "$\\Theta(n^3)$", ok: false }, { t: "$\\Theta(n \\lg^3 n)$", ok: false }],
    steps: [
      "Steg 1: Sett inn S(n/2) i ligningen for T(n). Fra $S(n) = 8T(n/2) + n^2$ får vi $S(\\frac{n}{2}) = 8T(\\frac{n}{4}) + \\frac{n^2}{4}$.",
      {m: "$T(n) = 2\\,S(\\frac{n}{2}) + n^2\\lg^2 n = 2\\left(8T(\\frac{n}{4}) + \\frac{n^2}{4}\\right) + n^2\\lg^2 n$"},
      {m: "$T(n) = " + xc("a","16") + "\\,T(\\frac{n}{" + xc("b","4") + "}) + " + xc("f","f(n)") + "$, med $" + xc("f","f(n)") + " = \\frac{n^2}{2} + n^2\\lg^2 n$"},
      "Steg 2: Finn d og k. For $n \\ge 2$ er $\\frac{n^2}{2} \\le n^2\\lg^2 n$, så $" + xc("f","f(n)") + " = \\Theta(n^2\\lg^2 n)$.",
      {m: "$" + xc("f","f(n)") + " = n^{" + xc("d","2") + "}\\lg^{" + xc("k","2") + "} n$, altså $" + xc("d","d") + " = " + xc("d","2") + "$ og $" + xc("k","k") + " = " + xc("k","2") + "$."},
      "Steg 3: Regn ut $c = \\log_b a$. Regel: $b^c = a$.",
      {m: "$" + xc("c","c") + " = \\log_{" + xc("b","4") + "} " + xc("a","16") + "$, fordi $4^{" + xc("c","2") + "} = 16$, så $" + xc("c","c") + " = " + xc("c","2") + "$."},
      "Steg 4: Sammenlign d og c. Her er $d = c$, så tilfelle 2 med $k = 2 \\ge 0$.",
      "Steg 5: Svar: $T(n) = \\Theta(n^{c}\\lg^{k+1} n)$.",
      {m: "$T(n) = \\Theta(n^{" + xc("c","2") + "}\\lg^{" + xc("k","2") + "+1} n) = \\Theta(n^2\\lg^3 n)$"}
    ],
    thinking: ["Sett inn den ene ligningen i den andre først, slik at det bare er én rekurrens igjen. Da kan masterteoremet brukes."],
    traps: [
      { t: "$\\Theta(n^2 \\lg^2 n)$", why: "Det er f(n) selv, ikke T(n). I tilfelle 2 øker lg-potensen med én." }
    ],
    answer: "$" + xc("t3", "\\Theta(n^2 \\lg^3 n)") + "$. Substitusjon gir $T(n) = " + xc("a", "16") + "\\,T(n/" + xc("b", "4") + ") + " + xc("f", "f(n)") + "$, og masterteoremet tilfelle 2 gir lg³-leddet."
  },
  {
    id: "e24d-11", lecture: 3, theme: 6, year: 2024, term: "9. desember 2024", oppg: 11,
    title: "Masterteoremet: T(n) = 2T(n/4) + √(n lg n)", source: SRC_24D,
    text: ["Løs rekurrensen T(n) = 2T(n/4) + √(n lg n). Oppgi svaret i $\\Theta$-notasjon.", "Husk at $\\sqrt{x} = x^{1/2}$ og $\\sqrt{xy} = \\sqrt{x} \\cdot \\sqrt{y}$."],
    ownOptions: true,
    options: [{ t: "$\\Theta(√n \\lg n)$", ok: false }, { t: "$\\Theta(√n \\lg^{3/2} n)$", ok: true }, { t: "$\\Theta(n \\lg n)$", ok: false }, { t: "$\\Theta(√n \\lg^2 n)$", ok: false }],
    steps: [
      "Steg 1: Finn a, b, f(n), d og k. Standardformen rett over, og rekurrensen fra oppgaven under.",
      {m: "$T(n) = " + xc("a","a") + "\\,T\\!\\left(\\frac{n}{" + xc("b","b") + "}\\right) + " + xc("f","f(n)") + "$"},
      {m: "$T(n) = " + xc("a","2") + "\\,T\\!\\left(\\frac{n}{" + xc("b","4") + "}\\right) + " + xc("f","\\sqrt{n\\lg n}") + "$"},
      "Regler: $\\sqrt{xy} = \\sqrt{x}\\sqrt{y}$ og $\\sqrt{x} = x^{1/2}$.",
      {m: "$" + xc("f","f(n)") + " = \\sqrt{n}\\cdot\\sqrt{\\lg n} = n^{" + xc("d","1/2") + "}\\,\\lg^{" + xc("k","1/2") + "} n$, så $" + xc("d","d") + " = " + xc("d","1/2") + "$ og $" + xc("k","k") + " = " + xc("k","1/2") + "$."},
      "Steg 2: Regn ut $c = \\log_b a$. Regel: $b^c = a$, og $4 = 2^2$.",
      {m: "$" + xc("c","c") + " = \\log_{" + xc("b","4") + "} " + xc("a","2") + "$, fordi $(2^2)^{" + xc("c","c") + "} = 2$"},
      {m: "$2^{2" + xc("c","c") + "} = 2^1 \\quad\\Rightarrow\\quad 2" + xc("c","c") + " = 1 \\quad\\Rightarrow\\quad " + xc("c","c") + " = \\frac{1}{2}$"},
      "Steg 3: Sammenlign d og c. Her er $d = c$, så tilfelle 2. Betingelsen: $f(n) = \\Theta(n^{c}\\lg^{k} n)$ med $k \\ge 0$.",
      {m: "$" + xc("d","\\tfrac{1}{2}") + " = " + xc("c","\\tfrac{1}{2}") + "$, og $" + xc("k","\\tfrac{1}{2}") + " \\ge 0$."},
      "Steg 4: Svar: $T(n) = \\Theta(n^{c}\\lg^{k+1} n)$.",
      {m: "$T(n) = \\Theta(n^{" + xc("c","1/2") + "}\\lg^{" + xc("k","1/2") + "+1} n) = \\Theta(n^{1/2}\\lg^{3/2} n) = \\Theta(\\sqrt{n\\lg^3 n})$"}
    ],
    thinking: ["Når f(n) har samme vekst som n^{log_b a}, men med en lg-faktor, er det tilfelle 2. k er eksponenten på lg-faktoren."],
    traps: [
      { t: "$\\Theta(√n \\lg n)$", why: "Man glemmer å legge til 1 i k + 1. Tilfelle 2 gir alltid et ekstra lg-ledd." }
    ],
    answer: "$" + xc("t3", "\\Theta(\\sqrt{n\\lg^3 n})") + "$, det vil si $\\Theta(n^{" + xc("c", "1/2") + "}\\lg^{" + xc("k", "1/2") + "+1} n)$. Tilfelle 2 med $" + xc("k", "k") + " = " + xc("k", "1/2") + "$."
  },
  {
    id: "e23d-3b", lecture: 3, theme: 6, year: 2023, term: "12. desember 2023", oppg: 3,
    title: "Masterteoremet: T(n) = 2T(n/4) + √n lg²n", source: SRC_23D,
    text: ["Løs følgende rekurrens. Oppgi svaret i $\\Theta$-notasjon.", "T(n) = 2T(n/4) + √n lg²n"],
    ownOptions: true,
    options: [{ t: "$\\Theta(\\sqrt{n}\\lg^2 n)$", ok: false }, { t: "$\\Theta(\\sqrt{n}\\lg^3 n)$", ok: true }, { t: "$\\Theta(n\\lg^3 n)$", ok: false }, { t: "$\\Theta(\\sqrt{n}\\lg n)$", ok: false }],
    steps: [
      "Steg 1: Finn a, b, f(n), d og k. Standardformen først, deretter rekurrensen fra oppgaven.",
      {m: "$T(n) = " + xc("a","a") + "\\,T\\!\\left(\\frac{n}{" + xc("b","b") + "}\\right) + " + xc("f","f(n)") + "$"},
      {m: "$T(n) = " + xc("a","2") + "\\,T\\!\\left(\\frac{n}{" + xc("b","4") + "}\\right) + " + xc("f","\\sqrt{n}\\,\\lg^2 n") + "$"},
      {m: "$" + xc("f","f(n)") + " = n^{" + xc("d","1/2") + "}\\,\\lg^{" + xc("k","2") + "} n$, så $" + xc("d","d") + " = " + xc("d","1/2") + "$ og $" + xc("k","k") + " = " + xc("k","2") + "$."},
      "Steg 2: Regn ut $c = \\log_b a$. Regel: $b^c = a$, og $4 = 2^2$.",
      {m: "$" + xc("c","c") + " = \\log_{" + xc("b","4") + "} " + xc("a","2") + "$, fordi $4^{" + xc("c","c") + "} = 2$"},
      {m: "$2^{2" + xc("c","c") + "} = 2^1 \\quad\\Rightarrow\\quad " + xc("c","c") + " = \\frac{1}{2}$"},
      "Steg 3: Sammenlign d og c. Her er d = c, så tilfelle 2. Betingelsen er f(n) = $\\Theta(n^c lg^k n)$ med k ≥ 0.",
      {m: "$" + xc("d","\\tfrac{1}{2}") + " = " + xc("c","\\tfrac{1}{2}") + "$, og $" + xc("k","2") + " \\ge 0$. Tilfelle 2."},
      "Steg 4: Svar: $T(n) = \\Theta(n^c \\lg^{k+1} n)$. Her er $k + 1 = 3$.",
      {m: "$T(n) = \\Theta(n^{" + xc("c","1/2") + "}\\lg^{" + xc("k","2") + "+1} n) = \\Theta(\\sqrt{n}\\,\\lg^3 n)$"}
    ],
    thinking: ["Samme mønster som 2024 desember, men med lg². Da er k = 2, og svaret får lg³."],
    traps: [
      { t: "$\\Theta(\\sqrt{n}\\lg^2 n)$", why: "Du har glemt å legge til 1 i k + 1. Tilfelle 2 gir alltid ett ekstra lg." },
      { t: "$\\Theta(n\\lg^3 n)$", why: "Du har regnet c som 1. Men c = log₄ 2 = 1/2, så f(n) og n^c passer ikke til n." }
    ],
    answer: "$" + xc("t3", "\\Theta(\\sqrt{n}\\lg^3 n)") + "$. Tilfelle 2 med $" + xc("c", "c = \\tfrac{1}{2}") + "$ og $" + xc("k", "k = 2") + "$."
  },
  {
    id: "e22d-7", lecture: 3, theme: 6, year: 2022, term: "19. desember 2022", oppg: 7,
    title: "Masterteoremet: T(n) = 4T(n/2) + n² lg n", source: SRC_22D,
    text: ["Løs rekurrensen T(n) = 4T(n/2) + n² lg n. Uttrykk svaret med $\\Theta$-notasjon."],
    ownOptions: true,
    options: [{ t: "$\\Theta(n^2\\lg n)$", ok: false }, { t: "$\\Theta(n^2\\lg^2 n)$", ok: true }, { t: "$\\Theta(n^2\\lg^3 n)$", ok: false }, { t: "$\\Theta(n^3)$", ok: false }],
    steps: [
      "Steg 1: Finn a, b, f(n), d og k.",
      {m: "$T(n) = " + xc("a","4") + "\\,T\\!\\left(\\frac{n}{" + xc("b","2") + "}\\right) + " + xc("f","n^2\\lg n") + "$, så $" + xc("a","a") + " = 4$, $" + xc("b","b") + " = 2$, og $" + xc("d","d") + " = 2$, $" + xc("k","k") + " = 1$."},
      "Steg 2: Regn ut $c = \\log_b a$. Regel: $b^c = a$, og $2^2 = 4$.",
      {m: "$" + xc("c","c") + " = \\log_{2} 4 = 2$, fordi $2^{" + xc("c","c") + "} = 4$"},
      "Steg 3: Sammenlign d og c. Her er d = c = 2, så tilfelle 2 med k = 1 ≥ 0.",
      "Steg 4: Svar: $T(n) = \\Theta(n^c \\lg^{k+1} n) = \\Theta(n^2 \\lg^2 n)$.",
      {m: "$T(n) = \\Theta(n^{" + xc("c","2") + "}\\lg^{" + xc("k","1") + "+1} n) = \\Theta(n^2\\lg^2 n)$"}
    ],
    thinking: ["Her er d = c. Da er tilfelle 2, og lg-faktoren øker med én."],
    traps: [
      { t: "$\\Theta(n^2\\lg n)$", why: "Du har glemt å legge til 1 i k + 1." },
      { t: "$\\Theta(n^3)$", why: "Du har brukt a = 4 som eksponent i stedet for c = log₂ 4 = 2." }
    ],
    answer: "$" + xc("t3", "\\Theta(n^2\\lg^2 n)") + "$. Tilfelle 2 med $" + xc("c", "c = 2") + "$ og $" + xc("k", "k = 1") + "$."
  },
  {
    id: "e17d-c", lecture: 3, theme: 6, year: 2017, term: "4. desember 2017", oppg: 2,
    title: "Masterteoremet: T(n) = T(n/3) + lg n", source: SRC_17D,
    text: ["Løs rekurrensen T(n) = T(n/3) + lg n. Skriv svaret med $\\Theta$-notasjon."],
    ownOptions: true,
    options: [{ t: "$\\Theta(\\lg n)$", ok: false }, { t: "$\\Theta(\\lg^2 n)$", ok: true }, { t: "$\\Theta(n)$", ok: false }, { t: "$\\Theta(1)$", ok: false }],
    steps: [
      "Steg 1: Finn a, b, f(n), d og k. Her er a = 1 og b = 3.",
      {m: "$f(n) = \\lg n = n^{" + xc("d","0") + "}\\,\\lg^{" + xc("k","1") + "} n$, så $" + xc("d","d") + " = 0$ og $" + xc("k","k") + " = 1$."},
      "Steg 2: Regn ut $c = \\log_b a$. Regel: $b^c = a$, og $3^0 = 1$.",
      {m: "$" + xc("c","c") + " = \\log_{3} 1 = 0$"},
      "Steg 3: Sammenlign d og c. Her er d = c = 0, så tilfelle 2 med k = 1 ≥ 0.",
      "Steg 4: Svar: $T(n) = \\Theta(n^c \\lg^{k+1} n) = \\Theta(n^0 \\lg^2 n)$.",
      {m: "$T(n) = \\Theta(n^{" + xc("c","0") + "}\\lg^{" + xc("k","1") + "+1} n) = \\Theta(\\lg^2 n)$"}
    ],
    thinking: ["Når c = 0, er n^c = 1. Da er det bare lg-faktoren som gir svaret."],
    traps: [
      { t: "$\\Theta(\\lg n)$", why: "Du har glemt å legge til 1 i k + 1. Tilfelle 2 gir alltid ett ekstra lg." },
      { t: "$\\Theta(n)$", why: "Du har tatt n^c som n. Men c = 0 gir n^0 = 1." }
    ],
    answer: "$" + xc("t3", "\\Theta(\\lg^2 n)") + "$. Tilfelle 2 med $" + xc("c", "c = 0") + "$ og $" + xc("k", "k = 1") + "$."
  },
  {
    id: "e21a-6", lecture: 3, theme: 2, year: 2021, term: "10. august 2021", oppg: 6,
    title: "Iterasjonsmetoden: T(n) = T(n−1) + n − ½", source: SRC_21A,
    text: ["Løs rekurrensen eksakt med iterasjonsmetoden. Oppgi svaret uten asymptotisk notasjon.", "T(n) = T(n − 1) + n − ½,  (n ≥ 1),   T(0) = 0"],
    ownOptions: true,
    options: [{ t: "$\\frac{n^2}{2}$", ok: true }, { t: "$n^2$", ok: false }, { t: "$\\frac{n^2}{2} + n$", ok: false }, { t: "$\\frac{n(n-1)}{2}$", ok: false }],
    steps: [
      "Steg 1: Ekspander ett og ett ledd. Hver gang flytter vi n én plass ned.",
      {m: "$T(n) = T(n-1) + n - \\tfrac{1}{2}$"},
      {m: "$= T(n-2) + n + (n-1) - \\tfrac{2}{2}$"},
      {m: "$= T(n-3) + n + (n-1) + (n-2) - \\tfrac{3}{2}$"},
      "Steg 2: Etter i ekspansjoner er mønsteret: $T(n) = T(n-i) + (n + (n-1) + \\ldots + (n-i+1)) - \\tfrac{i}{2}$.",
      "Steg 3: Sett $i = n$. Da er $T(n-n) = T(0) = 0$, og summen blir $1 + 2 + \\ldots + n = \\frac{n(n+1)}{2}$.",
      {m: "$T(n) = \\frac{n(n+1)}{2} - \\frac{n}{2} = \\frac{n^2 + n - n}{2} = \\frac{n^2}{2}$"}
    ],
    thinking: ["Skriv ut de tre første ekspansjonene, og se hvilket ledd som kommer til. Summen er en Gauss-sum, og −½-leddene summerer til −i/2."],
    traps: [
      { t: "$n^2$", why: "Du har glemt halvparten i Gauss-summen. $1 + 2 + \\ldots + n = \\frac{n(n+1)}{2}$, ikke $n(n+1)$." },
      { t: "$\\frac{n^2}{2} + n$", why: "Du har ikke trukket fra $-\\frac{n}{2}$ fra −½-leddene. Med $i = n$ blir de til $-\\frac{n}{2}$." }
    ],
    answer: "$T(n) = [[green:$\\frac{n^2}{2}$]]$. Summen $1 + \\ldots + n$ gir $\\frac{n(n+1)}{2}$, og −½-leddene gir $-\\frac{n}{2}$."
  },
  {
    id: "e24d-16", lecture: 3, theme: 5, year: 2024, term: "9. desember 2024", oppg: 16,
    title: "Rekkefølge på sorteringsalgoritmer", source: SRC_24D,
    text: ["Tabellen A = ⟨a₁, …, aₙ⟩ inneholder nøklene fra et komplett binært søketre uten duplikater, hentet ut nivå for nivå fra bunnen.", "Du skal sortere A ved å utføre alle følgende kall i en eller annen rekkefølge: Insertion-Sort(A, n), Merge-Sort(A, 1, n), Quicksort(A, 1, n), Reverse(A).", "Målet er at hver prosedyre individuelt skal få lavest mulig asymptotisk kjøretid. Quicksort velger siste element som pivot. Reverse reverserer tabellen i lineær tid.", "Hvilke rekkefølger er riktige? Flere kan være riktige."],
    note: "Alternativene er laget for denne siden. Kortet er et flervalg med avkrysning, der flere svar kan være riktige.",
    multi: true,
    options: [
      { t: "Quicksort, Insertion-Sort, Reverse, Merge-Sort", ok: true },
      { t: "Quicksort, Reverse, Merge-Sort, Insertion-Sort", ok: true },
      { t: "Insertion-Sort, Merge-Sort, Quicksort, Reverse", ok: false },
      { t: "Reverse, Quicksort, Merge-Sort, Insertion-Sort", ok: false }
    ],
    steps: [
      "Quicksort først: etter løsningsforslaget deler hver pivot tabellen i to like deler, så kjøretiden er [[teal:$\\Theta(n \\lg n)$]].",
      "Insertion-Sort etter Quicksort: tabellen er allerede sortert, så det går i [[green:$\\Theta(n)$]].",
      "Reverse er lineær, og Merge-Sort sorterer i [[teal:$\\Theta(n \\lg n)$]] uansett input.",
      "[[red:Insertion-Sort først]] gir $\\Theta(n^2)$, fordi tabellen er usortert. [[red:Reverse først]] gjør at Quicksort får $\\Theta(n^2)$."
    ],
    thinking: ["Hvilken prosedyre får dårlig kjøretid av hvilken rekkefølge? Quicksort og Insertion-Sort lider av sortert eller omvendt input."],
    traps: [
      { t: "Insertion-Sort først", why: "Insertion-Sort på en usortert tabell er $\\Theta(n^2)$. Den skal kjøres etter at tabellen er nesten sortert." },
      { t: "Reverse først", why: "Da blir Quicksort kjørt på en omvendt sortert tabell, og den får $\\Theta(n^2)$." }
    ],
    answer: "[[green:Quicksort, Insertion-Sort, Reverse, Merge-Sort]] og [[green:Quicksort, Reverse, Merge-Sort, Insertion-Sort]] er begge riktige."
  },
  {
    id: "o3-4", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 4, year: 2026, term: "øving 3", support: false,
    title: "Partition: hva er garantert?", source: SRC_O3,
    text: ["Hvilke av utsagnene er sant om å kjøre PARTITION(A,1,n) der n er lengden til A?", "Etter vi har kjørt PARTITION, er vi garantert at A[1] ⩽ A[n].", "A vil være sortert etter å ha kjørt PARTITION uansett hvordan A ser ut før vi kjører metoden.", "Hvis A er sortert før vi kaller PARTITION, vil kjøretiden til funksjonskallet være Θ(n²).", "A vil forbli uforandret dersom A[n] er ekte større enn alle de andre elementene i A før vi kjører PARTITION."],
    note: "Flere utsagn kan være sanne. Velg alle du mener er sanne, og trykk Sjekk svar.",
    multi: true,
    options: [
      { t: "Etter vi har kjørt PARTITION, er vi garantert at A[1] ⩽ A[n].", ok: true },
      { t: "A vil være sortert etter å ha kjørt PARTITION uansett hvordan A ser ut før vi kjører metoden.", ok: false },
      { t: "Hvis A er sortert før vi kaller PARTITION, vil kjøretiden til funksjonskallet være Θ(n²).", ok: false },
      { t: "A vil forbli uforandret dersom A[n] er ekte større enn alle de andre elementene i A før vi kjører PARTITION.", ok: true }
    ],
    steps: [
      "Partition deler tabellen i tre deler: mindre enn pivot, pivot, og større enn pivot.",
      "[[green:$A[1] \\le A[n]$]] er sant: $A[1]$ ligger i første del, og $A[n]$ i siste del.",
      "[[red:A er ikke sortert]]: Partition deler bare i to deler, og sorterer ikke innad.",
      "[[red:Partition er lineær]]: løkken går gjennom hvert element én gang, uansett input.",
      "[[green:A[n] er størst]]: alle andre er mindre enn pivot, så hvert $A[j] \\le x$ gir et bytte med seg selv. Det avsluttende byttet bytter pivot med seg selv. Ingenting endres.",
    ],
    thinking: ["Partition flytter ikke noe unødvendig. Hva er pivot, og hvor havner den?"],
    traps: [
      { t: "Hvis A er sortert, $\\Theta(n^2)$", why: "Det gjelder for Quicksort som helhet, ikke Partition. Partition er lineær i n." }
    ],
    answer: "[[green:Riktige: første og fjerde utsagn.]] Partition er lineær, og den sorterer ikke tabellen."
  },
  {
    id: "o3-21", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 21, year: 2026, term: "øving 3", support: false,
    title: "Rekurrens med ulikhet: T(n) ≥ 7T(n/4) + $\\Theta(n \\lg n)$", source: SRC_O3,
    text: ["La T(n) være en algoritmisk rekurrens, slik at T(n) ⩾ 7 ⋅ T(n/4) + $\\Theta(n \\lg n)$. Hva stemmer om T(n)?"],
    note: "Flere svar kan være riktige. Med ulikhet gir masterteoremet bare en nedre grense.",
    multi: true,
    options: [
      { t: "T(n) = $\\Omega(n^{\\log_4 7})$", ok: true },
      { t: "T(n) = $\\mathcal{O}(n^{\\log_4 7})$", ok: false },
      { t: "T(n) = $\\Theta(n^{\\log_4 7})$", ok: false },
      { t: "T(n) = $\\Omega(n \\lg n)$", ok: true },
      { t: "T(n) = $\\mathcal{O}(n \\lg n)$", ok: false },
      { t: "T(n) = $\\Theta(n \\lg n)$", ok: false }
    ],
    steps: [
      "Steg 1: Ulikheten $T(n) \\ge 7T(n/4) + \\Theta(n\\lg n)$ gir en nedre grense. Vi bruker likheten $S(n) = 7S(n/4) + n\\lg n$, og $T(n) \\ge S(n)$ gir $T(n) = \\Omega(S(n))$.",
      {m: "$" + xc("a","a") + " = " + xc("a","7") + "$, $" + xc("b","b") + " = " + xc("b","4") + "$, $" + xc("f","f(n)") + " = n\\lg n = n^{" + xc("d","1") + "}\\lg^{" + xc("k","1") + "} n$"},
      "Steg 2: Regn ut $c = \\log_b a$. Regel: $\\lg 4 = 2$, fordi $2^2 = 4$.",
      {m: "$" + xc("c","c") + " = \\log_{" + xc("b","4") + "} " + xc("a","7") + " = \\frac{\\lg " + xc("a","7") + "}{\\lg " + xc("b","4") + "} = \\frac{\\lg 7}{2} \\approx " + xc("c","1{,}404") + "$"},
      "Steg 3: Sammenlign d og c. Her er $d = 1 < c \\approx 1{,}404$, så tilfelle 1.",
      "Betingelsen: $f(n) = O(n^{c-\\varepsilon})$. Velg $\\varepsilon = 0{,}2$. Da er $c - \\varepsilon \\approx 1{,}204 > 1$, og $n\\lg n = O(n^{1{,}204})$.",
      "Steg 4: Svar for tilfelle 1 for $S(n)$: $S(n) = \\Theta(n^{c})$. Derfor er $T(n) = \\Omega(n^{c})$.",
      {m: "$T(n) = \\Omega(n^{" + xc("c","\\log_4 7") + "})$, og siden $n^{" + xc("c","\\log_4 7") + "} \\ge n\\lg n$ for store $n$, også $T(n) = \\Omega(n\\lg n)$"}
    ],
    thinking: ["Med ≥ kan vi bare konkludere med en nedre grense. Løs likheten først, og se hva den gir som nedre grense."],
    traps: [
      { t: "$\\Theta(n^{\\log_4 7})$", why: "Det er bare en nedre grense, fordi ulikheten ikke gir en øvre grense." }
    ],
    answer: "$" + xc("t3", "\\Omega(n^{" + xc("c", "\\log_4 7") + "})") + "$ og $" + xc("t3", "\\Omega(n \\lg n)") + "$ er riktige. Med ulikhet gir bare Ω en gyldig konklusjon."
  },
  {
    id: "o3-22", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 22, year: 2026, term: "øving 3", support: false,
    title: "To ulikheter: T ≤ 3T(n/4) og T ≥ 2T(n/3)", source: SRC_O3,
    text: ["La T(n) være en algoritmisk rekurrens, slik at T(n) ⩽ 3 ⋅ T(n/4) + $\\Theta(n \\lg n)$ og T(n) ⩾ 2 ⋅ T(n/3) + O(n). Hva stemmer om T(n)?"],
    note: "Flere svar kan være riktige. Den første ulikheten gir en øvre grense, og den andre en nedre grense.",
    multi: true,
    options: [
      { t: "T(n) = $\\Theta(n \\lg n)$", ok: false },
      { t: "T(n) = $\\Omega(n^{\\log_3 2})$", ok: true },
      { t: "T(n) = $\\mathcal{O}(n \\lg n)$", ok: true },
      { t: "T(n) = $\\Theta(n^{\\log_3 2})$", ok: false },
      { t: "T(n) = $\\mathcal{O}(n^{\\log_3 2})$", ok: false },
      { t: "T(n) = $\\Omega(n \\lg n)$", ok: false }
    ],
    steps: [
      "Steg 1: Øvre grense, $T(n) \\le 3T(n/4) + \\Theta(n\\lg n)$. Finn a, b, f(n), d og k.",
      {m: "$" + xc("a","a") + " = " + xc("a","3") + "$, $" + xc("b","b") + " = " + xc("b","4") + "$, $" + xc("f","f(n)") + " = n\\lg n = n^{" + xc("d","1") + "}\\lg^{" + xc("k","1") + "} n$"},
      "Steg 2: Regn ut $c = \\log_b a$. Regel: $\\lg 4 = 2$.",
      {m: "$" + xc("c","c") + " = \\log_{" + xc("b","4") + "} " + xc("a","3") + " = \\frac{\\lg 3}{2} \\approx " + xc("c","0{,}792") + "$"},
      "Steg 3: Sammenlign d og c. Her er $d = 1 > c \\approx 0{,}792$, så tilfelle 3. Velg $\\varepsilon = 0{,}1$: $c + \\varepsilon \\approx 0{,}892 \\le 1 = d$, så $f(n) = \\Omega(n^{c+\\varepsilon})$.",
      "Steg 4: Regularitet. $" + xc("a","3") + "\\,f(n/4) = 3\\cdot\\tfrac{n}{4}\\lg\\tfrac{n}{4} = \\tfrac{3}{4}\\,n(\\lg n - 2) \\le " + xc("g","\\tfrac{3}{4}") + "\\,n\\lg n$, med " + xc("g","\\gamma") + " = " + xc("g","3/4") + " < 1.",
      "Steg 5: Svar for øvre grense: $T(n) = O(n\\lg n)$, fordi $\\le$ gir bare en øvre grense.",
      "Nedre grense, $T(n) \\ge 2T(n/3) + O(n)$. Vi bruker $f(n) = 0$ som nedre grense: $T(n) \\ge 2T(n/3)$.",
      {m: "$" + xc("a","2") + ",\\; " + xc("b","3") + ",\\; " + xc("c","c") + " = \\log_{" + xc("b","3") + "} " + xc("a","2") + " = \\frac{\\lg 2}{\\lg 3} \\approx " + xc("c","0{,}631") + "$"},
      "Med $f = 0 = O(n^{c-\\varepsilon})$ er tilfelle 1, så $S(n) = \\Theta(n^{c})$ og $T(n) = \\Omega(n^{c})$.",
      {m: "$T(n) = \\Omega(n^{" + xc("c","\\log_3 2") + "})$"}
    ],
    thinking: ["Behandle de to ulikhetene hver for seg. Den øvre gir en O-grense, den nedre gir en Ω-grense."],
    traps: [
      { t: "$\\Theta(n^{\\log_3 2})$", why: "Vi har en øvre og en nedre grense fra ulikheter som ikke treffer samme funksjon. Da kan vi ikke si Θ." }
    ],
    answer: "$" + xc("t3", "\\Omega(n^{" + xc("c", "\\log_3 2") + "})") + "$ og $" + xc("t3", "\\mathcal{O}(n \\lg n)") + "$ er riktige, ettersom de to ulikhetene gir hver sin grense."
  },
  {
    id: "o3-12", lecture: 3, theme: 7, practice: true, ovNo: "3", oppg: 12, year: 2026, term: "øving 3", support: false,
    title: "Masterteoremet: T(n) = 32T(n/4) + 3n³ + 7n", source: SRC_O3,
    text: ["La T(n) = 32 · T(n/4) + 3n³ + 7n være en algoritmisk rekurrens. Hvilket tilfelle tilhører rekurrensen når du benytter masterteoremet?"],
    ownOptions: true,
    options: [{ t: "Tilfelle 1", ok: false }, { t: "Tilfelle 2", ok: false }, { t: "Tilfelle 3", ok: true }, { t: "Ingen av dem", ok: false }],
    steps: [
      "Steg 1: Finn a, b, f(n), d og k. Standardformen rett over, og rekurrensen fra oppgaven under.",
      {m: "$T(n) = " + xc("a","a") + "\\,T\\!\\left(\\frac{n}{" + xc("b","b") + "}\\right) + " + xc("f","f(n)") + "$"},
      {m: "$T(n) = " + xc("a","32") + "\\,T\\!\\left(\\frac{n}{" + xc("b","4") + "}\\right) + " + xc("f","3n^3 + 7n") + "$"},
      "Lavere ledd teller ikke: for $n \\ge 1$ er $3n^3 \\le 3n^3 + 7n \\le 10n^3$, så $" + xc("f","f(n)") + " = \\Theta(n^3)$.",
      {m: "$" + xc("f","f(n)") + " = \\Theta(n^{" + xc("d","3") + "})$, altså $" + xc("d","d") + " = " + xc("d","3") + "$ og $" + xc("k","k") + " = " + xc("k","0") + "$."},
      "Steg 2: Regn ut $c = \\log_b a$. Regel: $(2^2)^x = 2^{2x}$.",
      {m: "$" + xc("c","c") + " = \\log_{" + xc("b","4") + "} " + xc("a","32") + "$, der $4^{" + xc("c","c") + "} = " + xc("a","32") + "$"},
      {m: "$(2^2)^{" + xc("c","c") + "} = 2^{2" + xc("c","c") + "} = 2^5 \\quad\\Rightarrow\\quad 2" + xc("c","c") + " = 5 \\quad\\Rightarrow\\quad " + xc("c","c") + " = \\frac{5}{2}$"},
      "Steg 3: Sammenlign d og c. Her er $d > c$, så tilfelle 3. Betingelsen: $f(n) = \\Omega(n^{c+\\varepsilon})$ med $\\varepsilon > 0$. Velg $\\varepsilon = 0{,}5$.",
      {m: "$" + xc("c","c") + " + " + xc("e","\\varepsilon") + " = " + xc("c","\\tfrac{5}{2}") + " + " + xc("e","0{,}5") + " = " + xc("d","3") + "$, og $3n^3 + 7n \\ge 3n^3$, så $f(n) = \\Omega(n^{3})$."},
      "Steg 4: Regulariteten. Generell betingelse: $" + xc("a","a") + "\\," + xc("f","f") + "(n/" + xc("b","b") + ") \\le " + xc("g","\\gamma") + "\\," + xc("f","f(n)") + "$ for store $n$, med $" + xc("g","\\gamma") + " < 1$.",
      {m: "$" + xc("a","32") + "\\,f(n/4) = " + xc("a","32") + "\\left(3\\left(\\tfrac{n}{4}\\right)^3 + 7\\cdot\\tfrac{n}{4}\\right) = 1{,}5n^3 + 56n$"},
      {m: "$" + "\\text{Velg } " + xc("g","\\gamma") + " = 0{,}6:\\quad " + xc("g","0{,}6") + "(3n^3 + 7n) = 1{,}8n^3 + 4{,}2n$"},
      {m: "$1{,}8n^3 + 4{,}2n - (1{,}5n^3 + 56n) = 0{,}3n^3 - 51{,}8n \\ge 0 \\quad\\Leftrightarrow\\quad n \\ge 14$"},
      "Regulariteten holder med $" + xc("g","\\gamma") + " = 0{,}6 < 1$ for $n \\ge 14$.",
      "Steg 5: Svar for tilfelle 3: $T(n) = \\Theta(f(n))$.",
      {m: "$T(n) = \\Theta(3n^3 + 7n) = \\Theta(n^3)$"}
    ],
    thinking: ["Sammenlign f(n) med n^{log_b a}. Hvis f vokser raskere, er det tilfelle 3, forutsatt regularitet."],
    traps: [
      { t: "Tilfelle 2", why: "Tilfelle 2 krever at f(n) og den kritiske funksjonen vokser likt, med en lg-faktor. Her vokser n³ mye raskere enn n^2.5." }
    ],
    answer: "Tilfelle 3, fordi $" + xc("f", "f(n)") + " = \\Theta(n^3)$ vokser raskere enn $n^{" + xc("c", "c") + "}$, der $" + xc("c", "c") + " = \\log_{" + xc("b", "4") + "} " + xc("a", "32") + " = " + xc("c", "5/2") + "$."
  },
  {
    id: "e23a-12", lecture: 3, theme: 2, year: 2023, term: "august 2023", oppg: 12,
    title: "Rekursjonstre der masterteoremet ikke gjelder", source: SRC_23A,
    text: ["Løs følgende rekurrens:", "T(n) = 2T(n/2) + n / lg n", "Oppgi svaret med asymptotisk notasjon."],
    note: "Merknad: oppgaven var ment for masterteoremet, men faller utenfor den varianten som brukes i pensum. Oppgaven ble tatt ut av sensur der det var til fordel for kandidaten. Løsningen under bruker rekursjonstreet.",
    ownOptions: true,
    options: [{ t: "$\\Theta(n)$", ok: false }, { t: "$\\Theta(n\\lg n)$", ok: false }, { t: "$\\Theta(n\\lg\\lg n)$", ok: true }, { t: "$\\Theta(n^2)$", ok: false }],
    steps: [
      "Steg 1: Sjekk masterteoremet. Her er $a = 2$, $b = 2$ og $c = \\log_2 2 = 1$. Vi sammenligner $f(n) = \\frac{n}{\\lg n}$ med $n^{c} = n$. Faktoren $\\frac{1}{\\lg n}$ gjør $f(n)$ mindre, men ikke med en potens av $n$. Derfor bruker vi rekursjonstreet.",
      "Steg 2: Tegn treet for $n = 16$. Nivå 0: 1 kall, størrelse 16, kostnad $\\frac{16}{\\lg 16} = 4$.",
      "Nivå 1: 2 kall, størrelse 8, kostnad $\\frac{8}{\\lg 8} = \\frac{8}{3}$ hver. Sum $\\frac{16}{3}$.",
      "Nivå 2: 4 kall, størrelse 4, kostnad $\\frac{4}{\\lg 4} = 2$ hver. Sum 8.",
      "Nivå 3: 8 kall, størrelse 2, kostnad $\\frac{2}{\\lg 2} = 2$ hver. Sum 16. Størrelse 2 er grunntilfellet, så vi stopper her.",
      "Steg 3: Generell formel. Nivå $i$ har $2^i$ kall, størrelse $\\frac{n}{2^i}$ og kostnad $2^i \\cdot \\frac{n/2^i}{\\lg(n/2^i)} = \\frac{n}{\\lg n - i}$.",
      "Steg 4: Summer over nivåene: $T(n) = n\\left(\\frac{1}{\\lg n} + \\frac{1}{\\lg n - 1} + \\ldots + \\frac{1}{2} + 1\\right)$. Summen er et harmonisk tall, $H_{\\lg n}$, og $H_k = \\Theta(\\lg k)$. Derfor er $T(n) = \\Theta(n\\lg\\lg n)$.",
      "Kontroll med $n = 16$: $4 + \\frac{16}{3} + 8 + 16 \\approx 33{,}3$, og $16 \\cdot H_4 = 16 \\cdot \\frac{25}{12} \\approx 33{,}3$."
    ],
    thinking: ["Hva er kostnaden per nivå, og hvor mange nivåer er det?"],
    traps: [
      { t: "$\\Theta(n)$", why: "Det er tilfelle 2 med $k = -1$. Tilfelle 2 krever $k \\ge 0$, og her er $f(n) = \\frac{n}{\\lg n}$ mindre enn $n\\lg^{0} n$." }
    ],
    answer: "[[green:$\\Theta(n\\lg\\lg n)$]]. Kostnaden per nivå er $\\frac{n}{\\lg n - i}$, og summen av $\\frac{1}{j}$ opp til $\\lg n$ gir $\\lg\\lg n$."
  },
  {
    id: "e21d-7", lecture: 3, theme: 2, year: 2021, term: "desember 2021", oppg: 7,
    title: "Iterasjon med teleskopsum: $T(n) = T(n-1) + \\lg\\frac{n}{n-1}$", source: SRC_21D,
    text: ["Løs følgende rekurrens eksakt, med iterasjonsmetoden:", "T(1) = 0", "T(n) = T(n−1) + lg n/(n−1)   (n > 1)", "Oppgi svaret uten bruk av asymptotisk notasjon. Vis fremgangsmåten, og verifiser løsningen med induksjon."],
    note: "Rettelse/tolkning: oppgaven skriver $\\lg n/(n-1)$. Fasiten tolker det som $\\lg\\frac{n}{n-1} = \\lg n - \\lg(n-1)$. Bare den tolkningen gir en teleskopsum, så den brukes her. Teksten over er den originale.",
    ownOptions: true,
    options: [{ t: "$T(n) = \\lg n$", ok: true }, { t: "$T(n) = n\\lg n$", ok: false }, { t: "$T(n) = n - 1$", ok: false }, { t: "$T(n) = \\lg^2 n$", ok: false }],
    steps: [
      "Steg 1: Skriv om leddet. $\\lg\\frac{n}{n-1} = \\lg n - \\lg(n-1)$, så $T(n) = T(n-1) + \\lg n - \\lg(n-1)$.",
      "Steg 2: Ekspander ett steg til. $T(n-1) = T(n-2) + \\lg(n-1) - \\lg(n-2)$, og da forsvinner $\\lg(n-1)$: $T(n) = T(n-2) + \\lg n - \\lg(n-2)$.",
      "Steg 3: Etter $i$ ekspansjoner: $T(n) = T(n-i) + \\lg n - \\lg(n-i)$.",
      "Steg 4: Stopp når $n - i = 1$, altså $i = n - 1$. Da er $T(1) = 0$ og $\\lg 1 = 0$, så $T(n) = \\lg n$.",
      "Steg 5: Induksjon. Grunntilfelle: $T(1) = 0 = \\lg 1$. Induksjonssteg: anta $T(n-1) = \\lg(n-1)$. Da er $T(n) = \\lg(n-1) + \\lg\\frac{n}{n-1} = \\lg n$."
    ],
    thinking: ["Skriv $\\lg\\frac{n}{n-1}$ som en forskjell. Hva forsvinner når du ekspanderer?"],
    traps: [
      { t: "$n\\lg n$", why: "Den summerer leddene uten å se at de forkorter seg mot hverandre. Teleskopsummen gir bare første og siste ledd." }
    ],
    answer: "[[green:$T(n) = \\lg n$]]. Teleskopsummen gir $\\lg n - \\lg 1 = \\lg n$."
  },
  {
    id: "e19a-5", lecture: 3, theme: 3, year: 2019, term: "august 2019", oppg: 5,
    title: "Kort beskrivelse av binærsøk (Bisect)", source: SRC_19A,
    text: ["Gi en svært kort beskrivelse av hvordan binærsøk (Bisect) fungerer. Hva er kjøretiden?", "Du trenger ikke bruke kode eller pseudokode. En kort tekstlig forklaring er nok."],
    note: "Velg kjøretiden. Forklaringen skal være kort og tekstlig.",
    ownOptions: true,
    options: [{ t: "$\\Theta(1)$", ok: false }, { t: "$\\Theta(\\lg n)$", ok: true }, { t: "$\\Theta(n)$", ok: false }, { t: "$\\Theta(n\\lg n)$", ok: false }],
    steps: [
      "Steg 1: Sjekk om $v$ er lik midterste element $A[q]$, der $q = \\lfloor\\frac{p+r}{2}\\rfloor$. Er den det, er vi ferdige.",
      "Steg 2: Er $v$ mindre, søk i venstre halvdel. Er $v$ større, søk i høyre halvdel. Tabellen er sortert, så den andre halvdelen kan kastes.",
      "Steg 3: Hver sammenligning halverer området. Etter $k$ runder er det igjen $\\frac{n}{2^k}$ tall.",
      "Steg 4: Området har ett tall etter $k = \\lg n$ runder. Verste tilfelle er $\\Theta(\\lg n)$. Beste tilfelle er $\\Theta(1)$, når $v$ står midt i tabellen."
    ],
    thinking: ["Hvor mange ganger kan du halvere n før du har igjen ett tall?"],
    traps: [
      { t: "$\\Theta(n)$", why: "Det er lineært søk, der vi sjekker ett tall om gangen. Binærsøk sjekker ett tall per runde, og kaster halvparten av tabellen." }
    ],
    answer: "[[green:$\\Theta(\\lg n)$]] i verste tilfelle. Hver sammenligning halverer området."
  },
];

