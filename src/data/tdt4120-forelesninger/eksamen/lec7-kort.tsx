// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { SRC_23D, SRC_24A, SRC_24D, SRC_25D, SRC_26A } from "./lec1-eksamenskort";
import { OvWellFig, OvCoinFig } from "../forelesning-07/lec7-ovingfigurer";

// Eksamens- og øvingskort for forelesning 7 (grådige algoritmer).
// Oppgavetekst og fasit er hentet fra eksamenssettene 2023 des., 2024 aug. og des., 2025 des., 2026 aug.
// (de øvrige settene gir ingen grådige oppgaver) og øving 7 med løsningsforslaget lf-07.
// Svaralternativene er utarbeidet av Teorem (ownOptions eller tilsvarende). Kjøretider som ikke står i fasiten, er merket som analyse.

export const SRC_O7 = { oppg: "Øving 7, INGInious (arkiv)", oppgUrl: "https://drive.google.com/file/d/1Kj6HfGppIc8jDov59sqYympJKU-yc9Cq/view", losn: "lf-07 (løsningsforslag til øving 7)" };
// Eksamenssett 2017 aug., 2018 aug., 2018 des. og 2020 nov. har ingen Drive-lenke i arkivet, så kilden peker til emnesiden.
const SRC_18A = { oppg: "2018.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2018.aug.tdt4120.losn.no.pdf" };
const SRC_20N = { oppg: "2020.nov.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2020.nov.tdt4120.losn.no.pdf" };
const SRC_17A = { oppg: "2017.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2017.aug.tdt4120.losn.no.pdf" };
const SRC_19A7 = { oppg: "2019.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2019.aug.tdt4120.losn.no.pdf" };
const SRC_18D = { oppg: "2018.des.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2018.des.tdt4120.losn.no.pdf" };
const SRC_22A7 = { oppg: "2022.aug.tdt4120.oppg.no.pdf", oppgUrl: "https://algdat.idi.ntnu.no/", losn: "2022.aug.tdt4120.losn.no.pdf" };

export const EXAM_CARDS_PART_6 = [
  {
    id: "o7-4", lecture: 7, theme: 5, practice: true, multi: true, ovNo: "7", oppg: 4, year: 2026, term: "øving 7", support: false,
    title: "Hvilke problemer kan løses grådig?", source: SRC_O7,
    text: ["Hvilke av problemene under kan løses med en grådig algoritme?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "Det kontinuerlige ryggsekkproblemet (fractional knapsack)", ok: true },
      { t: "Stavkutting (rod-cutting)", ok: false },
      { t: "Det binære ryggsekkproblemet (0-1 knapsack)", ok: false },
      { t: "Aktivitetsutvelgelse (activity selection)", ok: true },
      { t: "Lengste felles delsekvens (LCS)", ok: false }
    ],
    steps: [
      "Det kontinuerlige ryggsekkproblemet kan løses grådig: ta gjenstander etter kilopris, og bare en brøkdel av den siste.",
      "Aktivitetsutvelgelse kan løses grådig: ta alltid den som slutter tidligst og ikke overlapper de valgte.",
      "Stavkutting, 0-1-ryggsekk og LCS har ingen slik enkel regel. Der kan et stort valg blokkere den beste løsningen, og de løses med dynamisk programmering.",
      "Svaret er [[green:det kontinuerlige ryggsekkproblemet og aktivitetsutvelgelse]]."
    ],
    thinking: ["Hva skjer med 0-1-ryggsekken hvis den største gjenstanden tar opp hele sekken, sammenlignet med den kontinuerlige?"],
    traps: [
      { t: "0-1 knapsack", why: "Den ligner den kontinuerlige, men hele gjenstander gjør at den grådige regelen kan gi feil svar." }
    ],
    answer: "[[green:Det kontinuerlige ryggsekkproblemet og aktivitetsutvelgelse.]] Stavkutting, 0-1-ryggsekk og LCS krever dynamisk programmering."
  },
  {
    id: "o7-2", lecture: 7, theme: 5, practice: true, multi: true, ovNo: "7", oppg: 2, year: 2026, term: "øving 7", support: false,
    title: "Egenskaper for grådige algoritmer", source: SRC_O7,
    text: ["Hvilke egenskaper trenger vi for at et problem kan løses av en grådig algoritme?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "Optimal delstruktur", ok: true },
      { t: "Kun én optimal løsning på problemet", ok: false },
      { t: "Grådighetsegenskapen (the greedy-choice property)", ok: true },
      { t: "Overlappende delinstanser", ok: false }
    ],
    steps: [
      "Grådighetsegenskapen: vi kan gjøre et lokalt optimalt valg uten å miste muligheten til en optimal løsning.",
      "Optimal delstruktur: den resterende instansen løses optimalt, og sammen med valget gir det en optimal løsning.",
      "Én optimal løsning er ikke nødvendig. I Huffman kan vi bytte om 0 og 1 og få en annen optimal løsning.",
      "Overlappende delinstanser trengs ikke. Vi løser aldri samme delinstans to ganger. Det er et kjennetegn på dynamisk programmering. Svaret er [[green:optimal delstruktur og grådighetsegenskapen]]."
    ],
    thinking: ["Hvilke av egenskapene må være sanne for at det trygge første valget skal føre til en optimal løsning?"],
    traps: [
      { t: "Overlappende delinstanser", why: "Det er et kjennetegn på dynamisk programmering. Grådige algoritmer trenger ikke å lagre delløsninger." }
    ],
    answer: "[[green:Optimal delstruktur og grådighetsegenskapen.]] Grådighet alene er ikke nok: det må også være optimal delstruktur."
  },
  {
    id: "e23d-11", lecture: 7, theme: 3, year: 2023, term: "12. desember 2023", oppg: 11,
    title: "Konsertserie med én scene", source: SRC_23D,
    text: [
      "Klokland er ansvarlig for en konsertserie, men har bare én scene. Flere av konsertene kolliderer tidsmessig, og noen må avlyses. Hun vil avlyse så få som mulig. Hun har bare starttidspunktene, og en urettet graf der konsertene er noder og kollisjoner er kanter.",
      "Konstruer og beskriv en algoritme som løser problemet generelt."
    ],
    ownOptions: true,
    options: [
      { t: "Reduser til aktivitetsutvelgelse: finn intervallene ut fra starttidene og kollisjonene, sorter etter sluttid, og velg grådig de konsertene som ikke kolliderer.", ok: true },
      { t: "Prøv alle delmengder av konsertene og velg den største som ikke kolliderer.", ok: false },
      { t: "Fjern konserten med flest kollisjoner, og gjenta til ingen kolliderer.", ok: false },
      { t: "Fjern alle konserter som kolliderer med en annen.", ok: false }
    ],
    steps: [
      "Hun vil beholde så mange konserter som mulig uten kollisjoner. Det er det samme som å finne en største mengde av ikke-kolliderende konserter.",
      "Intervallene kan konstrueres: sorter etter starttid, og sett sluttiden til hver konsert slik at den akkurat rekker å kollidere med alle den har kant til.",
      "Da er dette aktivitetsutvelgelse. Grådig valg etter sluttid gir den optimale løsningen. Svaret er [[green:reduser til aktivitetsutvelgelse og velg grådig etter sluttid]]."
    ],
    thinking: ["Hvilken konsert bør vi velge først for å la mest være igjen?"],
    traps: [
      { t: "Fjern konserten med flest kollisjoner", why: "Det er en fristende grådig regel, men den gir ikke alltid færrest avlysninger. Den grådige regelen i aktivitetsutvelgelse er sluttidspunktet." }
    ],
    answer: "[[green:Reduser til aktivitetsutvelgelse og velg grådig etter sluttid.]] Det gir flest konserter uten kollisjon, og dermed færrest avlysninger."
  },
  {
    id: "e19a-9", lecture: 7, theme: 3, year: 2019, term: "august 2019", oppg: 9,
    title: "Videokanaler med aldersintervaller", source: SRC_19A7,
    text: [
      "Du skal velge ut videokanaler til forsiden på et videonettsted. Hver kanal har en estimert målgruppe, oppgitt som et aldersintervall (f.eks. fra 10 til 25 år). Du skal velge ut flest mulig kanaler, men får ikke velge noen som har overlappende målgrupper.",
      "Hvordan vil du gå frem? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "Sorter etter høyeste alder, og velg kanalene fra starten én og én, og hopp over dem der målgruppene overlapper.", ok: true },
      { t: "Velg den kanalen med minste aldersintervall først, og gjenta for de som ikke overlapper.", ok: false },
      { t: "Prøv alle delmengder av kanalene og velg den største uten overlapp.", ok: false },
      { t: "Velg den kanalen som har størst aldersintervall, og fjern alle som overlapper med den. Gjenta.", ok: false }
    ],
    steps: [
      "Hver kanal er et intervall av aldre. Vi vil velge flest mulig intervaller som ikke overlapper, og det er aktivitetsutvelgelse.",
      "Grådig regel: sorter etter sluttid, som her er høyeste alder, og ta den første kanalen som ikke overlapper de valgte.",
      "Svaret er [[green:sorter etter høyeste alder og velg grådig fra starten]]. Det er det samme som aktivitetsutvelgelse i pensum."
    ],
    thinking: ["Hvilken kanal etterlater mest rom for de andre, og hvordan måler vi det her?"],
    traps: [
      { t: "Kortest intervall først", why: "Det er en fristende grådig regel, men et kort intervall kan ligge midt mellom to andre og blokkere begge. Det er sluttiden som teller." }
    ],
    answer: "[[green:Sorter etter høyeste alder og velg grådig fra starten, og hopp over overlapp.]] Det er aktivitetsutvelgelse, med sluttid som sorteringsnøkkel."
  },
  {
    id: "o7-5", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 5, year: 2026, term: "øving 7", support: false,
    title: "Aktivitetsutvelgelse med RECURSIVE-ACTIVITY-SELECTOR", source: SRC_O7,
    text: [
      "Du ønsker å velge ut så mange aktiviteter som mulig fra åtte aktiviteter uten at de overlapper. Starttidene er s = 2, 2, 5, 10, 8, 1, 4, 5, og sluttidene er f = 3, 4, 8, 12, 16, 5, 7, 11.",
      "Dersom du hadde brukt RECURSIVE-ACTIVITY-SELECTOR til å løse problemet, hvilken aktivitet ville vært nummer to i løsningsmengden A?"
    ],
    ownOptions: true,
    options: [
      { t: "a7", ok: true },
      { t: "a2", ok: false },
      { t: "a3", ok: false },
      { t: "a6", ok: false }
    ],
    steps: [
      "Sorter etter sluttid: a1, a2, a6, a7, a3, a8, a4, a5. Den første aktiviteten, a1, slutter kl. 3.",
      "Det første kallet velger a1. Så leter vi etter den første aktiviteten i tabellen som starter etter kl. 3.",
      "a2 og a6 starter før kl. 3. a7 starter kl. 4, og er den første som passer. Svaret er [[green:aktivitet 7]]. Algoritmen velger til slutt tre aktiviteter, så det er maksimalt."
    ],
    thinking: ["Hvilke aktiviteter starter etter at a1 er ferdig, og hvilken av dem står først i tabellen?"],
    traps: [
      { t: "a2", why: "a2 starter kl. 2, altså før a1 er ferdig kl. 3. Den overlapper." }
    ],
    answer: "[[green:Aktivitet 7.]] Første valg er a1, og den første aktiviteten som starter etter kl. 3 er a7."
  },
  {
    id: "e23d-4", lecture: 7, theme: 4, year: 2023, term: "12. desember 2023", oppg: 4,
    title: "Huffman-koden for e", source: SRC_23D,
    text: [
      "Du har oppgitt følgende frekvenser for alfabetet a, …, h: a:1 b:1 c:2 d:3 e:5 f:8 g:13 h:21.",
      "I en Huffman-kode for disse tegnene, hva er antall siffer for tegnet e? Her er vi ute etter antall binære siffer som trengs for å kode én e, ikke det totale antallet siffer i teksten."
    ],
    ownOptions: true,
    options: [
      { t: "2", ok: false },
      { t: "3", ok: false },
      { t: "4", ok: true },
      { t: "5", ok: false }
    ],
    steps: [
      "Huffman slår sammen de to minste: a og b gir 2. Så slås c (2) og det nye treet (2) sammen til 4.",
      "Så slås d (3) og treet 4 sammen til 7. Deretter slås e (5) og treet 7 sammen til 12.",
      "Videre blir 8 og 12 til 20, og 13 og 20 til 33. Til slutt blir 21 og 33 til 54. Treet har e på dybde 4, så koden for e har [[green:4 siffer]]."
    ],
    thinking: ["Hvor mange kanter er det fra roten ned til e?"],
    traps: [
      { t: "3", why: "Det er bare hvis e hadde blitt slått sammen med et tre som var like stort som d. Her er e lenger ned i treet." }
    ],
    answer: "[[green:4 siffer.]] Koden for e har lengde 4, fordi e ligger på dybde 4 i Huffman-treet."
  },
  {
    id: "o7-13", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 13, year: 2026, term: "øving 7", support: false,
    title: "Huffman-koden for C", source: SRC_O7,
    text: ["Du har en tekstfil som kun bruker bokstavene A, B, C og D, med frekvenser A = 2, B = 2, C = 5 og D = 10. Hva blir koden for C når du bruker Huffman?"],
    ownOptions: true,
    options: [
      { t: "01", ok: true },
      { t: "100", ok: false },
      { t: "00", ok: false },
      { t: "10000", ok: false }
    ],
    steps: [
      "Første iterasjon slår sammen A og B til 4.",
      "Så slås 4 og C (5) sammen til 9. Da er C det høyre barnet i 9, med kode 1.",
      "Til slutt slås 9 og D (10) sammen til 19. 9 er venstre barn, med kode 0. Koden for C er [[green:0 1 = 01]]."
    ],
    thinking: ["Hvilke to trær slås sammen i andre iterasjon?"],
    traps: [
      { t: "00", why: "C ligger i treet 9, og ikke i treet 4. Derfor har den én bit mer." }
    ],
    answer: "[[green:01]]. C ligger i venstre barn av roten, og der er det høyre barnet med kode 1."
  },
  {
    id: "o7-14", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 14, year: 2026, term: "øving 7", support: false,
    title: "Lengden på en Huffman-kodet fil", source: SRC_O7,
    text: ["Du har en tekstfil som bruker bokstavene A til F, med frekvenser A = 86, B = 253, C = 127, D = 53, E = 210 og F = 116. Hva blir lengden på den huffmankodede filen i bit?"],
    ownOptions: true,
    options: [
      { t: "2072", ok: true },
      { t: "972", ok: false },
      { t: "845", ok: false },
      { t: "1943", ok: false }
    ],
    steps: [
      "Køen starter med D = 53, A = 86, F = 116, C = 127, E = 210 og B = 253.",
      "Sammenslåingene blir D + A = 139, F + C = 243, 139 + E = 349, 243 + B = 496, og til slutt 349 + 496 = 845.",
      "B og E får kode med lengde 2. A, C, D og F får kode med lengde 3.",
      "Total lengde: $2 \\cdot (253 + 210) + 3 \\cdot (86 + 127 + 53 + 116) = 926 + 1146 = 2072$, altså [[green:2072 bit]]."
    ],
    thinking: ["Hvilke tegn ligger på dybde 2 i treet, og hvilke på dybde 3?"],
    traps: [
      { t: "972", why: "Det er bare for lav kodelengde. Summen må regnes med de faktiske kodelengdene, ikke en fast lengde for alle." }
    ],
    answer: "[[green:2072 bit.]] B og E har kode med 2 bit, og de andre har 3 bit."
  },
  {
    id: "e26a-19", lecture: 7, theme: 1, year: 2026, term: "3. august 2026", oppg: 19,
    title: "Antenner i en tunnel", source: SRC_26A,
    text: [
      "I en m meter lang tunnel finnes det n monteringspunkter, x1, x2, …, xn meter fra inngangen. Du skal velge ut k av disse der det skal monteres antenner. Den minste avstanden mellom to antenner skal være så stor som mulig.",
      "Beskriv en algoritme for problemet med kjøretid Θ(n lg m). Du kan anta at x1, …, xn er sortert, og at xi og m er positive heltall."
    ],
    ownOptions: true,
    options: [
      { t: "Binærsøk over d i intervallet 1…m. For hvert d: ta første punkt, og deretter det første punktet som er minst d lenger fremme. Sjekk om vi får minst k punkter.", ok: true },
      { t: "Dynamisk programmering med tabell A[i, j] over posisjoner og antall antenner.", ok: false },
      { t: "Prøv alle kombinasjoner av k punkter.", ok: false },
      { t: "Sorter avstandene mellom naboene, og velg de k minste.", ok: false }
    ],
    steps: [
      "Løs først det enklere problemet der «størst mulig» er erstattet med «minst d meter». For et gitt d sjekker vi om vi kan velge k punkter med avstand minst d.",
      "Den grådige testen: ta første punkt, og deretter det første punktet som er minst d lenger fremme. Å ta det første punktet er trygt, og det gir flest mulige punkter.",
      "Binærsøk over d i 1…m tar $\\lg m$ steg. Hvert steg kjører den grådige testen i $\\Theta(n)$, så totalt blir det $\\Theta(n \\lg m)$. Svaret er [[green:binærsøk over d, med grådig sjekk av om det finnes k punkter med avstand minst d]]."
    ],
    thinking: ["Hvorfor er det trygt å alltid velge det første punktet?"],
    traps: [
      { t: "Dynamisk programmering", why: "Det gir Θ(nk), som ikke er det oppgaven spør etter. Grådighet med binærsøk gir Θ(n lg m)." }
    ],
    answer: "[[green:Binærsøk over d, med grådig test for k punkter med avstand minst d.]] Hver test er $\\Theta(n)$, og det er $\\lg m$ tester."
  },
  {
    id: "e26a-9", lecture: 7, theme: 2, year: 2026, term: "3. august 2026", oppg: 9,
    title: "Kontinuerlig ryggsekk", source: SRC_26A,
    text: [
      "I en instans av det kontinuerlige ryggsekkproblemet (fractional knapsack) har du tre gjenstander med verdier v = ⟨32, 30, 45⟩ og vekter w = ⟨8, 12, 15⟩. Kapasiteten W er 20.",
      "Hva blir den optimale totalverdien? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "68", ok: true },
      { t: "62", ok: false },
      { t: "77", ok: false },
      { t: "45", ok: false }
    ],
    steps: [
      "Kiloprisene er $\\frac{32}{8} = 4$, $\\frac{30}{12} = 2{,}5$ og $\\frac{45}{15} = 3$.",
      "Vi tar først hele gjenstand 1: 8 kg og verdi 32. Igjen er 12 kg.",
      "Gjenstand 3 har neste høyeste kilopris, 3. Vi tar 12 av de 15 kg, altså $\\frac{12}{15} \\cdot 45 = 36$. Verdien blir $32 + 36 = 68$.",
      "Svaret er [[green:68]]. Med 0-1-ryggsekk ville vi fått 62, fordi vi ikke kan dele gjenstand 3."
    ],
    thinking: ["Hvorfor er det best å ta en brøkdel av gjenstand 3, og ikke gjenstand 2?"],
    traps: [
      { t: "62", why: "Det er den beste 0-1-løsningen, med gjenstand 1 og 2. Den kontinuerlige kan dele gjenstand 3." }
    ],
    answer: "[[green:68.]] Ta hele gjenstand 1, og 12/15 av gjenstand 3."
  },
  {
    id: "o7-9", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 9, year: 2026, term: "øving 7", support: false,
    title: "Vasking av hotellrom", source: SRC_O7,
    text: [
      "Hotellet vil vaske så mange rom som mulig mens gjestene er ute. Hver gjest er ute til en seneste sluttid, og hvert rom tar en viss tid å vaske. Én ansatt. Hver aktivitet har en tidsfrist (seneste sluttid) og en varighet. Algoritmen er: sorter etter tidsfrist synkende, og sett hvert rom inn på det seneste ledige tidsintervallet før fristen.",
      "Vil denne algoritmen garantert finne optimal løsning?"
    ],
    ownOptions: true,
    options: [
      { t: "Nei", ok: true },
      { t: "Ja", ok: false },
      { t: "Ja, hvis alle rommene tar like lang tid å vaske.", ok: false }
    ],
    steps: [
      "Prøv med fire rom, gitt som (frist, lengde): rom 1 (8, 3), rom 2 (11, 8), rom 3 (7, 2) og rom 4 (4, 3).",
      "Algoritmen sorterer etter frist: rom 2, rom 1, rom 3, rom 4. Rom 2 settes inn sist mulig, og tar det meste av tiden. Rom 1 får plass tidlig, og resten blir ikke plass til.",
      "Algoritmen får derfor bare to rom. Men rom 4 (0–3), rom 3 (3–5) og rom 1 (5–8) passer alle, så tre rom er mulig. Svaret er [[green:nei]]."
    ],
    thinking: ["Hvilke rom kan algoritmen ikke få plass til, og hvorfor?"],
    traps: [
      { t: "Ja, hvis like lange", why: "Lengdene gjør ikke at valget av det siste rommet blir riktig. Det er rekkefølgen som er feil."}
    ],
    answer: "[[green:Nei.]] Med rom 4, 3 og 1 blir det tre rom, mens algoritmen bare finner to."
  },
  {
    id: "o7-3", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 3, year: 2026, term: "øving 7", support: false,
    title: "Hva betyr grådighetsegenskapen?", source: SRC_O7,
    text: ["Hva vil det si at et problem har grådighetsegenskapen (the greedy-choice property)?"],
    ownOptions: true,
    options: [
      { t: "At vi kan sette sammen en globalt optimal løsning på problemet ved å gjøre lokalt optimale valg.", ok: false },
      { t: "At det finnes en optimal løsning der første valg er grådig.", ok: true },
      { t: "At det å velge det største/minste elementet alltid vil være optimalt.", ok: false },
      { t: "At problemet er et optimeringsproblem.", ok: false },
      { t: "At problemet er løselig uten å bruke dynamisk programmering.", ok: false }
    ],
    steps: [
      "Grådighetsegenskapen sier at det første grådige valget er trygt: det finnes en optimal løsning som tar det med.",
      "Det er lett å tro at den også sier at lokalt optimale valg gir en global løsning. Men det er konklusjonen vi får når vi også har optimal delstruktur. Grådighetsegenskapen alene gjelder bare det første valget.",
      "Svaret er [[green:at det finnes en optimal løsning der første valg er grådig]]."
    ],
    thinking: ["Gjelder setningen alle valgene, eller bare det første?"],
    traps: [
      { t: "Lokalt optimale valg gir global løsning", why: "Det er riktig bare sammen med optimal delstruktur. Grådighetsegenskapen gjelder bare det første valget." }
    ],
    answer: "[[green:At det finnes en optimal løsning der første valg er grådig.]] Grådighetsegenskapen gjelder bare det første valget."
  },
  {
    id: "o7-6", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 6, year: 2026, term: "øving 7", support: false,
    title: "Hvor mange aktiviteter velges?", source: SRC_O7,
    text: ["Bruk tabellen fra forrige oppgave: aktivitet 1–8 med starttider 2, 2, 5, 10, 8, 1, 4, 5 og sluttider 3, 4, 8, 12, 16, 5, 7, 11. Hvor mange aktiviteter kan man maksimalt velge?"],
    ownOptions: true,
    options: [
      { t: "3", ok: true },
      { t: "4", ok: false },
      { t: "2", ok: false },
      { t: "1", ok: false }
    ],
    steps: [
      "Sorter etter sluttid: a1, a2, a6, a7, a3, a8, a4, a5. Første valg er a1, som slutter kl. 3.",
      "Den første aktiviteten etter kl. 3 er a7, som starter kl. 4 og slutter kl. 7. Den velges.",
      "Etter kl. 7 er a4 den første som starter, kl. 10. a4 slutter kl. 12, og ingen aktivitet starter etter det. Svaret er [[green:3 aktiviteter]]: a1, a7 og a4. Algoritmen er optimal, så det er maksimalt."
    ],
    thinking: ["Hvilken aktivitet er den første i tabellen som starter etter at den siste valgte er ferdig?"],
    traps: [
      { t: "4", why: "Etter a4 (slutt kl. 12) starter ingen aktivitet. Det blir altså tre, ikke fire." }
    ],
    answer: "[[green:3.]] Den grådige algoritmen velger a1, a7 og a4, og den er optimal."
  },
  {
    id: "o7-7", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 7, year: 2026, term: "øving 7", support: false,
    title: "Aktivitetsutvelgelse med verdi", source: SRC_O7,
    text: ["Et hotell leier ut en konferansehall. Hver aktivitet har en verdi, og målet er å maksimere summen av verdiene, ikke antall aktiviteter. Vil RECURSIVE-ACTIVITY-SELECTOR alltid finne en optimal løsning på dette problemet, uten at algoritmen endres?"],
    ownOptions: true,
    options: [
      { t: "Ja", ok: false },
      { t: "Nei", ok: true }
    ],
    steps: [
      "Algoritmen velger etter sluttid, ikke etter verdi. Den tar den aktiviteten som slutter tidligst, uansett hva den er verdt.",
      "Et motseksempel: to aktiviteter med (start 1, slutt 4, verdi 3) og (start 2, slutt 5, verdi 5). De overlapper, så vi kan bare ta én.",
      "Algoritmen tar den første, som slutter tidligst, med verdi 3. Den andre gir verdi 5. Svaret er [[green:nei]]."
    ],
    thinking: ["Hva må algoritmen se på for å maksimere verdi, og ikke antall?"],
    traps: [
      { t: "Ja", why: "Sluttid er riktig når vi teller antall. Når aktivitetene har verdi, kan en tidlig slutt gi lavere total verdi." }
    ],
    answer: "[[green:Nei.]] Et motseksempel er to overlappende aktiviteter, der den som slutter tidligst har lavest verdi."
  },
  {
    id: "o7-15", lecture: 7, theme: 5, practice: true, multi: true, ovNo: "7", oppg: 15, year: 2026, term: "øving 7", support: false,
    title: "Hva er sant om Huffman?", source: SRC_O7,
    text: ["Hva er sant om Huffman-koding?"],
    note: "Flere svar kan være riktige. Kryss av alle du mener er riktige.",
    options: [
      { t: "To tegn som har samme frekvens vil alltid få like lang kode.", ok: false },
      { t: "Et huffmantre vil alltid ha høyde Θ(lg n), der n er antall tegn.", ok: false },
      { t: "Man er garantert at resultatet er en optimal prefiksfri kode.", ok: true },
      { t: "Hvis et tegn har strengt større frekvens enn de andre tegnene til sammen, vil dette tegnet få en kode med lengde 1.", ok: true },
      { t: "Et tegn vil aldri få en lengre kode enn et annet tegn med strengt lavere frekvens.", ok: true }
    ],
    steps: [
      "Huffman gir en optimal prefiksfri kode. Det er hele poenget med algoritmen.",
      "Et tegn med frekvens større enn summen av de andre, slås sammen sist, og blir et blad rett under roten. Kodelengden er 1.",
      "Et tegn med høyere frekvens får aldri lengre kode enn et tegn med strengt lavere frekvens.",
      "Likt frekvens gir ikke garantert lik lengde. Høyden kan også bli stor, opptil n − 1, og ikke Θ(lg n). Svaret er [[green:tre påstander]]."
    ],
    thinking: ["Hvilke påstander er egenskaper ved selve algoritmen, og hvilke er antagelser om høyden?"],
    traps: [
      { t: "Høyden er Θ(lg n)", why: "Treet kan bli skjevt. Med frekvenser som Fibonacci-tall blir høyden n − 1." }
    ],
    answer: "[[green:Riktig: optimal prefiksfri kode, tegn med frekvens større enn resten til sammen får lengde 1, og et tegn får aldri lengre kode enn et tegn med strengt lavere frekvens.]]"
  },
  {
    id: "e17a-5", lecture: 7, theme: 4, year: 2017, term: "9. august 2017", oppg: 5,
    title: "Huffman-kodeordet for b", source: SRC_17A,
    text: [
      "Du skal konstruere en Huffman-kode for tegnene a–d, med frekvenser: a 4, b 1, c 6, d 2. Hva blir kodeordet for b?",
      "Merk: venstre barn plukkes ut først, og kanten til venstre barn får verdien 0."
    ],
    ownOptions: true,
    options: [
      { t: "100", ok: true },
      { t: "011", ok: false },
      { t: "001", ok: false },
      { t: "101", ok: false }
    ],
    steps: [
      "Slå sammen de to minste: b (1) og d (2) gir treet med frekvens 3.",
      "Så slås treet 3 og a (4) sammen til 7. Til slutt slås c (6) og treet 7 sammen til roten, 13.",
      "Roten: venstre barn er c (0), høyre barn er treet 7 (1). I treet 7: venstre er treet 3 (0), høyre er a (1). I treet 3: venstre er b (0), høyre er d (1). Kodeordet for b er [[green:1, 0, 0]]."
    ],
    thinking: ["Hvilke to trær slås sammen først?"],
    traps: [
      { t: "011", why: "Da har du byttet om 0 og 1 på kantene. Oppgaven sier at venstre kant gir 0." }
    ],
    answer: "[[green:100.]] Veien fra roten: høyre (1), venstre (0), venstre (0)."
  },
  {
    id: "e18d-2", lecture: 7, theme: 4, year: 2018, term: "10. desember 2018", oppg: 2,
    title: "Minste og største kodelengde i Huffman", source: SRC_18D,
    text: ["I en Huffman-kode for et alfabet med n ≥ 1 tegn, hva er den minste og største lengden et kodeord for ett tegn kan ha?"],
    note: "Merknad: n = 1 er et særtilfelle. Da får ett tegn en tom kode, og oppgaven er upresis. Svaret under gir full uttelling i fasiten.",
    ownOptions: true,
    options: [
      { t: "1 og n − 1", ok: true },
      { t: "0 og n − 1", ok: false },
      { t: "1 og n", ok: false },
      { t: "1 og lg n", ok: false }
    ],
    steps: [
      "Hvert tegn er et blad, og kodeordet er stien fra roten ned til bladet.",
      "Hvert kodeord har minst ett bit når det er mer enn ett tegn. Minste lengde er altså 1.",
      "Største lengde er når treet blir en kjede. Da er det n − 1 kanter fra roten til det dypeste bladet. Svaret er [[green:1 og n − 1]]."
    ],
    thinking: ["Hvor dypt kan treet bli, når det har n blad?"],
    traps: [
      { t: "1 og lg n", why: "Det gjelder ikke i verste tilfelle. Et skjevt tre kan ha høyde n − 1." }
    ],
    answer: "[[green:1 og n − 1.]] For n > 1 har alle kodeord minst ett bit, og det lengste er n − 1 bit."
  },
  {
    id: "e24d-8", lecture: 7, theme: 4, year: 2024, term: "9. desember 2024", oppg: 8,
    title: "Hvilke trær er Huffman-trær?", source: SRC_24D,
    text: [
      "Du har frekvensene a = 8, b = 4, c = 2 og d = 4. Hvilke av trærne 1–5 i figur 1 er korrekte Huffman-trær for disse tegnene, med disse frekvensene?",
      "Venstre og høyre barn kan bytte plass ved hver sammenslåing. Trærne er: (1) d på dybde 1, c på dybde 2, a og b på dybde 3. (2) fire tegn alle på dybde 2. (3) a på dybde 1, b på dybde 2, c og d på dybde 3. (4) a på dybde 1, d på dybde 2, b og c på dybde 3. (5) d på dybde 1, a på dybde 2, b og c på dybde 3."
    ],
    note: "Svar som en liste av tall, for eksempel 1, 2, 3, 4, 5. Det er minst ett korrekt tre.",
    ownOptions: true,
    options: [
      { t: "1, 2", ok: false },
      { t: "3, 4", ok: true },
      { t: "3", ok: false },
      { t: "1, 3, 5", ok: false }
    ],
    steps: [
      "Huffman slår alltid sammen de to laveste frekvensene først. Her slås c (2) sammen med b eller d (4) til vekt 6. Kombiner 6 med den gjenværende vekten 4, og slå deretter sammen 10 og a (8).",
      "Tre 1 har a dypt (dybde 3), og a har høyest frekvens, så den skal stå grunt. Tre 2 er fast lengde, og det er ikke Huffman. Tre 5 har d grunt og a dypere, og det er også feil.",
      "Trær 3 og 4 har a på dybde 1, og de to sjeldneste nederst. Svaret er [[green:3, 4]]."
    ],
    thinking: ["Hvilket tegn skal stå grunnest i et Huffman-tre, og hvilke to skal stå lengst ned?"],
    traps: [
      { t: "Tre 5", why: "Her står d (frekvens 4) grunnere enn a (frekvens 8). Det bryter med at høyest frekvens skal stå grunnest." }
    ],
    answer: "[[green:3, 4.]] Begge har a på dybde 1, og de to sjeldneste lengst nede."
  },
  {
    id: "e18a-4", lecture: 7, theme: 1, year: 2018, term: "15. august 2018", oppg: 4,
    title: "Grådighetsegenskapen er ikke nok", source: SRC_18A,
    text: ["Om vi viser at grådighetsegenskapen (the greedy-choice property) holder, har vi likevel ikke vist at grådighet er korrekt. Forklar."],
    ownOptions: true,
    options: [
      { t: "Feil: grådighetsegenskapen alene viser at grådighet er korrekt.", ok: false },
      { t: "Riktig: vi må også vise optimal delstruktur, og bruke induksjon for å kunne velge grådig videre.", ok: true },
      { t: "Feil: optimal delstruktur er ikke nødvendig for en grådig algoritme.", ok: false },
      { t: "Riktig: grådighetsegenskapen gjelder for alle valg, ikke bare det første.", ok: false }
    ],
    steps: [
      "Grådighetsegenskapen viser at vi kan gjøre ett grådig valg uten å miste muligheten til en optimal løsning.",
      "Men den sier ikke at vi kan fortsette å velge grådig. For det trenger vi optimal delstruktur.",
      "Vi må vise at etter det grådige valget sitter vi igjen med et problem av samme form, og bruke induksjon på dette. Svaret er [[green:optimal delstruktur, med induksjon]]."
    ],
    thinking: ["Gjelder grådighetsegenskapen bare det første valget, eller alle?"],
    traps: [
      { t: "Feil: grådighetsegenskapen alene viser korrekthet", why: "Den viser bare at det første valget er trygt. Korrekthet krever også at resten løses grådig." }
    ],
    answer: "[[green:Vi må også vise optimal delstruktur og bruke induksjon.]] Grådighetsegenskapen alene viser bare det første valget."
  },
  {
    id: "e20n-1", lecture: 7, theme: 4, year: 2020, term: "november 2020", oppg: 1,
    title: "Forklar Huffman med egne ord", source: SRC_20N,
    text: ["Forklar Huffmans algoritme med egne ord. Det holder med en beskrivelse av hvilket problem den løser og hvilke trinn den utfører. Du trenger ikke forklare hvorfor den gir korrekt svar eller diskutere kjøretid."],
    note: "Fritekst-oppgave. Kortet viser de elementene fasiten godtar, og stegene for en full forklaring.",
    ownOptions: true,
    multi: true,
    options: [
      { t: "Symboler vektes med frekvens, og det lages én node per symbol.", ok: true },
      { t: "De to billigste nodene slås sammen gjentatte ganger, med vektsummen i roten.", ok: true },
      { t: "Kantene til venstre og høyre barn merkes med 0 og 1.", ok: true },
      { t: "Algoritmen bruker dynamisk programmering med en tabell over delproblemer.", ok: false },
      { t: "Alle koder får samme lengde.", ok: false }
    ],
    steps: [
      "Problemet: å kode tekst som binærstrenger med variabel lengde, slik at den forventede lengden er minst mulig.",
      "Trinn 1: lag én node per symbol, vektet med frekvensen til symbolet.",
      "Trinn 2: slå gjentatte ganger sammen de to billigste nodene. Den nye noden har vektsummen, og settes tilbake blant nodene.",
      "Trinn 3: når det bare er én node igjen, er den roten. Merk kantene til venstre og høyre barn med 0 og 1. Kodeordet for et symbol er bitene fra roten ned til bladet.",
      "Det er grådig, fordi vi alltid velger de to billigste nodene og aldri ser tilbake. Godt besvart også forklarer dekoding, eller at treet gir minimal forventet tegnlengde."
    ],
    thinking: ["Hvilke to noder velges i hvert trinn, og hvorfor?"],
    traps: [
      { t: "Dynamisk programmering", why: "Huffman er grådig. Den tar ett valg om gangen og lager ikke en tabell over delproblemer." }
    ],
    answer: "[[green:Symboler vektes med frekvens. De to billigste slås sammen gjentatte ganger, og kantene merkes 0 og 1.]]"
  },
  {
    id: "o7-8", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 8, year: 2026, term: "øving 7", support: false,
    title: "Alternativ aktivitetsutvelgelse: bevis eller motseksempel", source: SRC_O7,
    text: ["Hotellet fra oppgave 7 vil maksimere verdien av de valgte aktivitetene. Bevis at algoritmen alltid finner en optimal løsning, eller finn et eksempel der den ikke gjør det."],
    note: "Oppgaven rettes ikke automatisk. Kortet viser hva et godt svar gjør.",
    ownOptions: true,
    options: [
      { t: "Finn et motseksempel: ett eksempel der regelen feiler er nok, fordi påstanden gjelder alle instanser.", ok: true },
      { t: "Bevis at algoritmen alltid gir høyest verdi, ved å se på første aktivitet.", ok: false },
      { t: "Sjekk at algoritmen fungerer for antall aktiviteter, og anta at verdiene er like.", ok: false },
      { t: "Bruk induksjon over antall aktiviteter, og se bort fra verdiene.", ok: false }
    ],
    steps: [
      "Påstanden er «alltid optimal». Den er feil hvis vi finner ett eksempel der den feiler. Et bevis må holde for alle instanser, og det finnes ikke.",
      "Eksemplet fra oppgave 7 er nok: to overlappende aktiviteter, der den som slutter først har verdi 3, og den andre har verdi 5.",
      "Svaret er [[green:et motseksempel]]. Ett eksempel avkrefter påstanden."
    ],
    thinking: ["Må du bevise en påstand for alle instanser, eller er ett eksempel nok til å avkrefte den?"],
    traps: [
      { t: "Bevis med induksjon", why: "En påstand som er feil, kan ikke bevises. Da må vi finne et motseksempel." }
    ],
    answer: "[[green:Finn et motseksempel.]] Ett eksempel der aktiviteten som slutter først har lav verdi, er nok."
  },
  {
    id: "o7-10", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 10, year: 2026, term: "øving 7", support: false,
    title: "Rom med tidsfrist: bevis eller motseksempel", source: SRC_O7,
    text: ["Algoritmen i oppgave 9 sorterer rommene synkende etter tidsfrist, og setter hvert rom inn på det seneste ledige tidsintervallet før fristen. Bevis at den gir en optimal løsning, eller kom med et eksempel der den ikke gjør det."],
    note: "Oppgaven rettes ikke automatisk. Kortet viser motseksemplet fra oppgave 9 og hvorfor et bevis ikke kan holde.",
    ownOptions: true,
    options: [
      { t: "Motseksempel: rom (frist 8, lengde 3), (11, 8), (7, 2) og (4, 3). Algoritmen får 2 rom, men 3 er mulig.", ok: true },
      { t: "Beviset holder, fordi det seneste ledige intervallet alltid er det beste.", ok: false },
      { t: "Det holder å sortere etter lengde, da er algoritmen optimal.", ok: false },
      { t: "Algoritmen er optimal, fordi den setter inn de lengste rommene først.", ok: false }
    ],
    steps: [
      "Algoritmen sorterer etter frist: rom 2 (frist 11), rom 1 (8), rom 3 (7), rom 4 (4). Rom 2 settes sist mulig, altså i tidsrom 3–11.",
      "Da får rom 1 bare plass i 0–3. Rom 3 og rom 4 får ikke plass, så algoritmen får 2 rom.",
      "Men rom 4 (0–3), rom 3 (3–5) og rom 1 (5–8) passer alle. Svaret er [[green:nei]], fordi et langt rom som settes sent, kan blokkere to korte."
    ],
    thinking: ["Hvilket rom blokkerer de andre i algoritmen, og hvorfor er det ikke det beste valget?"],
    traps: [
      { t: "Beviset holder", why: "Det seneste intervallet er ikke alltid best. Et langt rom kan ta tiden som to korte trenger." }
    ],
    answer: "[[green:Nei.]] Algoritmen får 2 rom i eksemplet, mens 3 er mulig. Den grådige regelen etter frist er derfor ikke optimal."
  },
  {
    id: "o7-11", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 11, year: 2026, term: "øving 7", support: false,
    title: "Kode en tekst med en gitt Huffman-tabell", source: SRC_O7,
    text: [
      "Du skal implementere encode(data, encoding). Her er data en tekststreng, og encoding er en ordbok med tegn som nøkler og binære strenger som verdier. Funksjonen returnerer den kodede strengen.",
      "Eksempel: data = \"nabn\" og encoding = {\"n\": \"1\", \"a\": \"00\", \"b\": \"01\"} gir \"100011\"."
    ],
    code: ["def encode(data, encoding):", "    return \"\".join(encoding[i] for i in data)"],
    note: "Kodeoppgave i øvingen. Kortet viser ideen, ikke innleveringen.",
    ownOptions: true,
    options: [
      { t: "Gå gjennom data tegn for tegn, slå opp koden i encoding, og sett kodene sammen i rekkefølge.", ok: true },
      { t: "Bygg et Huffman-tre fra data, og returner treet.", ok: false },
      { t: "Returner koden til det første tegnet i data.", ok: false },
      { t: "Tell antall tegn i data, og returner tallet som streng.", ok: false }
    ],
    steps: [
      "Hvert tegn har én kode i encoding. Den kodede strengen er bare kodene satt etter hverandre.",
      "Eksemplet: n gir 1, a gir 00, b gir 01, og n gir 1 igjen. Sammen blir det 1 + 00 + 01 + 1 = 100011.",
      "Løsningen er en løkke som legger til hver kode, eller en list comprehension som gjør det samme."
    ],
    thinking: ["Trenger encode et tre, eller har den allerede kodene?"],
    traps: [
      { t: "Bygg et Huffman-tre", why: "Treet er bygget før vi koder. encode får tabellen ferdig, så den slår bare opp." }
    ],
    answer: "[[green:Slå opp hvert tegn i encoding, og sett kodene sammen.]] Ingen tre trengs, fordi kodene allerede står i tabellen."
  },
  {
    id: "o7-12", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 12, year: 2026, term: "øving 7", support: false,
    title: "Hent kodene ut av et Huffman-tre", source: SRC_O7,
    text: [
      "Du får roten i et Huffman-tre. Hver node har left_child og right_child. Bare løvnodene har tegnet i character. Skriv encoding(node), som returnerer en ordbok med tegn som nøkler og kodestrenger som verdier. Kanten til venstre barn er 0, og kanten til høyre barn er 1.",
      "Eksempel: et tre som gir {\"n\": \"00\", \"b\": \"01\", \"a\": \"1\"}."
    ],
    code: [
      "def encoding(node, code=\"\"):",
      "    if node.left_child is None:",
      "        return {node.character: code}",
      "    result = encoding(node.left_child, code + \"0\")",
      "    result.update(encoding(node.right_child, code + \"1\"))",
      "    return result"
    ],
    note: "Kodeoppgave i øvingen. Kortet viser ideen, ikke innleveringen.",
    ownOptions: true,
    options: [
      { t: "Gå rekursivt ned treet. Legg til 0 for venstre barn og 1 for høyre. Når vi treffer et blad, lagres tegnet med koden så langt.", ok: true },
      { t: "Gå bare til høyre barn, og legg til 0 hver gang.", ok: false },
      { t: "Hent tegnene fra rotnoden, og gi dem koden 0 eller 1 etter alfabetisk rekkefølge.", ok: false },
      { t: "Sorter bladene etter frekvens, og bruk posisjonen i listen som kode.", ok: false }
    ],
    steps: [
      "Basistilfellet er et blad. Der er koden vi har kommet til, koden for tegnet i bladet.",
      "Ellers kaller vi oss selv på venstre barn med koden + \"0\", og på høyre barn med koden + \"1\".",
      "Vi slår sammen resultatene. Eksemplet gir n = 00, b = 01 og a = 1, akkurat som i oppgaven."
    ],
    thinking: ["Hva vet vi i et blad, som vi ikke vet i en indre node?"],
    traps: [
      { t: "Tegn i rotnoden", why: "Bare løvnodene har tegn. Indre noder har bare barn, og koden kommer fra stien." }
    ],
    answer: "[[green:Rekursjon med 0 for venstre og 1 for høyre, og tegnet lagres i bladet med koden.]]"
  },
  {
    id: "o7-16", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 16, year: 2026, term: "øving 7", support: false,
    title: "Beslutningstre med sannsynligheter", source: SRC_O7,
    text: ["Du skal bygge et beslutningstre der hver beslutning har en sannsynlighet, og forventet antall spørsmål skal være minst mulig. Eksempel: decisions = [(\"a\", 0.5), (\"b\", 0.25), (\"c\", 0.25)]. Et optimalt tre gir {\"a\": \"0\", \"b\": \"10\", \"c\": \"11\"}."],
    note: "Oppgaven er en variant av Huffman. Den rettes ikke automatisk.",
    ownOptions: true,
    options: [
      { t: "Bruk Huffman: slå sammen de to minst sannsynlige gjentatte ganger, og merk kantene 0 og 1.", ok: true },
      { t: "Del beslutningene i to like store grupper i hver runde.", ok: false },
      { t: "Sorter etter navn, og lag en kjede der hver beslutning er barn av den forrige.", ok: false },
      { t: "Gi alle beslutninger samme antall spørsmål, slik at treet blir balansert.", ok: false }
    ],
    steps: [
      "Et spørsmål deler mulige beslutninger i to. De mest sannsynlige bør ligge nærmest roten, slik at de får kort vei.",
      "Det er Huffman med sannsynligheter i stedet for frekvenser. b og c slås sammen til 0,5, og så slås den med a.",
      "Forventet antall spørsmål er 0,5 · 1 + 0,25 · 2 + 0,25 · 2 = 1,5. Et balansert tre gir 2. Svaret er [[green:Huffman på sannsynlighetene]]."
    ],
    thinking: ["Hvilke to beslutninger bør slås sammen først, og hvorfor?"],
    traps: [
      { t: "Balansert tre", why: "Det gir samme antall spørsmål for alle, og det er dårligere når noen beslutninger er mer sannsynlige." }
    ],
    answer: "[[green:Huffman på sannsynlighetene.]] Den gir forventet 1,5 spørsmål i eksemplet, mot 2 for et balansert tre."
  },
  {
    id: "o7-17", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 17, year: 2026, term: "øving 7", support: false,
    title: "Myntveksling med mynter 1–100", source: SRC_O7,
    text: ["Du har mynter med verdiene 1, 2, 5, 10, 20, 50 og 100. Du skal betale et beløp med færrest mulig mynter. En grådig algoritme velger stadig den høyeste mynten som ikke er større enn det som gjenstår.", "Vil den alltid finne en optimal løsning?"],
    ownOptions: true,
    options: [
      { t: "Ja", ok: true },
      { t: "Nei", ok: false }
    ],
    steps: [
      "En optimal løsning kan ikke ha to 50-mynter, for de kan byttes med én 100.",
      "Det gjelder også for de andre: tre 20-mynter kan byttes med 50 + 10, to 10-mynter med én 20, og 20 + 20 + 10 med én 50.",
      "Med disse byttene er den høyeste mynten alltid trygg. Svaret er [[green:ja]]."
    ],
    thinking: ["Hvorfor kan en optimal løsning ikke ha mange mynter av samme verdi?"],
    traps: [
      { t: "Nei", why: "Det gjelder for 1–100, fordi hver mynt kan byttes mot færre mynter med samme sum. Oppgave 18 viser at det ikke gjelder for alle myntsystemer." }
    ],
    answer: "[[green:Ja.]] Byttene viser at den grådige regelen alltid gir færrest mynter for dette myntsystemet."
  },
  {
    id: "o7-18", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 18, year: 2026, term: "øving 7", support: false,
    title: "Myntveksling med mynter 1, 15, 30, 45, 50, 60, 100", source: SRC_O7,
    text: ["Samme grådige algoritme som i oppgave 17, men myntverdiene er 1, 15, 30, 45, 50, 60 og 100. Vil den fortsatt alltid finne optimal løsning?"],
    figure: <OvCoinFig />,
    ownOptions: true,
    options: [
      { t: "Nei", ok: true },
      { t: "Ja", ok: false }
    ],
    steps: [
      "Finn et motseksempel. Beløpet 95 viser det.",
      "Grådig: først 60, siden er 35 igjen. Så 30, og 5 igjen. Det gir fem 1-mynter, til sammen 7 mynter.",
      "Optimalt er 50 + 45 = 95, med bare 2 mynter. Svaret er [[green:nei]]."
    ],
    thinking: ["Hva er den høyeste mynten som ikke er større enn 95, og hva gjenstår etter den?"],
    traps: [
      { t: "Ja", why: "Det er fristende fordi 1–100-systemet fungerer. Her gjør 45 og 60 at grådig velger feil." }
    ],
    answer: "[[green:Nei.]] Med 95 gir grådig 7 mynter, og optimalt er 2 mynter."
  },
  {
    id: "o7-20", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 20, year: 2026, term: "øving 7", support: false,
    title: "Brønner langs en vei", source: SRC_O7,
    text: ["Langs en hovedvei ligger landsbyer på avstander x1, …, xn fra starten. Brønner skal plasseres langs veien, og hver landsby skal ha en brønn høyst r unna. Finn en grådig algoritme som bruker færrest mulig brønner, og plasserer dem. Kjøretiden bør være o(n²)."],
    figure: <OvWellFig />,
    ownOptions: true,
    options: [
      { t: "Sorter landsbyene. Sett en brønn r lenger enn første landsby som ikke er dekket, og hopp over dekkede landsbyer. Gjenta.", ok: true },
      { t: "Sett en brønn ved hver landsby, og slå sammen brønner som er nær hverandre.", ok: false },
      { t: "Prøv alle plasseringer av brønnene, og velg den med færrest.", ok: false },
      { t: "Del veien i like lange deler, og sett en brønn midt i hver del.", ok: false }
    ],
    steps: [
      "Start med den første landsbyen. Den må ha en brønn innen r. Den brønnen settes så langt til høyre som mulig, altså r lenger enn landsbyen.",
      "En brønn på x + r dekker alle landsbyer i [x, x + 2r]. De hopper vi over.",
      "Gjenta med første landsby som ikke er dekket. Sorteringen er Θ(n lg n), og det dominerer kjøretiden, som er o(n²). Svaret er [[green:den grådige sorteringen]]."
    ],
    thinking: ["Hvor langt til høyre kan en brønn settes, og hvilke landsbyer dekker den?"],
    traps: [
      { t: "Brønn ved hver landsby", why: "Det gir dekning, men ikke færrest brønner. Den grådige regelen utnytter at en brønn dekker to ganger r." }
    ],
    answer: "[[green:Sorter, og sett brønnene r lenger enn første ikke-dekkede landsby.]] Det gir færrest brønner, i tid Θ(n lg n)."
  },
  {
    id: "o7-21", lecture: 7, theme: 5, practice: true, ovNo: "7", oppg: 21, year: 2026, term: "øving 7", support: false,
    title: "Minste avstand med k brønner", source: SRC_O7,
    text: ["Du skal løse det samme problemet som i oppgave 20, men har bare ressurser til å bygge k brønner. Finn den minste avstanden d slik at alle landsbyer har en brønn innen d. Du kan anta at landsbyene har heltallig avstand fra starten av veien, og at veien har lengde ℓ."],
    ownOptions: true,
    options: [
      { t: "Binærsøk over d. For hvert d kjører vi den grådige algoritmen fra oppgave 20, og sjekker om vi trenger høyst k brønner.", ok: true },
      { t: "Sett brønnene jevnt fordelt over veien, med avstand 2d mellom dem.", ok: false },
      { t: "Velg d lik gjennomsnittet av avstandene mellom naboene.", ok: false },
      { t: "Sorter avstandene mellom naboene, og bruk den største som d.", ok: false }
    ],
    steps: [
      "d er en avstand, så 0 ≤ d ≤ ℓ. I en optimal løsning ligger en brønn midt mellom to landsbyer, med avstand d til begge.",
      "Midtpunktene er t/2 for et heltall t, med 0 ≤ t ≤ 2ℓ. Det gir 2ℓ + 1 mulige verdier, og binærsøk over dem tar Θ(lg ℓ) runder.",
      "Hver runde kjører den grådige algoritmen, Θ(n) etter at landsbyene er sortert én gang. Samlet blir det Θ(n lg n + n lg ℓ) = Θ(n lg(nℓ)). Svaret er [[green:binærsøk med grådig test]]."
    ],
    thinking: ["Er det lett å se hvilken d som er riktig, eller er det lettere å sjekke om en gitt d holder?"],
    traps: [
      { t: "Jevnt fordelt", why: "Det er ikke optimalt. Brønnene må plasseres etter hvor landsbyene ligger." }
    ],
    answer: "[[green:Binærsøk over d, med den grådige algoritmen som test.]] Samlet Θ(n lg(nℓ))."
  },
  {
    id: "e22a-9", lecture: 7, theme: 3, year: 2022, term: "9. august 2022", oppg: 9,
    title: "E-post med høyst k timer forsinkelse", source: SRC_22A7,
    text: [
      "I en nettavis legges nyhetssaker ut med ujevne mellomrom. Brukerne skal få e-post om sakene, og hver e-post kan inneholde flere saker. Det skal aldri gå mer enn k timer fra en sak publiseres til den er med i en e-post, og det skal sendes ut så få e-poster som mulig.",
      "Hvordan løser du problemet når du vet publiseringstidspunktene? Hva om du ikke vet dem? Forklar hvorfor løsningen blir riktig."
    ],
    note: "Fritekst-oppgave. Svar relativt grundig (ca. 100–200 ord). Kortet viser de elementene løsningsforslaget godtar.",
    ownOptions: true,
    multi: true,
    options: [
      { t: "Dekk tidspunktene med intervaller av lengde k, og start hvert nytt intervall ved den første saken som ikke er dekket.", ok: true },
      { t: "Det lønner seg ikke å starte et intervall før første nyhetssak (grådighetsegenskapen).", ok: true },
      { t: "Når sakene i et intervall er fjernet, gjenstår et ekvivalent problem (optimal delstruktur).", ok: true },
      { t: "Send en e-post for hver sak. Da er kravet om k timer alltid oppfylt, og det er bare én grense å holde.", ok: false },
      { t: "Del døgnet i faste intervaller, uavhengig av når sakene kommer.", ok: false }
    ],
    steps: [
      "Problemet er en dekking: en e-post dekker alle saker i et intervall av lengde k.",
      "Grådig: start et intervall ved den første saken som ikke er dekket. Send e-posten når intervallet er slutt, altså k timer etter den første saken.",
      "Når vi vet tidspunktene, er det trygt å starte ved første sak. Når den er dekket, gjenstår et problem av samme form.",
      "Hvis vi ikke vet tidspunktene: en sak har frist publisering + k. Vi sender når den eldste ikke-sendte sakens frist er nådd, og tar med alle saker som er publisert da. Det er samme valg som om vi kjente fremtiden, så svaret blir det samme."
    ],
    thinking: ["Når bør e-posten sendes, når vi vet at den første saken må være med innen k timer?"],
    traps: [
      { t: "E-post for hver sak", why: "Da er kravet oppfylt, men det sendes ikke så få e-poster som mulig. Mange saker kan samles i én e-post." }
    ],
    answer: "[[green:Grådig dekking med intervaller av lengde k.]] Send når den eldste ikke-sendte sakens frist nås. Det gir færrest e-poster, også når vi ikke vet tidspunktene."
  },
];

