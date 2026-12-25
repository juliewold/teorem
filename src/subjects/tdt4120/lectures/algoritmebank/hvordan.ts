// «Hvordan fungerer den?» og forutsetninger for algoritmene som ikke er flyttet til fagbiblioteket ennå (se fakta.ts).
// h = hovedideen (kort). f = forutsetninger som kjøretiden og korrektheten krever.
// p = problemet (input og output), k = korrekthet, s = styrker og svakheter. p, k og s vises bare når de finnes.
export const HV = {
  "Stakk: PUSH og POP": { h: "Toppen er enden av tabellen. PUSH legger til på toppen, og POP fjerner fra toppen.", f: [] },
  "Kø: ENQUEUE og DEQUEUE": { h: "En sirkulær tabell med head og tail. ENQUEUE legger til bakerst, og DEQUEUE tar fra forrest.", f: [] },
  "Lenket liste: LIST-PREPEND og LIST-INSERT": { h: "Nye noder settes inn ved å endre pekerne. Ved innsetting etter y peker den nye noden til y.next, og y.next peker til den nye noden.", f: [] },
  "Lenket liste: LIST-SEARCH og LIST-DELETE": { h: "Søket går node for node til nøkkelen er funnet. Sletting av x krever at vi endrer pekeren i forrige node, og det er billig bare i dobbel-lenket liste.", f: [] },
  "Hashtabell med kjeding: CHAINED-HASH-INSERT": { h: "Hashfunksjonen h(k) velger bøtte, og kollisjoner legges i en kjede i bøtta. Søk går bare gjennom kjeden i den bøtta.", f: ["Forventet søketid forutsetter uniform hashing. Innsetting uten duplikatsjekk bruker konstant tid med konstant tid for hashing."] },
  "Perfekt hashing": { h: "To nivåer med hashing for et fast sett nøkler. Hver bøtte i det ytre nivået får sin egen tabell, og tabellen gjøres stor nok til at det ikke blir kollisjoner.", f: ["Nøklene er statiske: settet endres ikke etter bygging."] },
  "Tabell og matrise: adressering": { h: "Elementet A[i] ligger på adressen a + b · (i − s), der a er startadressen, b er størrelsen per element og s er startindeksen. Oppslag er én beregning.", f: [] },
  "Direkte adressering": { h: "Nøkkelen er indeksen i tabellen: T[k] er elementet med nøkkel k. Ingen kollisjoner, fordi hver nøkkel har sin egen plass.", f: ["Nøklene er små heltall fra et kjent område."] },
  "Tabelldobling: TABLE-INSERT": { h: "Tabellen dobles når den er full, og alle elementene kopieres over. Det er dyrt når det skjer, men summen av kopieringene er lineær i antall innsettinger.", f: ["Bare innsetting, uten sletting."] },
  "MULTIPOP (aggregert analyse)": { h: "Fjerner inntil k elementer fra toppen av stakken ved å kalle POP gjentatte ganger til stakken er tom eller k er nådd.", f: ["Brukes til å vise aggregert analyse."] },
  "Reduksjoner (Karp, Cook og Levin)": { h: "Oversetter en instans av X til en instans av Y, slik at svaret blir det samme. Da kan vi bruke en løser for Y til å løse X.", f: ["Reduksjonen er polynomisk."] },
  "CIRCUIT-SAT": {
    p: "Input er en kodet boolsk krets uten sykler, med innganger og én utgang. Svar ja akkurat når en tilordning av inngangsbitene gjør utgangen lik 1.",
    h: "For en foreslått tilordning, evaluer portene i avhengighetsrekkefølge. For kretsen $x\\land\\neg y$ er $(x,y)=(1,0)$ et ja-sertifikat.",
    k: "Dette gir medlemskap i NP. For NP-hardhet, ta en polynomisk verifikator for et vilkårlig NP-språk. Bygg en krets for beregningen i polynomisk tid, med instansen fast og sertifikatbitene frie. Kretsen kan gi 1 akkurat når verifikatoren godtar et sertifikat."
  },
  "Søk vha. beslutning (FIND-PATH)": {
    p: "Gitt graf, start og mål, finn en sti eller meld at det ikke finnes noen. Terskelvarianten spør om det finnes en sti innenfor en gitt lengde.",
    h: "En funnet sti svarer ja på tilhørende beslutningsspørsmål. For å bygge en sti fra beslutning, velg en nabo som fortsatt kan nå målet, og fjern nodene som allerede er brukt. Stopp ved målet. For korteste uvektede sti kan tersklene $0,\\ldots,V-1$ prøves. Motsatt vei er enklere: et søkeprogram svarer også ja eller nei. Optimal verdi kan finnes med terskelspørsmål, for eksempel ved binærsøk.",
    k: "Et positivt fullføringssvar bevarer muligheten til å nå målet etter neste valg. Det rekursive kallet søker i $G-s$, grafen uten $s$ og kantene til og fra den, så ingen node brukes to ganger. Uten dette kan rekursjonen gå i ring: har vi kantene $s\\to a$, $a\\to s$ og $s\\to t$, og prøver $a$ først, kan $a$ nå $t$ bare via $s$, og vi går $s,a,s,a,\\ldots$ Testen $s=t$ stopper rekursjonen. Lysark 178 utelater både $G-s$ og denne testen, så her følger vi pensumheftet (B.2). For begrenset lengde må fullføringsspørsmålet også bruke gjenværende budsjett.",
    f: ["Pseudokoden kaller beslutningsprosedyren som en subrutine. Kjøretiden er antall kall ganger tiden per kall, pluss eget arbeid i reduksjonen. Reduksjonen sier ikke noe om hvor raskt beslutningsproblemet kan løses."]
  },
  "VERIFY-SHORT-PATH": {
    p: "Gitt en graf, noder $u,v$, en grense $k$ og et ikke-tomt sertifikat med $n$ noder, avgjør om det beskriver en rute fra $u$ til $v$ med høyst $k$ kanter.",
    h: "Sjekk $n-1\\le k$, riktig start og slutt, og at hvert nabopar er en kant. Eksempel: $u,a,v$ gir to kantoppslag.",
    k: "Hvis alle testene lykkes, finnes en rute innenfor grensen. Eventuelle sykler kan fjernes uten å øke antall kanter. Et avvist sertifikat forkaster bare det forslaget."
  },
  "CLIQUE (klikk)": {
    p: "En enkel urettet graf og et heltall $k$. Svar ja hvis minst $k$ ulike noder er parvis naboer.",
    h: "En trekant gir ja for $k=3$. Sjekk én kant per nodepar i sertifikatet.",
    k: "Fra 3-CNF-SAT: én node per literalforekomst. Koble bare forekomster i ulike ledd som ikke motsier hverandre. Én sann literal per ledd gir en klikk. Omvendt velger en klikk med én node per ledd konsistente literaler. Med $m$ ledd testes $O(m^2)$ par."
  },
  "SUBSET-SUM": {
    p: "En liste med ikke-negative heltall og et mål $t$. Svar ja hvis et utvalg av posisjoner, hver brukt høyst én gang, summerer til $t$.",
    h: "Fra $2,4,7$ får vi målet 6 ved å velge 2 og 4. Sjekk gyldige, ulike posisjoner og summer med heltallsaritmetikk.",
    k: "Fra 3-CNF-SAT: bruk to tall per variabel, med et felles variabelsiffer og leddsifre for de sanne literalene. Målet krever én verdi per variabel og 4 per ledd. Slakktall 1 og 2 lar en tilfredsstillende tilordning fylle opp målet, men kan ikke fylle 4 alene. Uten mente virker argumentet begge veier. Tallene har polynomisk mange sifre."
  },
  "VERTEX-COVER": {
    p: "En enkel urettet graf og et heltall $k$. Svar ja hvis høyst $k$ noder treffer alle kantene.",
    h: "I stien A–B–C dekker B begge kantene. Sjekk om hver kant har minst ett endepunkt i sertifikatet.",
    k: "Fra CLIQUE: bygg komplementgrafen og sett grensen til $|V|-k$. En klikk i originalen er uavhengig i komplementet, så nodene utenfor dekker kantene. Omvendt gir nodene utenfor dekket en klikk i originalen. Test alle nodepar for å bygge komplementet."
  },
  "HAM-CYCLE": {
    p: "En enkel urettet graf. Svar ja hvis en sykel besøker alle nodene nøyaktig én gang og vender tilbake til start.",
    h: "En firkant uten diagonaler har en hamiltonsykel. Sjekk at sertifikatet er en permutasjon og at også siste node har kant til første.",
    k: "Fra VERTEX-COVER representerer hvert kantstykke én opprinnelig kant. Selektorer begrenser rundturen til høyst $k$ valgte nodelister. Et dekk gir en tur gjennom alle kantstykkene. Omvendt må en slik tur besøke hvert kantstykke via minst én valgt endenode. Konstruksjonen har polynomisk størrelse."
  },
  "SAT": {
    p: "En boolsk formel. Svar ja hvis noen tilordning gjør hele formelen sann.",
    h: "For $x\\land\\neg y$ er $x=1,y=0$ et sertifikat. Evaluer hele formelen under tilordningen.",
    k: "Fra CIRCUIT-SAT: lag én variabel per signal og en likhet per port, og krev utgang 1. En godtatt kjøring oppfyller likhetene. Omvendt tvinger likhetene alle signaler til korrekte portverdier. Ved konstant antall innganger per port trengs bare konstant formelstørrelse per port."
  },
  "3-CNF-SAT": {
    p: "En konjunksjon av klausuler med tre literaler hver. Svar ja hvis en tilordning gjør alle klausulene sanne.",
    h: "Klausulen $(x\\vee y\\vee\\neg z)$ er sann når $z=0$. Sjekk at hvert ledd har minst én sann literal.",
    k: "Fra SAT: bruk én hjelpevariabel per delformel og krev at roten er sann. Skriv hver lokale portlikhet med et konstant antall klausuler, og fyll korte klausuler med hjelpevariabler. En tilfredsstillende tilordning kan utvides. Omvendt må en tilordning som passer de nye klausulene gjøre originalen sann."
  },
  "TSP": {
    p: "En komplett urettet graf med heltallskostnader og en grense $k$. Svar ja hvis en rundtur besøker hver node én gang, returnerer til start og koster høyst $k$.",
    h: "En trekant med kostnad 1 på hver kant gir ja for $k=3$. Sjekk permutasjonen og summer også returkanten. Optimeringsvarianten finner billigste tur.",
    k: "Fra HAM-CYCLE: gi opprinnelige kanter kostnad 0, andre par kostnad 1 og sett grensen til 0. En hamiltonsykel gir en tur med kostnad 0, og en slik tur bruker bare opprinnelige kanter. Bygg vektmatrisen ved å teste alle par."
  },
  "Binært ryggsekkproblem": {
    p: "Binærkodede heltallsvekter og verdier for gjenstandene, kapasitet $W$ og verdigrense $k$. Svar ja hvis en delmengde har vekt høyst $W$ og verdi minst $k$.",
    h: "Velg hver gjenstand høyst én gang. En gjenstand med vekt 2 og verdi 5 gir ja ved $W=2,k=5$. Optimeringsvarianten finner størst verdi innenfor kapasiteten.",
    k: "Fra SUBSET-SUM: sett både vekten og verdien til hvert tall lik tallet. Sett $W=k=t$. Vekt høyst $t$ og verdi minst $t$ tvinger summen til nøyaktig $t$. Samme utvalg virker begge veier, og tallene kopieres uten å bli større."
  },
  "Lengste enkle vei": {
    p: "En urettet graf, endepunkter $u,v$ og en grense $k$. Svar ja hvis en enkel sti fra $u$ til $v$ har minst $k$ kanter. Optimeringsvarianten søker lengste slik sti.",
    h: "A–B–C gir ja fra A til C for $k=2$. Sjekk lengde, endepunkter, kanter og at ingen node gjentas.",
    k: "Fra HAM-CYCLE: kopier $u$ med samme naboer og krev en sti fra $u$ til kopien med minst $|V|$ kanter, der $V$ er originalens noder. En sykel kan åpnes ved kopien. Omvendt må stien bruke alle nodene, og sammenslåing av endepunktene lukker sykelen. Kopieringen tar polynomisk tid."
  }
};
