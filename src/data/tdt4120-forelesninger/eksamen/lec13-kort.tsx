// @ts-nocheck: nye kort for forelesning 13 (NP-kompletthet). Typesettes senere.
// Oppgavetekst og løsning er kontrollert mot tidligere eksamener og løsningsforslag (losn) og øving 13.
// Svaralternativer for eksamenskort som ikke er flervalg på eksamen, er laget for kortet (ownOptions).
import { SRC_24A, SRC_24D, SRC_25D, SRC_26A } from "./lec1-eksamenskort";
import { N13OvingGrafFig, N13K33Fig } from "../forelesning-13/lec13-figurer";

const SRC_22A13 = { oppg: "2022.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2022.aug.tdt4120.losn.no.pdf" };
const SRC_21A13 = { oppg: "2021.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2021.aug.tdt4120.losn.no.pdf" };
const SRC_19A13 = { oppg: "2019.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.aug.tdt4120.losn.no.pdf" };
const SRC_18A13 = { oppg: "2018.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2018.aug.tdt4120.losn.no.pdf" };
const SRC_23A13 = { oppg: "2023.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2023.aug.tdt4120.losn.no.pdf" };
const SRC_17A13 = { oppg: "2017.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.aug.tdt4120.losn.no.pdf" };
const SRC_O13 = { oppg: "Øving 13, INGInious (arkiv)", oppgUrl: "https://algdat.idi.ntnu.no/inginious/course/TDT4120-2026/13", losn: "Løsningsforslag til øving 13" };

// ---------- Eksamenskort som er nye i forelesning 13 ----------
export const EXAM_CARDS_LEC13_NEW = [
  {
    id: "e22a-8", lecture: 13, theme: 2, year: 2022, term: "august 2022", oppg: 8,
    title: "Hva er et sertifikat?", source: SRC_22A13,
    text: ["Hva er sertifikater, og hvilken rolle spiller de i definisjonene til NP og co-NP?"],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen. Løsningsforslaget godtar en kort forklaring, så lenge hovedpoenget kommer frem.",
    ownOptions: true,
    options: [
      { t: "Et sertifikat er et bevis som en verifikasjonsalgoritme kan sjekke raskt sammen med instansen. Ja-svar i NP har sertifikat, og nei-svar i co-NP har sertifikat." },
      { t: "Et sertifikat er løsningen, og den finnes alltid raskt. NP betyr at vi kan finne løsningen i polynomisk tid." },
      { t: "Et sertifikat er et tall som viser kjøretiden til algoritmen." },
      { t: "Co-NP har ingen sertifikater, fordi nei-svar aldri kan bevises." }
    ]
  },
  {
    id: "e21a-9", lecture: 13, theme: 1, year: 2021, term: "august 2021", oppg: 9,
    title: "Lurviks reduksjon: hvilken vei?", source: SRC_21A13,
    text: [
      "Din venn Lurvik synes reduksjoner er litt forvirrende. Slik han forstår det, kan man redusere fra et problem B til et annet problem A, slik at man bare trenger løse A og så er man ferdig. Dersom man alt har en løsning på A, så er man altså i mål. Han mener det da virker som om A er enklere enn B, siden det ellers ikke er noe poeng i å redusere til A. Det vil si, det er ikke noe poeng i å redusere til noe som er vanskeligere enn det man startet med. Og siden A ikke er vanskeligere enn B, må det være slik at om A er vanskelig, så er B også vanskelig.",
      "Lurvik er ikke helt sikker på om resonnementet hans stemmer, og kunne gjerne tenke seg en presisering enten av hvorfor det er riktig eller hvorfor det er galt. Diskuter Lurviks forståelse av situasjonen. Forklar kort."
    ],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Lurvik har feil retning. Reduksjonen B til A gir: hvis B er vanskelig, må A være vanskelig. Det motsatte følger ikke." },
      { t: "Lurvik har rett: A er enklere enn B, og om A er vanskelig, er B også vanskelig." },
      { t: "Lurvik har rett, men bare hvis reduksjonen tar eksponentiell tid." },
      { t: "En reduksjon mellom to problemer sier ingenting om hvor vanskelige de er." }
    ]
  },
  {
    id: "e24a-ab", lecture: 13, theme: 1, year: 2024, term: "5. august 2024", oppg: 18,
    title: "Lurviks reduksjoner A til B og B til A", source: SRC_24A,
    text: [
      "Din venn Lurvik studerer to beslutningsproblemer, A og B, der han har en eksponentiell algoritme for A og en polynomisk algoritme for B. Han har vist at A ikke kan løses raskere enn eksponentielt.",
      "Lurvik har også funnet reduksjoner fra A til B og fra B til A. Hva kan du si om kjøretiden til hver av disse reduksjonene? Forklar kort.",
      "Om vi ser på A og B som formelle språk, har Lurvik altså funnet to reduksjonsfunksjoner f og g, der x ∈ A hvis og bare hvis f(x) ∈ B, og x ∈ B hvis og bare hvis g(x) ∈ A. I denne oppgaven kan reduksjonsfunksjonene ta mer enn polynomisk tid."
    ],
    note: "Oppgavenummer 18 er bekreftet i oppgavesettet 2024 aug. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "f må ta minst eksponentiell tid. En raskere f ville gitt en raskere løser for A. For g kan vi ikke si noe, fordi det finnes polynomiske reduksjoner fra B til A." },
      { t: "Begge må være eksponentielle, fordi A og B er like vanskelige." },
      { t: "Begge kan være polynomiske, fordi B er polynomisk." },
      { t: "f kan være polynomisk, fordi reduksjoner alltid er raskere enn problemet de reduserer." }
    ]
  },
  {
    id: "e23a-6", lecture: 13, theme: 3, year: 2023, term: "august 2023", oppg: 6,
    title: "Konsekvensen av en polynomisk NPC-løser", source: SRC_23A13,
    text: ["Hva er konsekvensen av å finne en polynomisk algoritme for et problem i NPC?"],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "P = NP, fordi alle problemer i NP da kan reduseres til problemet og løses i polynomisk tid." },
      { t: "Ingen konsekvens. NPC-problemer er bare vanskelige for store instanser." },
      { t: "Alle problemer i P blir NP-komplette." },
      { t: "Alle problemer i NP blir NP-harde, men ikke NP-komplette." }
    ]
  },
  {
    id: "e19a-gl", lecture: 13, theme: 2, year: 2019, term: "august 2019", oppg: 14,
    title: "Verifikasjon av komplementet til HAM-CYCLE", source: SRC_19A13,
    text: ["Din venn Gløgsund mener hun har funnet en verifikasjonsalgoritme med polynomisk kjøretid for komplementet til HAM-CYCLE. Om hun har rett, hvilke konsekvenser har det for forholdet mellom klassene P, NP og co-NP? Forklar."],
    note: "Oppgavenummer 14 er bekreftet i oppgavesettet 2019 aug. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "NP = co-NP. HAM-CYCLE er da i co-NP, og det gir NP ⊆ co-NP og co-NP ⊆ NP." },
      { t: "P = NP, fordi verifikasjon er det samme som å løse problemet." },
      { t: "Ingen konsekvens, fordi co-NP bare er definert for problemer i P." },
      { t: "P = co-NP, fordi HAM-CYCLE er i P." }
    ]
  },
  {
    id: "e18a-5", lecture: 13, theme: 3, year: 2018, term: "august 2018", oppg: 5,
    title: "NP-komplett ved én reduksjon", source: SRC_18A13,
    text: ["Betrakt følgende utsagn (der reduksjonene antas å ta polynomisk tid):", "(i) Et problem B i NP er NP-komplett dersom alle problemer i NP kan reduseres til B.", "(ii) For A, B ∈ NP, der A er NP-komplett: Dersom vi kan redusere fra A til B så er B NP-komplett.", "Forklar kort hvorfor (ii) følger av (i)."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Reduksjon er transitiv. Alle problemer i NP reduserer til A, og A reduserer til B. Summen av to polynomiske kjøretider er polynomisk, så alle reduserer til B." },
      { t: "Utsagnet er usant. Vi må redusere fra B til A for å vise at B er NP-hard." },
      { t: "Utsagnet er sant, men bare hvis A er i P." },
      { t: "Utsagnet er usant, fordi NP-komplette problemer ikke kan reduseres til andre NP-problemer." }
    ]
  },
  {
    id: "e17a-10", lecture: 13, theme: 2, year: 2017, term: "9. august 2017", oppg: 10,
    title: "Stemmer det at P ⊆ co-NP?", source: SRC_17A13,
    text: ["Stemmer det at P ⊆ co-NP? Forklar svært kort."],
    note: "Oppgavenummer 10 er bekreftet i oppgavesettet 2017 aug. Oppgave 9 er flytspørsmålet i forelesning 12 (e17a-9). Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "Ja. Hvis et språk kan avgjøres i polynomisk tid, kan også komplementet avgjøres i polynomisk tid, og dermed verifiseres med et tomt sertifikat." },
      { t: "Nei, fordi co-NP bare inneholder problemer som ikke kan løses i polynomisk tid." },
      { t: "Nei, fordi P og co-NP er like store klasser." },
      { t: "Ja, men bare hvis P = NP." }
    ]
  }
];

// ---------- Øving 13 (INGInious). Flervalgsspørsmål som er kortet. Løsning fra løsningsforslaget. ----------
const OVING_TEMA = { 2: 3, 3: 3, 4: 3, 5: 1, 6: 4, 7: 1, 9: 1, 12: 3, 14: 2, 15: 1, 16: 4, 17: 4, 18: 2, 19: 2, 20: 3, 21: 3 };
const OV13_MULTI = [2, 3, 4, 5, 6, 14, 15, 16, 17, 18, 19, 20, 21];
const ov = (oppg, title, text, options, extra = {}) => ({
  id: "ov13-" + oppg, lecture: 13, theme: OVING_TEMA[oppg], practice: true, multi: OV13_MULTI.includes(oppg), ovNo: "13", oppg, year: 2026, term: "øving 13", support: false,
  title, source: SRC_O13, text, note: "Oppgaven er øving, og den rettes ikke automatisk. Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
  options, ...extra
});

export const OVING_KORT_FOR_F13 = [
  ov(2, "Grunnleggende NPC", ["Hvilke av alternativene stemmer?"], [
    { t: "Alle problemene i NPC kan verifiseres i polynomisk tid." },
    { t: "For at et problem skal være i NP må det kunne løses i polynomisk tid." },
    { t: "Dersom en algoritme løser et problem i NP i polynomisk tid, så kan den også løse alle NP-harde problemer." },
    { t: "Dersom man kan løse ett problem i NPC i polynomisk tid, så kan man løse alle problemer i NP i polynomisk tid." }
  ]),
  ov(3, "Grunnleggende NPC", ["Hvilke av alternativene stemmer?"], [
    { t: "Klassen co-NP består av språkene der komplementet av L kan verifiseres i polynomisk tid." },
    { t: "Et optimeringsproblem er som regel enklere å løse enn et tilhørende bestemmelsesproblem." },
    { t: "En algoritme sies å akseptere et språk L dersom A(x) = 1 for x ∈ L og A(x) = 0 for x ∉ L." },
    { t: "Kodingen av en probleminstans har ingenting å si for hvor komplekst det er å løse problemet." },
    { t: "En instans av et konkret problem er en binær streng." }
  ]),
  ov(4, "Grunnleggende NPC", ["Hvilke av alternativene er bevist sanne?"], [
    { t: "NP-hard ⊆ NP" },
    { t: "P = NP" },
    { t: "P ⊆ co-NP" },
    { t: "P ⊆ NP" },
    { t: "NPC ⊆ NP-hard" },
    { t: "NP ⊆ co-NP" }
  ]),
  ov(5, "Konkrete og abstrakte problemer", ["Hvilke av påstandene om konkrete og abstrakte problemer er sanne?"], [
    { t: "Vi bruker koding (encoding) til å representere instanser av abstrakte problemer på en måte maskinen forstår." },
    { t: "En graf kan brukes direkte som en instans av et konkret problem." },
    { t: "Valget av koding for instanser av et abstrakt problem har ingenting å si for om kjøretiden til det tilsvarende konkrete problemet er polynomisk." },
    { t: "Problemer i P er konkrete beslutningsproblemer." },
    { t: "Problemer i P er abstrakte beslutningsproblemer." },
    { t: "Instansmengden til et konkret problem består av binærstrenger." },
    { t: "En graf kan brukes direkte som en instans av et abstrakt problem." }
  ]),
  ov(6, "Optimerings- og beslutningsproblemer", ["La A være et optimeringsproblem. Vi kan ofte lage et tilsvarende beslutningsproblem B ved å spørre om det finnes en løsning der verdien som optimeres er så og så god. Hvilke av påstandene stemmer?"], [
    { t: "Dersom A kan løses i polynomisk tid, er B i P." },
    { t: "Dersom A kan løses i polynomisk tid, er B i NP." },
    { t: "Dersom B kan løses i polynomisk tid, er A i P." },
    { t: "B er alltid lettere enn A." },
    { t: "Dersom B er NP-komplett, er A NP-hardt." },
    { t: "Dersom B kan løses i polynomisk tid, er A i NP." },
    { t: "A er minst like vanskelig som B." }
  ]),
  ov(7, "Koding av instanser", ["Vi har en rettet graf som en instans til et abstrakt problem. Vi definerer kodingen som konkateneringen av radene i nabomatrisen til grafen. Hva blir den korrekte kodingen for grafen i figuren?"], [
    { t: "01000000" },
    { t: "01100001" },
    { t: "0110000101010010" },
    { t: "0110000101000000" }
  ], { figure: <N13OvingGrafFig /> }),
  ov(9, "Det binære ryggsekkproblemet", ["Det binære ryggsekkproblemet (0-1 knapsack) er som kjent et NP-komplett problem, men vi har tidligere i dette emnet lært at tiden det tar å løse problemet med dynamisk programmering, med n objekter og sekk med størrelse W, er O(nW). Vi kaller denne kjøretiden pseudopolynomisk. Hva betyr dette?"], [
    { t: "nW kan være et uendelig stort tall, og kjøretiden har derfor ingen grense." },
    { t: "Kjøretiden er avhengig av antall bits w man trenger for å representere W, og kjøretiden blir derfor O(n · 2^w)." },
    { t: "Pseudopolynomisk betyr at problemet kan reduseres til fra et NP-komplett problem i polynomisk tid, og derfor ikke kan løses i polynomisk tid." },
    { t: "Dynamisk programmering kan ikke beskjære søketreet i verste tilfelle, og kjøretiden blir da lik den naive løsningen, som er O(2^n)." }
  ]),
  {
    id: "ov13-12", lecture: 13, theme: 3, practice: true, multi: false, ovNo: "13", oppg: 12, year: 2026, term: "øving 13", support: false,
    title: "Stavkapping med etterspørsel er NP-hardt", source: SRC_O13,
    text: [
      "STAVKAPPING MED ETTERSPØRSEL. Input: en stavlengde n, og tre sekvenser med positive heltall: lengder ℓ1…ℓk, priser p1…pk og etterspørsler e1…ek. Alle lengdene er unike. Output: en sekvens s1…sm med positive heltall der Σ sj = n, som maksimerer Σi pi · min{ei, ni}, der ni er antall tall i sekvensen som er lik ℓi.",
      "Vis at problemet er NP-hardt."
    ],
    note: "Oppgaven er øving, og den rettes ikke automatisk. Svaralternativene er laget for kortet. Det riktige svaret er løsningsforslagets reduksjon fra det binære ryggsekkproblemet med unike verdier og vekter. Fasit er fra løsningsforslaget.",
    ownOptions: true,
    options: [
      { t: "Reduser fra ryggsekk med unike verdier og vekter. Sett n = W, lengdene = vektene, prisene = verdiene og etterspørslene = 1. Hver løsning kan oversettes tilbake i polynomisk tid, og verdien bevares." },
      { t: "Reduser fra PARTITION. Sett lengdene til tallene i S og prisene til 0." },
      { t: "Reduser fra SUBSET-SUM. Sett etterspørslene til uendelig, så alle staver kan selges." },
      { t: "Vis at problemet er i NP, siden en løsning kan sjekkes raskt. Da er det NP-hardt." }
    ]
  },
  ov(14, "Beslutningsproblemer og kompleksitetsklasser", ["Hvilke av følgende påstander stemmer?"], [
    { t: "Et problem må være et beslutningsproblem for å tilhøre klassene P og NP." },
    { t: "Alle problemer hvor en løsning kan verifiseres i polynomisk tid tilhører klassen NP." },
    { t: "Klassen NP inneholder ingen beslutningsproblemer." },
    { t: "Et problem kan ikke tilhøre klassen NPC uten å være et beslutningsproblem." },
    { t: "Alle NP-harde problemer er beslutningsproblemer." }
  ]),
  ov(15, "Reduksjon", ["Gitt et beslutningsproblem A som er bevist å være i NP og et beslutningsproblem B som er bevist NP-hardt, hva stemmer?"], [
    { t: "Hvis man finner en polynomisk reduksjon fra A til B, har man vist at A er i NPC." },
    { t: "Hvis man finner en polynomisk reduksjon fra B til A, har man vist at P = NP." },
    { t: "A er i NPC hvis man kan verifisere A i polynomisk tid." },
    { t: "Hvis man finner en polynomisk reduksjon fra A til B har man vist at P = NP." },
    { t: "Hvis man finner en polynomisk reduksjon fra B til A, har man vist at A er i NPC." },
    { t: "B er i NPC hvis man kan verifisere B i polynomisk tid." }
  ]),
  ov(16, "Optimering og terskling", ["Hvilke av følgende påstander stemmer?"], [
    { t: "Vi kan alltid redusere fra terskling til optimering." },
    { t: "Hvis et optimeringsproblem med tilhørende tersklingsproblem er beregningsmessig ekvivalente, kan begge verifiseres i polynomisk tid." },
    { t: "Hvis et optimeringsproblem har et tilhørende tersklingsproblem som kan løses i polynomisk tid, kan optimeringsproblemet også løses i polynomisk tid." },
    { t: "Hvis et optimeringsproblem med tilhørende tersklingsproblem er beregningsmessig ekvivalente, er de to problemene like vanskelige." },
    { t: "Hvis et optimeringsproblem har et tilhørende beslutningsproblem som er i NPC, kan optimeringsproblemet reduseres til beslutningsproblemet i polynomisk tid." },
    { t: "Vi kan alltid redusere mellom terskling og optimering." }
  ]),
  ov(17, "Søkeproblemer og beslutningsproblemer", ["Hvilke av følgende påstander stemmer?"], [
    { t: "Et søkeproblem kan løses i polynomisk tid hvis det tilhørende beslutningsproblemet er i P." },
    { t: "Et søkeproblem kan aldri reduseres til et beslutningsproblem." },
    { t: "Hvis søkeproblemet for en relasjon R kan løses i polynomisk tid, kan R verifiseres i polynomisk tid." },
    { t: "For et NP-komplett beslutningsproblem kan søk etter et sertifikat for en tilhørende NP-vitnerelasjon reduseres til beslutningsproblemet i polynomisk tid." },
    { t: "Et søkeproblem kan reduseres til det tilhørende beslutningsproblemet i polynomisk tid kun hvis beslutningsproblemet er i P." },
    { t: "Hvis et beslutningsproblem kan løses i polynomisk tid, så har det en vitnerelasjon R som kan verifiseres i polynomisk tid." }
  ]),
  ov(18, "P", ["Hvilke av følgende problemer vet vi at tilhører klassen P?"], [
    { t: "Finne ut om en digital krets kan gi 1 som output." },
    { t: "Finne ut om en graf har en sti mellom to noder med lengde ≤ k." },
    { t: "Finne ut om en boolsk 3-CNF-formel er mulig å oppfylle." },
    { t: "Finne ut om et program kommer til å stoppe eller kjøre for alltid." },
    { t: "Sortere en tabell med elementer." },
    { t: "Finne den største mulige klikken (clique) i en graf." },
    { t: "Finne ut om en graf har en hamiltonsykel." },
    { t: "Finne ut om en graf har en sti mellom to noder med lengde ≥ k." },
    { t: "Finne ut om en boolsk 2-CNF-formel er mulig å oppfylle." }
  ]),
  ov(19, "NP", ["Hvilke av følgende problemer vet vi at tilhører klassen NP?"], [
    { t: "Finne den største mulige klikken (clique) i en graf." },
    { t: "Finne ut om en graf har en sti mellom to noder med lengde ≤ k." },
    { t: "Finne ut om en graf har en sti mellom to noder med lengde ≥ k." },
    { t: "Finne ut om en boolsk 2-CNF-formel er mulig å oppfylle." },
    { t: "Finne ut om en graf har en hamiltonsykel." },
    { t: "Finne ut om en digital krets kan gi 1 som output." },
    { t: "Finne ut om et program kommer til å stoppe eller kjøre for alltid." },
    { t: "Finne ut om en boolsk 3-CNF-formel er mulig å oppfylle." },
    { t: "Sortere en tabell med elementer." }
  ]),
  ov(20, "NP-hardt", ["Hvilke av følgende problemer vet vi er NP-harde?"], [
    { t: "Finne ut om en digital krets kan gi 1 som output." },
    { t: "Finne ut om en graf har en hamiltonsykel." },
    { t: "Finne ut om en boolsk 3-CNF-formel er mulig å oppfylle." },
    { t: "Finne ut om en boolsk 2-CNF-formel er mulig å oppfylle." },
    { t: "Sortere en tabell med elementer." },
    { t: "Finne ut om et program kommer til å stoppe eller kjøre for alltid." },
    { t: "Finne ut om en graf har en sti mellom to noder med lengde ≥ k." },
    { t: "Finne ut om en graf har en sti mellom to noder med lengde ≤ k." },
    { t: "Finne den største mulige klikken (clique) i en graf." }
  ]),
  ov(21, "NPC", ["Hvilke av følgende problemer vet vi at tilhører klassen NPC?"], [
    { t: "Finne ut om en boolsk 3-CNF-formel er mulig å oppfylle." },
    { t: "Finne ut om en graf har en hamiltonsykel." },
    { t: "Finne den største mulige klikken (clique) i en graf." },
    { t: "Finne ut om en boolsk 2-CNF-formel er mulig å oppfylle." },
    { t: "Finne ut om en graf har en sti mellom to noder av lengde ≥ k." },
    { t: "Finne ut om en digital krets kan gi 1 som output." },
    { t: "Finne ut om et program kommer til å stoppe eller kjøre for alltid." }
  ])
];
