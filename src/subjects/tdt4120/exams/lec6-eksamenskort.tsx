// Se docs/fag/tdt4120-forelesninger.md.
import { SRC_23A, SRC_26A } from "./lec1-eksamenskort";
import { SRC_22D, SRC_23D, SRC_24D, SRC_25A, SRC_25D, SRC_O6 } from "./eksamenKilder";

// Eksamenskort for forelesning 6 (dynamisk programmering).
// Oppgavetekstene er kontrollert mot eksamenssettene. Alternativene til eksamensoppgavene er laget av Teorem (ownOptions).

// Kilder for eksamenssettene som er lagt til i forelesning 6 (løsningsforslag ligger i Algdat-mappen).
export const SRC_17A = { oppg: "2017.aug.tdt4120.oppg.no.pdf", losn: "2017.aug.tdt4120.losn.no.pdf" };
export const SRC_17D = { oppg: "2017.des.tdt4120.oppg.no.pdf", losn: "2017.des.tdt4120.losn.no.pdf" };
export const SRC_18D = { oppg: "2018.des.tdt4120.oppg.no.pdf", losn: "2018.des.tdt4120.losn.no.pdf" };
export const SRC_21A = { oppg: "2021.aug.tdt4120.oppg.no.pdf", losn: "2021.aug.tdt4120.losn.no.pdf" };

export const EXAM_CARDS_PART_5 = [
  {
    id: "e22d-3", origin: { kind: "original" }, lecture: 6, theme: 3, year: 2022, term: "19. desember 2022", oppg: 3,
    title: "Memoisering og splitt og hersk", source: SRC_22D,
    text: ["Hvorfor er ikke memoisering nyttig når man bruker designmetoden splitt og hersk (divide and conquer)?"],
    ownOptions: true,
    options: [
      { t: "Fordi man ikke har overlappende delinstanser: hver delinstans løses høyst én gang." },
      { t: "Fordi memoisering bare fungerer for heltall som nøkler." },
      { t: "Fordi splitt og hersk alltid har optimal delstruktur, så svarene ikke trengs igjen." },
      { t: "Fordi memoisering alltid bruker mer tid enn splitt og hersk." }
    ]
  },
  {
    id: "e23a-15", origin: { kind: "original" }, lecture: 6, theme: 3, year: 2023, term: "10. august 2023", oppg: 15,
    title: "Permutasjoner med memoisering", source: SRC_23A,
    text: [
      "Algoritme 2 finner antall mulige permutasjoner av elementene i mengden S, rekursivt. Hva taler for og imot bruk av memoisering for å optimere den?",
      "Du kan f.eks. bruke en hashtabell med mengder som nøkler."
    ],
    code: ["Permutations(S)", "1 if S == ∅", "2   return 1", "3 else n = 0", "4   for each element x ∈ S", "5     n = n + Permutations(S − {x})", "6   return n"],
    ownOptions: true,
    options: [
      { t: "For: delinstansene overlapper, siden samme mengde S − {x} kan nås på flere veier. Mot: memo-tabellen kan bli eksponentielt stor." },
      { t: "Bare for: memoisering løser problemet i polynomisk tid, fordi hver mengde bare løses én gang." },
      { t: "Bare mot: det finnes ingen overlappende delinstanser, så memoisering hjelper aldri." },
      { t: "Ingen av delene: memoisering gir alltid lineær kjøretid, uansett hvor store mengdene er." }
    ]
  },
  {
    id: "e23a-16", origin: { kind: "original" }, lecture: 6, theme: 3, year: 2023, term: "10. august 2023", oppg: 16,
    title: "Rekursiv avstand i en graf", source: SRC_23A,
    text: [
      "Beskriv hvordan du kan bruke rekursjon til å finne avstanden fra startnoden s til en gitt node v i en vektet, rettet graf.",
      "Merk: Det er forventet at løsningen vil ha eksponentiell kjøretid.",
      "Her kan du svare svært kort. Det kreves ingen grundig pseudokode e.l. Du kan anta at det finnes en sti fra s til enhver annen node i grafen."
    ],
    ownOptions: true,
    options: [
      { t: "For hver inn-nabo u av v: finn avstanden til u rekursivt, legg til w(u, v), og velg den minste verdien." },
      { t: "For hver ut-nabo u av v: finn avstanden til u rekursivt, og velg den største verdien." },
      { t: "Kjør Dijkstra fra v, og bruk rekursjon bare til å finne vekten av hver kant." },
      { t: "Legg til vekten w(s, v) for hver kant i grafen, og velg den minste summen." }
    ]
  },
  {
    id: "e26a-10", origin: { kind: "original" }, lecture: 6, theme: 2, year: 2026, term: "3. august 2026", oppg: 10,
    title: "Stavkapping: hente ut biter", source: SRC_26A,
    text: [
      "Du har løst stavkappingsproblemet (rod cutting), og ender med følgende:",
      "r[0 : 8] = ⟨0, 3, 7, 12, 15, 19, 24, 27, 31⟩",
      "s[1 : 8] = ⟨1, 2, 3, 1, 2, 3, 1, 2⟩",
      "Her er r[j] den optimale prisen for en stav av lengde j og s[j] er lengden til den første delen av den optimale løsningen (når j > 0). Hva blir lengdene til de ulike bitene i en optimal løsning for en stav med total lengde 8 og hva blir den totale verdien?"
    ],
    ownOptions: true,
    options: [
      { t: "2, 3 og 3, med total verdi 31" },
      { t: "2 og 6, med total verdi 31" },
      { t: "1, 1, 3 og 3, med total verdi 31" },
      { t: "2, 3 og 3, med total verdi 27" }
    ]
  },
  {
    id: "e25d-5", origin: { kind: "original" }, lecture: 6, theme: 4, year: 2025, term: "15. desember 2025", oppg: 5,
    title: "LCS: den rekursive formuleringen", source: SRC_25D,
    text: [
      "Dette er den rekursive formuleringen av lengden til den lengste felles delsekvensen (longest common subsequence, LCS) for prefiksene Xᵢ og Yⱼ av X og Y.",
      "$c[i,j] = \\begin{cases} 0 & \\text{if } i = 0 \\text{ or } j = 0 \\\\ \\boxed{\\text{mangler}} & \\text{if } i,j > 0 \\\\ & \\text{and } x_i = y_j \\\\ \\max\\{c[i,j-1],\\, c[i-1,j]\\} & \\text{if } i,j > 0 \\\\ & \\text{and } x_i \\ne y_j \\end{cases}$",
      "Hva er det som mangler? Forklar kort."
    ],
    ownOptions: true,
    options: [
      { t: "Tilfellet xᵢ = yⱼ mangler riktig verdi: c[i, j] = c[i−1, j−1] + 1, og max-grenen gjelder bare når xᵢ ≠ yⱼ." },
      { t: "Grunntilfellet mangler: c[i, j] = 1 når i = j = 0." },
      { t: "Det mangler en tredje gren med min{c[i, j−1], c[i−1, j]}." },
      { t: "Det mangler at c[i, j] = c[i−1, j−1] når xᵢ ≠ yⱼ." }
    ]
  },
  {
    id: "e24d-20", origin: { kind: "adapted", detail: "Figur 4, som viser et blokkerende par, er utelatt." }, lecture: 6, theme: 4, year: 2024, term: "9. desember 2024", oppg: 20,
    title: "Stabil matching med like preferanser", source: SRC_24D,
    text: [
      "Din venn Smartnes jobber med å matche n organdonorer og n resipienter, med prioriterte ventelister. Han modellerer dette som en modifisert utgave av stabil matching (the stable marriage problem), med donorer som «kvinner» og resipienter som «menn»:",
      "• Ventelistene implementeres ved at alle har like preferanser. Det vil si, alle kvinner rangerer mennene likt, og alle menn rangerer kvinnene likt.",
      "• Ikke alle er kompatible, så den bipartitte grafen er ikke nødvendigvis komplett. Du kan altså ikke alltid matche enhver kvinne med enhver mann.",
      "• Som i vanlig bipartitt matching (maximum bipartite matching) er målet å matche flest mulig.",
      "Smartnes er ikke sikker på om det helt gir mening, men han beholder det opprinnelige kravet til stabilitet:",
      "• Du kan ikke ha en kvinne og en mann som heller vil ha hverandre enn partnerne sine (et såkalt blokkerende par).",
      "Han har prøvd å løse problemet ved å kombinere Ford-Fulkerson (for størst mulig matching) og Gale-Shapley (for stabil matching), men har måttet gi opp. Nå lurer han på om du har noen ideer.",
      "Hvordan ville du ha løst problemet til Smartnes? Forklar kort.",
      "Dersom det er enklere, så holder det at du finner størrelsen på den største stabile matchingen, uten å faktisk finne selve matchingen.",
      "Merk: Under Smartnes sin definisjon, kan en kvinne og mann altså utgjøre et blokkerende par selv om de ikke er kompatible med hverandre!",
      "Hint: På grunn av stabilitetskravet, vil matchede kvinner og menn rangeres i samme rekkefølge. Den første matchede kvinnen har den første matchede mannen som partner, etc."
    ],
    ownOptions: true,
    options: [
      { t: "Finn lengste felles delsekvens av de to preferanselistene, der to personer matcher når det finnes en kant mellom dem." },
      { t: "Kjør Ford-Fulkerson og Gale-Shapley etter hverandre, og ta snittet av resultatene." },
      { t: "Sorter donorene etter hvor mange kompatible resipienter de har." },
      { t: "Bruk Bellman-Ford på den bipartitte grafen for å finne den lengste stien." }
    ]
  },
  {
    id: "e22d-19", origin: { kind: "original" }, lecture: 6, theme: 5, year: 2022, term: "19. desember 2022", oppg: 19,
    title: "Delsumproblemet i entallssystem", source: SRC_22D,
    text: [
      "Hvordan kan vi løse delsumproblemet (the subset-sum problem) i polynomisk tid hvis den ønskede delsummen (target) er oppgitt i entallssystemet?",
      "I entallssystemet representeres k som en streng 111···1 av lengde k."
    ],
    ownOptions: true,
    options: [
      { t: "Sett vekt = verdi = tallet, og kapasiteten lik målsummen i 0-1-ryggsekken. Kjøretiden $\\mathcal{O}(nW)$ er polynomisk fordi W er skrevet i entallssystem." },
      { t: "Sorter tallene, og bruk binærsøk etter målsummen." },
      { t: "Prøv alle delmengder, siden det er polynomisk i entallssystem." },
      { t: "Bruk Dijkstra, med tallene som noder og summen som avstand." }
    ]
  },
  {
    id: "e23d-9", origin: { kind: "adapted", detail: "Dette er deloppgave b. Deloppgave a, om å vise at problemet er vanskelig, er utelatt." }, lecture: 6, theme: 5, year: 2023, term: "12. desember 2023", oppg: 9,
    title: "Spilleliste med nøyaktig lengde", source: SRC_23D,
    text: [
      "Du skal lage en spilleliste som er nøyaktig t sekunder lang. Du har n sanger å velge mellom. Du kan anta at alle sangene varer et helt antall sekunder.",
      "Hvordan kan du løse problemet?"
    ],
    ownOptions: true,
    options: [
      { t: "Løs det som 0-1-ryggsekk, med vekt = verdi = sangens lengde og kapasitet t. Verdien er t hvis og bare hvis spillelisten finnes." },
      { t: "Sorter sangene etter lengde, og legg dem til i rekkefølge til summen er t." },
      { t: "Prøv alle delmengder av sangene. Det er $2^n$, men n er lite i praksis." },
      { t: "Bruk grådig: velg alltid den lengste gjenværende sangen som ikke overskrider t." }
    ]
  },
  {
    id: "e23a-19", origin: { kind: "original" }, lecture: 6, theme: 3, year: 2023, term: "10. august 2023", oppg: 19,
    title: "Dele tekst i gyldige ord", source: SRC_23A,
    text: [
      "Din venn Gløgsund har klart å slette alle mellomrom og all tegnsetting i en avhandling hun skriver på, og hun vil ha din hjelp til å splitte teksten opp i enkelt-ord. Det du har å hjelpe deg med er en liste med gyldige ord, og en oversikt over ord som aldri forekommer ved siden av hverandre. Beskriv en algoritme som løser problemet.",
      "Det kan være flere gyldige løsninger. I så fall holder det at du finner én av dem."
    ],
    ownOptions: true,
    options: [
      { t: "Prøv hvert gyldige ord som første ord. Hopp over ord som ikke kan stå ved siden av det forrige, og løs resten rekursivt med memoisering." },
      { t: "Velg alltid det lengste gyldige ordet som starter teksten, og gjenta." },
      { t: "Prøv alle splitt, og velg den med færrest ord, uten å bry seg om hvilke ord som står ved siden av hverandre." },
      { t: "Bruk Floyd-Warshall på grafen der ordene er noder." }
    ]
  },
  {
    id: "e25d-19", origin: { kind: "original" }, lecture: 6, theme: 3, year: 2025, term: "15. desember 2025", oppg: 19,
    title: "Splitt av streng med minst kopiering", source: SRC_25D,
    text: [
      "Du utvikler et kodebibliotek for tekstprosessering, og skal implementere funksjonen split(s, x), som deler strengen s ved alle forekomster av tegnet x. For eksempel vil split(\"abc;de;fghi;jk\", \";\") returnere [\"abc\", \"de\", \"fghi\", \"jk\"].",
      "Du kan finne indeksene til x i s med en løkke. For en gitt slik indeks, kan du dele strengen i to mindre strenger, som er kopier av hver sin «halvdel». Om strengen du deler inneholder n tegn, må du kopiere n − 1 tegn.",
      "Konstruer og beskriv en algoritme som finner det minste totale antallet slike kopieringer som trengs. Hva blir kjøretiden? Forklar."
    ],
    ownOptions: true,
    options: [
      { t: "For hvert splittpunkt: legg til L − 1 for segmentet på L tegn, løs venstre og høyre del, og memoiser med tabell over start- og sluttindeks." },
      { t: "Splitt alltid i midten, og bruk splitt og hersk. Kjøretiden blir $\\Theta(n \\lg n)$." },
      { t: "Kopier hele strengen én gang per splittpunkt, og legg sammen kostnadene." },
      { t: "Splitt først ved det første tegnet x, siden det gir færrest kopieringer." }
    ]
  },
  {
    id: "e25a-12", origin: { kind: "original" }, lecture: 6, theme: 3, year: 2025, term: "5. august 2025", oppg: 12,
    title: "Maksimin-fordeling av kontorer", source: SRC_25A,
    text: [
      "Innen fagfeltet rettferdig fordeling (fair allocation) finnes det et bestemt problem, der man vil fordele nodene i en graf på et sett med mottakere, så rettferdig som mulig, slik at nodene hver mottaker får utgjør en sammenhengende graf. Det kan f.eks. være snakk om å fordele kontor på ulike grupper, der kantene i grafen angir hvilke kontor som er nabokontor, og hver gruppe vil ha et sett med kontor som ligger samlet.",
      "Du skal løse et spesialtilfelle av dette, der alle kontorene ligger på samme side i en korridor, så grafen utgjør en sti.",
      "For enkelhets skyld, antar vi at alle gruppene er enige om hvor fine kontorene er, så hvert kontor får en verdi i form av et positivt tall. Vi ønsker å finne en maksimin-fordeling, som er rettferdig i den forstand at den gruppen som får den laveste totalverdien likevel får en så høy totalverdi som mulig.",
      "Hvordan vil du løse dette problemet? Forklar.",
      "Merk at vi her kun ser på totalverdien hver gruppe får, og ikke har noe krav til antallet kontor. Vi kan f.eks. anta at verdien henger sammen med størrelsen, dvs. antall personer det er plass til, så færre og bedre kontor er like ønskelig som flere og dårligere."
    ],
    ownOptions: true,
    options: [
      { t: "Som stavkapping: for hver i, gi de første i kontorene til én gruppe, finn maksimin for resten med memoisering, ta minimum av de to verdiene, og velg i som gir størst verdi." },
      { t: "Grådig: gi hvert kontor til gruppen som verdsetter det høyest, ett og ett i rekkefølge." },
      { t: "Sorter kontorene etter verdi, og gi de beste til gruppen som har lavest totalverdi." },
      { t: "Prøv alle fordelinger. Det er $2^n$, men n er vanligvis lite." }
    ]
  },
  {
    id: "e26a-18", origin: { kind: "original" }, lecture: 6, theme: 3, year: 2026, term: "3. august 2026", oppg: 18,
    title: "Boder på en ring", source: SRC_26A,
    text: [
      "Flinckenhagen vil leie et sett med utsalgsboder på Martnan (et årlig marked på torget i Trondheim). Bodene hun kan velge mellom ligger i en ring rundt torget, noen med bedre plassering enn andre; bod i gir en forventet profitt pᵢ ⩾ 0, for i = 1…n. Reglene forbyr henne å leie to boder ved siden av hverandre. Hun vil velge et lovlig sett med boder som maksimerer den totale forventede profitten.",
      "Beskriv en effektiv algoritme for problemet. Hva blir kjøretiden? Forklar.",
      "Merk: Bod 1 og n ligger også ved siden av hverandre."
    ],
    ownOptions: true,
    options: [
      { t: "Ta med bod 1 eller ikke. Hvis den tas med, er bod 2 og bod n utelatt, og resten er en kjede. Hvis ikke, er bod 2…n en kjede. Velg maksimum, med kjøretid $\\Theta(n)$." },
      { t: "Grådig: velg alltid boden med høyest profitt, og hopp over naboene." },
      { t: "Prøv alle lovlige sett av boder. Det er $2^n$ sett, og det holder for små n." },
      { t: "Sorter bodene etter profitt, og ta de største som ikke er naboer." }
    ]
  },
  {
    id: "e17a-4", origin: { kind: "original" }, lecture: 6, theme: 3, year: 2017, term: "9. august 2017", oppg: 4,
    title: "Når passer dynamisk programmering?", source: SRC_17A,
    text: ["Hvilke to egenskaper ved et problem ser vi etter for å avgjøre om vi vil bruke dynamisk programmering (DP)? Oppgi først egenskapen som er nødvendig for at DP skal være mer effektivt enn naturlige alternativer, og deretter egenskapen som er nødvendig for at DP skal gi korrekt svar."],
    ownOptions: true,
    options: [
      { t: "Overlappende delproblemer, og optimal delstruktur." },
      { t: "Optimal delstruktur, og overlappende delproblemer." },
      { t: "Grådighetsegenskapen, og optimal delstruktur." },
      { t: "Delproblemene er uavhengige, og de er like store." }
    ]
  },
  {
    id: "e17d-1b", origin: { kind: "original" }, lecture: 6, theme: 3, year: 2017, term: "4. desember 2017", oppg: 1,
    title: "Den andre nøkkelingrediensen", source: SRC_17D,
    text: [
      "Én nøkkelingrediens i dynamisk programmering er optimal substruktur. Hva er den andre?"
    ],
    ownOptions: true,
    options: [
      { t: "Overlappende delproblemer." },
      { t: "Grådighetsegenskapen." },
      { t: "Sykler i delinstansgrafen." },
      { t: "Splitt og hersk." }
    ]
  },
  {
    id: "e18d-8", origin: { kind: "original" }, lecture: 6, theme: 5, year: 2018, term: "10. desember 2018", oppg: 8,
    title: "Kjøretiden til 0-1-ryggsekken", source: SRC_18D,
    text: ["I 0-1-ryggsekkproblemet, anta at du har n gjenstander og en ryggsekk-kapasitet på m. Hva blir kjøretiden til pensumløsningen?"],
    ownOptions: true,
    options: [
      { t: "Θ(nm)" },
      { t: "Θ(n²m)" },
      { t: "Θ(2ⁿ)" },
      { t: "Θ(n lg m)" }
    ]
  },
  {
    id: "e21a-4", origin: { kind: "original" }, lecture: 6, theme: 3, year: 2021, term: "11. august 2021", oppg: 4,
    title: "Hva er memoisering?", source: SRC_21A,
    text: ["Hva er memoisering, og hvorfor bruker vi det? Forklar med egne ord."],
    ownOptions: true,
    options: [
      { t: "Man lagrer returverdien for hvert argument, og henter den fra lageret når funksjonen kalles igjen med samme argument." },
      { t: "Man komprimerer tabellene for å spare plass." },
      { t: "Man bruker rekursjon uten grunntilfelle." },
      { t: "Man sorterer delproblemene etter størrelse før de løses." }
    ]
  }
];


// Øvingskort for forelesning 6 (øving 6, med lf-06). Alternativene er fra INGInious-oppgavene.

export const OVING_KORT_FOR_F6 = [
  {
    id: "o6-2", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, multi: true, ovNo: "6", oppg: 2, year: 2026, term: "øving 6", support: false,
    title: "Egenskaper som gjør DP nyttig", source: SRC_O6,
    text: ["Hvilke egenskaper må et problem ha for at det skal gi mening å bruke dynamisk programmering til å løse problemet?"],
    options: [
      { t: "Input må kun bestå av heltall." },
      { t: "Man må bruke rekursive funksjoner for å løse problemet." },
      { t: "Problemet må ha optimal delstruktur." },
      { t: "Det må finnes overlappende delinstanser." },
      { t: "Problemet må kun ha én riktig løsning." }
    ]
  },
  {
    id: "o6-3", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 3, year: 2026, term: "øving 6", support: false,
    title: "Hva er optimal delstruktur?", source: SRC_O6,
    text: ["Hva vil det si at et problem har optimal delstruktur?"],
    options: [
      { t: "En optimal løsning på en instans kan konstrueres fra optimale løsninger på delinstansene." },
      { t: "Løsningen med best tidskompleksitet er en på-stedet-algoritme." },
      { t: "Ingen av de andre alternativene." },
      { t: "Man kan løse problemet ved iterasjon, men ikke ved memoisering." },
      { t: "Man kan løse problemet ved memoisering, men ikke ved iterasjon." },
      { t: "En optimal løsning på en instans inneholder ingen av de optimale løsningene på delinstansene." },
      { t: "Det samme som at problemet har overlappende delinstanser." }
    ]
  },
  {
    id: "o6-4", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 4, year: 2026, term: "øving 6", support: false,
    title: "Hva er overlappende delinstanser?", source: SRC_O6,
    text: ["Hva vil det si at et problem har overlappende delinstanser?"],
    options: [
      { t: "Det samme som at problemet har optimal delstruktur." },
      { t: "Man kan løse problemet ved iterasjon, men ikke ved memoisering." },
      { t: "Man kan løse problemet ved memoisering, men ikke ved iterasjon." },
      { t: "Ingen av de andre alternativene." },
      { t: "Alle delinstansene kan løses i konstant tid." },
      { t: "Flere oppdelinger av problemet inneholder noen av de samme delinstansene." }
    ]
  },
  {
    id: "o6-5", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 5, year: 2026, term: "øving 6", support: false,
    title: "Stavkapping: r7 for en gitt pris", source: SRC_O6,
    text: ["La n = 7 og p = ⟨1, 4, 3, 6, 8, 5, 9⟩ være en instans av stavkappingsproblemet. Hva blir den maksimale inntekten r7?"],
    options: [
      { t: "13" }, { t: "12" }, { t: "16" }, { t: "7" }, { t: "9" }, { t: "14" }
    ]
  },
  {
    id: "o6-6", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, multi: true, ovNo: "6", oppg: 6, year: 2026, term: "øving 6", support: false,
    title: "Stavkapping: hvilke oppdelinger kan ikke være optimale?", source: SRC_O6,
    text: ["For en gitt instans av stavkappingsproblemet finnes det kun én optimal løsning når n = 6. Denne løsningen deler staven i en del av lengde 2 og en av lengde 4. Uten å vite noe mer om prisene, hvilke oppdelinger kan garantert ikke være løsninger når n = 8?"],
    options: [
      { t: "4 staver av lengde 2." },
      { t: "2 staver av lengde 2 og 1 stav av lengde 4." },
      { t: "2 staver av lengde 3 og 1 stav av lengde 2." },
      { t: "1 stav av lengde 3 og 1 stav av lengde 5." },
      { t: "2 staver av lengde 4." },
      { t: "8 staver av lengde 1." }
    ]
  },
  {
    id: "o6-8", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 8, year: 2026, term: "øving 6", support: false,
    title: "Stavkapping med kostnad per deling", source: SRC_O6,
    text: ["I stavkappingsproblemet antas det at vi kan dele staven uten kostnad. Anta i stedet at hver deling koster k. La k = 2, n = 7 og p = ⟨1, 4, 3, 6, 8, 5, 9⟩. Hva blir r₇?"],
    options: [
      { t: "5" }, { t: "16" }, { t: "9" }, { t: "10" }, { t: "13" }, { t: "12" }, { t: "7" }
    ]
  },
  {
    id: "o6-10", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 10, year: 2026, term: "øving 6", support: false,
    title: "Fordeler med memoisering", source: SRC_O6,
    text: ["Hvilke fordeler får man hvis man bruker memoisering over iterasjon i dynamisk programmering (top-down over bottom-up)?"],
    options: [
      { t: "Man må generelt utføre mindre ekstra arbeid." },
      { t: "Man slipper å løse samme delinstans flere ganger." },
      { t: "Man kan potensielt ende opp med å løse færre delinstanser." },
      { t: "Man vil alltid oppnå en bedre tidskompleksitet." }
    ]
  },
  {
    id: "o6-11", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 11, year: 2026, term: "øving 6", support: false,
    title: "Fordeler med iterasjon", source: SRC_O6,
    text: ["Hvilke fordeler får man hvis man bruker iterasjon over memoisering i dynamisk programmering (bottom-up over top-down)?"],
    options: [
      { t: "Man slipper å løse samme delinstans flere ganger." },
      { t: "Man må generelt utføre mindre ekstra arbeid." },
      { t: "Man vil alltid oppnå en bedre tidskompleksitet." },
      { t: "Man kan potensielt ende opp med å løse færre delinstanser." }
    ]
  },
  {
    id: "o6-12", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 12, year: 2026, term: "øving 6", support: false,
    title: "Quicksort og memoisering", source: SRC_O6,
    text: ["Quicksort bygger på splitt-og-hersk, og deler derfor en instans opp i delinstanser som løses hver for seg. Kan vi bruke memoisering i quicksort for å oppnå en bedre tidskompleksitet?"],
    options: [
      { t: "Nei, fordi quicksort ikke er en stabil sorteringsalgoritme." },
      { t: "Nei, fordi quicksort sorterer på stedet (in-place)." },
      { t: "Nei, fordi dekomponeringen ikke har overlappende delinstanser." },
      { t: "Nei, fordi dekomponeringen ikke har optimal delstruktur." },
      { t: "Ja." }
    ]
  },
  {
    id: "o6-13", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 13, year: 2026, term: "øving 6", support: false,
    title: "Antall stier i et rutenett", source: SRC_O6,
    text: ["I et rutenett starter man i (1, 1) og skal til (i, j). Man kan bare gå ett steg ned eller ett steg mot høyre. La f(i, j) være antall unike stier fra (1, 1) til (i, j). Da er f(1, 2) = 1 og f(3, 3) = 6. Hva er f(2, 3)?"],
    options: [
      { t: "1" }, { t: "0" }, { t: "5" }, { t: "3" }, { t: "2" }, { t: "6" }, { t: "4" }
    ]
  },
  {
    id: "o6-14", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 14, year: 2026, term: "øving 6", support: false,
    title: "Rutenett med blokkerte ruter", source: SRC_O6,
    text: ["Samme rutenett som i forrige oppgave, men nå med blokkerte ruter som ikke kan passeres. Ruter som er blokkert er (2, 3), (2, 5), (3, 6), (4, 2) og (5, 4), i et rutenett på 7 × 7. Hva blir f(5, 7)?"],
    options: [
      { t: "70" }, { t: "35" }, { t: "130" }, { t: "210" }, { t: "23" }, { t: "84" }, { t: "330" }
    ]
  },
  {
    id: "o6-17", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 17, year: 2026, term: "øving 6", support: false,
    title: "Segmentering av en sekvens", source: SRC_O6,
    text: ["Gir det mening å bruke dynamisk programmering på segmentering, der hver delinstans er et sammenhengende segment av A, og du vil dele A i segmenter som summerer til tallene i B?"],
    options: [
      { t: "Ja" },
      { t: "Nei, denne oppdelingen i delinstanser har ikke optimal delstruktur." },
      { t: "Nei, det vil ikke finnes overlappende delinstanser og oppdelingen i delinstanser har ikke optimal delstruktur." },
      { t: "Nei, det vil ikke finnes overlappende delinstanser." }
    ]
  },
  {
    id: "o6-18", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 18, year: 2026, term: "øving 6", support: false,
    title: "Lengste vei uten gjentatte veistrekninger", source: SRC_O6,
    text: ["Navigasjonssystemet AlgNav finner den lengste veien mellom A og B uten å bruke samme veistrekning to ganger. Gir det mening å bruke dynamisk programmering når hver delinstans er den lengste veien mellom to steder X og Y?"],
    options: [
      { t: "Nei, det vil da ikke finnes overlappende delinstanser." },
      { t: "Ja" },
      { t: "Nei, det vil da ikke finnes overlappende delinstanser, og oppdelingen i delinstanser har ikke optimal delstruktur." },
      { t: "Nei, denne oppdelingen i delinstanser har ikke optimal delstruktur." }
    ]
  },
  {
    id: "o6-19", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 19, year: 2026, term: "øving 6", support: false,
    title: "Lengste vei i et enveisnett", source: SRC_O6,
    text: ["AlgNav skal finne lengste vei fra A til B uten å bruke samme veistrekning to ganger, men nå bare i et veisystem der alle veistrekningene er enveiskjørte, og det ikke er mulig å komme tilbake til der man startet uten å kjøre feil vei. Gir det mening å bruke dynamisk programmering når hver delinstans er den lengste veien mellom to steder X og Y?"],
    options: [
      { t: "Nei, det vil da ikke finnes overlappende delinstanser, og oppdelingen i delinstanser har ikke optimal delstruktur." },
      { t: "Nei, denne oppdelingen i delinstanser har ikke optimal delstruktur." },
      { t: "Ja" },
      { t: "Nei, det vil da ikke finnes overlappende delinstanser." }
    ]
  },
  {
    id: "o6-9", origin: { kind: "exercise" }, lecture: 6, theme: 6, practice: true, ovNo: "6", oppg: 9, year: 2026, term: "øving 6", support: false,
    title: "Hvilke varianter kan løses med DP?", source: SRC_O6,
    text: ["Vi har fire varianter av stavkappingsproblemet: (1) fast kostnad per deling, (2) høyere kostnad for første kapp, (3) begrenset etterspørsel for hver stavlengde, og (4) tap av materiale ved hver deling. Hvilken variant kan ikke løses med DP på samme måte som stavkapping?"],
    ownOptions: true,
    options: [
      { t: "Variant 3: begrenset etterspørsel. Delløsningene er ikke uavhengige, så optimal delstruktur holder ikke." },
      { t: "Variant 1: fast kostnad per deling. Kan løses med r_j = max(…, p_j), som i stavkapping." },
      { t: "Variant 4: tap av materiale. Kan løses med en rekurrens for lengden j − k." },
      { t: "Ingen av variantene kan løses med DP." }
    ]
  }
];
