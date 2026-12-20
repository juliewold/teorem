// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { SRC_22D, SRC_23A, SRC_23D, SRC_24D, SRC_25A, SRC_25D, SRC_26A } from "./lec1-eksamenskort";

// Eksamenskort for forelesning 6 (dynamisk programmering).
// Oppgavetekst og fasit er hentet fra eksamenssettene 2017 aug. og des., 2018 des., 2021 aug., 2022 des., 2023 aug. og des.,
// 2024 aug. og des., 2025 aug. og des., og 2026 aug. Settene 2014–2015 finnes ikke i tilgjengelige filer.
// Kortene er kontrollert mot løsningsforslagene (desember 2026, forelesning 6).
// Svaralternativene er utarbeidet av Teorem (ownOptions). Kjøretider som ikke står i fasiten, er merket som egen analyse.

// Kilder for eksamenssettene som er lagt til i forelesning 6 (løsningsforslag ligger i Algdat-mappen).
export const SRC_17A = { oppg: "2017.aug.tdt4120.oppg.no.pdf", losn: "2017.aug.tdt4120.losn.no.pdf" };
export const SRC_17D = { oppg: "2017.des.tdt4120.oppg.no.pdf", losn: "2017.des.tdt4120.losn.no.pdf" };
export const SRC_18D = { oppg: "2018.des.tdt4120.oppg.no.pdf", losn: "2018.des.tdt4120.losn.no.pdf" };
export const SRC_21A = { oppg: "2021.aug.tdt4120.oppg.no.pdf", losn: "2021.aug.tdt4120.losn.no.pdf" };

export const EXAM_CARDS_PART_5 = [
  {
    id: "e22d-3", lecture: 6, theme: 3, year: 2022, term: "19. desember 2022", oppg: 3,
    title: "Memoisering og splitt og hersk", source: SRC_22D,
    text: ["Hvorfor er ikke memoisering nyttig når man bruker designmetoden splitt og hersk (divide and conquer)?"],
    ownOptions: true,
    options: [
      { t: "Fordi man ikke har overlappende delinstanser: hver delinstans løses høyst én gang.", ok: true },
      { t: "Fordi memoisering bare fungerer for heltall som nøkler.", ok: false },
      { t: "Fordi splitt og hersk alltid har optimal delstruktur, så svarene ikke trengs igjen.", ok: false },
      { t: "Fordi memoisering alltid bruker mer tid enn splitt og hersk.", ok: false }
    ],
    steps: [
      "Memoisering lønner seg når samme delinstans løses flere ganger. Da slår vi opp svaret i stedet for å regne det på nytt.",
      "Splitt og hersk deler instansen i delinstanser som ikke overlapper. Ingen delinstans dukker opp to ganger i rekursjonstreet, for eksempel i Merge-Sort.",
      "Derfor er det ingen gevinst i å lagre svarene: hver delinstans løses uansett bare én gang. Svaret er [[green:fordi man ikke har overlappende delinstanser]]."
    ],
    thinking: ["Dukker samme delinstans opp to steder i rekursjonstreet til Merge-Sort, eller er delinstansene disjunkte?"],
    traps: [
      { t: "Fordi memoisering bare fungerer for heltall", why: "Memoisering fungerer med alle typer nøkler, så lenge de kan brukes til oppslag. Problemet er at det ikke finnes noe å gjenbruke." },
      { t: "Fordi memoisering alltid bruker mer tid", why: "Memoisering har overhead, men det er ikke grunnen. Den er unødvendig når delinstansene ikke overlapper." }
    ],
    answer: "[[green:Fordi man ikke har overlappende delinstanser.]] Hver delinstans løses høyst én gang, så det er ingenting å spare ved å lagre svarene."
  },
  {
    id: "e23a-15", lecture: 6, theme: 3, year: 2023, term: "10. august 2023", oppg: 15,
    title: "Permutasjoner med memoisering", source: SRC_23A,
    text: [
      "Algoritme 2 finner antall mulige permutasjoner av elementene i mengden S, rekursivt. Hva taler for og imot bruk av memoisering for å optimere den? Du kan f.eks. bruke en hashtabell med mengder som nøkler.",
      "Permutations(S): 1 if S er tom 2 return 1 3 else n = 0 4 for each x ∈ S 5 n = n + Permutations(S − {x}) 6 return n"
    ],
    ownOptions: true,
    options: [
      { t: "For: delinstansene overlapper, siden samme mengde S − {x} kan nås på flere veier. Mot: memo-tabellen kan bli eksponentielt stor.", ok: true },
      { t: "Bare for: memoisering løser problemet i polynomisk tid, fordi hver mengde bare løses én gang.", ok: false },
      { t: "Bare mot: det finnes ingen overlappende delinstanser, så memoisering hjelper aldri.", ok: false },
      { t: "Ingen av delene: memoisering gir alltid lineær kjøretid, uansett hvor store mengdene er.", ok: false }
    ],
    steps: [
      "Hvert kall gjør ett rekursivt kall for hver x i S. Mengden S − {x} kan nås på flere veier, for eksempel ved å fjerne x først eller y først.",
      "Det gir overlappende delinstanser, så memoisering kan spare arbeid. En hashtabell med mengder som nøkler lagrer svaret for hver mengde.",
      "Ulempen er at en mengde med n elementer har $2^n$ delmengder. Memo-tabellen kan derfor bli eksponentielt stor, selv om hver delinstans bare løses én gang.",
      "Svaret er [[green:for: delinstansene overlapper. Mot: tabellen kan bli eksponentielt stor.]] Antall permutasjoner er n!, så det kan også regnes ut direkte."
    ],
    thinking: ["Hvor mange ulike mengder S − {x} kan dukke opp, når S har n elementer?"],
    traps: [
      { t: "Bare for", why: "Overlapp gjør at memoisering hjelper, men minnekravet er en stor ulempe. Begge sidene må med." },
      { t: "Bare mot", why: "Det er nettopp overlappet som gjør memoisering aktuelt." }
    ],
    answer: "[[green:For: delinstansene overlapper, og memoisering løser hver én gang.]] [[green:Mot: det finnes $2^n$ delmengder, så tabellen kan bli eksponentielt stor.]]"
  },
  {
    id: "e23a-16", lecture: 6, theme: 3, year: 2023, term: "10. august 2023", oppg: 16,
    title: "Rekursiv avstand i en graf", source: SRC_23A,
    text: [
      "Beskriv hvordan du kan bruke rekursjon til å finne avstanden fra startnoden s til en gitt node v i en vektet, rettet graf.",
      "Merk: Det er forventet at løsningen vil ha eksponentiell kjøretid. Du kan anta at det finnes en sti fra s til enhver annen node i grafen."
    ],
    ownOptions: true,
    options: [
      { t: "For hver inn-nabo u av v: finn avstanden til u rekursivt, legg til w(u, v), og velg den minste verdien.", ok: true },
      { t: "For hver ut-nabo u av v: finn avstanden til u rekursivt, og velg den største verdien.", ok: false },
      { t: "Kjør Dijkstra fra v, og bruk rekursjon bare til å finne vekten av hver kant.", ok: false },
      { t: "Legg til vekten w(s, v) for hver kant i grafen, og velg den minste summen.", ok: false }
    ],
    steps: [
      "Den korteste veien til v må komme inn til v via en av kantene (u, v) fra en inn-nabo u.",
      "Avstanden er d(s, v) = min over inn-naboene u av d(s, u) + w(u, v). Vi finner d(s, u) på samme måte, rekursivt.",
      "Grunntilfellet er d(s, s) = 0. Siden alle noder kan nås fra s, finnes det alltid en vei tilbake til grunntilfellet.",
      "Hver node kan nås via mange ulike stier, og de samme delinstansene løses om igjen og om igjen. Svaret er [[green:for hver inn-nabo u: d(s, u) rekursivt, legg til w(u, v), og velg minimum]]."
    ],
    thinking: ["Hvilke kanter fører inn til v, og hvilke fører ut fra v?"],
    traps: [
      { t: "Velg maksimum", why: "Vi leter etter korteste vei, så vi velger minimum over alle mulige veier." },
      { t: "Rekurrer mot ut-nabo", why: "Da må vi kjenne avstanden fra v, ikke til v. For å finne avstanden til v trenger vi inn-naboene." }
    ],
    answer: "[[green:For hver inn-nabo u: finn d(s, u) rekursivt, legg til w(u, v), og velg minimum.]] Grunntilfellet er d(s, s) = 0, og kjøretiden er eksponentiell."
  },
  {
    id: "e26a-10", lecture: 6, theme: 2, year: 2026, term: "3. august 2026", oppg: 10,
    title: "Stavkapping: hente ut biter", source: SRC_26A,
    text: [
      "Du har løst stavkappingsproblemet (rod cutting), og ender med følgende:",
      "r[0:8] = ⟨0, 3, 7, 12, 15, 19, 24, 27, 31⟩ og s[1:8] = ⟨1, 2, 3, 1, 2, 3, 1, 2⟩.",
      "Her er r[j] den optimale prisen for en stav av lengde j, og s[j] er lengden til den første delen av den optimale løsningen (når j > 0). Hva blir lengdene til de ulike bitene i en optimal løsning for en stav med total lengde 8, og hva blir den totale verdien?"
    ],
    ownOptions: true,
    options: [
      { t: "2, 3 og 3, med total verdi 31", ok: true },
      { t: "2 og 6, med total verdi 31", ok: false },
      { t: "1, 1, 3 og 3, med total verdi 31", ok: false },
      { t: "2, 3 og 3, med total verdi 27", ok: false }
    ],
    steps: [
      "s[8] = 2, så første bit har lengde 2. Restlengden er 8 − 2 = 6.",
      "s[6] = 3, så neste bit har lengde 3. Restlengden er 6 − 3 = 3.",
      "s[3] = 3, så siste bit har lengde 3. Restlengden er 3 − 3 = 0, og vi er ferdige.",
      "Bitene er 2, 3 og 3, og summen er 8. Den totale verdien er r[8] = 31, så [[green:lengdene er 2, 3 og 3, med verdi 31]]."
    ],
    thinking: ["Hvilken indeks skal vi slå opp i s etter at første bit er kuttet av?"],
    traps: [
      { t: "2 og 6", why: "Vi må slå opp s[6] i stedet for å bruke restlengden som bit. s[6] = 3 er lengden til neste bit." },
      { t: "verdi 27", why: "27 er r[7], ikke r[8]. Verdien for en stav av lengde 8 er r[8] = 31." }
    ],
    answer: "[[green:2, 3 og 3, med total verdi 31.]] Bruk s[8], s[6] og s[3] til å hente ut bitene, og r[8] for verdien."
  },
  {
    id: "e25d-5", lecture: 6, theme: 4, year: 2025, term: "15. desember 2025", oppg: 5,
    title: "LCS: den rekursive formuleringen", source: SRC_25D,
    text: [
      "Dette er den rekursive formuleringen av lengden til den lengste felles delsekvensen (LCS) for prefiksene Xᵢ og Yⱼ av X og Y.",
      "c[i, j] = 0 hvis i = 0 eller j = 0; [grenen mangler] hvis i, j > 0 og xᵢ = yⱼ; max{c[i, j−1], c[i−1, j]} hvis i, j > 0 og xᵢ ≠ yⱼ.",
      "Hva er det som mangler? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "Tilfellet xᵢ = yⱼ mangler riktig verdi: c[i, j] = c[i−1, j−1] + 1, og max-grenen gjelder bare når xᵢ ≠ yⱼ.", ok: true },
      { t: "Grunntilfellet mangler: c[i, j] = 1 når i = j = 0.", ok: false },
      { t: "Det mangler en tredje gren med min{c[i, j−1], c[i−1, j]}.", ok: false },
      { t: "Det mangler at c[i, j] = c[i−1, j−1] når xᵢ ≠ yⱼ.", ok: false }
    ],
    steps: [
      "Formelen har tre deler: grunntilfellet, og to deler som gjelder når $i, j > 0$. Den ene gjelder når tegnene er like, og den andre når de er ulike.",
      "Når $x_i = y_j$ skal lengden øke med 1, og vi bruker svaret for prefiksene før: $c[i-1, j-1]$. Den grenen mangler i formelen.",
      "Riktig er altså $c[i, j] = c[i-1, j-1] + 1$ når $x_i = y_j$. Max-grenen skal bare gjelde når $x_i \\neq y_j$.",
      "Svaret er [[green:$c[i, j] = c[i-1, j-1] + 1$ når $x_i = y_j$]], og max-grenen gjelder bare når $x_i \\neq y_j$."
    ],
    thinking: ["Hva skjer hvis xᵢ = yⱼ, men vi lar dem være utenfor løsningen?"],
    traps: [
      { t: "Grunntilfellet mangler", why: "Grunntilfellet står allerede i formelen, med c = 0 når i eller j er 0." },
      { t: "Tredje gren med min", why: "LCS maksimerer lengden, så vi bruker max, ikke min." }
    ],
    answer: "[[green:Tilfellet xᵢ = yⱼ, der c[i, j] = c[i−1, j−1] + 1.]] Den andre grenen gjelder når xᵢ ≠ yⱼ."
  },
  {
    id: "e24d-20", lecture: 6, theme: 4, year: 2024, term: "9. desember 2024", oppg: 20,
    title: "Stabil matching med like preferanser", source: SRC_24D,
    text: [
      "Din venn Smartnes jobber med å matche n organdonorer og n resipienter med prioriterte ventelister. Han modellerer det som en stabil matching, der alle kvinner rangerer mennene likt, og alle menn rangerer kvinnene likt. Ikke alle er kompatible, og målet er å matche flest mulig, samtidig som det ikke finnes blokkerende par.",
      "Hvordan ville du ha løst problemet til Smartnes? Forklar kort. Det holder å finne størrelsen på den største stabile matchingen.",
      "I denne oppgaven kan to personer danne et blokkerende par selv om de er inkompatible."
    ],
    ownOptions: true,
    options: [
      { t: "Finn lengste felles delsekvens av de to preferanselistene, der to personer matcher når det finnes en kant mellom dem.", ok: true },
      { t: "Kjør Ford-Fulkerson og Gale-Shapley etter hverandre, og ta snittet av resultatene.", ok: false },
      { t: "Sorter donorene etter hvor mange kompatible resipienter de har.", ok: false },
      { t: "Bruk Bellman-Ford på den bipartitte grafen for å finne den lengste stien.", ok: false }
    ],
    steps: [
      "Med like preferanser rangerer alle mennene i samme rekkefølge, og alle kvinnene rangerer dem likt. To kryssende par gir et blokkerende par: de to som står tidligst på hver sin liste foretrekker hverandre. Det gjelder også hvis de er inkompatible, etter oppgavens særregel. Derfor må parene komme i samme rekkefølge.",
      "Det er akkurat det en felles delsekvens sier: elementene må komme i samme rekkefølge i begge sekvensene.",
      "Vi bruker LCS, men to personer matcher når det er en kant mellom dem, i stedet for når de er like. Rekurrensen blir c[i, j] = c[i−1, j−1] + 1 når det er en kant, og max av c[i, j−1] og c[i−1, j] ellers.",
      "Svaret er [[green:c[n, n], lengden av den største stabile matchingen]]. Tabellen har $n^2$ celler, så det tar $\\Theta(n^2)$ tid."
    ],
    thinking: ["Hvilken egenskap til en stabil matching tilsvarer rekkefølgen i en felles delsekvens?"],
    traps: [
      { t: "Ford-Fulkerson og Gale-Shapley etter hverandre", why: "Det ga ikke riktig løsning for Smartnes. Ford-Fulkerson gir størst matching, og Gale-Shapley gir stabil matching, men de kan gi ulike svar." }
    ],
    answer: "[[green:LCS av preferanselistene, der to personer matcher når det finnes en kant.]] c[n, n] er størrelsen på den største stabile matchingen."
  },
  {
    id: "e22d-19", lecture: 6, theme: 5, year: 2022, term: "19. desember 2022", oppg: 19,
    title: "Delsumproblemet i entallssystem", source: SRC_22D,
    text: [
      "Hvordan kan vi løse delsumproblemet (subset-sum) i polynomisk tid hvis den ønskede delsummen (target) er oppgitt i entallssystemet? I entallssystemet representeres k som en streng 111…1 av lengde k."
    ],
    ownOptions: true,
    options: [
      { t: "Sett vekt = verdi = tallet, og kapasiteten lik målsummen i 0-1-ryggsekken. Kjøretiden $\\mathcal{O}(nW)$ er polynomisk fordi W er skrevet i entallssystem.", ok: true },
      { t: "Sorter tallene, og bruk binærsøk etter målsummen.", ok: false },
      { t: "Prøv alle delmengder, siden det er polynomisk i entallssystem.", ok: false },
      { t: "Bruk Dijkstra, med tallene som noder og summen som avstand.", ok: false }
    ],
    steps: [
      "Sett vekt wᵢ = verdi vᵢ = det i-te tallet, og kapasiteten W = målsummen.",
      "Ryggsekken kan fylles helt nøyaktig hvis det finnes en delmengde som summerer til målsummen. Da er den optimale verdien lik W.",
      "Kjøretiden er $\\mathcal{O}(nW)$ med dynamisk programmering. Når W er skrevet i entallssystem, er inputlengden minst W, så $\\mathcal{O}(nW)$ er polynomisk i inputstørrelsen.",
      "Svaret er [[green:ja hvis og bare hvis 0-1-ryggsekken kan fylles helt, med vekt = verdi = tallet og kapasitet = målsummen]]."
    ],
    thinking: ["Hvor lang er inputen hvis målsummen er skrevet i entallssystem, og hvor lang er den hvis den er skrevet i binær?"],
    traps: [
      { t: "Prøv alle delmengder", why: "Det er 2ⁿ delmengder, som ikke er polynomisk. Entallssystemet gjør at DP-tabellen blir polynomisk, ikke at brute force blir det." }
    ],
    answer: "[[green:0-1-ryggsekk med vekt = verdi = tallet og kapasitet = målsummen.]] $\\mathcal{O}(nW)$ er polynomisk i entallssystem, fordi inputen har minst W tegn."
  },
  {
    id: "e23d-9", lecture: 6, theme: 5, year: 2023, term: "12. desember 2023", oppg: 9,
    title: "Spilleliste med nøyaktig lengde", source: SRC_23D,
    text: [
      "Du skal lage en spilleliste som er nøyaktig t sekunder lang. Du har n sanger å velge mellom. Du kan anta at alle sangene varer et helt antall sekunder.",
      "Hvordan kan du løse problemet? (Oppgave b.)"
    ],
    ownOptions: true,
    options: [
      { t: "Løs det som 0-1-ryggsekk, med vekt = verdi = sangens lengde og kapasitet t. Verdien er t hvis og bare hvis spillelisten finnes.", ok: true },
      { t: "Sorter sangene etter lengde, og legg dem til i rekkefølge til summen er t.", ok: false },
      { t: "Prøv alle delmengder av sangene. Det er $2^n$, men n er lite i praksis.", ok: false },
      { t: "Bruk grådig: velg alltid den lengste gjenværende sangen som ikke overskrider t.", ok: false }
    ],
    steps: [
      "Hver sang har en lengde i sekunder. Vi vil velge sanger som summerer til nøyaktig t.",
      "Sett vekt = verdi = lengden til sangen, og kapasiteten W = t. Da er den største verdien vi kan få den største summen som ikke overstiger t.",
      "Hvis den største verdien er lik t, finnes en spilleliste. Hvis ikke, finnes det ingen.",
      "Dynamisk programmering gir $\\mathcal{O}(nt)$ tid. Svaret er [[green:en 0-1-ryggsekk med vekt = verdi = lengde og kapasitet t]]."
    ],
    thinking: ["Hva må være sant om verdien i ryggsekken for at spillelisten skal være nøyaktig t sekunder?"],
    traps: [
      { t: "Grådig, lengste først", why: "Det kan gi en spilleliste som er for kort eller ikke kan fylles helt. Grådig fungerer ikke for delsumproblemet, så vi trenger DP." }
    ],
    answer: "[[green:0-1-ryggsekk med vekt = verdi = sangens lengde og kapasitet t.]] Verdien lik t betyr at spillelisten finnes."
  },
  {
    id: "e23a-19", lecture: 6, theme: 3, year: 2023, term: "10. august 2023", oppg: 19,
    title: "Dele tekst i gyldige ord", source: SRC_23A,
    text: [
      "Din venn Gløgsund har klart å slette alle mellomrom og all tegnsetting i en avhandling. Hun vil splitte teksten opp i enkeltord. Det du har å hjelpe deg med er en liste med gyldige ord, og en oversikt over ord som aldri forekommer ved siden av hverandre. Beskriv en algoritme som løser problemet."
    ],
    ownOptions: true,
    options: [
      { t: "Prøv hvert gyldige ord som første ord. Hopp over ord som ikke kan stå ved siden av det forrige, og løs resten rekursivt med memoisering.", ok: true },
      { t: "Velg alltid det lengste gyldige ordet som starter teksten, og gjenta.", ok: false },
      { t: "Prøv alle splitt, og velg den med færrest ord, uten å bry seg om hvilke ord som står ved siden av hverandre.", ok: false },
      { t: "Bruk Floyd-Warshall på grafen der ordene er noder.", ok: false }
    ],
    steps: [
      "Teksten er en følge av tegn uten mellomrom. Det første ordet må være et gyldig ord som er et prefiks av teksten.",
      "For hvert gyldig prefiks løser vi resten av teksten rekursivt. Hvis resten kan deles, har vi en løsning.",
      "Ord som aldri står ved siden av det forrige, kan hoppes over før vi kaller rekursjonen. Det sparer arbeid.",
      "Delinstansene er suffikser av teksten, og det er bare n av dem. Memoisering på startposisjonen gjør at hver løses én gang.",
      "Svaret er [[green:prøv hvert gyldige første ord, løs resten med memoisering, og hopp over ord som ikke kan stå ved siden av det forrige]]."
    ],
    thinking: ["Hvor mange ulike delinstanser kan det være, når delinstansene er suffikser av teksten?"],
    traps: [
      { t: "Velg alltid det lengste ordet", why: "Grådig kan gå galt, fordi det lengste ordet kan gjøre resten av teksten umulig å dele." },
      { t: "Ignorer naboregelen", why: "Da kan løsningen inneholde et par ord som aldri står sammen. Naboregelen må brukes." }
    ],
    answer: "[[green:Prøv hvert gyldige første ord, løs resten med memoisering, og hopp over ord som ikke kan stå ved siden av det forrige.]] Det ligner stavkapping, men naboregelen må med."
  },
  {
    id: "e25d-19", lecture: 6, theme: 3, year: 2025, term: "15. desember 2025", oppg: 19,
    title: "Splitt av streng med minst kopiering", source: SRC_25D,
    text: [
      "Du utvikler et kodebibliotek for tekstprosessering, og skal implementere funksjonen split(s, x), som deler strengen s ved alle forekomster av tegnet x. Du kan finne indeksene til x i s med en løkke. For en gitt indeks kan du dele strengen i to mindre strenger, som er kopier av hver sin halvdel. Om strengen du deler inneholder n tegn, må du kopiere n − 1 tegn.",
      "Konstruer og beskriv en algoritme som finner det minste totale antallet slike kopieringer som trengs. Hva blir kjøretiden?"
    ],
    ownOptions: true,
    options: [
      { t: "For hvert splittpunkt: legg til L − 1 for segmentet på L tegn, løs venstre og høyre del, og memoiser med tabell over start- og sluttindeks.", ok: true },
      { t: "Splitt alltid i midten, og bruk splitt og hersk. Kjøretiden blir $\\Theta(n \\lg n)$.", ok: false },
      { t: "Kopier hele strengen én gang per splittpunkt, og legg sammen kostnadene.", ok: false },
      { t: "Splitt først ved det første tegnet x, siden det gir færrest kopieringer.", ok: false }
    ],
    steps: [
      "Et splittpunkt deler et segment i to. Kostnaden for splittet er antall tegn i segmentet minus én.",
      "Vi prøver alle splittpunkter. For hvert splittpunkt løser vi venstre og høyre del hver for seg, og legger til kostnaden for dette splittet.",
      "Delinstansene er segmenter av s, identifisert med start- og sluttindeks. Mange ulike splitt fører til samme segment, så vi memoiserer, for eksempel i tabellen A[i, j].",
      "Rekurrensen blir A[i, j] = min over splittpunkter k av (A[i, k] + A[k, j] + (L − 1)), der L er lengden på segmentet. Segmenter uten splittpunkter koster 0. [[green:Memoiser, eller bygg tabellen bottom-up.]]"
    ],
    thinking: ["Hvilke segmenter av strengen kan dukke opp som delinstanser? Hvor mange er det?"],
    traps: [
      { t: "Splitt i midten", why: "Midten er ikke nødvendigvis den beste plassen. Vi må prøve alle splittpunkter, for kostnaden avhenger av dem." },
      { t: "Kopier hele strengen per splitt", why: "Kostnaden er lengden av strengen som deles, minus én, ikke en kopi av hele strengen per splitt." }
    ],
    answer: "[[green:For hvert splittpunkt: legg til L − 1, og løs venstre og høyre del. Memoiser delinstansene med start- og sluttindeks.]] Kjøretiden er $\\mathcal{O}(m^3)$ med m splittpunkter (vår analyse; fasiten gir ingen eksplisitt kjøretid)."
  },
  {
    id: "e25a-12", lecture: 6, theme: 3, year: 2025, term: "5. august 2025", oppg: 12,
    title: "Maksimin-fordeling av kontorer", source: SRC_25A,
    text: [
      "Innen fagfeltet rettferdig fordeling (fair allocation) skal man fordele nodene i en graf på et sett med mottakere, slik at nodene hver mottaker får utgjør en sammenhengende graf. Du skal løse et spesialtilfelle der kontorene ligger i en korridor, så grafen er en sti. Hvert kontor har en positiv verdi. Vi vil finne en maksimin-fordeling: den gruppen som får lavest totalverdi, skal likevel få så høy totalverdi som mulig.",
      "Hvordan vil du løse dette problemet?"
    ],
    ownOptions: true,
    options: [
      { t: "Som stavkapping: for hver i, gi de første i kontorene til én gruppe, finn maksimin for resten med memoisering, ta minimum av de to verdiene, og velg i som gir størst verdi.", ok: true },
      { t: "Grådig: gi hvert kontor til gruppen som verdsetter det høyest, ett og ett i rekkefølge.", ok: false },
      { t: "Sorter kontorene etter verdi, og gi de beste til gruppen som har lavest totalverdi.", ok: false },
      { t: "Prøv alle fordelinger. Det er $2^n$, men n er vanligvis lite.", ok: false }
    ],
    steps: [
      "Hver fordeling deler korridoren i to sammenhengende deler. Den første får de første i kontorene, og den andre får resten.",
      "Vi løser samme type deling som stavkapping, med min i stedet for sum. For hver i prøver vi å gi de første i kontorene til én gruppe, og finner maksimin for resten rekursivt.",
      "Den beste verdien for i er minimum av de to verdiene: verdien til de første i kontorene, og maksimin-verdien for resten.",
      "Svaret er [[green:som stavkapping: for hver i, minimum av prefiksverdien og maksimin for resten, og velg i som gir størst verdi]]. Det kan også gjøres bottom-up."
    ],
    thinking: ["Hvilken operasjon erstatter summen i stavkapping, og hvorfor?"],
    traps: [
      { t: "Grådig fordeling", why: "Grådig kan gi en fordeling der én gruppe får svært lite. Vi må se på den laveste verdien i hele fordelingen." }
    ],
    answer: "[[green:Som stavkapping: for hver i, minimum av prefiksverdi og maksimin for resten, og velg i som gir størst verdi.]] Det er dynamisk programmering, med min i stedet for sum."
  },
  {
    id: "e26a-18", lecture: 6, theme: 3, year: 2026, term: "3. august 2026", oppg: 18,
    title: "Boder på en ring", source: SRC_26A,
    text: [
      "Flinckenhagen vil leie et sett med utsalgsboder på Martnan (et årlig marked på torget i Trondheim). Bodene ligger i en ring rundt torget. Bod i gir en forventet profitt pᵢ ≥ 0, for i = 1…n. Reglene forbyr henne å leie to boder ved siden av hverandre. Bod 1 og bod n ligger også ved siden av hverandre.",
      "Beskriv en effektiv algoritme for problemet. Hva blir kjøretiden?"
    ],
    ownOptions: true,
    options: [
      { t: "Ta med bod 1 eller ikke. Hvis den tas med, er bod 2 og bod n utelatt, og resten er en kjede. Hvis ikke, er bod 2…n en kjede. Velg maksimum, med kjøretid $\\Theta(n)$.", ok: true },
      { t: "Grådig: velg alltid boden med høyest profitt, og hopp over naboene.", ok: false },
      { t: "Prøv alle lovlige sett av boder. Det er $2^n$ sett, og det holder for små n.", ok: false },
      { t: "Sorter bodene etter profitt, og ta de største som ikke er naboer.", ok: false }
    ],
    steps: [
      "Enten er bod 1 med i løsningen, eller så er den ikke det. Vi løser de to tilfellene hver for seg, og velger det beste.",
      "Hvis bod 1 er med, kan bod 2 og bod n ikke være med. Da står vi igjen med bodene 3…n−1, som er en kjede der ingen to ligger ved siden av hverandre.",
      "Hvis bod 1 ikke er med, står vi igjen med bodene 2…n. Det er også en kjede, uten bod 1 som bindeledd.",
      "Hver kjede løses med dynamisk programmering: F(i) = max(F(i+1), pᵢ + F(i+2)). Begge kjedene er av lengde $\\mathcal{O}(n)$, så kjøretiden er $\\Theta(n)$. Svaret er [[green:maks av de to alternativene, med kjøretid $\\Theta(n)$]]."
    ],
    thinking: ["Hvilke boder er ikke lenger lovlige hvis bod 1 er med?"],
    traps: [
      { t: "Grådig etter profitt", why: "Den høyeste profitten kan stå ved siden av to andre boder som til sammen er bedre. Grådig holder ikke." },
      { t: "Glem ringen", why: "Bod 1 og bod n ligger ved siden av hverandre. Hvis vi glemmer det, kan løsningen bryte regelen." }
    ],
    answer: "[[green:Ta med bod 1 eller ikke, og velg maks av de to alternativene, som er kjeder.]] Kjøretiden er $\\Theta(n)$. Det er vår analyse, fasiten nevner ikke kjøretiden eksplisitt."
  },
  {
    id: "e17a-4", lecture: 6, theme: 3, year: 2017, term: "august 2017", oppg: 4,
    title: "Når passer dynamisk programmering?", source: SRC_17A,
    text: ["Hvilke to egenskaper ved et problem ser vi etter for å avgjøre om vi vil bruke dynamisk programmering (DP)? Oppgi først egenskapen som er nødvendig for at DP skal være mer effektivt enn naturlige alternativer, og deretter egenskapen som er nødvendig for at DP skal gi korrekt svar."],
    ownOptions: true,
    options: [
      { t: "Overlappende delproblemer, og optimal delstruktur.", ok: true },
      { t: "Optimal delstruktur, og overlappende delproblemer.", ok: false },
      { t: "Grådighetsegenskapen, og optimal delstruktur.", ok: false },
      { t: "Delproblemene er uavhengige, og de er like store.", ok: false }
    ],
    steps: [
      "Overlapp gjør at vi sparer arbeid: samme delproblem regnes ut én gang i stedet for mange ganger.",
      "Optimal delstruktur gjør at delløsningene kan settes sammen til en korrekt løsning.",
      "Svaret er [[green:overlappende delproblemer først, deretter optimal delstruktur]]."
    ],
    thinking: ["Hva gjør overlapp for effektiviteten, og hva gjør optimal delstruktur for korrektheten?"],
    traps: [{ t: "Riktige egenskaper i feil rekkefølge", why: "Oppgaven gir noe uttelling for riktige egenskaper i feil rekkefølge, men rekkefølgen er spurt om." }],
    answer: "[[green:Overlappende delproblemer (effektivitet), og optimal delstruktur (korrekthet).]]"
  },
  {
    id: "e17d-1b", lecture: 6, theme: 3, year: 2017, term: "desember 2017", oppg: 1,
    title: "Den andre nøkkelingrediensen", source: SRC_17D,
    text: ["Oppgave 1b: Én nøkkelingrediens i dynamisk programmering er optimal substruktur. Hva er den andre?"],
    ownOptions: true,
    options: [
      { t: "Overlappende delproblemer.", ok: true },
      { t: "Grådighetsegenskapen.", ok: false },
      { t: "Sykler i delinstansgrafen.", ok: false },
      { t: "Splitt og hersk.", ok: false }
    ],
    steps: [
      "Optimal substruktur gir korrekthet. Den andre ingrediensen gir effektivitet: delproblemene må overlappe, ellers er det ingenting å spare ved å lagre svarene.",
      "Svaret er [[green:overlappende delproblemer]]."
    ],
    thinking: ["Hva må være sant, for at det er nyttig å lagre svarene?"],
    traps: [{ t: "Grådighetsegenskapen", why: "Den hører til grådige algoritmer, ikke til DP." }],
    answer: "[[green:Overlappende delproblemer.]]"
  },
  {
    id: "e18d-8", lecture: 6, theme: 5, year: 2018, term: "10. desember 2018", oppg: 8,
    title: "Kjøretiden til 0-1-ryggsekken", source: SRC_18D,
    text: ["I 0-1-ryggsekkproblemet, anta at du har n gjenstander og en ryggsekk-kapasitet på m. Hva blir kjøretiden til pensumløsningen?"],
    ownOptions: true,
    options: [
      { t: "Θ(nm)", ok: true },
      { t: "Θ(n²m)", ok: false },
      { t: "Θ(2ⁿ)", ok: false },
      { t: "Θ(n lg m)", ok: false }
    ],
    steps: [
      "Pensumløsningen fyller en tabell med n rader og m + 1 kolonner, med konstant arbeid per celle.",
      "Det gir Θ(nm). Det er pseudopolynomisk, fordi m kan være eksponentielt stor i forhold til antall bit i inputen."
    ],
    thinking: ["Hvor mange celler er det i tabellen, og hvor mye arbeid gjøres per celle?"],
    traps: [{ t: "Θ(n²m)", why: "Det er bare én løkke over gjenstandene. Den indre løkken går over kapasiteten, og gjør konstant arbeid per celle." }],
    answer: "[[green:Θ(nm).]] Fasiten gir også full uttelling for O(nm) og Θ(nW)."
  },
  {
    id: "e21a-4", lecture: 6, theme: 3, year: 2021, term: "august 2021", oppg: 4,
    title: "Hva er memoisering?", source: SRC_21A,
    text: ["Hva er memoisering, og hvorfor bruker vi det? Forklar med egne ord."],
    ownOptions: true,
    options: [
      { t: "Man lagrer returverdien for hvert argument, og henter den fra lageret når funksjonen kalles igjen med samme argument.", ok: true },
      { t: "Man komprimerer tabellene for å spare plass.", ok: false },
      { t: "Man bruker rekursjon uten grunntilfelle.", ok: false },
      { t: "Man sorterer delproblemene etter størrelse før de løses.", ok: false }
    ],
    steps: [
      "Memoisering er caching av returverdier. Samme argumenter gir samme svar, så vi regner det ut bare første gang.",
      "Overlappende delinstanser gir ellers dype rekursjonstrær med eksponentiell tid. Med cache kan tiden bli polynomisk."
    ],
    thinking: ["Hva skjer med kalltreet når samme argument kommer igjen?"],
    traps: [{ t: "Komprimering", why: "Memoisering handler om å unngå å regne ut samme svar to ganger, ikke om å spare plass." }],
    answer: "[[green:Lagring av svar, slik at samme kall med samme argumenter bare regnes ut én gang.]] Fasiten sier at det kan redusere tiden fra eksponentiell til polynomisk."
  }
];


// Øvingskort for forelesning 6 (øving 6, med lf-06). Alternativene er fra INGInious-oppgavene.
export const SRC_O6 = { oppg: "Øving 6, INGInious (arkiv)", oppgUrl: "https://algdat.idi.ntnu.no/inginious/course/TDT4120-2026-ARKIV/06", losn: "lf-06 (løsningsforslag til øving 6)" };

export const OVING_KORT_FOR_F6 = [
  {
    id: "o6-2", lecture: 6, theme: 6, practice: true, multi: true, ovNo: "6", oppg: 2, year: 2026, term: "øving 6", support: false,
    title: "Egenskaper som gjør DP nyttig", source: SRC_O6,
    text: ["Hvilke egenskaper må et problem ha for at det skal gi mening å bruke dynamisk programmering til å løse problemet?"],
    note: "Flere svar kan være riktige.",
    options: [
      { t: "Input må kun bestå av heltall.", ok: false },
      { t: "Man må bruke rekursive funksjoner for å løse problemet.", ok: false },
      { t: "Problemet må ha optimal delstruktur.", ok: true },
      { t: "Det må finnes overlappende delinstanser.", ok: true },
      { t: "Problemet må kun ha én riktig løsning.", ok: false }
    ],
    steps: [
      "Optimal delstruktur gjør at delløsninger kan brukes til å bygge løsningen av hele problemet.",
      "Overlappende delinstanser gjør at det lønner seg å lagre svarene.",
      "Heltall, rekursjon og én løsning er ikke krav. Svaret er [[green:optimal delstruktur og overlappende delinstanser]]."
    ],
    thinking: ["Må input være heltall for at DP skal fungere, for eksempel i stavkapping?"],
    traps: [{ t: "Problemet må kun ha én riktig løsning", why: "Stavkapping kan ha flere optimale løsninger med samme pris." }],
    answer: "[[green:Optimal delstruktur og overlappende delinstanser.]] Lf-06 sier det samme."
  },
  {
    id: "o6-3", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 3, year: 2026, term: "øving 6", support: false,
    title: "Hva er optimal delstruktur?", source: SRC_O6,
    text: ["Hva vil det si at et problem har optimal delstruktur?"],
    options: [
      { t: "En optimal løsning på en instans kan konstrueres fra optimale løsninger på delinstansene.", ok: true },
      { t: "Løsningen med best tidskompleksitet er en på-stedet-algoritme.", ok: false },
      { t: "Ingen av de andre alternativene.", ok: false },
      { t: "Man kan løse problemet ved iterasjon, men ikke ved memoisering.", ok: false },
      { t: "Man kan løse problemet ved memoisering, men ikke ved iterasjon.", ok: false },
      { t: "En optimal løsning på en instans inneholder ingen av de optimale løsningene på delinstansene.", ok: false },
      { t: "Det samme som at problemet har overlappende delinstanser.", ok: false }
    ],
    steps: ["Optimal delstruktur betyr at den optimale løsningen bygges av optimale delløsninger. Det er grunnen til at DP kan bruke delløsningene."],
    thinking: ["Hva må være sant om en optimal løsning, for at vi kan bruke de optimale delløsningene?"],
    traps: [{ t: "Det samme som overlappende delinstanser", why: "Det er en egen egenskap. Den ene forteller om løsningen, den andre om hvordan delinstansene gjentas." }],
    answer: "[[green:En optimal løsning kan konstrueres fra optimale løsninger på delinstansene.]] CLRS s. 382."
  },
  {
    id: "o6-4", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 4, year: 2026, term: "øving 6", support: false,
    title: "Hva er overlappende delinstanser?", source: SRC_O6,
    text: ["Hva vil det si at et problem har overlappende delinstanser?"],
    options: [
      { t: "Det samme som at problemet har optimal delstruktur.", ok: false },
      { t: "Man kan løse problemet ved iterasjon, men ikke ved memoisering.", ok: false },
      { t: "Man kan løse problemet ved memoisering, men ikke ved iterasjon.", ok: false },
      { t: "Ingen av de andre alternativene.", ok: false },
      { t: "Alle delinstansene kan løses i konstant tid.", ok: false },
      { t: "Flere oppdelinger av problemet inneholder noen av de samme delinstansene.", ok: true }
    ],
    steps: ["Overlappende delinstanser betyr at samme delinstans dukker opp i flere grener av rekursjonen."],
    thinking: ["Dukker samme delinstans opp i to ulike oppdelinger av samme problem?"],
    traps: [{ t: "Optimal delstruktur", why: "Det er en annen egenskap. Den handler om hvordan løsningen settes sammen." }],
    answer: "[[green:Flere oppdelinger av problemet inneholder noen av de samme delinstansene.]] CLRS s. 387."
  },
  {
    id: "o6-5", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 5, year: 2026, term: "øving 6", support: false,
    title: "Stavkapping: r7 for en gitt pris", source: SRC_O6,
    text: ["La n = 7 og p = ⟨1, 4, 3, 6, 8, 5, 9⟩ være en instans av stavkappingsproblemet. Hva blir den maksimale inntekten r7?"],
    options: [
      { t: "13", ok: true }, { t: "12", ok: false }, { t: "16", ok: false }, { t: "7", ok: false }, { t: "9", ok: false }, { t: "14", ok: false }
    ],
    steps: [
      "r1 = 1, r2 = max(1 + 1, 4) = 4, r3 = max(1 + 4, 3) = 5, r4 = max(1 + 5, 4 + 4, 6) = 8.",
      "r5 = max(1 + 8, 4 + 5, 5 + 4, 8) = 9, r6 = max(1 + 9, 4 + 8, 5 + 5, 5) = 12.",
      "r7 = max(1 + 12, 4 + 9, 5 + 8, 9) = 13. Svaret er [[green:13]]: to biter 2, 2, 2 og 1."
    ],
    thinking: ["Hvilke par av delstaver gir størst sum, når du har løst alle kortere lengder?"],
    traps: [{ t: "12", why: "Det er r6, ikke r7." }],
    answer: "[[green:13]] (biter 2, 2, 2, 1). Lf-06 bruker samme rekurrens."
  },
  {
    id: "o6-6", lecture: 6, theme: 6, practice: true, multi: true, ovNo: "6", oppg: 6, year: 2026, term: "øving 6", support: false,
    title: "Stavkapping: hvilke oppdelinger kan ikke være optimale?", source: SRC_O6,
    text: ["For en gitt instans av stavkappingsproblemet finnes det kun én optimal løsning når n = 6. Denne løsningen deler staven i en del av lengde 2 og en av lengde 4. Uten å vite noe mer om prisene, hvilke oppdelinger kan garantert ikke være løsninger når n = 8?"],
    note: "Flere svar kan være riktige.",
    options: [
      { t: "4 staver av lengde 2.", ok: true },
      { t: "2 staver av lengde 2 og 1 stav av lengde 4.", ok: true },
      { t: "2 staver av lengde 3 og 1 stav av lengde 2.", ok: true },
      { t: "1 stav av lengde 3 og 1 stav av lengde 5.", ok: false },
      { t: "2 staver av lengde 4.", ok: false },
      { t: "8 staver av lengde 1.", ok: true }
    ],
    steps: [
      "Fra n = 6 vet vi at 2 + 4 er strengt bedre enn 2 + 2 + 2, enn 3 + 3 og enn 1 + 1 + 1 + 1 + 1 + 1. Det gir p4 > 2 · p2, p2 + p4 > 2 · p3 og p2 + p4 > 6 · p1.",
      "Fire staver av lengde 2 er dårligere enn 2 + 2 + 4, siden p4 > 2 · p2. Åtte staver av lengde 1 er dårligere enn 1 + 1 + 2 + 4, siden p2 + p4 > 6 · p1.",
      "2 + 2 + 4 er dårligere enn 4 + 4, siden 2 · p4 > 2 · p2 + p4 er det samme som p4 > 2 · p2. Og 2 + 3 + 3 er dårligere enn 2 + 2 + 4, siden p2 + p4 > 2 · p3.",
      "Oppdelingene 3 + 5 og 4 + 4 kan være optimale for noen priser, så de kan ikke utelukkes. Svaret er [[green:de fire markerte]]."
    ],
    thinking: ["Hvilke oppdelinger kan erstattes av 2 + 4 og få større pris?"],
    traps: [{ t: "1 stav av lengde 3 og 1 stav av lengde 5", why: "Den kan være optimal for noen priser, så den kan ikke utelukkes." }],
    answer: "[[green:4 staver av lengde 2, 2 staver av lengde 2 og 1 stav av lengde 4, 2 staver av lengde 3 og 1 stav av lengde 2, og 8 staver av lengde 1.]] Lf-06."
  },
  {
    id: "o6-8", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 8, year: 2026, term: "øving 6", support: false,
    title: "Stavkapping med kostnad per deling", source: SRC_O6,
    text: ["I stavkappingsproblemet antas det at vi kan dele staven uten kostnad. Anta i stedet at hver deling koster k. La k = 2, n = 7 og p = ⟨1, 4, 3, 6, 8, 5, 9⟩. Hva blir r₇?"],
    options: [
      { t: "5", ok: false }, { t: "16", ok: false }, { t: "9", ok: false }, { t: "10", ok: true }, { t: "13", ok: false }, { t: "12", ok: false }, { t: "7", ok: false }
    ],
    steps: [
      "Rekurrensen blir $r_j = \\max(\\max_i(r_i + r_{j-i} - k), p_j)$.",
      "r₁ = 1, r₂ = 4, r₃ = 3, r₄ = 6, r₅ = 8, r₆ = 8. r₇ = max(1 + 8 − 2, 4 + 8 − 2, 3 + 6 − 2, 9) = max(7, 10, 7, 9) = 10.",
      "Svaret er [[green:10]], med biter 2 og 5."
    ],
    thinking: ["Hvor mange delinger trengs for biter 2 og 5, og hva koster de?"],
    traps: [{ t: "13", why: "Det er uten kostnad per deling." }],
    answer: "[[green:10]]. Lf-06 gir samme svar."
  },
  {
    id: "o6-10", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 10, year: 2026, term: "øving 6", support: false,
    title: "Fordeler med memoisering", source: SRC_O6,
    text: ["Hvilke fordeler får man hvis man bruker memoisering over iterasjon i dynamisk programmering (top-down over bottom-up)?"],
    options: [
      { t: "Man må generelt utføre mindre ekstra arbeid.", ok: false },
      { t: "Man slipper å løse samme delinstans flere ganger.", ok: false },
      { t: "Man kan potensielt ende opp med å løse færre delinstanser.", ok: true },
      { t: "Man vil alltid oppnå en bedre tidskompleksitet.", ok: false }
    ],
    steps: ["Memoisering løser bare de delinstansene som trengs. Den har mer overhead, og gir ikke alltid bedre tidskompleksitet."],
    thinking: ["Hva gjør bottom-up med delinstanser som ikke trengs?"],
    traps: [{ t: "Mindre ekstra arbeid", why: "Memoisering har mer overhead, fordi vi må holde styr på cachen og rekursive kall." }],
    answer: "[[green:Man kan potensielt ende opp med å løse færre delinstanser.]] CLRS s. 368."
  },
  {
    id: "o6-11", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 11, year: 2026, term: "øving 6", support: false,
    title: "Fordeler med iterasjon", source: SRC_O6,
    text: ["Hvilke fordeler får man hvis man bruker iterasjon over memoisering i dynamisk programmering (bottom-up over top-down)?"],
    options: [
      { t: "Man slipper å løse samme delinstans flere ganger.", ok: false },
      { t: "Man må generelt utføre mindre ekstra arbeid.", ok: true },
      { t: "Man vil alltid oppnå en bedre tidskompleksitet.", ok: false },
      { t: "Man kan potensielt ende opp med å løse færre delinstanser.", ok: false }
    ],
    steps: ["Bottom-up har ingen rekursive kall og ingen cache-oppslag, så det er mindre ekstra arbeid. Det kan også løse flere delinstanser enn nødvendig."],
    thinking: ["Hva må en memoisert løsning gjøre hver gang den kaller seg selv?"],
    traps: [{ t: "Færre delinstanser", why: "Det er fordelen med memoisering, ikke iterasjon." }],
    answer: "[[green:Man må generelt utføre mindre ekstra arbeid.]]"
  },
  {
    id: "o6-12", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 12, year: 2026, term: "øving 6", support: false,
    title: "Quicksort og memoisering", source: SRC_O6,
    text: ["Quicksort bygger på splitt-og-hersk, og deler derfor en instans opp i delinstanser som løses hver for seg. Kan vi bruke memoisering i quicksort for å oppnå en bedre tidskompleksitet?"],
    options: [
      { t: "Nei, fordi quicksort ikke er en stabil sorteringsalgoritme.", ok: false },
      { t: "Nei, fordi quicksort sorterer på stedet (in-place).", ok: false },
      { t: "Nei, fordi dekomponeringen ikke har overlappende delinstanser.", ok: true },
      { t: "Nei, fordi dekomponeringen ikke har optimal delstruktur.", ok: false },
      { t: "Ja.", ok: false }
    ],
    steps: ["Delinstansene til venstre og høyre for pivoten er disjunkte. Ingen delinstans kommer tilbake, så memoisering hjelper ikke."],
    thinking: ["Kan to ulike pivoter gi samme delinstans?"],
    traps: [{ t: "Ja", why: "Quicksort løser hver delinstans bare én gang, så cachen ville aldri blitt brukt." }],
    answer: "[[green:Nei, fordi dekomponeringen ikke har overlappende delinstanser.]]"
  },
  {
    id: "o6-13", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 13, year: 2026, term: "øving 6", support: false,
    title: "Antall stier i et rutenett", source: SRC_O6,
    text: ["I et rutenett starter man i (1, 1) og skal til (i, j). Man kan bare gå ett steg ned eller ett steg mot høyre. La f(i, j) være antall unike stier fra (1, 1) til (i, j). Da er f(1, 2) = 1 og f(3, 3) = 6. Hva er f(2, 3)?"],
    options: [
      { t: "1", ok: false }, { t: "0", ok: false }, { t: "5", ok: false }, { t: "3", ok: true }, { t: "2", ok: false }, { t: "6", ok: false }, { t: "4", ok: false }
    ],
    steps: [
      "Den siste bevegelsen kom enten ovenfra, fra (1, 3), eller fra venstre, fra (2, 2). Vi har f(2, 3) = f(1, 3) + f(2, 2).",
      "f(1, 3) = 1, og f(2, 2) = f(1, 2) + f(2, 1) = 1 + 1 = 2.",
      "Svaret er [[green:3]]: (ned, ned, høyre), (ned, høyre, ned) og (høyre, ned, ned)."
    ],
    thinking: ["Hvilke to ruter kan komme rett før (2, 3)?"],
    traps: [{ t: "5", why: "Det er f(3, 3) − 1, ikke f(2, 3)." }],
    answer: "[[green:3]]. Formelen er f(i, j) = f(i − 1, j) + f(i, j − 1)."
  },
  {
    id: "o6-14", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 14, year: 2026, term: "øving 6", support: false,
    title: "Rutenett med blokkerte ruter", source: SRC_O6,
    text: ["Samme rutenett som i forrige oppgave, men nå med blokkerte ruter som ikke kan passeres. Ruter som er blokkert er (2, 3), (2, 5), (3, 6), (4, 2) og (5, 4), i et rutenett på 7 × 7. Hva blir f(5, 7)?"],
    note: "Blokkeringene er lest av figuren i øvingen.",
    options: [
      { t: "70", ok: false }, { t: "35", ok: true }, { t: "130", ok: false }, { t: "210", ok: false }, { t: "23", ok: false }, { t: "84", ok: false }, { t: "330", ok: false }
    ],
    steps: [
      "En blokkert rute har f = 0. Hver annen rute har f(i, j) = f(i − 1, j) + f(i, j − 1), og første rad og første kolonne er 1 der det ikke er blokkert.",
      "Regner vi ut tabellen rad for rad, får vi f(5, 7) = 35.",
      "Svaret er [[green:35]]. Lf-06 bruker samme formel."
    ],
    thinking: ["Hva skjer med f i en blokkert rute, og hva med cellene rett etter den?"],
    traps: [{ t: "210", why: "Det er antall stier uten blokkeringer, ikke med." }],
    answer: "[[green:35]]."
  },
  {
    id: "o6-17", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 17, year: 2026, term: "øving 6", support: false,
    title: "Segmentering av en sekvens", source: SRC_O6,
    text: ["Gir det mening å bruke dynamisk programmering på segmentering, der hver delinstans er et sammenhengende segment av A, og du vil dele A i segmenter som summerer til tallene i B?"],
    options: [
      { t: "Ja", ok: true },
      { t: "Nei, denne oppdelingen i delinstanser har ikke optimal delstruktur.", ok: false },
      { t: "Nei, det vil ikke finnes overlappende delinstanser og oppdelingen i delinstanser har ikke optimal delstruktur.", ok: false },
      { t: "Nei, det vil ikke finnes overlappende delinstanser.", ok: false }
    ],
    steps: ["Delinstansene er prefikser av A, og de overlapper. Hvert prefiks kan bygges av tidligere prefikser, så vi kan fylle en tabell T for prefikser."],
    thinking: ["Hvor mange ulike prefikser av A finnes det, og kan de gjenbrukes?"],
    traps: [{ t: "Nei, ingen overlapp", why: "Delinstansene overlapper: samme prefiks er del av flere segmenteringer." }],
    answer: "[[green:Ja]]. Tabellen T[i] forteller om de første i tallene kan segmenteres."
  },
  {
    id: "o6-18", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 18, year: 2026, term: "øving 6", support: false,
    title: "Lengste vei uten gjentatte veistrekninger", source: SRC_O6,
    text: ["Navigasjonssystemet AlgNav finner den lengste veien mellom A og B uten å bruke samme veistrekning to ganger. Gir det mening å bruke dynamisk programmering når hver delinstans er den lengste veien mellom to steder X og Y?"],
    options: [
      { t: "Nei, det vil da ikke finnes overlappende delinstanser.", ok: false },
      { t: "Ja", ok: false },
      { t: "Nei, det vil da ikke finnes overlappende delinstanser, og oppdelingen i delinstanser har ikke optimal delstruktur.", ok: false },
      { t: "Nei, denne oppdelingen i delinstanser har ikke optimal delstruktur.", ok: true }
    ],
    steps: ["Den lengste veien fra A til C kan bruke en veistrekning som trengs for å komme fra C til B. Den delvise løsningen kan dermed ikke settes sammen."],
    thinking: ["Kan lengste vei fra A til C og fra C til B bruke samme veistrekning?"],
    traps: [{ t: "Ingen overlapp", why: "Det er overlapp, men oppdelingen mangler optimal delstruktur." }],
    answer: "[[green:Nei, denne oppdelingen i delinstanser har ikke optimal delstruktur.]] CLRS s. 385."
  },
  {
    id: "o6-19", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 19, year: 2026, term: "øving 6", support: false,
    title: "Lengste vei i et enveisnett", source: SRC_O6,
    text: ["AlgNav skal finne lengste vei fra A til B uten å bruke samme veistrekning to ganger, men nå bare i et veisystem der alle veistrekningene er enveiskjørte, og det ikke er mulig å komme tilbake til der man startet uten å kjøre feil vei. Gir det mening å bruke dynamisk programmering når hver delinstans er den lengste veien mellom to steder X og Y?"],
    options: [
      { t: "Nei, det vil da ikke finnes overlappende delinstanser, og oppdelingen i delinstanser har ikke optimal delstruktur.", ok: false },
      { t: "Nei, denne oppdelingen i delinstanser har ikke optimal delstruktur.", ok: false },
      { t: "Ja", ok: true },
      { t: "Nei, det vil da ikke finnes overlappende delinstanser.", ok: false }
    ],
    steps: ["I et enveisnett med DAG-struktur har den lengste veien optimal delstruktur, og delveiene overlapper. Vi kan bruke DP."],
    thinking: ["Kan to delveier i et enveisnett gjenbruke samme node?"],
    traps: [{ t: "Nei, ingen overlapp", why: "Delinstanser kan overlappe i et nettverk med flere veier mellom samme noder." }],
    answer: "[[green:Ja]]. Lf-06: enveiskjørte veier gir optimal delstruktur."
  },
  {
    id: "o6-9", lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 9, year: 2026, term: "øving 6", support: false,
    title: "Hvilke varianter kan løses med DP?", source: SRC_O6,
    text: ["Vi har fire varianter av stavkappingsproblemet: (1) fast kostnad per deling, (2) høyere kostnad for første kapp, (3) begrenset etterspørsel for hver stavlengde, og (4) tap av materiale ved hver deling. Hvilken variant kan ikke løses med DP på samme måte som stavkapping?"],
    ownOptions: true,
    options: [
      { t: "Variant 3: begrenset etterspørsel. Delløsningene er ikke uavhengige, så optimal delstruktur holder ikke.", ok: true },
      { t: "Variant 1: fast kostnad per deling. Kan løses med r_j = max(…, p_j), som i stavkapping.", ok: false },
      { t: "Variant 4: tap av materiale. Kan løses med en rekurrens for lengden j − k.", ok: false },
      { t: "Ingen av variantene kan løses med DP.", ok: false }
    ],
    steps: [
      "Variant 1, 2 og 4 bruker samme oppskrift som stavkapping: lagre beste pris for hver lengde, og bruk dem til å bygge videre.",
      "Variant 3 er vanskelig: to kortere staver kan trenge samme lengde, og da er ikke delløsningene uavhengige. Optimale delløsninger gir da ikke nødvendigvis en optimal løsning."
    ],
    thinking: ["Kan to optimale delløsninger brukes sammen, hvis de begge bruker samme lengde?"],
    traps: [{ t: "Variant 4", why: "Tapet av materiale endrer bare lengdene som summerer til j − k, og DP fungerer fortsatt." }],
    answer: "[[green:Variant 3, med begrenset etterspørsel.]] Lf-06, oppgave 9."
  }
];
