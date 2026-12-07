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
      { t: "Et sertifikat er et bevis som en verifikasjonsalgoritme kan sjekke raskt sammen med instansen. Ja-svar i NP har sertifikat, og nei-svar i co-NP har sertifikat.", ok: true },
      { t: "Et sertifikat er løsningen, og den finnes alltid raskt. NP betyr at vi kan finne løsningen i polynomisk tid.", ok: false },
      { t: "Et sertifikat er et tall som viser kjøretiden til algoritmen.", ok: false },
      { t: "Co-NP har ingen sertifikater, fordi nei-svar aldri kan bevises.", ok: false }
    ],
    steps: [
      "En verifikasjonsalgoritme tar inn instansen og et sertifikat. Den svarer ja eller nei.",
      "Sertifikatet kan være hva som helst, bare det gjør det mulig å sjekke svaret raskt.",
      "NP: svaret er ja, og det finnes et sertifikat som verifiseres. co-NP: svaret er nei, og det finnes et sertifikat for nei-svaret. [[green:Hovedpoenget er at sertifikatet må finnes og kunne sjekkes raskt.]]"
    ],
    thinking: ["Hva må være sant om sertifikatet, for at instansen skal være i NP?"],
    traps: [
      { t: "Sertifikat er løsningen og den finnes raskt", why: "NP handler om å sjekke et ja-svar raskt, ikke om å finne løsningen raskt." }
    ],
    answer: "[[green:Et sertifikat er et bevis på at svaret er ja (NP) eller nei (co-NP), som verifiseres i polynomisk tid.]]"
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
      { t: "Lurvik har feil retning. Reduksjonen B til A gir: hvis B er vanskelig, må A være vanskelig. Det motsatte følger ikke.", ok: true },
      { t: "Lurvik har rett: A er enklere enn B, og om A er vanskelig, er B også vanskelig.", ok: false },
      { t: "Lurvik har rett, men bare hvis reduksjonen tar eksponentiell tid.", ok: false },
      { t: "En reduksjon mellom to problemer sier ingenting om hvor vanskelige de er.", ok: false }
    ],
    steps: [
      "Reduksjonen fra B til A: en løsning på A gir en løsning på B, og reduksjonen er billig.",
      "Dermed kan vi ikke løse B uten å løse A. Hvis B er vanskelig, må A også være vanskelig.",
      "Lurviks påstand om at A er enklere, og at A-vanskelig gir B-vanskelig, er den motsatte implikasjonen. [[green:Retningen er det som avgjør hva vi kan konkludere.]]"
    ],
    thinking: ["Hvis B er vanskelig, kan vi da løse B ved å løse A? Hva følger av det?"],
    traps: [
      { t: "A er enklere enn B", why: "Pilen går fra B til A. Det sier at A er minst like vanskelig som B, ikke at A er enklere." }
    ],
    answer: "[[green:Lurvik har riktig intuisjon om retningen, men feil konklusjon. Hvis B ≤P A, er A minst like vanskelig som B.]]"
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
      { t: "f må ta minst eksponentiell tid. En raskere f ville gitt en raskere løser for A. For g kan vi ikke si noe, fordi det finnes polynomiske reduksjoner fra B til A.", ok: true },
      { t: "Begge må være eksponentielle, fordi A og B er like vanskelige.", ok: false },
      { t: "Begge kan være polynomiske, fordi B er polynomisk.", ok: false },
      { t: "f kan være polynomisk, fordi reduksjoner alltid er raskere enn problemet de reduserer.", ok: false }
    ],
    steps: [
      "Hvis f tok subeksponentiell tid, ville også f(x) ha subeksponentiell lengde. Den polynomiske løseren for B på f(x) ville da gitt en subeksponentiell løser for A. [[green:Dermed må f ta minst eksponentiell tid.]]",
      "For g: B er polynomisk, så vi kan løse B og så velge en fast instans av A med riktig svar. Det gir en polynomisk reduksjon fra B til A.",
      "Den polynomiske konstruksjonen viser bare hva som er mulig. Kjøretiden til den konkrete funksjonen g som Lurvik fant, er ukjent."
    ],
    thinking: ["Hva ville skje om f var polynomisk? Hva ville g trengt for å være polynomisk?"],
    traps: [
      { t: "Begge eksponentielle", why: "B har en polynomisk løser. En reduksjon fra B til A trenger ikke å være eksponentiell." },
      { t: "f polynomisk fordi reduksjoner er raske", why: "En reduksjon kan være så dyr som problemet den oversetter til. Med f polynomisk ville A bli polynomisk." }
    ],
    answer: "[[green:f må ta minst eksponentiell tid. Den konkrete kjøretiden til g kan vi ikke utlede.]]"
  },
  {
    id: "e23a-6", lecture: 13, theme: 3, year: 2023, term: "august 2023", oppg: 6,
    title: "Konsekvensen av en polynomisk NPC-løser", source: SRC_23A13,
    text: ["Hva er konsekvensen av å finne en polynomisk algoritme for et problem i NPC?"],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "P = NP, fordi alle problemer i NP da kan reduseres til problemet og løses i polynomisk tid.", ok: true },
      { t: "Ingen konsekvens. NPC-problemer er bare vanskelige for store instanser.", ok: false },
      { t: "Alle problemer i P blir NP-komplette.", ok: false },
      { t: "Alle problemer i NP blir NP-harde, men ikke NP-komplette.", ok: false }
    ],
    steps: [
      "Et NPC-problem er NP-hardt, så alle problemer i NP reduserer til det i polynomisk tid.",
      "Kjør reduksjonen og så den polynomiske algoritmen for NPC-problemet. Da kan vi løse alle problemer i NP i polynomisk tid.",
      "Det betyr P = NP. [[green:Det er åpent om P = NP er sant, så dette er en konsekvens, ikke en påstand om at det er bevist.]]"
    ],
    thinking: ["Hva må vi kunne gjøre med hvert problem i NP, for å løse det i polynomisk tid?"],
    traps: [
      { t: "Ingen konsekvens", why: "NPC betyr at alle problemer i NP reduserer til det. En rask løser for ett av dem gjelder for alle." }
    ],
    answer: "[[green:P = NP.]] Alle problemer i NP kan da løses i polynomisk tid."
  },
  {
    id: "e19a-gl", lecture: 13, theme: 2, year: 2019, term: "august 2019", oppg: 14,
    title: "Verifikasjon av komplementet til HAM-CYCLE", source: SRC_19A13,
    text: ["Din venn Gløgsund mener hun har funnet en verifikasjonsalgoritme med polynomisk kjøretid for komplementet til HAM-CYCLE. Om hun har rett, hvilke konsekvenser har det for forholdet mellom klassene P, NP og co-NP? Forklar."],
    note: "Oppgavenummer 14 er bekreftet i oppgavesettet 2019 aug. Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "NP = co-NP. HAM-CYCLE er da i co-NP, og det gir NP ⊆ co-NP og co-NP ⊆ NP.", ok: true },
      { t: "P = NP, fordi verifikasjon er det samme som å løse problemet.", ok: false },
      { t: "Ingen konsekvens, fordi co-NP bare er definert for problemer i P.", ok: false },
      { t: "P = co-NP, fordi HAM-CYCLE er i P.", ok: false }
    ],
    steps: [
      "Komplementet av HAM-CYCLE kan verifiseres i polynomisk tid. Da er HAM-CYCLE i co-NP.",
      "Alle problemer i NP reduserer til HAM-CYCLE. Derfor kan komplementet av et problem i NP verifiseres, og NP ⊆ co-NP.",
      "Hvis NP ⊆ co-NP, kan vi ta komplementet av begge sider og få co-NP ⊆ NP. [[green:Dermed er NP = co-NP.]] Vi kan ikke si noe spesielt om P."
    ],
    thinking: ["Hva betyr det at både et problem og dets komplement er verifiserbare?"],
    traps: [
      { t: "P = NP", why: "Verifikasjon av et nei-svar gir co-NP. Det sier ikke at et problem kan løses i polynomisk tid." }
    ],
    answer: "[[green:NP = co-NP.]] Vi kan ikke konkludere noe spesielt om P."
  },
  {
    id: "e18a-5", lecture: 13, theme: 3, year: 2018, term: "august 2018", oppg: 5,
    title: "NP-komplett ved én reduksjon", source: SRC_18A13,
    text: ["Betrakt følgende utsagn (der reduksjonene antas å ta polynomisk tid):", "(i) Et problem B i NP er NP-komplett dersom alle problemer i NP kan reduseres til B.", "(ii) For A, B ∈ NP, der A er NP-komplett: Dersom vi kan redusere fra A til B så er B NP-komplett.", "Forklar kort hvorfor (ii) følger av (i)."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Reduksjon er transitiv. Alle problemer i NP reduserer til A, og A reduserer til B. Summen av to polynomiske kjøretider er polynomisk, så alle reduserer til B.", ok: true },
      { t: "Utsagnet er usant. Vi må redusere fra B til A for å vise at B er NP-hard.", ok: false },
      { t: "Utsagnet er sant, men bare hvis A er i P.", ok: false },
      { t: "Utsagnet er usant, fordi NP-komplette problemer ikke kan reduseres til andre NP-problemer.", ok: false }
    ],
    steps: [
      "Fra (i): for å vise at B er NP-komplett, må alle problemer i NP reduseres til B.",
      "A er NP-komplett, så alle problemer i NP reduserer til A.",
      "Reduksjon er transitiv: C ≤P A og A ≤P B gir C ≤P B. [[green:To polynomiske kjøretider summert er fortsatt polynomisk.]] Dermed er B NP-hard, og siden B er i NP, er B NP-komplett."
    ],
    thinking: ["Hvordan kan vi gå fra et problem i NP til B, når vi har en reduksjon fra A til B?"],
    traps: [
      { t: "Redusere fra B til A", why: "Det viser ingenting om B. Vi må redusere fra det kjente NPC-problemet A til B." }
    ],
    answer: "[[green:Fordi reduksjon er transitiv. Alle problemer i NP reduserer til A, og A reduserer til B.]]"
  },
  {
    id: "e17a-10", lecture: 13, theme: 2, year: 2017, term: "9. august 2017", oppg: 10,
    title: "Stemmer det at P ⊆ co-NP?", source: SRC_17A13,
    text: ["Stemmer det at P ⊆ co-NP? Forklar svært kort."],
    note: "Oppgavenummer 10 er bekreftet i oppgavesettet 2017 aug. Oppgave 9 er flytspørsmålet i forelesning 12 (e17a-9). Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "Ja. Hvis et språk kan avgjøres i polynomisk tid, kan også komplementet avgjøres i polynomisk tid, og dermed verifiseres med et tomt sertifikat.", ok: true },
      { t: "Nei, fordi co-NP bare inneholder problemer som ikke kan løses i polynomisk tid.", ok: false },
      { t: "Nei, fordi P og co-NP er like store klasser.", ok: false },
      { t: "Ja, men bare hvis P = NP.", ok: false }
    ],
    steps: [
      "Anta at L ∈ P. Da kan vi avgjøre L i polynomisk tid.",
      "Vi kan avgjøre komplementet ved å snu svaret: ja blir nei, og nei blir ja.",
      "Dermed kan komplementet verifiseres i polynomisk tid, uten sertifikat. [[green:Altså er komplementet i NP, og L er i co-NP.]]"
    ],
    thinking: ["Hva trenger du for å avgjøre komplementet av et språk du allerede kan avgjøre?"],
    traps: [
      { t: "P = NP", why: "Det trengs ikke. Inkluderingen følger direkte av at vi kan snu svaret til en polynomisk algoritme." }
    ],
    answer: "[[green:Ja.]] Hvis L ∈ P, er komplementet også i P, og derfor i co-NP."
  }
];

// ---------- Øving 13 (INGInious). Flervalgsspørsmål som er kortet. Løsning fra løsningsforslaget. ----------
const OVING_TEMA = { 2: 3, 3: 3, 4: 3, 5: 1, 6: 4, 7: 1, 9: 1, 12: 3, 14: 2, 15: 1, 16: 4, 17: 4, 18: 2, 19: 2, 20: 3, 21: 3 };
const ov = (oppg, title, text, options, answer, steps, extra = {}) => ({
  id: "ov13-" + oppg, lecture: 13, theme: OVING_TEMA[oppg], practice: true, multi: options.filter(o => o.ok).length > 1, ovNo: "13", oppg, year: 2026, term: "øving 13", support: false,
  title, source: SRC_O13, text, note: "Oppgaven er øving, og den rettes ikke automatisk. Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.",
  options, steps, thinking: [], traps: [], answer, ...extra
});

export const OVING_KORT_FOR_F13 = [
  ov(2, "Grunnleggende NPC", ["Hvilke av alternativene stemmer?"], [
    { t: "Alle problemene i NPC kan verifiseres i polynomisk tid.", ok: true },
    { t: "For at et problem skal være i NP må det kunne løses i polynomisk tid.", ok: false },
    { t: "Dersom en algoritme løser et problem i NP i polynomisk tid, så kan den også løse alle NP-harde problemer.", ok: false },
    { t: "Dersom man kan løse ett problem i NPC i polynomisk tid, så kan man løse alle problemer i NP i polynomisk tid.", ok: true }
  ], "[[green:Første og siste alternativ er riktige.]] NP-komplette problemer er i NP, og derfor kan de verifiseres i polynomisk tid.", [
    "En NPC-problem er i NP, og da kan ja-svar verifiseres i polynomisk tid.",
    "Alle problemer i NP reduserer til et NPC-problem, så en rask løser for det gir raske løsere for hele NP.",
    "NP betyr ikke at problemet kan løses raskt. Det betyr at ja-svar kan verifiseres raskt."
  ]),
  ov(3, "Grunnleggende NPC", ["Hvilke av alternativene stemmer?"], [
    { t: "Klassen co-NP består av språkene der komplementet av L kan verifiseres i polynomisk tid.", ok: true },
    { t: "Et optimeringsproblem er som regel enklere å løse enn et tilhørende bestemmelsesproblem.", ok: false },
    { t: "En algoritme sies å akseptere et språk L dersom A(x) = 1 for x ∈ L og A(x) = 0 for x ∉ L.", ok: false },
    { t: "Kodingen av en probleminstans har ingenting å si for hvor komplekst det er å løse problemet.", ok: false },
    { t: "En instans av et konkret problem er en binær streng.", ok: true }
  ], "[[green:Første og siste alternativ er riktige.]] Et språk aksepteres når A(x) = 1 for x ∈ L. Det kreves ikke at A stopper med 0 for x ∉ L.", [
    "co-NP er komplementene til NP-språk, og de har sertifikater for nei-svar.",
    "Koding har mye å si. Ryggsekkproblemet er et eksempel der kodingen avgjør om kjøretiden er polynomisk."
  ]),
  ov(4, "Grunnleggende NPC", ["Hvilke av alternativene er bevist sanne?"], [
    { t: "NP-hard ⊆ NP", ok: false },
    { t: "P = NP", ok: false },
    { t: "P ⊆ co-NP", ok: true },
    { t: "P ⊆ NP", ok: true },
    { t: "NPC ⊆ NP-hard", ok: true },
    { t: "NP ⊆ co-NP", ok: false }
  ], "[[green:P ⊆ co-NP, P ⊆ NP og NPC ⊆ NP-hard.]] P = NP er ikke bevist, og NP ⊆ co-NP er ikke bevist.", [
    "P ⊆ NP: alle problemer som kan løses raskt, kan også verifiseres raskt.",
    "NPC ⊆ NP-hard: per definisjon er NPC både NP-hard og i NP."
  ]),
  ov(5, "Konkrete og abstrakte problemer", ["Hvilke av påstandene om konkrete og abstrakte problemer er sanne?"], [
    { t: "Vi bruker koding (encoding) til å representere instanser av abstrakte problemer på en måte maskinen forstår.", ok: true },
    { t: "En graf kan brukes direkte som en instans av et konkret problem.", ok: false },
    { t: "Valget av koding for instanser av et abstrakt problem har ingenting å si for om kjøretiden til det tilsvarende konkrete problemet er polynomisk.", ok: false },
    { t: "Problemer i P er konkrete beslutningsproblemer.", ok: true },
    { t: "Problemer i P er abstrakte beslutningsproblemer.", ok: false },
    { t: "Instansmengden til et konkret problem består av binærstrenger.", ok: true },
    { t: "En graf kan brukes direkte som en instans av et abstrakt problem.", ok: true }
  ], "[[green:Fire påstander er riktige.]] Konkrete problemer har binærstrenger som instanser. Abstrakte problemer kan ha grafer direkte, men da må vi velge en koding før vi kan måle tid.", [
    "Konkret: instansene er binærstrenger. Abstrakt: instansene er objekter, for eksempel grafer.",
    "Kodingen avgjør hvor lang input er. Derfor avgjør den om kjøretiden er polynomisk."
  ]),
  ov(6, "Optimerings- og beslutningsproblemer", ["La A være et optimeringsproblem. Vi kan ofte lage et tilsvarende beslutningsproblem B ved å spørre om det finnes en løsning der verdien som optimeres er så og så god. Hvilke av påstandene stemmer?"], [
    { t: "Dersom A kan løses i polynomisk tid, er B i P.", ok: true },
    { t: "Dersom A kan løses i polynomisk tid, er B i NP.", ok: true },
    { t: "Dersom B kan løses i polynomisk tid, er A i P.", ok: false },
    { t: "B er alltid lettere enn A.", ok: false },
    { t: "Dersom B er NP-komplett, er A NP-hardt.", ok: true },
    { t: "Dersom B kan løses i polynomisk tid, er A i NP.", ok: false },
    { t: "A er minst like vanskelig som B.", ok: true }
  ], "[[green:Fire påstander er riktige.]] A er et optimeringsproblem, og kan derfor ikke være i P eller NP. Men hvis A kan løses raskt, kan vi løse B raskt ved å sjekke den optimale verdien mot kravet i B.", [
    "A minst like vanskelig som B: alt som løser A, løser også B.",
    "Dersom B er NP-komplett, er B NP-hard, og da er A NP-hard fordi vi kan løse B med A."
  ]),
  ov(7, "Koding av instanser", ["Vi har en rettet graf som en instans til et abstrakt problem. Vi definerer kodingen som konkateneringen av radene i nabomatrisen til grafen. Hva blir den korrekte kodingen for grafen i figuren?"], [
    { t: "01000000", ok: false },
    { t: "01100001", ok: false },
    { t: "0110000101010010", ok: false },
    { t: "0110000101000000", ok: true }
  ], "[[green:0110000101000000]] Nabomatrisen har radene 0110, 0001, 0100 og 0000.", [
    "Les nabomatrisen rad for rad: 0110 · 0001 · 0100 · 0000.",
    "Grafen har kantene 1 → 2, 1 → 3, 2 → 4 og 3 → 2."
  ], { figure: <N13OvingGrafFig /> }),
  ov(9, "Det binære ryggsekkproblemet", ["Det binære ryggsekkproblemet (0-1 knapsack) er som kjent et NP-komplett problem, men vi har tidligere i dette emnet lært at tiden det tar å løse problemet med dynamisk programmering, med n objekter og sekk med størrelse W, er O(nW). Vi kaller denne kjøretiden pseudopolynomisk. Hva betyr dette?"], [
    { t: "nW kan være et uendelig stort tall, og kjøretiden har derfor ingen grense.", ok: false },
    { t: "Kjøretiden er avhengig av antall bits w man trenger for å representere W, og kjøretiden blir derfor O(n · 2^w).", ok: true },
    { t: "Pseudopolynomisk betyr at problemet kan reduseres til fra et NP-komplett problem i polynomisk tid, og derfor ikke kan løses i polynomisk tid.", ok: false },
    { t: "Dynamisk programmering kan ikke beskjære søketreet i verste tilfelle, og kjøretiden blir da lik den naive løsningen, som er O(2^n).", ok: false }
  ], "[[green:Kjøretiden er polynomisk i tallverdien W, men ikke i antall bits w.]] Derfor er den pseudopolynomisk.", [
    "Input-størrelsen er antall bits. W trenger bare w = lg W bits.",
    "Når W er eksponentiell i w, er n · W eksponentiell i input-størrelsen."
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
      { t: "Reduser fra ryggsekk med unike verdier og vekter. Sett n = W, lengdene = vektene, prisene = verdiene og etterspørslene = 1. Hver løsning kan oversettes tilbake i polynomisk tid, og verdien bevares.", ok: true },
      { t: "Reduser fra PARTITION. Sett lengdene til tallene i S og prisene til 0.", ok: false },
      { t: "Reduser fra SUBSET-SUM. Sett etterspørslene til uendelig, så alle staver kan selges.", ok: false },
      { t: "Vis at problemet er i NP, siden en løsning kan sjekkes raskt. Da er det NP-hardt.", ok: false }
    ],
    steps: [
      "Velg et NP-hardt problem å redusere fra: binær ryggsekk med unike verdier og vekter (oppgave 10 viser at det er NP-hardt).",
      "Sett n = W, lengdene til vektene, prisene til verdiene og etterspørslene til 1. Lengdene er unike, fordi vektene er unike.",
      "En løsning av stavkappingen gir en ryggsekkløsning med samme verdi, og omvendt. Dermed er stavkapping NP-hardt. [[green:Reduksjonen går fra ryggsekk til stavkapping, og svaret bevares i begge retninger.]]"
    ],
    thinking: ["Hvilket problem skal vi redusere fra, og hva skal etterspørselen være for at stavkappingen blir ryggsekken?"],
    traps: [
      { t: "Redusere fra PARTITION med priser 0", why: "Da blir prisene ikke verdiene i ryggsekken, og verdien i stavkappingen bevares ikke." }
    ],
    answer: "[[green:Reduser fra ryggsekk med unike vekter og verdier, med etterspørsel 1 for hver stav.]] Det viser at stavkapping er NP-hardt."
  },
  ov(14, "Beslutningsproblemer og kompleksitetsklasser", ["Hvilke av følgende påstander stemmer?"], [
    { t: "Et problem må være et beslutningsproblem for å tilhøre klassene P og NP.", ok: true },
    { t: "Alle problemer hvor en løsning kan verifiseres i polynomisk tid tilhører klassen NP.", ok: false },
    { t: "Klassen NP inneholder ingen beslutningsproblemer.", ok: false },
    { t: "Et problem kan ikke tilhøre klassen NPC uten å være et beslutningsproblem.", ok: true },
    { t: "Alle NP-harde problemer er beslutningsproblemer.", ok: false }
  ], "[[green:Første og fjerde alternativ er riktige.]] NP-harde problemer trenger ikke være beslutningsproblemer. NPC-problemer må være det, fordi de er i NP.", [
    "NP og P er klasser av beslutningsproblemer.",
    "Et optimeringsproblem kan være NP-hardt, men det er ikke i NP."
  ]),
  ov(15, "Reduksjon", ["Gitt et beslutningsproblem A som er bevist å være i NP og et beslutningsproblem B som er bevist NP-hardt, hva stemmer?"], [
    { t: "Hvis man finner en polynomisk reduksjon fra A til B, har man vist at A er i NPC.", ok: false },
    { t: "Hvis man finner en polynomisk reduksjon fra B til A, har man vist at P = NP.", ok: false },
    { t: "A er i NPC hvis man kan verifisere A i polynomisk tid.", ok: false },
    { t: "Hvis man finner en polynomisk reduksjon fra A til B har man vist at P = NP.", ok: false },
    { t: "Hvis man finner en polynomisk reduksjon fra B til A, har man vist at A er i NPC.", ok: true },
    { t: "B er i NPC hvis man kan verifisere B i polynomisk tid.", ok: true }
  ], "[[green:Reduksjonen fra B til A og verifiseringen av B gir NPC.]] B er allerede NP-hard, så å verifisere B i polynomisk tid gjør den NPC. En reduksjon fra B til A gjør A NP-hard.", [
    "A er i NP, og en reduksjon fra det NP-harde B til A gjør A NP-hard.",
    "Reduksjonen fra A til B sier ikke noe om P = NP. Vi vet ikke om A eller B kan løses raskt."
  ]),
  ov(16, "Optimering og terskling", ["Hvilke av følgende påstander stemmer?"], [
    { t: "Vi kan alltid redusere fra terskling til optimering.", ok: true },
    { t: "Hvis et optimeringsproblem med tilhørende tersklingsproblem er beregningsmessig ekvivalente, kan begge verifiseres i polynomisk tid.", ok: false },
    { t: "Hvis et optimeringsproblem har et tilhørende tersklingsproblem som kan løses i polynomisk tid, kan optimeringsproblemet også løses i polynomisk tid.", ok: false },
    { t: "Hvis et optimeringsproblem med tilhørende tersklingsproblem er beregningsmessig ekvivalente, er de to problemene like vanskelige.", ok: true },
    { t: "Hvis et optimeringsproblem har et tilhørende beslutningsproblem som er i NPC, kan optimeringsproblemet reduseres til beslutningsproblemet i polynomisk tid.", ok: true },
    { t: "Vi kan alltid redusere mellom terskling og optimering.", ok: false }
  ], "[[green:Tre påstander er riktige.]] Vi kan alltid redusere fra terskling til optimering. Motsatt vei krever et begrenset verdiområde og binærsøk.", [
    "Terskling til optimering: kjør optimeringsalgoritmen og sjekk om resultatet oppfyller terskelen.",
    "Optimering til terskling: prøv flere terskler med binærsøk. For heltall bruker søket logaritmisk mange spørsmål i intervallstørrelsen. Et eksponentielt stort intervall går fint når grensene har polynomisk bitlengde."
  ]),
  ov(17, "Søkeproblemer og beslutningsproblemer", ["Hvilke av følgende påstander stemmer?"], [
    { t: "Et søkeproblem kan løses i polynomisk tid hvis det tilhørende beslutningsproblemet er i P.", ok: false },
    { t: "Et søkeproblem kan aldri reduseres til et beslutningsproblem.", ok: false },
    { t: "Hvis søkeproblemet for en relasjon R kan løses i polynomisk tid, kan R verifiseres i polynomisk tid.", ok: false },
    { t: "For et NP-komplett beslutningsproblem kan søk etter et sertifikat for en tilhørende NP-vitnerelasjon reduseres til beslutningsproblemet i polynomisk tid.", ok: true },
    { t: "Et søkeproblem kan reduseres til det tilhørende beslutningsproblemet i polynomisk tid kun hvis beslutningsproblemet er i P.", ok: false },
    { t: "Hvis et beslutningsproblem kan løses i polynomisk tid, så har det en vitnerelasjon R som kan verifiseres i polynomisk tid.", ok: true }
  ], "[[green:To påstander er riktige.]] Et beslutningsproblem i P har en vitnerelasjon som kan verifiseres i polynomisk tid: den ignorerer sertifikatet og løser problemet. For den andre riktige påstanden bygger vi et sertifikat bit for bit.", [
    "Faktorisering: beslutningsproblemet er i P, men vi kjenner ingen polynomisk løser for søkeproblemet.",
    "Spør om det finnes et gyldig sertifikat med et bestemt prefiks. Dette spørsmålet er i NP når sertifikatet er polynomisk kort og kan verifiseres i polynomisk tid. Dermed kan spørsmålet reduseres til det NP-komplette beslutningsproblemet."
  ]),
  ov(18, "P", ["Hvilke av følgende problemer vet vi at tilhører klassen P?"], [
    { t: "Finne ut om en digital krets kan gi 1 som output.", ok: false },
    { t: "Finne ut om en graf har en sti mellom to noder med lengde ≤ k.", ok: true },
    { t: "Finne ut om en boolsk 3-CNF-formel er mulig å oppfylle.", ok: false },
    { t: "Finne ut om et program kommer til å stoppe eller kjøre for alltid.", ok: false },
    { t: "Sortere en tabell med elementer.", ok: false },
    { t: "Finne den største mulige klikken (clique) i en graf.", ok: false },
    { t: "Finne ut om en graf har en hamiltonsykel.", ok: false },
    { t: "Finne ut om en graf har en sti mellom to noder med lengde ≥ k.", ok: false },
    { t: "Finne ut om en boolsk 2-CNF-formel er mulig å oppfylle.", ok: true }
  ], "[[green:Sti ≤ k og 2-CNF er i P.]] Den korteste stien finnes med BFS. 2-CNF kan avgjøres i polynomisk tid. Kretstilfredsstillelse, 3-CNF-SAT, hamiltonsykel og lang enkel sti er NP-komplette. Stoppeproblemet er uavgjørbart. Sortering og største klikk spør etter en løsning.", [
    "Med vekt 1 på alle kanter gir korteste sti antall kanter, og da kan vi sjekke mot k.",
    "Sortering er ikke et beslutningsproblem, og kan derfor ikke være i P."
  ]),
  ov(19, "NP", ["Hvilke av følgende problemer vet vi at tilhører klassen NP?"], [
    { t: "Finne den største mulige klikken (clique) i en graf.", ok: false },
    { t: "Finne ut om en graf har en sti mellom to noder med lengde ≤ k.", ok: true },
    { t: "Finne ut om en graf har en sti mellom to noder med lengde ≥ k.", ok: true },
    { t: "Finne ut om en boolsk 2-CNF-formel er mulig å oppfylle.", ok: true },
    { t: "Finne ut om en graf har en hamiltonsykel.", ok: true },
    { t: "Finne ut om en digital krets kan gi 1 som output.", ok: true },
    { t: "Finne ut om et program kommer til å stoppe eller kjøre for alltid.", ok: false },
    { t: "Finne ut om en boolsk 3-CNF-formel er mulig å oppfylle.", ok: true },
    { t: "Sortere en tabell med elementer.", ok: false }
  ], "[[green:Seks problemer er i NP.]] Ja-svar har et sertifikat som kan verifiseres. Stoppeproblemet er et uavgjørbart beslutningsproblem. Største klikk og sortering spør etter en løsning.", [
    "P ⊆ NP, så alle problemene som er i P er også i NP.",
    "Stoppeproblemet er ikke polynomisk verifiserbart. Ingen program kan avgjøre det."
  ]),
  ov(20, "NP-hardt", ["Hvilke av følgende problemer vet vi er NP-harde?"], [
    { t: "Finne ut om en digital krets kan gi 1 som output.", ok: true },
    { t: "Finne ut om en graf har en hamiltonsykel.", ok: true },
    { t: "Finne ut om en boolsk 3-CNF-formel er mulig å oppfylle.", ok: true },
    { t: "Finne ut om en boolsk 2-CNF-formel er mulig å oppfylle.", ok: false },
    { t: "Sortere en tabell med elementer.", ok: false },
    { t: "Finne ut om et program kommer til å stoppe eller kjøre for alltid.", ok: true },
    { t: "Finne ut om en graf har en sti mellom to noder med lengde ≥ k.", ok: true },
    { t: "Finne ut om en graf har en sti mellom to noder med lengde ≤ k.", ok: false },
    { t: "Finne den største mulige klikken (clique) i en graf.", ok: true }
  ], "[[green:Seks problemer er NP-harde.]] Problemer i P kan ikke være NP-harde, med mindre P = NP. Sortering er ikke NP-hardt, fordi det kan løses i polynomisk tid.", [
    "Noen definisjoner av NP-hardhet gjelder bare beslutningsproblemer. Her tar vi med også optimerings- og søkeproblemer.",
    "NP-hardhet betyr at alt i NP reduserer til problemet. Det trenger ikke være i NP."
  ]),
  ov(21, "NPC", ["Hvilke av følgende problemer vet vi at tilhører klassen NPC?"], [
    { t: "Finne ut om en boolsk 3-CNF-formel er mulig å oppfylle.", ok: true },
    { t: "Finne ut om en graf har en hamiltonsykel.", ok: true },
    { t: "Finne den største mulige klikken (clique) i en graf.", ok: false },
    { t: "Finne ut om en boolsk 2-CNF-formel er mulig å oppfylle.", ok: false },
    { t: "Finne ut om en graf har en sti mellom to noder av lengde ≥ k.", ok: true },
    { t: "Finne ut om en digital krets kan gi 1 som output.", ok: true },
    { t: "Finne ut om et program kommer til å stoppe eller kjøre for alltid.", ok: false }
  ], "[[green:Fire problemer er NPC.]] Et NPC-problem må være både NP-hardt og i NP. Klikk er ikke et beslutningsproblem i denne formen, og stopp-problemet er ikke i NP.", [
    "NPC = NP-hard + i NP. Svarene for 19 og 20 gir de problemene som oppfyller begge kravene.",
    "2-CNF er i P, og da kan det ikke være NP-komplett med mindre P = NP."
  ])
];
