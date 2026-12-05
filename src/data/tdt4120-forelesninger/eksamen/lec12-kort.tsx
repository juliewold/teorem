// @ts-nocheck
// Eksamenskort og øvingskort for forelesning 12 (maksimal flyt). Kortene er kontrollert mot løsningsforslagene (losn)
// og lf-12. Eldre kort fra forelesning 12 ligger fortsatt i ekstra-eksamenskort.tsx og lec11-13-eksamenskort.tsx.
// Figurene er gjenskapt med samme noder og tall som i oppgaven (se forelesning-12/lec12-oppgavefigurer.tsx).
import { FigOving6, FigOving12, FigOving13, FigEksamen2016, FigEksamen2017, FigEksamen2021, FigEksamen2024, FigKOrient, FigOving20 } from "../forelesning-12/lec12-oppgavefigurer";

const SRC_19A = { oppg: "2019.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.aug.tdt4120.losn.no.pdf" };
const SRC_19N = { oppg: "2019.nov.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.nov.tdt4120.losn.no.pdf" };
const SRC_17D = { oppg: "2017.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.des.tdt4120.losn.no.pdf" };
const SRC_20N = { oppg: "2020.nov.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2020.nov.tdt4120.losn.no.pdf" };
const SRC_O12 = { oppg: "Øving 12, INGInious (arkiv)", oppgUrl: "https://algdat.idi.ntnu.no/inginious/course/TDT4120-2026/12", losn: "lf-12 (løsningsforslag til øving 12)" };

// Nye eksamenskort fra eksamen 2019 aug., 2019 nov., 2017 des. og 2020 nov. Oppgavetekst er fra eksamen.
// Svaralternativene er laget for kortene.
export const EXAM_CARDS_LEC12_NEW = [
  {
    id: "e19a-11", lecture: 12, theme: 2, year: 2019, term: "15. august 2019", oppg: 11,
    title: "Restnett: framover og bakover", source: SRC_19A,
    text: ["Hvis kanten (u, v) i et flytnettverk har flyt 4 og kapasitet 11, hvilke kanter vil finnes mellom u og v i restnettet, og hvilke kapasiteter vil de ha?"],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Framover (u, v) med kapasitet 7, og bakover (v, u) med kapasitet 4.", ok: true },
      { t: "Framover (u, v) med kapasitet 11, og bakover (v, u) med kapasitet 4.", ok: false },
      { t: "Framover (u, v) med kapasitet 7, og bakover (v, u) med kapasitet 0.", ok: false },
      { t: "Bare (u, v) med kapasitet 7, fordi bakoverkanten bare finnes i flytnettet.", ok: false }
    ],
    steps: [
      "Framover: restkapasiteten er $c(u, v) - f(u, v) = 11 - 4 = 7$. [[green:Det er 7 enheter mer vi kan sende fra u til v.]]",
      "Bakover: flyten $f(u, v) = 4$ kan sendes tilbake, så [[green:$c_f(v, u) = f(u, v) = 4$]].",
      "Begge kantene finnes i restnettet, fordi både framover og bakover har positiv restkapasitet."
    ],
    thinking: ["Hvor mye er igjen av kapasiteten framover, og hvor mye flyt kan vi oppheve?"],
    traps: [
      { t: "Bare framover", why: "Restnettet har en bakoverkant når det går flyt i kanten. Den har kapasitet lik flyten." }
    ],
    answer: "[[green:Framover (u, v) med kapasitet 7, og bakover (v, u) med kapasitet 4.]]"
  },
  {
    id: "e19n-13", lecture: 12, theme: 2, year: 2019, term: "18. november 2019", oppg: 13,
    title: "Fra restkapasitet til flyt og kapasitet", source: SRC_19N,
    text: ["I et flytnett, hvis du har restkapasiteter cf(u, v) = 9 og cf(v, u) = 3, og f(u, v) > 0, hva er flyten f(u, v) og kapasiteten c(u, v)? Oppgi verdiene som to tall med skråstrek imellom, for eksempel 1/2 hvis f(u, v) = 1 og c(u, v) = 2."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "3/12", ok: true },
      { t: "9/12", ok: false },
      { t: "3/9", ok: false },
      { t: "12/3", ok: false }
    ],
    steps: [
      "Bakoverkanten er $c_f(v, u) = f(u, v)$. [[green:Derfor er $f(u, v) = 3$.]]",
      "Framoverkanten er $c_f(u, v) = c(u, v) - f(u, v)$. Da er $c(u, v) = c_f(u, v) + f(u, v) = 9 + 3 = 12$.",
      "Svaret er $f(u, v) = 3$ og $c(u, v) = 12$, altså 3/12."
    ],
    thinking: ["Hvilken restkapasitet svarer til flyten, og hvilken til det som er igjen?"],
    traps: [
      { t: "9/12 eller 9/3", why: "9 er framoverkapasiteten, altså det som er igjen. Flyten er det som kan oppheves bakover, og det er 3." }
    ],
    answer: "[[green:3/12, altså f(u, v) = 3 og c(u, v) = 12.]]"
  },
  {
    id: "e17d-5b", lecture: 12, theme: 5, year: 2017, term: "4. desember 2017", oppg: 5,
    title: "Partall i kapasitet gir partall i maks-flyt", source: SRC_17D,
    text: ["I et flytnettverk der kapasitetene er partall, vil maksimal flytverdi være et partall. Hvorfor?"],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Maks-flyt er lik min-snitt, og kapasiteten til et snitt er en sum av kapasiteter. En sum av partall er et partall.", ok: true },
      { t: "Ford-Fulkerson sender alltid 2 enheter om gangen, så flyten blir et partall.", ok: false },
      { t: "Alle stier har lengde 2 i et nettverk med partall-kapasiteter.", ok: false },
      { t: "Flyten i hver kant er et partall, og da er summen også et partall.", ok: false }
    ],
    steps: [
      "Maks-flyt/min-snitt-teoremet: maks-flyten er lik kapasiteten til et minimalt snitt.",
      "Kapasiteten til et snitt er en sum av kapasitetene på kantene fra S til T. [[green:Når alle kapasitetene er partall, er summen et partall.]]",
      "Derfor er også maks-flyten et partall. Et tilsvarende resonnement kan gjøres med heltallsteoremet: del alle kapasitetene på 2, og gang svaret med 2 igjen."
    ],
    thinking: ["Hva er maks-flyten lik, og hva er snittkapasiteten lik?"],
    traps: [
      { t: "Ford-Fulkerson-metoden", why: "Svaret handler om hva flyten er lik, ikke om hvordan metoden velger stier. Det er snittkapasiteten som avgjør paritet." }
    ],
    answer: "[[green:Maks-flyt er lik min-snitt, og kapasiteten til et snitt er en sum av partall-kapasiteter, altså et partall.]]"
  },
  {
    id: "e20n-8", lecture: 12, theme: 7, year: 2020, term: "24. november 2020", oppg: 8,
    title: "Ford-Fulkerson er pseudopolynomisk, ikke NP-hard", source: SRC_20N,
    text: ["Din venn Lurvik har lest at Ford-Fulkerson har pseudopolynomisk kjøretid, og mener det er fordi maks-flyt egentlig er NP-hardt. Han argumenterer med at maks-flyt er et spesialtilfelle av vektet hyperflyt, og viser til at Beckenbach begrunner NP-hardhet for heltallig vektet hyperflyt ved å redusere til 3D-Matching. Diskuter begge argumentene."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Ford-Fulkerson er pseudopolynomisk fordi kjøretiden avhenger av verdien [[f12:$|f^*|$]]. Lurviks argument er feil, og reduksjonen går den gale veien.", ok: true },
      { t: "Lurvik har rett: maks-flyt er NP-hardt, siden hyperflyt er NP-hardt.", ok: false },
      { t: "Pseudopolynomisk betyr at kjøretiden er polynomisk i antall bits, så Ford-Fulkerson er polynomisk.", ok: false },
      { t: "Beckenbach har vist at maks-flyt er NP-hardt, fordi 3D-matching kan reduseres til maks-flyt.", ok: false }
    ],
    steps: [
      "Ford-Fulkerson har kjøretid $O(E \\cdot |f^*|)$ med heltallskapasiteter. Grensen er [[green:polynomisk i flytverdien $|f^*|$, som kan være eksponentielt stor i bitlengden]].",
      "Edmonds–Karp løser maks-flyt i polynomisk tid. NP-hardhet for maks-flyt ville derfor medført P = NP.",
      "Lurvik reduserer fra maks-flyt til hyperflyt. For å overføre NP-hardhet fra hyperflyt måtte reduksjonen gå til maks-flyt.",
      "Beckenbach går fra hyperflyt til 3D-Matching. For å overføre NP-hardhet fra 3D-Matching måtte reduksjonen gå til hyperflyt."
    ],
    thinking: ["Hva måler kjøretiden: størrelsen på input i bits, eller tallet [[f12:$|f^*|$]]?"],
    traps: [
      { t: "Pseudopolynomisk = polynomisk", why: "Pseudopolynomisk betyr polynomisk i verdien av et tall, ikke i antall bits. Kjøretiden kan derfor bli eksponentiell i bitlengden." }
    ],
    answer: "[[green:Ford-Fulkerson er pseudopolynomisk, og begge argumentene bruker reduksjonen i feil retning for sin påstand.]]"
  }
];

const ov = (id, oppg, title, text, options, steps, answer, extra = {}) => ({
  id, lecture: 12, theme: 8, practice: true, multi: false, ovNo: "12", oppg, year: 2026, term: "øving 12", support: false,
  title, source: SRC_O12, text, note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.", options, steps, answer, ...extra
});
const ovFri = (id, oppg, title, text, options, steps, answer, extra = {}) => ({
  ...ov(id, oppg, title, text, options, steps, answer, extra),
  note: "Øvingen har fritekst eller tall. Svaralternativene er laget for kortet, og fasit er fra løsningsforslaget."
});

// Øving 12. Flervalgsoppgavene er fra øvingen. Oppgave 6–13 har figuren fra øvingen, gjenskapt med samme tall.
// Kodeoppgavene (17) og oppgavene 19–21 er ikke med her: de er programmering, og de er ikke pensum for kortene.
export const OVING_KORT_FOR_F12 = [
  ov("o12-2", 2, "Å gjøre om et problem til flyt", ["Flere fabrikker med begrenset produksjonskapasitet skal levere til flere eksamenslokasjoner. Transportnettet har antiparallelle kanter mellom fabrikkene. Hvilke endringer trengs for å bruke pensumets flytnettmodell?"], [
    { t: "Legge til et supersluk bak alle eksamenslokasjonene og en superkilde bak alle fabrikkene, med kapasitet lik produksjonskapasiteten mellom kilden og fabrikkene, og kapasitet ∞ mellom lokasjonene og sluket.", ok: true },
    { t: "Fjerne syklene som er mellom fabrikkene, siden de kan hindre oss i å finne en maksimal flyt.", ok: false },
    { t: "Splitte fabrikk-nodene i to uten å legge til supersluk og superkilde, med kapasitet lik produksjonskapasiteten mellom de to nodene.", ok: false },
    { t: "Splitte de antiparallelle kantene som går mellom fabrikkene i to, og legge en node mellom de to nye kantene.", ok: true }
  ], [
    "Algoritmene i pensum finner maks-flyt med én kilde og ett sluk. Superkilde og supersluk gjør om flere kilder og sluk til ett par.",
    "Antiparallelle kanter splittes med en ny node. Sykler er ikke et problem: algoritmene håndterer dem."
  ], "[[green:Superkilde og supersluk, og å splitte de antiparallelle kantene. Begge er riktige.]]", { multi: true }),

  ov("o12-3", 3, "Notasjonen på en kant", ["Hva betyr notasjonen 3/6 på den rettet kanten fra u til v i et flytnett?"], [
    { t: "c(u, v) = 6 og f(u, v) = 3", ok: true },
    { t: "c(u, v) = 3 og f(u, v) = 6", ok: false },
    { t: "f(u, v) = 0 og c(u, v) = 3", ok: false },
    { t: "f(u, v) = 6 og f(v, u) = 3", ok: false }
  ], [
    "Notasjonen er f(u, v)/c(u, v): først flyten, så kapasiteten (CLRS s. 671).",
    "Derfor er flyten 3 og kapasiteten 6."
  ], "[[green:c(u, v) = 6 og f(u, v) = 3.]] Flyt står først, kapasitet etter skråstreken."),

  ovFri("o12-4", 4, "Restkapasiteten på kanten", ["Gitt at kanten mellom u og v er som i forrige oppgave (flyt 3, kapasitet 6). Hva er restkapasiteten c_f(u, v)?"], [
    { t: "3", ok: true },
    { t: "6", ok: false },
    { t: "9", ok: false },
    { t: "0", ok: false }
  ], [
    "Kanten (u, v) finnes i flytnettet, så c_f(u, v) = c(u, v) − f(u, v) = 6 − 3."
  ], "[[green:3]]: 6 − 3 er det som gjenstår framover."),

  ov("o12-5", 5, "Hva finner maks-flyt med kapasitet 1?", ["Vi løser maks-flyt-problemet fra en node u til en annen node v i en rettet og sammenhengende graf der alle kanter har kapasitet 1. Hva har vi funnet?"], [
    { t: "Det maksimale antallet stier mellom u og v som kan følges samtidig, uten å dele kanter.", ok: true },
    { t: "Det maksimale antallet stier mellom u og v.", ok: false },
    { t: "Det maksimale antallet stier fra v til u som kan følges samtidig, uten å dele kanter.", ok: false },
    { t: "Korteste vei fra u til v.", ok: false }
  ], [
    "Med heltallsflyt bruker hver flytenhet én sti, og to stier kan ikke bruke samme kant. Derfor blir det maksimale antallet kantdisjunkte stier.",
    "En sti med færrest kanter er ikke nødvendigvis med i det maksimale settet. Derfor er det ikke korteste vei."
  ], "[[green:Det maksimale antallet stier mellom u og v som kan følges samtidig, uten å dele kanter.]]"),

  ovFri("o12-6", 6, "Flyten i flytnettet", ["Hva er flyten i flytnettet under? Det brukes i flere oppgaver fremover (figur 6, oppgave 6–13).", "Figuren viser flyt/kapasitet på hver kant. Kilden er s, og sluket er t."], [
    { t: "22", ok: true },
    { t: "14", ok: false },
    { t: "33", ok: false },
    { t: "8", ok: false }
  ], [
    "Flyten er summen av flyt ut fra kilden s, altså $f(s, v_1) + f(s, v_2) = 14 + 8$.",
    "Kantene inn i s finnes ikke, så ingen flyt går inn i s."
  ], "[[green:22]]: 14 + 8 = 22.", { figure: <FigOving6 /> }),

  ov("o12-7", 7, "Forøkende sti med BFS", ["Finn en forøkende sti i flytnettet fra oppgave 6 ved hjelp av BFS. Hva blir den forøkende stien?"], [
    { t: "s → v₂ → v₄ → t", ok: true },
    { t: "s → v₂ → v₄ → v₃ → t", ok: false },
    { t: "s → v₁ → v₂ → v₄ → t", ok: false },
    { t: "s → v₁ → v₂ → t", ok: false }
  ], [
    "BFS finner stien med færrest kanter i restnettet. Fra s er v₂ nådd i én kant, og v₄ i to, og t i tre.",
    "Det finnes ingen sti med to kanter, så s → v₂ → v₄ → t er korteste."
  ], "[[green:s → v₂ → v₄ → t]] er korteste forøkende sti.", { figure: <FigOving6 /> }),

  ovFri("o12-8", 8, "Flaskehalsen på stien", ["Hvor mye flyt kan sendes gjennom den forøkende stien du fant i oppgave 7?"], [
    { t: "7", ok: true },
    { t: "8", ok: false },
    { t: "12", ok: false },
    { t: "16", ok: false }
  ], [
    "Restkapasitetene på stien s → v₂ → v₄ → t er $c_f(s, v_2) = 16 - 8 = 8$, $c_f(v_2, v_4) = 24 - 12 = 12$ og $c_f(v_4, t) = 19 - 12 = 7$.",
    "Den minste er 7. Det er flaskehalsen, og det er så mye vi kan sende."
  ], "[[green:7]] er den minste restkapasiteten på stien.", { figure: <FigOving6 /> }),

  ovFri("o12-9", 9, "Maks-flyten i nettverket", ["Hva er den maksimale flyten i flytnettet fra oppgave 6?"], [
    { t: "33", ok: true },
    { t: "22", ok: false },
    { t: "29", ok: false },
    { t: "45", ok: false }
  ], [
    "Etter å ha sendt 7 langs s → v₂ → v₄ → t, er flyten 22 + 7 = 29.",
    "Det finnes en ny forøkende sti, s → v₁ → v₂ → v₄ → v₃ → t, med flaskehals 4. Da er flyten 29 + 4 = 33.",
    "Det finnes ingen flere stier, og snittet ({s, v₁, v₂, v₄}, {v₃, t}) har kapasitet 10 + 19 + 4 = 33. Da er 33 maks-flyten."
  ], "[[green:33]]. Snittets kapasitet er lik flyten.", { figure: <FigOving6 /> }),

  ovFri("o12-10", 10, "Flyten over et snitt", ["Hva er flyten over snittet ({s, v₂}, {v₁, v₃, v₄, t}) i flytnettet fra oppgave 8, etter at vi har økt flyten med maks flyt langs stien i oppgave 8?"], [
    { t: "29", ok: true },
    { t: "22", ok: false },
    { t: "33", ok: false },
    { t: "45", ok: false }
  ], [
    "Netto flyt over snittet er flyt fra S til T minus flyt fra T til S.",
    "Etter økningen er $f(s, v_1) = 14$, $f(v_2, v_4) = 19$, $f(v_1, v_2) = 4$ og $f(v_3, v_2) = 0$.",
    "Da er $f(S, T) = 14 + 19 - 4 - 0 = 29$."
  ], "[[green:29]]: 14 + 19 − 4 − 0 = 29.", { figure: <FigOving6 /> }),

  ovFri("o12-11", 11, "Kapasiteten over et snitt", ["Hva er kapasiteten over snittet ({s, v₂}, {v₁, v₃, v₄, t}) i flytnettet fra oppgave 8, etter at vi har økt flyten?"], [
    { t: "45", ok: true },
    { t: "29", ok: false },
    { t: "33", ok: false },
    { t: "24", ok: false }
  ], [
    "Kapasiteten til et snitt er summen av kapasitetene fra S til T. Kanter fra T til S teller ikke med.",
    "Fra S til T: $c(s, v_1) = 21$ og $c(v_2, v_4) = 24$. Summen er $21 + 24 = 45$."
  ], "[[green:45]]: 21 + 24 = 45.", { figure: <FigOving6 /> }),

  ov("o12-12", 12, "Minimalt snitt", ["På et gitt tidspunkt ser flyten i flytnettet slik ut. Hvilket av snittene nedenfor har minst kapasitet?"], [
    { t: "({s, v₁, v₂}, {v₃, v₄, t})", ok: false },
    { t: "({s, v₁, v₂, v₄}, {v₃, t})", ok: true },
    { t: "({s, v₁, v₃}, {v₂, v₄, t})", ok: false },
    { t: "({s, v₁}, {v₂, v₃, v₄, t})", ok: false }
  ], [
    "Et minimalt snitt er et snitt med minst kapasitet. Maks-flyt/min-snitt-teoremet sier at kapasiteten er lik maks-flyten, 23.",
    "Send først 4 enheter langs s → v₁ → v₃ → t. Da er flytverdien 23. I det oppdaterte restnettet når vi bare s, v₁, v₂ og v₄ fra s. Snittet mellom dem og {v₃, t} har kapasitet 12 + 7 + 4 = 23."
  ], "[[green:({s, v₁, v₂, v₄}, {v₃, t})]]: kapasiteten er 23, lik maks-flyten.", { figure: <FigOving12 /> }),

  ov("o12-13", 13, "Restkapasiteter etter en forøkende sti", ["På et gitt tidspunkt ser flyten i flytnettet slik ut. Du finner en forøkende sti og øker flyten maksimalt langs denne stien. Hvilket alternativ beskriver restkapasitetene etter at flyten er økt?"], [
    { t: "c_f(s, v₂) = 6, c_f(v₂, s) = 4, c_f(v₄, t) = 2, c_f(t, v₄) = 6", ok: true },
    { t: "c_f(v₂, s) = 4, c_f(v₄, t) = 6, c_f(s, v₂) = 6, c_f(t, v₄) = 4", ok: false },
    { t: "c_f(s, v₂) = 6, c_f(v₁, v₂) = 4, c_f(v₁, t) = 6, c_f(v₄, t) = 4", ok: false },
    { t: "c_f(s, v₂) = 6, c_f(v₂, s) = 2, c_f(v₄, t) = 2, c_f(t, v₄) = 4", ok: false }
  ], [
    "Den eneste forøkende stien er s → v₂ → v₄ → t. Flaskehalsen er $c_f(v_2, v_4) = 4$, fordi kanten v₄ → v₂ har flyt 4.",
    "Etter økningen er $f(s, v_2) = 4$, $f(v_4, v_2) = 0$ og $f(v_4, t) = 6$.",
    "Restkapasitetene er $c_f(s, v_2) = 10 - 4 = 6$, $c_f(v_2, s) = 4$, $c_f(v_4, t) = 8 - 6 = 2$ og $c_f(t, v_4) = 6$."
  ], "[[green:c_f(s, v₂) = 6, c_f(v₂, s) = 4, c_f(v₄, t) = 2, c_f(t, v₄) = 6.]]", { figure: <FigOving13 /> }),

  ov("o12-14", 14, "Edmonds-Karp og Ford-Fulkerson", ["Hva er sammenhengen mellom Edmonds-Karp og Ford-Fulkerson?"], [
    { t: "Edmonds-Karp er en implementasjon av Ford-Fulkerson som bruker BFS for å finne forøkende stier.", ok: true },
    { t: "Ford-Fulkerson er en implementasjon av Edmonds-Karp som bruker DFS for å finne forøkende stier.", ok: false },
    { t: "Edmonds-Karp er en implementasjon av Ford-Fulkerson som bruker Dijkstra for å finne forøkende stier.", ok: false },
    { t: "Ford-Fulkerson er en implementasjon av Edmonds-Karp som bruker BFS for å finne forøkende stier.", ok: false }
  ], [
    "Ford-Fulkerson velger forøkende stier fritt. Edmonds-Karp er den versjonen der stien velges med BFS.",
    "DFS gir ingen garanti for antall runder, slik at kjøretiden kan avhenge av [[f12:$|f^*|$]]."
  ], "[[green:Edmonds-Karp er Ford-Fulkerson der stien finnes med BFS.]]"),

  ov("o12-15", 15, "Kjøretiden til Ford-Fulkerson", ["Hva stemmer om Ford–Fulkerson med heltallskapasiteter og med grafstørrelsen som egen parameter? Velg alle som stemmer."], [
    { t: "Med uheldige stivalg kan kjøretiden vokse eksponentielt i antall biter brukt til å kode kapasitetene.", ok: true },
    { t: "Ford-Fulkerson har polynomisk kjøretid som funksjon av [[f12:$|f^*|$]].", ok: true },
    { t: "Lurespørsmål! Ford-Fulkerson er ikke en algoritme, og kan derfor ikke ha en kjøretid.", ok: false },
    { t: "Ford-Fulkerson får dårlig kjøretid siden den finner den korteste forøkende stien, som gir bare én flytenhet per runde.", ok: false }
  ], [
    "Hver runde med heltallskapasiteter øker flyten med minst 1. Stivalget kan gi en økning på bare 1 i hver runde, og den maksimale flytverdien kan være eksponentielt stor i kapasitetenes bitlengde.",
    "Ford-Fulkerson er en metode. Men vi kan beskrive kjøretiden ved å anslå hvor mange runder den tar.",
    "Ford-Fulkerson finner ikke nødvendigvis den korteste stien. Det er BFS i Edmonds-Karp som gir den."
  ], "[[green:Kjøretiden kan være eksponentiell i kapasitetenes bitlengde. Grensen er polynomisk i ]][[f12:$|f^*|$]][[green:.]]", { multi: true, note: "Svaralternativene er presisert for dette kortet. Originalen er lenket i kilden." }),

  ovFri("o12-16", 16, "Bevis for Edmonds-Karp", ["Hvorfor gir BFS-valget en garanti for kjøretiden? Skisser et bevis for kjøretiden til Edmonds-Karp. Øvingen rettes ikke automatisk, så svaret er trening."], [
    { t: "Avstanden fra s til hver node i restnettet synker aldri. En kant kan være flaskehals O(V) ganger, så det er O(VE) runder. Hver runde koster O(E), og totalt O(VE²).", ok: true },
    { t: "Hver runde sender én enhet flyt, så det er [[f12:$|f^*|$]] runder. Det gir O(E · [[f12:$|f^*|$]]).", ok: false },
    { t: "BFS finner maks-flyt direkte, så det er bare én runde.", ok: false },
    { t: "BFS-varianten har samme kjøretid som DFS-varianten, O(E · [[f12:$|f^*|$]]).", ok: false }
  ], [
    "BFS-avstandene fra s synker aldri. Etter at (u, v) er mettet på en korteste forøkende sti, må en senere sti bruke (v, u) for å åpne (u, v) igjen. Da har BFS-avstanden til u økt med minst to siden metningen. Derfor kan hver rettet restkant mettes på en korteste sti bare O(V) ganger.",
    "Det gir O(VE) forøkende stier. Hver BFS koster O(E), så totalkostnaden er O(VE²).",
    "Grensen gjelder for Edmonds–Karps valg av stier med BFS og avhenger bare av antall noder og kanter."
  ], "[[green:O(VE) runder, hver med O(E) arbeid, gir O(VE²).]]"),

  ov("o12-18", 18, "Hva er en matching?", ["Hva er en matching?"], [
    { t: "En delmengde av kantene i en graf, der hver node er tilknyttet maksimalt én kant fra delmengden.", ok: true },
    { t: "En delmengde av kantene i en graf, der hver node er tilknyttet minst én kant fra delmengden.", ok: false },
    { t: "En delmengde av nodene i en graf, der hver kant er tilknyttet minst én node fra delmengden.", ok: false },
    { t: "Alle kantene som går mellom de to mengdene med noder L og R i en bipartitt graf.", ok: false }
  ], [
    "En matching har ingen node med to kanter. Hver node er med i høyst én kant.",
    "Noder som til sammen treffer alle kantene, danner et nodedekke."
  ], "[[green:En delmengde av kantene, der hver node er tilknyttet maksimalt én kant fra delmengden.]]")
];


// ---------- Manglende oppgaver (kontrollert mot løsningsforslagene) ----------
const SRC_16D2 = { oppg: "2016.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2016.des.tdt4120.losn.no.pdf" };
const SRC_17A2 = { oppg: "2017.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.aug.tdt4120.losn.no.pdf" };
const SRC_21D = { oppg: "2021.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2021.des.tdt4120.losn.no.pdf" };
const SRC_24D2 = { oppg: "2024.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2024.des.tdt4120.losn.no.pdf" };
const SRC_17D2 = { oppg: "2017.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.des.tdt4120.losn.no.pdf" };
const SRC_18A = { oppg: "2018.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2018.aug.tdt4120.losn.no.pdf" };

export const EXAM_CARDS_LEC12_MISSING = [
  {
    id: "e16d-15", lecture: 12, theme: 3, year: 2016, term: "17. desember 2016", oppg: 15,
    title: "Er flyten maksimal? Én forøkende sti", source: SRC_16D2, figure: <FigEksamen2016 />,
    text: ["Figur 2 viser flytnettverket G, med kilde s, sluk t og flyt f. Er flyten maksimal? Svar ja eller nei.", "Hvis ja, oppgi også mengden av noder som kan nås fra s i G_f. Hvis nei, oppgi også nodene i en flytforøkende sti (augmenting path), i rekkefølge."],
    note: "Figuren er gjenskapt med samme noder og tall som i oppgaven. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "Nei. Den flytforøkende stien er ⟨s, x, y, q, v, w, t⟩, med flaskehals 3 på kanten (v, w).", ok: true },
      { t: "Nei. Den flytforøkende stien er ⟨s, u, v, w, t⟩, med flaskehals 6.", ok: false },
      { t: "Nei. Den flytforøkende stien er ⟨s, q, t⟩, med flaskehals 7.", ok: false },
      { t: "Ja. Mengden av noder som kan nås fra s i G_f er {s, u, x, y, q, v, w}.", ok: false }
    ],
    steps: [
      "Framoverkanter har restkapasitet $c - f$: $(s, x)$: $9 - 4 = 5$. $(x, y)$: $8 - 4 = 4$. $(v, w)$: $6 - 3 = 3$. $(w, t)$: $11 - 3 = 8$. Kanten $(u, v)$ er full, så den kan ikke brukes.",
      "Bakoverkanter: $(y, q)$ har restkapasitet $f(q, y) = 6$, og $(q, v)$ har restkapasitet $f(v, q) = 8$. Stien ⟨s, x, y, q, v, w, t⟩ bruker dem baklengs.",
      "Flaskehalsen er minst restkapasitet langs stien: $\\min(5, 4, 6, 8, 3, 8) = 3$, på kanten $(v, w)$.",
      "Vi øker flyten med 3: $f(s, x)$ blir 7, $f(x, y)$ blir 7, $f(q, y)$ blir 3, $f(v, q)$ blir 5, $f(v, w)$ blir 6 og $f(w, t)$ blir 6. Flyten ut av s går fra $4 + 5 + 11 = 20$ til $23$.",
      "Siden vi finner en forøkende sti, er flyten 20 ikke maksimal. Svaret er nei, med stien over."
    ],
    thinking: ["Hvilke kanter kan vi øke framover, og hvilke kan vi oppheve baklengs?"],
    traps: [
      { t: "Bruke den fulle kanten", why: "Kanten (u, v) er full, og den er ikke med i restnettet. Den kan ikke brukes framover." }
    ],
    answer: "[[green:Nei. Stien ⟨s, x, y, q, v, w, t⟩ har flaskehals 3 på (v, w).]]"
  },
  {
    id: "e17a-9", lecture: 12, theme: 5, year: 2017, term: "9. august 2017", oppg: 9,
    title: "Restnettet bestemmer minimalt snitt", source: SRC_17A2, figure: <FigEksamen2017 />,
    text: ["Figur 2 viser flytnettverket G, med kilde s, sluk t og flyt f. Er flyten maksimal? Svar ja eller nei.", "Hvis ja, oppgi også mengden av noder som kan nås (dvs. som det finnes stier til) fra s i G_f. Hvis nei, oppgi også nodene i en flytforøkende sti (augmenting path), i rekkefølge."],
    note: "Oppgave 9 i oppgavesettet 2017 aug. (Rettet fra 10: oppgave 10 er «P ⊆ co-NP», som er kort e17a-10 i forelesning 13.) Figuren er gjenskapt med samme tall. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "Ja. Mengden av noder som kan nås fra s i G_f er {s, u, v, w, q, x, y}.", ok: true },
      { t: "Ja. Mengden av noder som kan nås fra s i G_f er {s, u, v, w, q, x, y, t}.", ok: false },
      { t: "Nei. Den flytforøkende stien er ⟨s, x, y, z, t⟩.", ok: false },
      { t: "Nei. Den flytforøkende stien er ⟨s, u, v, q, t⟩.", ok: false }
    ],
    steps: [
      "Flyten ut av s er $7 + 4 + 5 = 16$: $f(s, u) = 7$, $f(s, q) = 4$ og $f(s, x) = 5$.",
      "Restkapasiteter fra s: $(s, u)$: $8 - 7 = 1$. $(s, x)$: $6 - 5 = 1$. $(s, q)$ er full ($4/4$).",
      "Fra x: $(x, y)$ har restkapasitet $9 - 5 = 4$. Fra y: den baklengs kanten til q har restkapasitet $f(q, y) = 1$. $(y, z)$ er full ($6/6$).",
      "Fra q: den baklengs kanten til v har restkapasitet $f(v, q) = 5$. $(q, t)$ er full ($8/8$). Fra v: $(v, w)$ har restkapasitet $8 - 2 = 6$.",
      "Fra w er $(w, t)$ full ($2/2$), og fra u er $(u, v)$ full ($7/7$). Søket fra s når heller ikke t, så $S = \\{s, u, v, w, q, x, y\\}$ og $T = \\{t, z\\}$.",
      "Snittkapasiteten er $c(q, t) + c(w, t) + c(y, z) = 8 + 2 + 6 = 16$, lik flyten 16. Flyten er maksimal, og svaret er ja."
    ],
    thinking: ["Hvilke kanter er fulle når vi har nådd så langt vi kan fra s?"],
    traps: [
      { t: "Ta med t", why: "t kan ikke nås fra s i restnettet. Hvis t er med i mengden, er det en feil." }
    ],
    answer: "[[green:Ja. Mengden {s, u, v, w, q, x, y} kan nås fra s i G_f. Flyten 16 er maksimal.]]"
  },
  {
    id: "e21d-8", lecture: 12, theme: 3, year: 2021, term: "15. desember 2021", oppg: 8,
    title: "Hvilke noder traverserer Ford-Fulkerson sist?", source: SRC_21D, figure: <FigEksamen2021 />,
    text: ["Hvilke noder vil Ford-Fulkerson traversere i siste iterasjon, i dette flytnettet? Oppgi svaret ved å liste opp nodene i sortert rekkefølge. Forklar kort.", "Hint: den maksimale flytverdien er 5."],
    note: "Figuren viser kapasiteten på hver kant. Flyten er ikke tegnet, så den er regnet ut steg for steg. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "1 og 2", ok: true },
      { t: "1, 2, 3 og 5", ok: false },
      { t: "1, 5 og 6", ok: false },
      { t: "Alle noder unntatt t", ok: false }
    ],
    steps: [
      "Oppgaven oppgir maks-flytverdien 5. Kapasiteten inn i t er også $3 + 2 = 5$, som er en øvre grense.",
      "Snittet S = {1, 2} har kanter fra S til T: $(1, 5)$ med kapasitet 4, og $(2, 3)$ med kapasitet 1. Summen er $5$, lik maks-flyten.",
      "I siste iterasjon finner Ford-Fulkerson ingen sti til t. Fra 1 er $(1, 5)$ full, så vi kan bare gå til 2.",
      "Fra 2 er $(2, 3)$ full. Den eneste gjenværende kanten fra 2 er den baklengs kanten til 1, og den fører ikke videre. Dermed besøker Ford-Fulkerson nodene 1 og 2, og ingen flere."
    ],
    thinking: ["Hvor langt kommer vi fra s i restnettet når ingen sti til t finnes?"],
    traps: [
      { t: "Ta med node 5", why: "Kanten (1, 5) er full i den siste iterasjonen, så 5 kan ikke nås fra 1." }
    ],
    answer: "[[green:1 og 2]]: restnettet fra 1 kommer bare til 2."
  },
  {
    id: "e24d-7", lecture: 12, theme: 2, year: 2024, term: "9. desember 2024", oppg: 7,
    title: "Restkapasitet på en baklengs kant", source: SRC_24D2, figure: <FigEksamen2024 />,
    text: ["Hva er restkapasiteten (residual capacity) fra u til v her? Figuren viser en kant med flyt 3 og kapasitet 5, med retning fra v til u."],
    note: "Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "3", ok: true },
      { t: "2", ok: false },
      { t: "5", ok: false },
      { t: "0", ok: false }
    ],
    steps: [
      "Kanten i figuren går fra v til u, med flyt 3 og kapasitet 5.",
      "Det finnes ingen kant fra u til v i flytnettet, så $c(u, v) = 0$ og $f(u, v) = 0$.",
      "Restkapasiteten fra u til v er det flyten fra v til u kan oppheves med: $c_f(u, v) = f(v, u) = 3$.",
      "Den framoverkanten $5 - 3 = 2$ gjelder kanten fra v til u, og den er ikke spørsmålet."
    ],
    thinking: ["Hvilken kant finnes i flytnettet, og hvilken kant finnes bare i restnettet?"],
    traps: [
      { t: "2", why: "2 er restkapasiteten framover på kanten v → u. Spørsmålet gjelder u → v, og den kanten finnes bare i restnettet." }
    ],
    answer: "[[green:3]]: den baklengs kanten fra u til v har kapasitet lik flyten fra v til u."
  },
  {
    id: "e17d-5c", lecture: 12, theme: 6, year: 2017, term: "4. desember 2017", oppg: 5,
    title: "Forskere, oppgaver og prosjekter som flyt", source: SRC_17D2,
    text: ["Et team med forskere skal gjennomføre et sett med prosjekter. Hvert prosjekt består av flere oppgaver, og et visst antall av dem må gjøres. Hver oppgave skal utføres av én forsker. Hver forsker har en viss kapasitet, og er kompetent til noen av oppgavene. Du skal avgjøre hvem som gjør hvilke oppgaver, eller finne ut at det ikke går. Beskriv hvordan du kan løse dette som et maks-flyt-problem."],
    note: "Svaralternativene er laget for kortet. Oppgaven er beskrivende, og den er ikke oppgitt med figur i oppgavesettet.",
    ownOptions: true,
    options: [
      { t: "Kilde til hver forsker med kapasitet lik forskerens kapasitet. Forsker til oppgave med kapasitet 1 når hun er kompetent. Oppgave til prosjekt med kapasitet 1. Prosjekt til sluk med kapasitet lik antall oppgaver som må gjøres. Hvis alle kanter til sluket blir fulle, kan problemet løses.", ok: true },
      { t: "Gi hver forsker de letteste oppgavene først, og gå grådig gjennom prosjektene.", ok: false },
      { t: "Kjør Dijkstra fra hver forsker til hvert prosjekt, og velg den korteste veien.", ok: false },
      { t: "Sett alle kapasiteter til 1 og tell antall stier fra kilden til sluket.", ok: false }
    ],
    steps: [
      "Noder: en for hver forsker, en for hver oppgave, og en for hvert prosjekt. Kilden s og sluket t legges til.",
      "Kanter fra s til forskerne har kapasitet lik forskerens kapasitet: hun rekker høyst så mange oppgaver.",
      "Kanter fra forsker til oppgave har kapasitet 1, og finnes bare når hun er kompetent til oppgaven.",
      "Kanter fra oppgave til prosjekt har kapasitet 1, siden oppgaven bare hører til ett prosjekt.",
      "Kanter fra prosjekt til t har kapasitet lik antall oppgaver som må gjøres i prosjektet.",
      "Hvis maks-flyten fyller alle kantene til t, kan alle prosjektene gjennomføres. Fulle kanter fra forsker til oppgave viser hvem som gjør hva."
    ],
    thinking: ["Hvilke kapasiteter må være 1, og hvilke må være lik en mengde?"],
    traps: [
      { t: "Grådig fordeling", why: "En grådig fordeling kan gi en forsker en oppgave som trengs et annet sted. Maks-flyt finner en fordeling hvis en finnes." }
    ],
    answer: "[[green:Forsker, oppgave og prosjekt som noder, med kapasitetene over. En heltallig maks-flyt som fyller kantene til sluket, fordeler det nødvendige antallet oppgaver for hvert prosjekt.]]"
  },
  {
    id: "e18a-18", lecture: 12, theme: 6, year: 2018, term: "15. august 2018", oppg: 18,
    title: "k-orientering med maks-flyt", source: SRC_18A, figure: <FigKOrient />,
    text: ["En k-orientering har enhver node v maksimalt k(v) inn-kanter, for en funksjon k: V → N. Hvordan kan du effektivt finne k-orienteringer ved hjelp av maks-flyt?"],
    note: "Kortet gjelder siste del av oppgave 18. Figuren viser flytnettet for én kant, slik løsningsforslaget gjør.",
    ownOptions: true,
    options: [
      { t: "Hver kant e = {u, v} får en node e med en enhet fra s. Fra e går det en kant til u og en til v, begge med kapasitet 1. Fra u og v går det kanter til t med kapasitet k(u) og k(v). En k-orientering finnes hvis og bare hvis maks-flyten er m.", ok: true },
      { t: "Sett kapasiteten på hver kant til k(v), og finn maks-flyt fra u til v.", ok: false },
      { t: "Bruk DFS, og gi tre-kantene retning nedover i treet.", ok: false },
      { t: "Bruk Dijkstra med vekt k(v) på hver kant inn i v.", ok: false }
    ],
    steps: [
      "Hver kant produserer én enhet flyt, som skal gå til én av endenodene. Vi splitter kanten med en ny node e: $s \\to e$ med kapasitet 1.",
      "Fra e går det en kant til u og en til v, begge med kapasitet 1. Enheten går til den endenoden som får kanten som inn-kant.",
      "Hver opprinnelige node u kobles til sluket med kapasitet $k(u)$. Da kan u ta imot høyst $k(u)$ enheter, altså høyst $k(u)$ inn-kanter.",
      "En k-orientering gir flyt av verdi m = |E|. Omvendt kan vi velge en heltallig maks-flyt siden alle kapasiteter er heltall. Når verdien er m, går hele enheten fra e til én av endenodene. Gi e retning mot den noden."
    ],
    thinking: ["Hvor mange enheter må gå ut av s, og hvor mange kan hver node ta imot?"],
    traps: [
      { t: "Kapasitet på kantene", why: "Kapasiteten settes på nodene mot sluket, ikke på kantene i originalgrafen." }
    ],
    answer: "[[green:Splitt hver kant med en node, og sett kapasitet k(v) fra hver node til t. Maks-flyt lik m gir en k-orientering.]]"
  }
];

export const OVING_KORT_FOR_F12_EXTRA = [
  {
    id: "o12-19", lecture: 12, theme: 8, practice: true, multi: false, ovNo: "12", oppg: 19, year: 2026, term: "øving 12", support: false,
    title: "Ikke-overlappende filnavn", source: SRC_O12,
    text: ["Du skal flytte over en mengde filer til en disk med FAT16-filsystem, der filnavn maksimalt har åtte tegn. Hvordan kan du finne meningsfulle forkortede filnavn, samtidig som filnavnene ikke overlapper?"],
    note: "Oppgaven er trening, og den rettes ikke automatisk. Svaralternativene er laget for kortet, og fasit er fra løsningsforslaget.",
    ownOptions: true,
    options: [
      { t: "Lag en bipartitt graf: én node per filnavn, og én node per akseptabel forkortelse, med kant mellom hvert filnavn og dets forkortelser. Legg til superkilde og supersluk, og finn maks-flyt. En matching med én kant per filnavn gir unike navn.", ok: true },
      { t: "Ta de åtte første tegnene, og legg til et løpenummer der to navn blir like.", ok: false },
      { t: "Sorter filnavnene og gi dem navnene A, B, C og så videre.", ok: false },
      { t: "Kjør Dijkstra på en graf der filnavnene er noder.", ok: false }
    ],
    steps: [
      "Bygg en bipartitt graf med én venstrenode for hvert filnavn $f_i$, og én høyrenode for hver akseptabel forkortelse. Det er kant mellom $f_i$ og hver av dens forkortelser.",
      "Legg til kanter fra kilden til venstrenodene, fra venstre til høyre for akseptable forkortelser, og fra høyrenodene til sluket. Alle får kapasitet 1. Kantene med én enhet flyt mellom sidene i en heltallig maks-flyt gir en matching med størst mulig antall par.",
      "Hvis maks-flyten er lik antall filnavn, har hvert filnavn en unik forkortelse. Matchingen er løsningen."
    ],
    answer: "[[green:Bipartitt matching der filnavn og forkortelser er noder. Når maksimal flytverdi er lik antall filer, gir matchingen ett unikt navn per fil.]]"
  },
  {
    id: "o12-20", lecture: 12, theme: 8, practice: true, multi: false, ovNo: "12", oppg: 20, year: 2026, term: "øving 12", support: false,
    title: "Proporsjonal fordeling med flyt", source: SRC_O12, figure: <FigOving20 />,
    text: ["Figuren viser flytnettet for en instans med to personer (a1 og a2), tre gjenstander (i1, i2, i3) og to kategorier. Hva er kapasiteten fra a1 til sluket t?"],
    note: "Figuren er gjenskapt etter løsningsforslaget til øving 12, med samme noder og tall. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "1", ok: true },
      { t: "2", ok: false },
      { t: "3", ok: false },
      { t: "0", ok: false }
    ],
    steps: [
      "Kapasiteten fra person $i$ til sluket er $\\lceil (v_{i1} + \\dots + v_{im}) / n \\rceil$, der $v_{ij}$ er verdien person $i$ gir gjenstand $j$, og $n$ er antall personer.",
      "Person a1 gir verdi 1 til gjenstand 1 og verdi 1 til gjenstand 2, men 0 til gjenstand 3. Summen er 2.",
      "Med $n = 2$ personer er kapasiteten $\\lceil 2 / 2 \\rceil = 1$. Det samme gir a2 kapasitet 2, siden a2 gir verdi 1 til alle gjenstandene."
    ],
    answer: "[[green:1]]: \\lceil (1 + 1 + 0) / 2 \\rceil = 1."
  }
];
