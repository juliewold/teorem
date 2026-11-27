// Migrert fra TDT4120-artifacten (04-lec6-eksamenskort.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { SRC_22D, SRC_23A, SRC_23D, SRC_24D, SRC_25A, SRC_25D, SRC_26A } from "./lec1-eksamenskort";

// Eksamenskort for forelesning 6 (dynamisk programmering).
// Oppgavetekst og fasit er hentet fra eksamenssettene 2022 des., 2023 aug. og des., 2024 aug. og des., 2025 aug. og des.,
// og 2026 aug. Settene 2014–2021 og 2022 aug. finnes ikke i tilgjengelige filer.
// Svaralternativene er laget av meg (ownOptions). Kjøretider som ikke står i fasiten, er merket som egen analyse.

export const EXAM_CARDS_PART_5 = [
  {
    id: "e22d-3", lecture: 6, theme: 1, year: 2022, term: "19. desember 2022", oppg: 3,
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
    id: "e23a-15", lecture: 6, theme: 2, year: 2023, term: "10. august 2023", oppg: 15,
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
    id: "e23a-16", lecture: 6, theme: 2, year: 2023, term: "10. august 2023", oppg: 16,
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
    id: "e26a-10", lecture: 6, theme: 3, year: 2026, term: "3. august 2026", oppg: 10,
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
      "Hvordan ville du ha løst problemet til Smartnes? Forklar kort. Det holder å finne størrelsen på den største stabile matchingen."
    ],
    ownOptions: true,
    options: [
      { t: "Finn lengste felles delsekvens av de to preferanselistene, der to personer matcher når det finnes en kant mellom dem.", ok: true },
      { t: "Kjør Ford-Fulkerson og Gale-Shapley etter hverandre, og ta snittet av resultatene.", ok: false },
      { t: "Sorter donorene etter hvor mange kompatible resipienter de har.", ok: false },
      { t: "Bruk Bellman-Ford på den bipartitte grafen for å finne den lengste stien.", ok: false }
    ],
    steps: [
      "Med like preferanser rangerer alle mennene i samme rekkefølge, og alle kvinnene rangerer dem likt. En stabil matching må da matche par i samme rekkefølge i begge listene.",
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
    id: "e23a-19", lecture: 6, theme: 6, year: 2023, term: "10. august 2023", oppg: 19,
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
    id: "e25d-19", lecture: 6, theme: 6, year: 2025, term: "15. desember 2025", oppg: 19,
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
    id: "e25a-12", lecture: 6, theme: 6, year: 2025, term: "5. august 2025", oppg: 12,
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
    id: "e26a-18", lecture: 6, theme: 6, year: 2026, term: "3. august 2026", oppg: 18,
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
  }
];

