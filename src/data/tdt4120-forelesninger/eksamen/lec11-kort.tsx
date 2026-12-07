// @ts-nocheck
// Eksamenskort og øvingskort for forelesning 11 (korteste vei fra alle til alle).
// Oppgavetekstene er originale fra eksamen og øvingen. Fasiten er kontrollert mot løsningsforslagene (losn).
// Svaralternativene er laget for kortene der oppgaven er fritekst eller bare har en celle som spørsmål,
// og er merket «ownOptions». Kortet e24a-15 er flyttet hit fra ekstra-eksamenskort.tsx.
import { OppgFigD2Pi16, OppgFigD3Pi17, OppgFigT3 } from "../forelesning-11/lec11-oppgavefigurer";

const SRC_16D = { oppg: "2016.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2016.des.tdt4120.losn.no.pdf" };
const SRC_17A = { oppg: "2017.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.aug.tdt4120.losn.no.pdf" };
const SRC_17D = { oppg: "2017.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.des.tdt4120.losn.no.pdf" };
const SRC_19A = { oppg: "2019.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.aug.tdt4120.losn.no.pdf" };
const SRC_19N = { oppg: "2019.nov.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.nov.tdt4120.losn.no.pdf" };
const SRC_21A = { oppg: "2021.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2021.aug.tdt4120.losn.no.pdf" };
const SRC_23A = { oppg: "2023.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2023.aug.tdt4120.losn.no.pdf" };
const SRC_24A = { oppg: "2024.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2024.aug.tdt4120.losn.no.pdf" };
const SRC_26A = { oppg: "2026.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2026.aug.tdt4120.losn.no.pdf" };
const SRC_18A = { oppg: "2018.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2018.aug.tdt4120.losn.no.pdf" };
const SRC_18D = { oppg: "2018.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2018.des.tdt4120.losn.no.pdf" };
const SRC_O11 ={ oppg: "Øving 11, INGInious (arkiv)", oppgUrl: "https://algdat.idi.ntnu.no/inginious/course/TDT4120-2026/11", losn: "lf-11 (løsningsforslag til øving 11)" };

// Visningsnummeret for temaene i forelesning 11 (ID → nummer i rekkefølgen). Kortene viser nummeret, ikke ID-en.
export const TEMA_NUMMER_11 = { 3: 4, 4: 5, 5: 3 };
export const medTemaNummer11 = card => (card.lecture === 11 ? { ...card, temaNummer: TEMA_NUMMER_11[card.theme] ?? card.theme } : card);

const EXAM_CARDS_PART_LEC11_KILDE = [
  // ---- Flyttet hit fra andre filer ----
  // (e24a-15 står her først. Teksten og svaralternativene er uendret fra ekstra-eksamenskort.tsx.)

  {
    id: "e16d-16", lecture: 11, theme: 3, year: 2016, term: "17. desember 2016", oppg: 16,
    title: "Floyd-Warshall: D(3) og Π(3) fra figur 3", source: SRC_16D, figure: <OppgFigD2Pi16 />,
    text: ["Under en kjøring av Floyd-Warshall er D(2) og Π(2) som angitt i figur 3. Hva blir D(3) og Π(3)?", "Fyll ut tabellene. Vi antar en implementasjon som i læreboka, der hver iterasjon k lager nye tabeller D(k) og Π(k)."],
    note: "Originalen ber om hele tabellene. Her er spørsmålet begrenset til cellen (4, 1), og svaralternativene er laget for kortet. Hele fasiten står under.",
    ownOptions: true,
    options: [
      { t: "D(3) på (4, 1) = 0, og Π(3) på (4, 1) = 3", ok: true },
      { t: "D(3) på (4, 1) = 1, og Π(3) på (4, 1) = 3", ok: false },
      { t: "D(3) på (4, 1) = ∞, og Π(3) på (4, 1) = NIL", ok: false },
      { t: "D(3) på (4, 1) = 0, og Π(3) på (4, 1) = 4", ok: false }
    ],
    steps: [
      "Runde k = 3. For cellen (4, 1) sammenligner vi d(2)_41 = ∞ med d(2)_43 + d(2)_31 = −1 + 1 = 0.",
      "0 er mindre enn ∞, så vi oppdaterer. [[green:D(3) på (4, 1) = 0.]]",
      "Forgjengeren tas fra den siste biten av den nye stien, fra 3 til 1: π(3)_41 = π(2)_31 = 3. [[green:Π(3) på (4, 1) = 3.]]",
      "Resten av tabellene: D(3) = [0 3 ∞ 7; ∞ 0 ∞ 4; 1 2 0 6; 0 1 −1 0], og Π(3) = [NIL 1 NIL 2; NIL NIL NIL 2; 3 3 NIL 2; 3 3 4 NIL]."
    ],
    thinking: ["Hvilke to tall legges sammen, og hvilken forgjenger skal settes inn?"],
    traps: [
      { t: "π(3)_41 = 4", why: "Forgjengeren er fra den siste biten av stien, altså π_kj = π_31 = 3, ikke π_ik = π_43 = 4." },
      { t: "d(3)_41 = ∞", why: "Vi har glemt at det finnes en vei via 3 med lengde 0." }
    ],
    answer: "[[green:D(3) = [0 3 ∞ 7; ∞ 0 ∞ 4; 1 2 0 6; 0 1 −1 0] og Π(3) = [NIL 1 NIL 2; NIL NIL NIL 2; 3 3 NIL 2; 3 3 4 NIL].]] Celle (4, 1) blir 0 med forgjenger 3. Rekkefølgen for k er den samme som i løsningsforslaget."
  },

  {
    id: "e17a-8", lecture: 11, theme: 3, year: 2017, term: "9. august 2017", oppg: 8,
    title: "Floyd-Warshall: D(4) og Π(4) fra figur 4", source: SRC_17A, figure: <OppgFigD3Pi17 />,
    text: ["Lurvik og Smartnes har slått seg sammen, for å finne de korteste veiene mellom alle noder i en rettet, vektet graf. De har valgt å bruke Floyd-Warshall, men etter å ha utført den manuelt i et par iterasjoner har de begynt å lure på om det er noe galt med grafen deres. Du har sagt du skal hjelpe dem med neste iterasjon.", "D(3) og Π(3) er som angitt i figur 4 på neste side. Hva blir D(4) og Π(4)?"],
    note: "Originalen ber om hele tabellene. Her er spørsmålet begrenset til cellen (1, 2), og svaralternativene er laget for kortet. Løsningsforslaget sier at oppgaven er tatt ut av sensur der det gir økt poengsum, fordi svartabellene i eksamenssettet feilaktig var merket D(3) og Π(3).",
    ownOptions: true,
    options: [
      { t: "D(4) på (1, 2) = −6, og Π(4) på (1, 2) = 3", ok: true },
      { t: "D(4) på (1, 2) = −6, og Π(4) på (1, 2) = 4", ok: false },
      { t: "D(4) på (1, 2) = −3, og Π(4) på (1, 2) = 3", ok: false },
      { t: "D(4) på (1, 2) = −8, og Π(4) på (1, 2) = 3", ok: false }
    ],
    steps: [
      "Runde k = 4. For cellen (1, 2) sammenligner vi d(3)_12 = −3 med d(3)_14 + d(3)_42 = −1 + (−5) = −6.",
      "−6 er mindre enn −3, så vi oppdaterer. [[green:D(4) på (1, 2) = −6.]]",
      "Forgjengeren er π(3)_42 = 3, fra den siste biten av stien, fra 4 til 2. [[green:Π(4) på (1, 2) = 3.]]",
      "Resten av tabellene: D(4) = [0 −6 2 −4; ∞ −3 5 −1; ∞ −11 −3 −9; ∞ −8 0 −6], og Π(4) = [NIL 3 4 2; NIL 3 4 2; NIL 3 4 2; NIL 3 4 2]."
    ],
    thinking: ["Hvilken forgjenger hører til den siste biten av den nye stien?"],
    traps: [
      { t: "π(4)_12 = 4", why: "π_ik = π_14 = 4 er forgjengeren på den første biten, men π_kj = π_42 = 3 er den som gjelder." },
      { t: "D(4) på (1, 2) = −3", why: "Vi har glemt å sammenligne med veien via 4, som er kortere." }
    ],
    answer: "[[green:D(4) på (1, 2) = −6 og Π(4) på (1, 2) = 3.]] Hele tabellen står i den steg-for-steg-løsningen over."
  },

  {
    id: "e17d-4", lecture: 11, theme: 5, year: 2017, term: "4. desember 2017", oppg: 4,
    title: "Transitiv lukning: T(4) fra figur 1", source: SRC_17D, figure: <OppgFigT3 />,
    text: ["Du skal simulere én iterasjon av Transitive-Closure. I figur 1 ser du den rettede grafen som tilsvarer T(3). Du skal beregne T(4) og tegne den tilhørende rettede grafen.", "Fyll inn kantene som mangler i figur 2. Angi retning tydelig. (Hver T(k) er en helt ny tabell.)"],
    note: "Originalen ber om tegning av kantene. Her er svaret valgt blant alternativer som er laget for kortet. Figur 2 i oppgaven er tom.",
    ownOptions: true,
    options: [
      { t: "5 → 1, 5 → 2 og 5 → 3 er de nye kantene", ok: true },
      { t: "4 → 5 og 5 → 4 er de nye kantene", ok: false },
      { t: "6 → 3 og 6 → 4 er de nye kantene", ok: false },
      { t: "Det kommer ingen nye kanter, fordi T(4) = T(3)", ok: false }
    ],
    steps: [
      "Runde k = 4. En ny kant i → j kommer bare hvis det finnes en kant i → 4 og en kant 4 → j.",
      "Kanten inn til 4 er 5 → 4. Kantene ut fra 4 er 4 → 1, 4 → 2 og 4 → 3.",
      "[[green:Dermed får vi kantene 5 → 1, 5 → 2 og 5 → 3. Kanten 5 → 4 finnes allerede.]]"
    ],
    thinking: ["Hvilke kanter går inn til 4, og hvilke går ut fra 4?"],
    traps: [
      { t: "4 → 5 og 5 → 4", why: "Det er ingen kant fra 4 til 5 i T(3), og 5 → 4 finnes allerede." }
    ],
    answer: "[[green:5 → 1, 5 → 2 og 5 → 3.]] Node 5 arver utkantene til 4, fordi det bare er én kant inn til 4, og den kommer fra 5."
  },

  {
    id: "e19a-3", lecture: 11, theme: 3, year: 2019, term: "august 2019", oppg: 3,
    title: "Linje 7 i Floyd-Warshall", source: SRC_19A,
    text: ["Klokland roter frem en sensurert beskrivelse av deler av enda en algoritme, som du gjenkjenner som Floyd-Warshall. Hvordan skal linje 7 egentlig se ut, uten sensurering? (Her holder det med en kort forklaring av hva linjen skal gjøre, om du ikke husker eksakt notasjon fra pensum.)", "Fragmentet: 5 for i = 1 to n; 6 for j = 1 to n; 7 d(k)_ij = [sensurert]."],
    note: "Svaralternativene er laget for kortet. Originalen er en fri forklaring.",
    ownOptions: true,
    options: [
      { t: "d(k)_ij = min(d(k−1)_ij, d(k−1)_ik + d(k−1)_kj)", ok: true },
      { t: "d(k)_ij = min(d(k−1)_ij, d(k)_ik + d(k)_kj)", ok: false },
      { t: "d(k)_ij = d(k−1)_ik + d(k−1)_kj, uten sammenligning", ok: false },
      { t: "d(k)_ij = max(d(k−1)_ij, d(k−1)_ik + d(k−1)_kj)", ok: false }
    ],
    steps: [
      "Linje 7 skal oppdatere den korteste avstanden fra i til j via mellomnoder fra {1, …, k}.",
      "Den beste av veien uten k, d(k−1)_ij, og veien via k, d(k−1)_ik + d(k−1)_kj, er den nye verdien.",
      "[[green:Vi bruker den gamle verdien fra forrige runde på begge sider, og ikke de nye verdiene i samme runde.]]"
    ],
    thinking: ["Hvilken verdi skal vi velge, og hvilken runde hører tallene til?"],
    traps: [
      { t: "max i stedet for min", why: "Vi leter etter den korteste veien, så vi tar minimum." }
    ],
    answer: "[[green:Linje 7 er d(k)_ij = min(d(k−1)_ij, d(k−1)_ik + d(k−1)_kj).]] Det er den korteste av veien uten k og veien via k."
  },

  {
    id: "e19n-14", lecture: 11, theme: 4, year: 2019, term: "november 2019", oppg: 14,
    title: "Forgjengeren π i Floyd-Warshall", source: SRC_19N,
    text: ["Vurder følgende utsagn om Floyd-Warshall: Hvis d(k)_ij settes til d(k−1)_ik + d(k−1)_kj, så settes π(k)_ij til π(k−1)_ik.", "Stemmer dette? Svar ja eller nei og forklar kort."],
    note: "Svaralternativene er laget for kortet. Originalen krever en kort forklaring.",
    ownOptions: true,
    options: [
      { t: "Nei. π(k)_ij skal settes til π(k−1)_kj, fordi forgjengeren til j på den nye stien kommer fra stien fra k til j.", ok: true },
      { t: "Ja. π(k)_ij skal være forgjengeren til i, og den er π(k−1)_ik.", ok: false },
      { t: "Ja. Forgjengeren til j er alltid π(k−1)_ik.", ok: false },
      { t: "Nei. π(k)_ij skal settes til π(k−1)_ij, fordi den gamle forgjengeren er den riktige.", ok: false }
    ],
    steps: [
      "Den nye stien går fra i til k, og deretter fra k til j.",
      "Forgjengeren til j på den nye stien er den som kom før j på stien fra k til j, og det er π(k−1)_kj.",
      "[[green:Utsagnet er derfor feil: π(k)_ij = π(k−1)_kj.]]"
    ],
    thinking: ["Hvilken node kommer rett før j på den nye stien?"],
    traps: [
      { t: "π(k−1)_ik", why: "Det er forgjengeren til k, ikke til j. π_ik peker på noden før k." }
    ],
    answer: "[[green:Nei.]] π(k)_ij = π(k−1)_kj, fordi forgjengeren til j på den nye stien ligger på stien fra k til j."
  },

  {
    id: "e21a-7", lecture: 11, theme: 4, year: 2021, term: "august 2021", oppg: 7,
    title: "Hvordan Π konstrueres i Floyd-Warshall", source: SRC_21A,
    text: ["Forklar med egne ord hvordan forgjengermatrisen Π konstrueres i Floyd-Warshall, og hvorfor det gir rett svar."],
    note: "Svaralternativene er laget for kortet. Originalen er en fritekstoppgave, og løsningsforslaget står i svaret.",
    ownOptions: true,
    options: [
      { t: "Startverdien er π_ij = i der det går en kant fra i til j. Hver gang veien via k er kortere, setter vi π_ij = π_kj.", ok: true },
      { t: "Hver gang veien via k er kortere, setter vi π_ij = k.", ok: false },
      { t: "π_ij er alltid j, og oppdateres ikke.", ok: false },
      { t: "Hver gang veien via k er kortere, setter vi π_ij = π_ik.", ok: false }
    ],
    steps: [
      "π_ij er forgjengeren til j på den korteste veien vi har funnet så langt fra i til j.",
      "Start: π_ij = i hvis det finnes en kant fra i til j, og NIL ellers.",
      "Når veien via k er kortere, er den nye stien først fra i til k og så fra k til j. Den siste biten er fra k til j, så [[green:π_ij = π_kj.]]"
    ],
    thinking: ["Hvilken del av den nye stien bestemmer forgjengeren til j?"],
    traps: [
      { t: "π_ij = k", why: "k er ikke forgjengeren til j. Den er den siste noden før j på stien fra k til j." }
    ],
    answer: "[[green:Start med π_ij = i der det går en kant, og NIL ellers. Når veien via k er kortere, settes π_ij = π_kj.]] Den siste biten av stien er fra k til j, så det gir riktig forgjenger."
  },

  {
    id: "e23a-3", lecture: 11, theme: 1, year: 2023, term: "august 2023", oppg: 3,
    title: "Hvilket problem løser Floyd-Warshall?", source: SRC_23A,
    text: ["Hvilket problem løser Floyd-Warshall? Her er vi ikke ute etter bare navnet på problemet, men en svært kort beskrivelse av hva problemet er."],
    note: "Svaralternativene er laget for kortet. Løsningsforslaget krever at vi nevner vektet og rettet, og at det gjelder alle par.",
    ownOptions: true,
    options: [
      { t: "Korteste veier fra alle noder til alle andre, i en vektet, rettet graf.", ok: true },
      { t: "Korteste vei fra én node til alle andre, i en vektet graf.", ok: false },
      { t: "Største flyt fra en kilde til et sluk i et nettverk.", ok: false },
      { t: "Minimalt spenntre i en urettet, vektet graf.", ok: false }
    ],
    steps: [
      "Floyd-Warshall tar inn en vektet, rettet graf, og gir avstander mellom alle par av noder.",
      "Det er altså alle-til-alle, og ikke én kilde.",
      "[[green:Det er korteste veier, fra alle noder til alle andre, i en vektet, rettet graf.]]"
    ],
    thinking: ["Hvor mange startnoder har problemet, og hva slags graf er det?"],
    traps: [
      { t: "Én node til alle", why: "Det er Dijkstra og Bellman-Ford, ikke Floyd-Warshall." }
    ],
    answer: "[[green:Korteste veier fra alle noder til alle andre, i en vektet, rettet graf.]] Det er også riktig å nevne at grafen ikke har negative sykler."
  },

  {
    id: "e26a-3", lecture: 11, theme: 6, year: 2026, term: "august 2026", oppg: 3,
    title: "Når gir Floyd-Warshall riktig svar med negative kanter?", source: SRC_26A,
    text: ["Hva kreves for at Floyd-Warshall skal gi riktig svar, hvis noen av kantvektene er negative?"],
    note: "Svaralternativene er laget for kortet.",
    ownOptions: true,
    options: [
      { t: "Grafen må ikke ha negative sykler.", ok: true },
      { t: "Alle kantvektene må være positive.", ok: false },
      { t: "Grafen må være et DAG (ingen sykler).", ok: false },
      { t: "Det må finnes en sti fra alle noder til alle andre.", ok: false }
    ],
    steps: [
      "Negative kanter er tillatt i Floyd-Warshall. Det er negative sykler som ødelegger svaret.",
      "En negativ sykel gjør at avstanden kan bli mindre og mindre, så svaret blir meningsløst.",
      "[[green:Derfor kreves det at grafen ikke har negative sykler.]]"
    ],
    thinking: ["Hva skjer med en sykel som har negativ vekt?"],
    traps: [
      { t: "Alle kanter må være positive", why: "Negative kanter er tillatt, så lenge det ikke finnes negative sykler." }
    ],
    answer: "[[green:Grafen må ikke ha negative sykler.]] Negative kanter er tillatt."
  },

  {
    id: "e24a-15", lecture: 11, theme: 5, year: 2024, term: "5. august 2024", oppg: 15,
    title: "Transitiv lukking som teller stier", source: SRC_24A,
    text: ["I Transitive-Closure angir tij om det finnes en sti fra i til j. Anta nå at den rettede grafen er asyklisk. Hvordan kan du endre algoritmen slik at tij blir antall stier fra i til j? Du kan eventuelt beskrive løsningen som en endring av Floyd-Warshall."],
    note: "Svaralternativene er laget for kortet, ikke hentet fra eksamen.",
    ownOptions: true,
    options: [
      { t: "Start med 1 for hver direkte kant og 0 ellers. I iterasjon k: t[i][j] = t[i][j] + t[i][k] · t[k][j].", ok: true },
      { t: "Bruk Floyd-Warshall med min og +, som gir antall stier.", ok: false },
      { t: "Bytt ∨ med ∧ og ∧ med ∨, så teller den stiene.", ok: false },
      { t: "Det går ikke å telle stier med transitiv lukking.", ok: false }
    ],
    steps: [
      "Start med de direkte kantene. Diagonalen er 0, så tomme stier telles ikke. Når vi åpner for k, beholder vi de gamle stiene som ikke bruker k som mellomnode.",
      "Deretter teller vi alle stier som går via k: én sti fra i til k og én fra k til j. Det gir t[i][k] · t[k][j].",
      "Grafen har ingen sykler, så stiene fra i til k og fra k til j deler ingen noder. Hver kombinasjon telles én gang. Med t[k][k] = 0 endres rad og kolonne k ikke i runden."
    ],
    thinking: ["Hvor mange kombinasjoner av en sti fra i til k og en sti fra k til j finnes?"],
    traps: [
      { t: "Floyd-Warshall med min", why: "min og + gir korteste vei, ikke antall stier." }
    ],
    answer: "[[green:Oppdater t[i][j] til t[i][j] + t[i][k] · t[k][j] i hver iterasjon.]] Startverdiene er 1 for direkte kanter og 0 ellers. Vi teller stier med minst én kant."
  },
  {
    id: "e18d-5", lecture: 11, theme: 4, year: 2018, term: "10. desember 2018", oppg: 5,
    title: "Hva π_ij betyr", source: SRC_18D,
    text: ["Anta at Π er en forgjengermatrise for alle-til-alle-varianten av korteste vei-problemet. Hva representerer π_ij, om du antar π_ij ≠ nil?"],
    note: "Svaralternativene er laget for kortet. Fasiten er kort: forgjengeren til j langs en korteste vei fra i til j.",
    ownOptions: true,
    options: [
      { t: "Forgjengeren til j langs en av de korteste veiene fra i til j.", ok: true },
      { t: "Etterfølgeren til i langs en av de korteste veiene fra i til j.", ok: false },
      { t: "Lengden på den korteste veien fra i til j.", ok: false },
      { t: "Forgjengeren til i langs en av de korteste veiene fra j til i.", ok: false }
    ],
    steps: [
      "π_ij er noden rett før j på en korteste vei fra i til j. Den sier hvor veien kommer fra, ikke hvor lang den er.",
      "Med π_ij ≠ NIL finnes en sti fra i til j, og π_ij er den siste noden før j."
    ],
    thinking: ["Hvilken node står rett før j i forgjengermatrisen?"],
    traps: [
      { t: "Lengden", why: "Lengden står i D. Π gir noden før j på veien." }
    ],
    answer: "[[green:Forgjengeren til j langs en av de korteste veiene fra i til j.]]"
  },
  {
    id: "e18a-12", lecture: 11, theme: 5, year: 2018, term: "15. august 2018", oppg: 12,
    title: "Oppdatere transitiv lukning etter en ny kant", source: SRC_18A,
    text: ["Anta at du har funnet den transitive lukningen G* = (V, E*) av grafen G = (V, E), i form av en boolsk matrise. Vis hvordan G* kan oppdateres effektivt dersom en kant {u, v} legges til i G. Hva blir kjøretiden?"],
    note: "Svaralternativene er laget for kortet. Fasiten bruker samme idé: nye par kommer fra stier som går gjennom den nye kanten.",
    ownOptions: true,
    options: [
      { t: "For alle s som kan nå u, og alle t som kan nås fra v, sett s → t i matrisen. Kjøretid O(V²).", ok: true },
      { t: "Sett bare u → v i matrisen. Kjøretid O(1).", ok: false },
      { t: "Sett alle celler i rad u til 1. Kjøretid O(V).", ok: false },
      { t: "Kjør Dijkstra fra hver node. Kjøretid O(V · E lg V).", ok: false }
    ],
    steps: [
      "En ny sti må bruke den nye kanten u → v. Den består av en sti fra s til u, kanten u → v, og en sti fra v til t.",
      "Vi sjekker alle par (s, t), og det er høyst V² av dem. Hvert par sjekkes i konstant tid.",
      "[[green:Kjøretiden er O(V²).]]"
    ],
    thinking: ["Hvilke par (s, t) kan få en ny sti når kanten u → v kommer til?"],
    traps: [
      { t: "Bare u → v", why: "Den nye kanten gir også stier for alle noder som kan nå u, og alle som kan nås fra v." }
    ],
    answer: "[[green:For alle s som kan nå u, og alle t som kan nås fra v, sett s → t. Kjøretiden er O(V²).]]"
  }
];

export const EXAM_CARDS_PART_LEC11 = EXAM_CARDS_PART_LEC11_KILDE.map(medTemaNummer11);

// Øvingsoppgavene fra øving 11 med løsningsforslag. Kodeoppgavene 9 og 14, refleksjon (1) og korteste-vei-tre (13) er ikke med.
const ov = (id, oppg, title, text, options, steps, answer, extra = {}) => ({
  id, lecture: 11, theme: 7, practice: true, multi: false, ovNo: "11", oppg, year: 2026, term: "øving 11", support: false,
  title, source: SRC_O11, text, note: "Svaralternativene er fra øvingen. Fasit er fra løsningsforslaget.", options, steps, answer, ...extra
});

export const OVING_KORT_FOR_F11 = [
  ov("o11-2", 2, "Alle-til-alle med Dijkstra", ["Hvordan kan du finne korteste vei fra alle til alle i en rettet graf med ikke-negative kantvekter ved hjelp av Dijkstras algoritme?"], [
    { t: "Kjør algoritmen én gang.", ok: false },
    { t: "Kjør algoritmen én gang fra hver node, totalt Θ(V) ganger.", ok: true },
    { t: "Kjør algoritmen mellom alle par med noder, totalt Θ(V²) ganger.", ok: false },
    { t: "Ingen av de andre alternativene er korrekte.", ok: false }
  ], [
    "Vi trenger én avstandsvektor per startnode, så vi må kjøre Dijkstra fra hver av de V nodene.",
    "Dijkstra er riktig her, fordi kantvektene ikke er negative."
  ], "[[green:Kjør algoritmen én gang fra hver node, totalt Θ(V) ganger.]] Θ(V) angir antall kjøringer, ikke kjøretiden."),

  ov("o11-3", 3, "Alle-til-alle med SSSP, og kjøretid", ["Hvordan kan du raskest finne korteste vei mellom alle par med noder i en rettet graf uten negative sykler ved å kjøre en av algoritmene nedenfor fra hver node? Hva blir kjøretiden?"], [
    { t: "Bellman-Ford, O(V²E)", ok: true },
    { t: "Bellman-Ford, O(V³)", ok: false },
    { t: "Dijkstra med min-haug, O(V² lg V + VE)", ok: false },
    { t: "Dijkstra med min-haug, O(VE lg V)", ok: false }
  ], [
    "Grafen kan ha negative kanter, siden det bare er sagt at det ikke finnes negative sykler. Da kan vi ikke bruke Dijkstra.",
    "Bellman-Ford tar O(VE) per startnode, og det blir O(V²E) fra alle nodene."
  ], "[[green:Bellman-Ford, O(V²E).]] Dijkstra er ikke riktig, fordi negative kanter kan finnes."),

  ov("o11-4", 4, "Hva forgjengermatrisen forteller", ["Hva forteller πᵢⱼ i en forgjengermatrise oss?"], [
    { t: "Hvor man kom fra på korteste vei fra i til j.", ok: true },
    { t: "Hvor man må gå for å ta korteste vei fra i til j.", ok: false },
    { t: "Hvor man må gå for å ta korteste vei fra j til i.", ok: false },
    { t: "Hvor man kom fra på korteste vei fra j til i.", ok: false }
  ], [
    "π_ij er forgjengeren til j på en korteste vei fra i til j, altså den siste noden før j."
  ], "[[green:Hvor man kom fra på korteste vei fra i til j.]]"),

  ov("o11-5", 5, "Hva π_ij = NIL betyr", ["Hva betyr det at πᵢⱼ = NIL i en forgjengermatrise?"], [
    { t: "Det er aldri mulig å komme seg fra i til j.", ok: false },
    { t: "Enten er i = j, eller så finnes det ingen sti fra i til j.", ok: true },
    { t: "Enten er i = j, eller så finnes det ingen sti fra j til i.", ok: false },
    { t: "Ingen av de andre alternativene er korrekte.", ok: false }
  ], [
    "NIL betyr at det ikke finnes en siste node før j. Det er bare mulig hvis stien er trivielt (i = j), eller hvis det ikke finnes noen sti."
  ], "[[green:Enten er i = j, eller så finnes det ingen sti fra i til j.]]"),

  ov("o11-6", 6, "Kjøretiden til Floyd-Warshall", ["Hva er den strammeste oppgitte øvre grensen for kjøretiden til FLOYD-WARSHALL?"], [
    { t: "O(V³)", ok: true },
    { t: "O(VE)", ok: false },
    { t: "O(V⁴)", ok: false },
    { t: "O(V lg V)", ok: false }
  ], [
    "Tre nøstede løkker over k, i og j, hver med n = V iterasjoner.",
    "Det blir Θ(V³) = O(V³)."
  ], "[[green:O(V³).]] Det er n³ sammenligninger, der n = |V|."),

  ov("o11-7", 7, "Plass i den kompakte versjonen", ["Implementasjonen i CLRS bruker unødvendig mye plass. I praksis bruker man en versjon som krever mindre plass. Hvor mye plass trenger man med en slik implementasjon?"], [
    { t: "Θ(V²)", ok: true },
    { t: "Θ(V³)", ok: false },
    { t: "Θ(E + V)", ok: false },
    { t: "Θ(E)", ok: false }
  ], [
    "CLRS lager V matriser på V×V, som er Θ(V³).",
    "Med én tabell som oppdateres på plass, trengs bare én V×V-matrise."
  ], "[[green:Θ(V²).]] Én tabell gir Θ(V²)."),

  ov("o11-8", 8, "Diagonalen i avstandsmatrisen", ["Ta stilling til følgende utsagn: 1. Etter at Floyd-Warshall har kjørt, kan diagonalen i avstandsmatrisen inneholde positive tall. 2. Etter at Floyd-Warshall har kjørt, kan diagonalen i avstandsmatrisen inneholde negative tall."], [
    { t: "Kun utsagn 1 er sant.", ok: false },
    { t: "Kun utsagn 2 er sant.", ok: true },
    { t: "Begge utsagnene er sanne.", ok: false },
    { t: "Begge utsagnene er usanne.", ok: false }
  ], [
    "Diagonalen starter på 0, og den kan bare bli mindre. Den kan derfor ikke bli positiv.",
    "En negativ sykel gjennom i gjør at d_ii blir negativ."
  ], "[[green:Kun utsagn 2 er sant.]] Negativ diagonal er et tegn på negativ sykel."),

  ov("o11-10", 10, "Hva t(k)_ij = 0 betyr", ["Dersom t(k)_ij = 0 i TRANSITIVE-CLOSURE, betyr det at ..."], [
    { t: "Det eksisterer en sti fra i til j med lengde større eller lik k.", ok: false },
    { t: "Det ikke eksisterer en sti fra i til j med lengde større eller lik k.", ok: false },
    { t: "Det ikke eksisterer en sti fra i til j med lengde mindre eller lik k.", ok: false },
    { t: "Ingen av de andre alternativene.", ok: true }
  ], [
    "t(k)_ij er 0 når det ikke finnes en sti fra i til j der alle mellomnodene er fra {1, …, k}.",
    "Det sier ingenting om lengden av en sti, så ingen av de andre alternativene stemmer."
  ], "[[green:Ingen av de andre alternativene.]] t(k)_ij sier om det finnes en sti med mellomnoder fra {1, …, k}, ikke om lengden."),

  ov("o11-11", 11, "Rekurrensen for transitiv lukning", ["I TRANSITIVE-CLOSURE brukes den binære variabelen t(k)_ij til å indikere om det går en sti fra i til j der alle noder på veien mellom dem må ligge i mengden {1, 2, …, k}. Hva er uttrykket for t(k)_ij når k > 0?"], [
    { t: "t(k)_ij = t(k−1)_ij ∨ (t(k−1)_ik ∧ t(k−1)_kj)", ok: true },
    { t: "t(k)_ij = t(k−1)_ij ∧ (t(k−1)_ik ∨ t(k−1)_kj)", ok: false },
    { t: "t(k)_ij = t(k−1)_ij ∨ (t(k−1)_jk ∧ t(k−1)_ki)", ok: false },
    { t: "t(k)_ij = t(k−1)_ik ∨ t(k−1)_kj", ok: false }
  ], [
    "Enten finnes det en sti uten k, eller så finnes det en sti via k, som er en sti fra i til k og en fra k til j."
  ], "[[green:t(k)_ij = t(k−1)_ij ∨ (t(k−1)_ik ∧ t(k−1)_kj).]] ∨ er «eller» og ∧ er «og»."),

  ov("o11-12", 12, "Transitiv lukning med den generelle Floyd-Warshall", ["Vi skal implementere transitiv lukning ved å bruke den generelle varianten av Floyd-Warshall. Du skal avgjøre hvilke funksjoner f og g den modifiserte Floyd-Warshall må bruke for å gi den transitive lukningen. Som input får du nabomatrisen T."], [
    { t: "f(x, y) = x eller y, og g(x, y) = x og y", ok: true },
    { t: "f(x, y) = min(x, y), og g(x, y) = x + y", ok: false },
    { t: "f(x, y) = x og y, og g(x, y) = x eller y", ok: false },
    { t: "f(x, y) = x + y, og g(x, y) = x eller y", ok: false }
  ], [
    "Floyd-Warshall har formelen d = f(d, g(d_ik, d_kj)). For transitiv lukning er g «og» og f «eller»."
  ], "[[green:f = eller, og g = og.]] Det gir t_ij = t_ij ∨ (t_ik ∧ t_kj).")
];
