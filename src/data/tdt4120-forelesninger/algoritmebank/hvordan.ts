// «Hvordan fungerer den?» og forutsetninger for hver oppføring i Algoritmebanken.
// h = hovedideen (kort). f = forutsetninger som kjøretiden og korrektheten krever.
// p = problemet (input og output), k = korrekthet, s = styrker og svakheter. p, k og s vises bare når de finnes.
export const HV = {
  "Insertion-Sort": {
    p: "Input er en tabell $A[1 : n]$ med $n$ elementer som kan sammenlignes med $\\le$. Output er de samme elementene i sortert rekkefølge.",
    h: "Tar ett element av gangen og setter det inn på riktig plass i den sorterte delen til venstre. Større elementer flyttes ett hakk til høyre for å gi plass.",
    k: "Løkkeinvarianten er at $A[1 : i - 1]$ er sortert før hver runde. Initialisering: $A[1 : 1]$ er sortert fra start. Vedlikehold: innsettingen gjør $A[1 : i]$ sortert. Terminering: løkka stopper med $i = n + 1$, så hele tabellen er sortert.",
    s: [
      "Stabil: ja, fordi linje 4 bruker strengt $>$.",
      "På plass: bare $O(1)$ ekstra plass, til $i$, $j$ og key.",
      "Styrke: god på små tabeller, og $\\Theta(n)$ når tabellen allerede er sortert.",
      "Svakhet: $\\Theta(n^2)$ i gjennomsnitt og verste tilfelle."
    ],
    f: ["Ingen tilleggskrav. Tallene må bare kunne sammenlignes med $>$."]
  },
  "Merge-Sort": {
    p: "Input er en tabell $A[1 : n]$ med $n$ tall som kan sammenlignes med $\\le$. Output er de samme tallene i stigende rekkefølge.",
    h: "Deler tabellen i to like halvdeler, sorterer hver halvdel rekursivt, og fletter de to sorterte halvdelene sammen. Flettingen velger alltid det minste av de to hodene.",
    k: "Induksjon over lengden. Ett element er sortert fra start. Er de to halvdelene sortert, gir MERGE en sortert tabell, fordi den alltid tar det minste av de gjenværende elementene.",
    s: [
      "Styrke: $\\Theta(n\\lg n)$ i alle tilfeller, og stabil.",
      "Svakhet: bruker $\\Theta(n)$ ekstra plass, mens Quicksort sorterer på plass."
    ],
    f: ["Stabil: like verdier beholder rekkefølgen.", "Ikke på plass: bruker hjelpetabeller."]
  },
  "Quicksort": {
    p: "Input er en tabell $A[1 : n]$ med tall som kan sammenlignes med $\\le$. Output er de samme tallene i stigende rekkefølge.",
    h: "Velger en pivot, og PARTITION flytter elementer mindre enn eller lik pivoten til venstre og større elementer til høyre. Pivoten står da på sin endelige plass, og de to delene sorteres rekursivt.",
    k: "PARTITION plasserer pivoten på sin endelige plass, med elementer mindre enn eller lik pivoten til venstre og større elementer til høyre. Er begge delene sortert, er hele tabellen sortert. Ett element eller en tom del er sortert fra start.",
    s: [
      "Styrke: sorterer på plass, og er ofte raskere i praksis enn Merge-Sort.",
      "Svakhet: $\\Theta(n^2)$ i verste tilfelle, for eksempel på sortert input med siste element som pivot."
    ],
    f: ["Ikke stabil.", "For tilfeldig input deler pivoten ofte godt nok."]
  },
  "Randomized-Quicksort": {
    p: "Samme input og output som Quicksort.",
    h: "Samme som Quicksort, men pivoten velges tilfeldig i hver runde. Med ulike nøkler er alle pivotrangene like sannsynlige.",
    k: "Samme korrekthet som Quicksort. Den tilfeldige pivoten endrer bare hvilken pivot vi velger, ikke resultatet.",
    s: [
      "Styrke: forventet $\\Theta(n\\lg n)$ for alle tabeller med ulike nøkler.",
      "Svakhet: verste tilfelle er $\\Theta(n^2)$. Med bare like nøkler blir hver deling skjev uansett pivotvalg."
    ],
    f: ["Velg pivot uniformt blant elementene i deltabellen."]
  },
  "Heapsort": {
    p: "Gitt en tabell med $n$ sammenlignbare elementer, ordne de samme elementene stigende i tabellen.",
    h: "Bygg en maks-haug. Bytt roten med siste aktive plass, krymp haugen og reparer roten. Gjenta til én aktiv plass gjenstår.",
    k: "Før hver runde er prefikset en maks-haug, og suffikset inneholder de største nøklene sortert. Roten er størst blant de aktive og flyttes rett foran suffikset. Max-Heapify gjenoppretter haugen. Til slutt står den minste igjen først.",
    s: ["Ingen hjelpetabell. Rekursiv Max-Heapify kan bruke $O(\\lg n)$ stakkplass.", "Ustabil fordi bytter kan snu rekkefølgen mellom like nøkler."]
  },
  "Counting-Sort": {
    p: "Gitt $A[1 : n]$ med heltallsnøkler i $0, \\ldots, k$, returner en ny tabell $B$ med de samme elementene i stigende nøkkelrekkefølge.",
    h: "Tell forekomstene i $C$. Summer tellingene fra venstre. Les så $A$ fra høyre og legg hvert element på plassen $C[v]$ for nøkkelen $v$. Trekk 1 fra $C[v]$ etter hver plassering.",
    k: "Etter summeringen er $C[v]$ antallet nøkler $\\le v$. Det avgrenser én blokk per nøkkel i $B$. Under plasseringen peker $C[v]$ på siste ledige plass i blokken så lenge det gjenstår en $v$. Vi fyller bakfra, så like nøkler beholder rekkefølgen.",
    f: ["$k$ er en kjent øvre grense."],
    s: ["Lineær når $k = O(n)$. Telletabellen trenger $k+1$ plasser, så en stor øvre grense gjør metoden dyr.", "Direkte oppslag i $C$ gir mer informasjon enn en sammenligning. Et binært sammenligningstre må ha minst $n!$ blader for ulike nøkler. Med høyst $2^h$ blader ved høyde $h$ får vi $h \\ge \\lg(n!) = \\Theta(n\\lg n)$ i verste tilfelle."]
  },
  "Radix-Sort": {
    p: "Gitt $n$ nøkler med $d$ siffer, ordne de samme elementene i stigende nøkkelrekkefølge i $A$.",
    h: "Sorter hele tabellen på enerne, så tierne og videre til mest signifikante siffer.",
    k: "Etter pass $i$ er tabellen sortert på de $i$ minst signifikante sifrene. Neste pass ordner ulike nye siffer. For like nye siffer bevarer stabiliteten rekkefølgen fra de tidligere passene. Etter $d$ pass er hele nøkkelen sortert.",
    f: ["Sifrene må kunne leses i samme posisjoner, med ledende nuller ved behov.", "Hvert pass bruker stabil sortering."],
    s: ["Counting-Sort per siffer gir små telletabeller selv for store hele nøkler.", "Mange siffer krever mange pass over tabellen."]
  },
  "Bucket-Sort": {
    p: "Gitt $n$ tall i $[0,1)$, returner en liste med de samme tallene i stigende rekkefølge.",
    h: "Lag $n$ tomme lister. Legg $x$ i liste $B[\\lfloor nx\\rfloor]$. Sorter hver liste med Insertion-Sort, og les dem ut fra $B[0]$ til $B[n-1]$.",
    k: "Bøtte $b$ inneholder bare tall i $[b/n,(b+1)/n)$. Tall i en tidligere bøtte er mindre, og sorteringen ordner hvert intervall for seg.",
    f: ["Korrekt for alle verdier i $[0,1)$.", "Uavhengig, uniform trekking gir forventet lineær tid."],
    s: ["Store bøtter gjør Insertion-Sort dyr. Bevar innsettingsrekkefølgen i hver bøtte og bruk en stabil subrutine hvis resultatet skal være stabilt."]
  },
  "Binærsøk (Bisect)": {
    p: "Input er en sortert tabell $A[1 : n]$ og et tall $v$. Output er en indeks $q$ med $A[q] = v$, eller NIL hvis $v$ ikke finnes.",
    h: "Sammenligner midtelementet med v og fjerner den halvdelen der v ikke kan være. Gjentas til v er funnet, eller området er tomt. Bisect′ gjør det samme med en løkke i stedet for rekursjon.",
    k: "Hvis $v$ finnes, ligger den i $A[p : r]$. Initialisering: hele tabellen. Vedlikehold: vi fjerner bare en halvdel der $v$ ikke kan være. Terminering: er $p > r$, er området tomt, så $v$ finnes ikke.",
    s: [
      "Styrke: $\\Theta(\\lg n)$ i verste tilfelle, mye raskere enn lineært søk på store tabeller.",
      "Svakhet: tabellen må være sortert. Hvis ikke, må vi sortere først, og det koster $\\Theta(n\\lg n)$ med Merge-Sort."
    ],
    f: ["Tabellen er sortert."]
  },
  "Randomized-Select": {
    p: "Gitt $A[p:r]$ og $1 \\le i \\le r-p+1$, returner verdien som ville stått på plass $i$ i den sorterte deltabellen.",
    h: "Velg en uniformt tilfeldig pivot og partisjoner. Med pivot på indeks $q$ er rangen $k=q-p+1$. Returner pivoten ved $i=k$. Fortsett til venstre med $i$ ved $i<k$, eller til høyre med $i-k$ ved $i>k$.",
    k: "Én verdi igjen gir svaret direkte. Etter partisjonering ligger de $k$ minste verdiene til og med pivoten. Derfor kan vi forkaste høyre del ved $i<k$. Ved $i>k$ forkaster vi de første $k$ og trekker $k$ fra rangen. Hvert kall bevarer svaret og søker i et mindre område.",
    f: ["Analysen av forventet lineær tid forutsetter ulike nøkler med denne partisjoneringen."],
    s: ["Én del undersøkes videre, så vi sparer arbeidet med full sortering.", "Uheldige pivoter kan gi kvadratisk tid. Select gir en lineær garanti."]
  },
  "Select": {
    p: "Gitt en deltabell og en gyldig rang $i$, returner den $i$-te minste verdien.",
    h: "Medianen av medianene i femmergrupper gir en pivot som gjør at en fast andel kan forkastes. Pensum krever at du kjenner ideen og garantien om lineær tid.",
    s: ["Finn de $k$ minste usortert: finn terskelen med Select på rang $k$. Behold alle verdier under terskelen og fyll opp til $k$ med verdier lik terskelen. Ett ekstra gjennomløp gir fortsatt $O(n)$ i verste tilfelle."]
  },
  "Rotfestede trær": {
    h: "T.root peker til roten. I et binærtre har hver node feltene left, right og p. I et tre med vilkårlig antall barn peker left-child til første barn og right-sibling til neste søsken. NIL markerer at en peker mangler.",
    p: "Gitt en node, finn forelderen eller gå gjennom barna. Med foreldrepeker leses forelderen direkte. Barna enumereres fra første barn ved å følge neste søsken til NIL.",
    s: ["Første barn og neste søsken gir fast antall pekere per node uansett antall barn. Å hente barn nummer $j$ krever opptil $j$ pekeroppslag."]
  },
  "Tree-Search (iterativ og rekursiv)": {
    p: "Gitt roten $x$ til et binært søketre og en nøkkel $k$, returner en peker til en node med nøkkel $k$, eller NIL.",
    h: "Sammenlign $k$ med nøkkelen i noden. Gå til venstre for mindre og høyre for større. Stopp ved treff eller NIL. Bruk en løkke eller rekursjon.",
    k: "Hvis $k$ finnes, ligger den i deltreet vi søker i. Søketre-egenskapen utelukker det andre deltreet ved hvert steg.",
    f: ["I minnet har treet en rotpeker, og hver node har key, left, right og p. NIL markerer en manglende peker.", "Alle nøkler i venstre deltre er høyst nodens nøkkel, og alle i høyre deltre er minst like store."],
    s: ["Iterativt søk bruker konstant ekstra plass. Rekursivt søk kan bruke én stakkramme per besøkt nivå.", "Søk følger treets høyde. Sortert innsetting av ulike nøkler kan gi en kjede. Balanserte søketrær kan garantere logaritmisk høyde."]
  },
  "Tree-Minimum, Tree-Maximum, Tree-Successor og Tree-Predecessor": {
    p: "Gitt en node $x$ i et binært søketre, returner minimum eller maksimum i deltreet, eller noden rett etter eller før $x$ i inorder. Hvis ingen nabo finnes, returner NIL.",
    h: "Minimum følger venstre barn så lenge det finnes, maksimum høyre. Successor tar minimum i høyre deltre hvis det finnes. Ellers følger den foreldrepekere til den først kommer opp fra et venstre barn. Predecessor bytter høyre og venstre.",
    k: "Inorder besøker venstre deltre, noden og høyre deltre. Etter noden kommer derfor først venstre ytterkant av høyre deltre. Uten høyre deltre er det den første ubesøkte forfaren. Forgjengeren følger den omvendte rekkefølgen.",
    f: ["Inputnoden er forskjellig fra NIL. Søk oppover bruker foreldrepekere."],
    s: ["Finner nærmeste nabo i inorder ved å følge én sti. En haug gir rask tilgang til ekstremverdien, men har ingen tilsvarende søketreorden."]
  },
  "INORDER-TREE-WALK": {
    p: "Gitt roten til et binært tre, skriv ut én nøkkel per node i inorder. For et binært søketre kommer nøklene i ikke-avtakende rekkefølge.",
    h: "Stopp ved NIL. Besøk venstre deltre, skriv ut nodens nøkkel, og besøk høyre deltre.",
    k: "NIL gir tom utskrift. Ved induksjon er begge delutskriftene sortert. Søketre-egenskapen plasserer venstre utskrift før nøkkelen og høyre utskrift etter den.",
    s: ["Gjennomløpet bruker $O(h+1)$ stakkplass ved rekursjon. Søketre-egenskapen gir sortert utskrift uten en egen sortering."]
  },
  "Tree-Insert": {
    p: "Gitt et binært søketre $T$ og en ny node $z$ uten barn, koble inn $z$ med søketre-egenskapen bevart. Prosedyren endrer $T$ og returnerer ingen verdi.",
    h: "Følg søkeveien fra roten til NIL. Mindre går til venstre, like eller større til høyre. Koble $z$ til siste besøkte node, eller gjør $z$ til rot hvis $T$ var tomt.",
    k: "Hvert veivalg oppfyller nøkkelkravet fra noden vi passerte. På NIL-plassen oppfyller det nye bladet derfor kravene fra alle forfedrene.",
    s: ["Krever bare én søkevei og noen få pekeroppdateringer. Gjentatt innsetting kan gi stor høyde hvis treet ikke balanseres."]
  },
  "Tree-Delete og Transplant": {
    p: "Tree-Delete får et søketre og en peker til noden som skal bort. Transplant erstatter deltreet ved en node med et gitt deltre eller NIL. Begge endrer pekerne i treet.",
    h: "Ved null eller ett barn overtar barnet eller NIL plassen. Med to barn overtar etterfølgeren. Transplant kobler erstatningen til den gamle forelderen eller oppdaterer rotpekeren.",
    f: ["Kjenn hovedideen. E4 krever ikke detaljert forståelse av disse to prosedyrene."]
  },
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
  "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max": {
    p: "En prioritetskø lagrer elementer med nøkler. Maximum leser største element, Extract-Max fjerner og returnerer det, Insert legger inn et element, og Increase-Key øker nøkkelen til et kjent element.",
    h: "Roten ligger i $A[1]$, aktive elementer i $A[1:A.heap-size]$. For indeks $i>1$ er forelder $\\lfloor i/2\\rfloor$. Barna ligger på $2i$ og $2i+1$ hvis indeksene er aktive. Hver forelder har minst like stor nøkkel som barna.",
    k: "Insert legger til sist og bruker Increase-Key. Etter en økning kan bare kanten til forelderen bryte ordenen, så elementet stiger. Extract-Max flytter siste aktive element til roten, krymper haugen og reparerer med Max-Heapify. Maximum leser bare roten.",
    f: ["Maximum og Extract-Max krever en ikke-tom haug. Insert krever ledig kapasitet. Increase-Key forutsetter kjent tabellindeks eller et indeksoppslag i konstant tid, og en nøkkel som er minst like stor som før."],
    s: ["Min-haugen (Build-Min-Heap, Min-Heap-Extract-Min) bruker de samme ideene med omvendt ulikhet.", "Gir rask tilgang til ekstremverdien. Søsken har ingen sorteringskrav, og søk etter en vilkårlig nøkkel kan kreve å se på hele haugen."]
  },
  "MAX-HEAPIFY": {
    p: "Gitt en tabellrepresentert haug og en aktiv indeks $i$, gjør deltreet ved $i$ om til en maks-haug med de samme elementene. Prosedyren endrer tabellen.",
    h: "Sammenlign noden med barna som finnes. Hvis et barn er større, bytt med det største og fortsett der den gamle verdien havnet.",
    k: "Etter byttet er den nye forelderen minst like stor som begge barna. Det eneste mulige bruddet er nå ved verdien som sank. Fortsett til den stopper eller når et blad.",
    f: ["Begge barnas deltrær må allerede være maks-hauger."],
    s: ["Reparerer bare én sti med konstant arbeid per nivå. I Min-Heapify bytter vi med det minste barnet ved brudd."]
  },
  "BUILD-MAX-HEAP": {
    p: "Gitt en vilkårlig tabell $A[1:n]$, omorganiser de samme elementene til en maks-haug og sett haugstørrelsen til $n$.",
    h: "Bladene står etter $\\lfloor n/2\\rfloor$. Kjør Max-Heapify fra $\\lfloor n/2\\rfloor$ ned til 1.",
    k: "Før hver runde er alle deltrær med rotindeks større enn $i$ maks-hauger. Begge barna har større indeks, så Max-Heapify kan reparere $i$. Til slutt er roten reparert.",
    s: ["Bygger i $\\Theta(n)$ nedenfra. Ved gjentatt Insert kan hver ny nøkkel stige helt til roten, totalt $\\Theta(n\\lg n)$ i verste tilfelle."]
  },
  "Disjunkte mengder: Make-Set, Find-Set og Union": {
    p: "Vedlikehold en partisjon av elementer. Find-Set(x) returnerer representanten for mengden som inneholder x. Union(x, y) slår sammen mengdene.",
    h: "Hvert element lagrer en peker p til forelderen og et heltall rank. Make-Set setter x.p = x og x.rank = 0. Find-Set følger p til roten og lar alle på stien peke direkte dit på returen. Union finner begge røttene, så Link kobler lavere rang under høyere rang. Ved lik rang økes rangen til den nye roten med én.",
    k: "To elementer er i samme mengde akkurat når de når samme rot. Stikomprimering beholder roten. Link mellom ulike røtter kobler akkurat de to trærne uten å lage en sykel.",
    f: ["Make-Set brukes på et nytt element. Kall Link på ulike røtter. Hvis røttene allerede er like, kan Union hoppes over."],
    s: ["Bruker én peker og ett rangfelt per element. Stikomprimering forkorter senere søk. Strukturen støtter sammenslåing, men har ingen operasjon for å dele en mengde."]
  },
  "Connected-Components og Same-Component": {
    p: "Gitt en urettet graf, bygg en skog som representerer komponentene. Same-Component(u, v) svarer om det finnes en sti mellom u og v.",
    h: "Start med én mengde per node. For hver kant, slå sammen endenes mengder hvis røttene er ulike. Med A–B og B–C får A, B og C samme rot, mens en isolert D beholder sin egen rot.",
    k: "Etter hver behandlet kant svarer mengdene til komponentene i grafen med kantene vi har sett: en kant mellom to komponenter slår dem sammen, mens en kant innenfor én komponent ikke endrer noe.",
    f: ["Grafen kan være usammenhengende. Same-Component bruker skogen etter at alle relevante kanter er behandlet."],
    s: ["Kan behandle kantene i vilkårlig rekkefølge og svare på nye forespørsler etter hvert som kanter legges til. Fjerning av en kant kan kreve at komponentene bygges på nytt."]
  },
  "Grafrepresentasjoner": {
    p: "Representer en graf med $V$ noder og $E$ kanter. For en node $u$ skal vi kunne teste om $u\\to v$ finnes og finne alle utgående naboer.",
    h: "En tabell med $V$ plasser peker til én naboliste per node. Hver listeoppføring lagrer mål og peker til neste oppføring. Nabomatrisen er en $V$ ganger $V$ tabell der celle $[u,v]$ lik 1 når kanten finnes. For urettede kanter lagres begge retninger, og matrisen er symmetrisk.",
    k: "Hver kant lagres ved kilden i nabolista eller i matrisecellen for riktig kilde og mål. I figuren kan $A\\to C$ dermed leses i lista til A eller i rad A, kolonne C.",
    s: ["Nabolister bruker $\\Theta(V+E)$ plass og leser bare faktiske naboer. Nabomatriser bruker $\\Theta(V^2)$ plass og gir direkte kantoppslag. Ved vekter kan listeoppføringen eller cellen også lagre vekten, med en egen verdi for manglende kant."]
  },
  "Print-Path (BFS)": {
    p: "Gitt $s$, mål $v$ og BFS-pekere fra $s$, skriv ut én korteste sti fra $s$ til $v$, eller meld at den mangler.",
    h: "Ved $v=s$ skriv startnoden. Ved NIL-forgjenger utenfor roten finnes ingen sti. Ellers følg $\\pi[v]$ rekursivt, og skriv $v$ på returen. Eksempel: følg D → C → A og skriv A → C → D.",
    k: "Hver forgjenger langs BFS-treet reduserer avstanden med 1. Rekursjonen når derfor roten og skriver nodene i riktig rekkefølge.",
    f: ["Forgjengerne må være ferdig beregnet fra samme startnode."],
    s: ["Bruker bare forgjengerstien og ingen ny traversering. Rekursjonen bruker én stakkramme per node på stien."]
  },
  "BFS (bredde-først-søk)": {
    p: "Gitt en graf og startnode $s$, finn alle nåbare noder og minste antall kanter $d[v]$ fra $s$. Sett avstanden til $\\infty$ for unåbare noder. Forgjengerne $\\pi$ gir et bredde-først-tre.",
    h: "Sett $d[s]=0$ og legg $s$ i FIFO-køen. Når $u$ tas ut, merk hver hvit nabo $v$ grå, sett $d[v]=d[u]+1$ og $\\pi[v]=u$, og legg $v$ bakerst. Etter nabolista blir $u$ svart.",
    k: "Køen behandler lag i økende avstand. Et oppdaget $v$ har en konkret sti på $d[v]$ kanter. Hadde en kortere sti eksistert, ville dens nest siste node blitt behandlet tidligere og oppdaget $v$ før.",
    f: ["Gjelder korteste vei målt i antall kanter. Merkingen ved innsetting sørger for at hver nådd node legges i kø én gang."],
    s: ["Gir korteste veier uten vekter. Med ulike kantvekter kan færrest kanter gi større sum av vekter. BFS fra én kilde gjennomsøker bare den nåbare delen. Nabolister og konstant tid per FIFO-operasjon gir lineær tid i verste fall."]
  },
  "DFS og DFS-Visit (dybde-først-søk)": {
    p: "Gitt en rettet eller urettet graf, bygg en DFS-skog og oppdagelses- og sluttider. DFS-Visit fra én hvit rot bygger ett tre over noder den kan nå gjennom hvite noder.",
    h: "DFS starter et kall for hver fortsatt hvit node. DFS-Visit setter $d[u]$ når $u$ blir grå, følger én hvit nabo om gangen og setter $f[u]$ når alle naboene er sjekket. Forelder $\\pi$ settes bare ved første oppdagelse.",
    k: "Grå noder er på den aktive kallstakken. En etterkommer åpnes og lukkes mens forfaren venter, så intervallene er nøstet. Andre kall gir disjunkte intervaller. Hvit-sti-teoremet gjelder rett før $u$ blir grå, når hele stien fra $u$ til $v$ fortsatt kan være hvit.",
    f: ["I en rettet graf: hvit nabo gir trekant, grå gir bakoverkant, og svart gir foroverkant når naboen er en etterkommer, ellers krysskant. En urettet kant klassifiseres én gang og er enten tre- eller bakoverkant."],
    s: ["Gir tidsstempler og en skog, men ingen garanti om korteste sti. Med eksplisitt stakk lagrer hver ramme noden og neste nabo. Legg en hvit nabo på toppen og sett oppdagelsestid. Når toppen har sjekket alle naboene, sett sluttid og ta den av. Fortsett fra neste nabo i rammen under."]
  },
  "Topological-Sort": {
    p: "Gitt en rettet asyklisk graf, returner alle nodene i en rekkefølge der $u$ står før $v$ for hver kant $u\\to v$.",
    h: "Kjør DFS fra alle hvite røtter. Legg noden fremst i lista når den blir svart. Ved håndregning: skriv nodene når de avsluttes, og les listen baklengs.",
    k: "Når DFS sjekker $u\\to v$, er $v$ enten hvit og blir ferdig før vi vender tilbake til $u$, eller svart og allerede ferdig. Grå ville gitt en sykel. Derfor er $f[u]>f[v]$ for hver kant.",
    f: ["Grafen må være en DAG. Den viste prosedyren forutsetter dette. En bakoverkant kan brukes til å avvise en syklisk graf."],
    s: ["DFS gir rekkefølgen uten å sortere sluttidene separat. Flere løsninger kan være riktige, avhengig av rot- og naborekkefølge."]
  },
  "Strongly-Connected-Components": {
    p: "Gitt en rettet graf, del nodene i maksimale grupper der alle par kan nå hverandre begge veier.",
    h: "Kjør DFS på $G$ og skriv nodene ved avslutning. Snu alle kanter. Start DFS på den snudde grafen med røttene i omvendt sluttidsrekkefølge. Hver gang du starter på en hvit rot, markerer det nye treet én komponent.",
    k: "For en kant fra komponent $C$ til en annen $D$ er største sluttid i $C$ større enn i $D$: oppdages $C$ først kan DFS nå og fullføre $D$, mens $D$ ellers fullføres før $C$ oppdages. Neste rot ligger derfor i en komponent uten innkanter fra ubesøkte komponenter i $G$. Etter snuing har den ingen slike utkanter, og hele dens egen komponent er fortsatt nåbar.",
    f: ["Bruk sluttidene fra første pass til rotvalg i andre pass. Hold nodene adskilt fra komponentene: en enkeltnode kan være en komponent uten en sykel."],
    s: ["To lineære DFS-pass med nabolister. Å bygge den snudde grafen krever $\\Theta(V+E)$ ekstra plass."]
  },
  "Generell graftraversering (prioritetskø)": {
    p: "Gitt $G$, en startnode $s$ og en prioritetsregel, besøk alle noder som kan nås fra $s$. Første oppdagelse kan lagre en forgjenger og gi et traverseringstre.",
    h: "Merk $s$ oppdaget og legg den i køen. Ta ut neste etter prioritetsregelen (i simuleringen den med lavest prioritetstall), undersøk naboene og merk og legg inn nye noder. Fortsett til køen er tom.",
    k: "Bare nåbare noder legges i kø. Hvis en nåbar node skulle mangle ved slutt, måtte en sti til den krysse en kant fra en behandlet node til en uoppdaget node. Den kanten ble undersøkt, så det kan ikke skje.",
    f: ["Merk ved innsetting for å unngå duplikater i denne varianten. Prioriteringsregelen avgjør rekkefølgen, og eventuelle nøkkeloppdateringer kommer i tillegg."],
    s: ["FIFO gir BFS-lag. En LIFO-kø der alle naboene legges inn samtidig gir en annen rekkefølge enn rekursiv DFS i noen grafer. For eksakt DFS, behold hver nodes neste nabo på stakken. Dijkstra og Prim legger til egne regler for å oppdatere prioriteter."]
  },
  "Generic-MST": {
    p: "Gitt en sammenhengende, urettet, vektet graf, finn et tre som dekker alle nodene og har minst mulig sum av kantvekter.",
    h: "Start med $A=\\varnothing$. Et snitt deler nodene i to. Det respekterer $A$ hvis ingen valgt kant krysser det. Velg en kant med minst vekt blant dem som krysser snittet. Fortsett til $A$ har $|V|-1$ kanter.",
    k: "Invarianten er at et MST $T$ inneholder $A$. Hvis den lette kanten $uv$ ikke er i $T$, lager den en sykel med stien fra $u$ til $v$ i $T$. Stien må krysse snittet, så den har en kant $xy$ utenfor $A$. Fjern $xy$ fra sykelen. Vi har fortsatt et spenntre som inneholder $A$ og $uv$, med vekt høyst den til $T$.",
    f: ["En trygg kant er en kant som kan legges til $A$ slik at resultatet fortsatt er del av et MST. Snittregelen gir en måte å finne en slik kant. Ved lik vekt er alle de letteste kantene over snittet trygge."],
    s: ["Gir et korrekthetsargument for både Kruskal og Prim. Den konkrete fremgangsmåten og kjøretiden avhenger av hvordan den trygge kanten velges."]
  },
  "MST-Kruskal": {
    p: "Gitt en sammenhengende, urettet, vektet graf, returner kantene i et minimalt spenntre.",
    h: "Sorter alle kantene i ikke-synkende vekt. Start med én mengde per node. For hver kant $uv$, sammenlign røttene. Er de ulike, ta kanten og slå sammen mengdene. Er de like, hopp over kanten.",
    k: "Mengdene er komponentene dannet av valgte kanter. Når $uv$ velges, respekterer snittet rundt komponenten til $u$ de valgte kantene. En lettere kant over snittet ville blitt behandlet før. Den ville blitt valgt, fordi endene ligger i ulike komponenter, og da ville den vært blant de valgte kantene og krysset snittet. Det strider mot at snittet respekterer de valgte kantene. Dermed er $uv$ lett over snittet og trygg.",
    f: ["Vekter kan være like eller negative. På en usammenhengende graf gir algoritmen en minimal spennskog."],
    s: ["Kantlisten og en disjunkt-mengde-skog holder orden på flere deltrær samtidig. Til forskjell fra Prim må kantene sorteres, med mindre de allerede er i riktig rekkefølge."]
  },
  "MST-Prim": {
    p: "Gitt en sammenhengende, urettet, vektet graf med startnode $r$, returner foreldrepekerne til et minimalt spenntre.",
    h: "Alle noder starter i køen $Q$, med nøkkel $\\infty$ og forelder NIL. Sett nøkkelen til $r$ lik 0. Ta ut minste nøkkel. Gå gjennom naboene som fortsatt er i $Q$. Hvis kanten fra den nye noden veier mindre enn naboens nøkkel, oppdater nøkkel og forelder.",
    k: "Etter hver naboskann er nøkkelen til en node utenfor treet vekten av dens letteste kant inn til treet, eller $\\infty$. Minste nøkkel gir derfor en lett kant over snittet mellom treet og resten. Snittet respekterer de valgte kantene, som alle ligger inne i treet.",
    f: ["Kantvektene trenger ikke være forskjellige eller positive. Roten har forelder NIL, så den legger ikke en kant til treet."],
    s: ["Vokser ett tre om gangen uten å sortere alle kanter. Kjøretiden avhenger av prioritetskøen. Fibonacci-haug reduserer kostnaden ved nøkkeloppdatering."]
  },
  "Dijkstra": {
    p: "Gitt en vektet graf, en kilde $s$ og ikke-negative kantvekter, finn avstandene fra $s$ og forgjengerne i et korteste-vei-tre.",
    h: "Initialiser avstandene. Ta ut minste $d$ fra køen, og kjør Relax på alle utkanter. Hvis en nøkkel synker, oppdater køen. Gjenta til køen er tom.",
    k: "Tenk at $u$ er første uttak med feil avstand. På en korteste sti til $u$ er første node utenfor den ferdige mengden $y$. Forgjengeren til $y$ er ferdig og har allerede gitt $y$ rett avstand. Fordi resten av stien har ikke-negativ vekt, er $d[y]\\le\\delta(s,u)<d[u]$. Da skulle køen tatt $y$ først.",
    s: ["Negative kanter bryter argumentet. Med $s\\to b$ på 2, $s\\to a$ på 3, $a\\to b$ på −2 og $b\\to c$ på 1 blir $b$ behandlet for tidlig. $c$ får 3, men riktig avstand er 2. En DAG kan bruke topologisk rekkefølge i stedet for kø."]
  },
  "Bellman-Ford": {
    p: "Gitt en rettet, vektet graf og kilde $s$, returner FALSE ved en nåbar negativ sykel. Ellers returner TRUE med avstander og forgjengere.",
    h: "Initialiser og relakser alle kanter i $V-1$ runder. Test deretter alle kanter for en mulig forbedring. En runde uten endringer kan brukes til tidlig stopp i en implementasjon.",
    k: "Etter runde $i$ er avstanden riktig for noder med en korteste sti på høyst $i$ kanter: forgjengeren på en slik sti var riktig før runden. Uten nåbar negativ sykel har hver nåbar node en korteste sti med høyst $V-1$ kanter, så etter $V-1$ runder er alle avstandene riktige. Hvis en kant fortsatt kan forbedres etter kontrollrunden, finnes en nåbar negativ sykel. Ellers gir ulikhetene $d(v)\\le d(u)+w(u,v)$ langs en sykel at $w(\\text{sykel})\\ge 0$.",
    f: ["Kilden $s$ må være en node i grafen. En negativ sykel oppdages bare hvis den kan nås fra $s$. Grafen trenger ikke være sammenhengende. Med kantliste er kjøretiden $\\Theta(VE)$ når $E\\ge 1$; uten kanter er den $\\Theta(V)$, fordi bare initialiseringen gjenstår. Med nabolister må hver runde også besøke alle nodene, og da blir kjøretiden $O(V^2+VE)$."],
    s: ["Tåler negative vekter og oppdager nåbare negative sykler. Den oppgitte prosedyren bruker flere gjennomganger og returnerer et boolsk svar ved sykel, uten å klassifisere alle berørte noder."]
  },
  "DAG-Shortest-Paths": {
    p: "Gitt en rettet asyklisk graf med vekter og kilde $s$, finn alle avstander fra $s$ og forgjengerne. Unåbare noder har $d=\\infty$.",
    h: "Sorter topologisk. Initialiser og skann nodene i sortert rekkefølge. Relakser utkantene til noden du står ved. Eksempel: $s\\to a$ med 3 og $a\\to b$ med −2 gir $d[a]=3$, så $d[b]=1$.",
    k: "Når en node behandles, er alle inn-naboene allerede behandlet. Siste kant på en korteste sti er derfor relaksert fra et riktig estimat. Dette er bottom-up DP: behold minimum fra innkantene, med $d[s]=0$ og $\\infty$ der ingen vei finnes.",
    s: ["Én gjennomgang etter topologisk sortering, også med negative vekter. Krever en DAG."]
  },
  "Initialize-Single-Source": {
    p: "Gitt en graf og en kilde $s$ i grafen, klargjør avstand og forgjenger for hver node.",
    h: "Sett alle $d$ til $\\infty$ og alle $\\pi$ til NIL. Sett deretter $d[s]=0$. Med kilde A og noder A, B og C blir $d=(0,\\infty,\\infty)$.",
    k: "Den tomme stien til $s$ har vekt 0. For alle andre noder kjenner vi foreløpig ingen sti. Ingen forgjenger er valgt ennå.",
    s: ["Samme starttilstand for alle tre algoritmene. Avstandene til andre noder beregnes ved Relax."]
  },
  "RELAX": {
    p: "Gitt en kant $u\\to v$, vekt og estimater fra samme kilde, oppdater $d[v]$ og forgjengeren dersom veien via $u$ er kortere.",
    h: "Hvis $d[u]=3$, kanten veier 2 og $d[v]=8$, sett $d[v]=5$ og $\\pi[v]=u$. Ved lik eller høyere kandidat beholdes begge feltene. En unåbar avsender med $d[u]=\\infty$ gir ingen forbedring.",
    k: "Trekantulikheten sier $\\delta(s,v)\\le\\delta(s,u)+w(u,v)$. Estimatene er øvre grenser fordi hver endelig verdi kommer fra en faktisk rute. En unåbar node forblir på $\\infty$. Konvergens: på siste kant av en korteste sti gir riktig $d[u]$ riktig $d[v]$. Derfor virker stirelaksering langs korteste sti i rekkefølge, også med andre kall mellom. Når alle estimatene er riktige og ingen negativ sykel nås, danner forgjengerne et korteste-vei-tre på nåbare noder.",
    s: ["Konstant arbeid for én kant. Rekkefølgen til Relax-kallene avgjør når hele løsningen er ferdig."]
  },
  "PRINT-PATH (sti fra π)": {
    p: "Gitt en kilde $s$, et mål $v$ og en ferdig forgjengerstruktur fra $s$, skriv ut én korteste sti eller meld at den mangler.",
    h: "Følg forgjengerne til roten og skriv ut nodene på returen, slik at kilden kommer først. NIL ved et mål ulikt $s$ betyr at det ikke finnes en sti.",
    k: "I korteste-vei-treet går hver peker ett steg nærmere roten. Returen fra rekursjonen skriver ut nodene i motsatt rekkefølge av oppslagene.",
    s: ["Bruker bare én sti, men forutsetter en gyldig forgjengerstruktur. Rekursjonen bruker plass proporsjonalt med antallet noder på stien."]
  },
  "Floyd-Warshall": {
    p: "Gitt en rettet, vektet graf med $n=|V|$ noder, finn korteste avstand for hvert ordnet par. Rad $i$ er kilden og kolonne $j$ målet. $\\infty$ betyr at målet ikke kan nås.",
    h: "Start med vektmatrisen: 0 på diagonalen, kantvekt der det er kant, og $\\infty$ ellers. For hvert $k$, sammenlign $D[i,j]$ med $D[i,k]+D[k,j]$. Hvis gammel verdi er 8 og delveiene veier 3 og 2, skriv inn 5. Ved forbedring kopieres $\\pi_{kj}$ til $\\pi_{ij}$: det siste steget inn i $j$ kommer fra delstien som starter i $k$.",
    k: "Etter runde $k$ er $D[i,j]$ korteste avstand med mellomnoder blant $1,\\ldots,k$. Ved $k=0$ kan vi bare bruke direkte kanter eller den tomme stien. Uten negative sykler kan vi velge en korteste sti som bruker $k$ høyst én gang. Uten $k$ beholdes det gamle delproblemet. Via $k$ deles stien i to korteste delstier med mellomnoder fra forrige runde. Minimum av de to valgene gir invarianten og etter siste runde er alle mellomnoder tillatt.",
    f: ["Negative kanter er tillatt. For gyldige avstander og forgjengere for alle par må grafen være uten negative sykler. En negativ diagonalverdi avslører en slik sykel."],
    s: ["Én avstandsmatrise holder fordi $D[k,k]=0$ og dermed endres verken rad eller kolonne $k$ i runden. Metoden er gunstig for tette grafer og gjør kubisk arbeid også når det er få kanter."]
  },
  "PRINT-ALL-PAIRS-SHORTEST-PATH": {
    p: "Gitt en ferdig forgjengermatrise og et ordnet par $(i,j)$, skriv ut en korteste sti fra $i$ til $j$ eller meld at den ikke finnes.",
    h: "Hold rad $i$ fast. Er $i=j$, skriv ut $i$. Er $\\pi_{ij}$ NIL ellers, finnes ingen sti. Ellers kall prosedyren på $(i,\\pi_{ij})$ og skriv ut $j$ på returen. Eksempel: $\\pi_{AD}=C$, $\\pi_{AC}=B$ og $\\pi_{AB}=A$ gir utskriften A, B, C, D.",
    k: "Hvert kall forkorter den valgte stien med én kant. Når kilden er skrevet ut, legger hvert returnerende kall til neste node, slik at utskriften går forfra.",
    f: ["Matrisen må beskrive gyldige korteste-vei-trær, for eksempel fra Floyd-Warshall uten negative sykler. Et endelig tall i avstandsmatrisen alene angir ingen forgjenger."],
    s: ["Skriver bare ut stien for det valgte paret. Oppslag i matrisen er konstante, mens rekursjonen bruker én ramme per utskrevet node."]
  },
  "Transitive-Closure": {
    p: "Gitt en rettet graf, returner en boolsk matrise der $T[i,j]=1$ akkurat når $j$ kan nås fra $i$. Den tomme stien gir alltid 1 på diagonalen.",
    h: "Sett diagonalen og cellene for direkte kanter til 1, resten til 0. Prøv mellomnode $k$ for hvert par. Hvis $T[i,k]=T[k,j]=1$, sett $T[i,j]=1$. En eksisterende ener beholdes.",
    k: "Etter runde $k$ viser matrisen stier med mellomnoder blant $1,\\ldots,k$. En sti kan finnes allerede, eller gå via $k$ og bestå av to stier som fantes i forrige runde. Derfor virker $t_{ij}\\vee(t_{ik}\\wedge t_{kj})$. En rute som gjentar noder kan forkortes til en sti, så det holder å vurdere ett besøk i $k$.",
    s: ["Bruker direkte oppslag i en boolsk matrise. Kantvekter og negative sykler påvirker ikke nåbarheten. Resultatet gir ingen avstander eller forgjengere."]
  },
  "Ford-Fulkerson-Method og Ford-Fulkerson": {
    p: "Gitt et rettet nett med kilde $s$, sluk $t$ og ikke-negative kapasiteter, finn en flyt med størst mulig netto utstrøm fra $s$. Hver kant må holde seg innenfor kapasiteten. Ved andre noder enn $s,t$ skal innflyt være lik utflyt.",
    h: "Start med nullflyt. Finn en $s$–$t$-sti i restnettet. Ta minste restkapasitet langs stien som flaskehals. Legg den til på framoverkanter og trekk den fra på bakoverkanter. Gjenta fra det nye restnettet.",
    k: "Flaskehalsen sikrer kapasitetsgrensene, og hver indre node på stien får samme netto endring inn og ut. Når ingen sti gjenstår, er nåbare noder fra $s$ den ene siden av et snitt der nettoflyt er lik kapasiteten. Det beviser optimalitet.",
    f: ["Ved antiparallelle kanter kan den ene deles med en hjelpenode og samme kapasitet på begge delkantene. Flere kilder og sluk kan kobles til én superkilde og ett supersluk."],
    s: ["Med heltallskapasiteter forblir alle flyter heltall og hver runde øker verdien med minst 1. Rasjonale kapasiteter kan skaleres til heltall. Vilkårlig stivalg kan gi mange runder, og med irrasjonale kapasiteter kan metoden fortsette uten å stoppe."]
  },
  "Edmonds-Karp": {
    p: "Finn maksimal flyt i et rettet nett med ikke-negative kapasiteter, kilde $s$ og sluk $t$.",
    h: "Bygg restnettet. Bruk BFS fra $s$ og følg forgjengerne fra $t$ for å finne en sti med færrest kanter. Oppdater flyten med flaskehalsen som i Ford-Fulkerson, og søk på nytt.",
    k: "Når BFS ikke finner en sti, beviser snittet rundt de nåbare nodene at flyten er maksimal. BFS-avstandene fra $s$ kan ikke synke etter en økning: nye restkanter er reverser av kanter på en korteste sti og går ett lag bakover. Før en mettet kant kan bli flaskehals igjen, må den motsatte retningen brukes. Da har avstanden til kantens start økt med minst 2.",
    s: ["Stivalget gir en polynomisk grense uavhengig av kapasitetsverdiene, også uten heltall. BFS kan gjøre mer arbeid per runde enn å ta første sti man finner."]
  },
  "Restnett og forøkende sti": {
    p: "Gitt et flytnett og en gyldig flyt, finn restkantene med positiv kapasitet. En forøkende sti går fra $s$ til $t$ langs slike kanter.",
    h: "For $u\\to v$ med kapasitet 5 og flyt 3 kan du øke flyten med opptil 2 via $u\\to v$, eller redusere flyten med opptil 3 via $v\\to u$. Restkanter med kapasitet 0 utelates. Minste restkapasitet langs stien bestemmer økningen.",
    k: "På en framoverkant setter $c-f$ grensen før kapasiteten overskrides. På en bakoverkant setter $f$ grensen før flyten blir negativ. Å bruke bakoverkanten er å trekke fra tidligere flyt på den opprinnelige kanten.",
    s: ["Med nabolister lagrer hver opprinnelig kant opptil to restoppføringer med mål, restkapasitet og referanse til kanten som oppdateres. Det gjør søk og oppdatering mulig uten å skanne en matrise."]
  },
  "Minimalt snitt (maks-flyt/min-snitt)": {
    p: "Del nodene i $S,T$ med $s\\in S$ og $t\\in T$, slik at summen av kapasitetene fra $S$ til $T$ er minst mulig.",
    h: "Etter at maks-flyt er funnet, kjør BFS fra $s$ i restnettet. Legg nåbare noder i $S$ og resten i $T$. Summer kapasitetene på opprinnelige kanter fra $S$ til $T$.",
    k: "Når vi summerer nettoflyt ut av $S$, kanselleres interne bidrag og flytbevaring gir $|f|$. Dermed er $|f|\\le c(S,T)$ for alle snitt. For det nåbare $S$ er hver kant ut mettet og hver kant inn uten flyt, ellers ville en positiv restkant krysset fra $S$ til $T$. Her oppnås likhet.",
    f: ["Bruk restnettet etter maksimal flyt. Før det kan $t$ fortsatt ligge blant de nåbare nodene."]
  },
  "Bipartitt matching med maks-flyt": {
    p: "Gitt en bipartitt graf, finn en matching med flest mulig kanter. Hver node kan brukes høyst én gang.",
    h: "Rett kantene fra venstre til høyre. Legg til kanter fra $s$ til venstresiden og fra høyresiden til $t$. Gi alle kantene kapasitet 1. Finn heltallig maks-flyt og velg kantene mellom sidene som har flyt 1.",
    k: "En matching på $k$ kanter sender én enhet langs hver av $k$ stier fra $s$ til $t$. Omvendt gir en heltallig flyt på $k$ akkurat $k$ par: enhetskapasitetene ved $s,t$ og flytbevaring hindrer at en node brukes to ganger. Derfor svarer en maksimal flytverdi til størst mulig matching.",
    s: ["Reduksjonen lar en generell flytalgoritme omgjøre tidligere par via bakoverkanter. Heltallsteoremet sikrer at Ford-Fulkerson gir flyt 0 eller 1, slik at parene kan leses ut direkte."]
  },
  "Stavkapping, rekursiv (CUT-ROD)": {
    p: "Gitt heltallslengden $n$ og pris $p[i]$ for hver lengde $1$ til $n$, finn maksimal salgsverdi for biter som til sammen har lengde $n$.",
    h: "En tom stav gir 0. Prøv hver første bit $i$, også hele staven. Legg sammen $p[i]$ og resultatet for resten $n-i$.",
    k: "Enhver oppdeling har en første bit. Når den er valgt, må resten være optimalt delt: ellers kunne vi byttet resten mot en mer lønnsom oppdeling. Maksimum over alle første biter finner derfor optimal verdi.",
    f: ["Prisene er faste og summeres uten kuttekostnad."],
    s: ["Beregner samme lengde flere ganger. Lengde 2 nås for eksempel fra 4 både direkte og via 3. Memoisering deler svarene."]
  },
  "Stavkapping med memoisering (CUT-ROD′)": {
    p: "Gitt prisene $p[1:n]$ og en stav på $n$, returner den største samlede prisen for en full oppdeling av staven.",
    h: "Bruk samme rekurrens som CUT-ROD. Slå opp lengden før løkka. Beregn og lagre maksimum ved bom. Lengde 0 returnerer 0.",
    k: "Alle rekursive kall har mindre lengde. Et svar lagres først etter at alle første biter er vurdert, så et oppslag gir samme optimale verdi som rekursjonen.",
    f: ["Bruk en tom cache for hver pristabell. Nøkkelen er gjenværende lengde, og en tabell gir konstant oppslagstid."],
    s: ["Beregner bare delinstanser som nås. I stavkapping nås alle lengder. Bruker $O(n)$ til lagring og rekursjonsstakk."]
  },
  "Stavkapping (Rod-Cutting)": {
    p: "Gitt $n$ og priser $p[1:n]$, returner størst mulig verdi $r[n]$ for biter med samlet lengde $n$.",
    h: "Start med $r[0]=0$. For lengde $j$ prøver den indre løkka første bit $i=1,\\ldots,j$ og maksimerer $p[i]+r[j-i]$. Eksempel: når $r[2]=5$, gir første bit 2 ved lengde 4 verdien $5+5=10$.",
    k: "En optimal oppdeling med første bit $i$ må ha en optimal rest. Når løkka kommer til $j$, er alle $r[j-i]$ allerede optimale. Etter maksimum er også $r[j]$ optimal.",
    f: ["Heltallslengder og additive priser uten kuttekostnad."],
    s: ["Bruker $\\Theta(n)$ tabellplass uten rekursjonsstakk. For å hente bitene lagrer den utvidede varianten også en første bit $s[j]$ som oppnår maksimum."]
  },
  "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)": {
    p: "Gitt priser og lengde $n$, skriv ut én optimal oppdeling. Utskriftsløkken bruker $s$ fra Extended-Bottom-Up-Cut-Rod.",
    h: "I den utvidede varianten lagres $i$ i $s[j]$ når $p[i]+r[j-i]$ forbedrer maksimum. Start på $j=n$, skriv $s[j]$ og gå til $j-s[j]$. I eksemplet er stien $4\\to2\\to0$, altså bitene 2 og 2.",
    k: "$s[j]$ velger en bit som oppnår $r[j]=p[s[j]]+r[j-s[j]]$. Hvert steg bevarer optimal verdi for resten, og lengden går ned til 0.",
    f: ["Tabellen $s$ må være beregnet for de samme prisene. Ved lik verdi holder det å lagre ett optimalt valg."],
    s: ["Den ferdige beslutningstabellen lar oss hente ut bitene uten å prøve alle kuttene på nytt."]
  },
  "LCS-Length (lengste felles delsekvens)": {
    p: "Gitt sekvenser $X[1:m]$ og $Y[1:n]$, finn lengden av deres lengste felles delsekvens. Tabellen $c$ lagrer lengdene og $b$ valgene for utskrift.",
    h: "$c[i,j]$ gjelder de to prefiksene. Sett rad og kolonne 0 til 0. Ved like slutt-tegn bruk $c[i-1,j-1]+1$. Ellers ta maksimum av cellen over og til venstre. Fyll radvis slik at alle tre naboene er klare.",
    k: "Med lik slutt kan en optimal løsning ende med det felles tegnet. Resten må da være optimal for de to kortere prefiksene. Med ulik slutt må minst ett slutt-tegn utelates, så vi prøver begge mulige restproblemer.",
    f: ["Tegn skal stå i samme rekkefølge i begge sekvenser. Mellomrom mellom valgte posisjoner er tillatt."],
    s: ["Eksempel: for abc og acb gir $c[3,3]=\\max(2,2)=2$. Begge piler er gyldige ved lik verdi. Beslutningstabellen gir én løsning og bruker $\\Theta(mn)$ plass for ikke-tomme sekvenser."]
  },
  "PRINT-LCS": {
    p: "Gitt $X$, en ferdig piltabell $b$ og prefikslengdene $i,j$, skriv ut én LCS for prefiksene i opprinnelig rekkefølge.",
    h: "Start ved $b[m,n]$ for hele problemet. Opp eller venstre forkorter ett prefiks. Diagonal forkorter begge og skriver tegnet etter det rekursive kallet. Stopp ved rad eller kolonne 0.",
    k: "Opp og venstre bevarer den optimale lengden. Diagonal lagrer et felles slutt-tegn, og utskrift etter rekursjonen setter det etter de tidligere tegnene.",
    f: ["Pilene må være beregnet for de samme sekvensene, med et optimalt valg i hver celle."],
    s: ["Henter én optimal sekvens fra tabellen uten å fylle den på nytt. Ulike valg ved lik verdi kan gi ulike optimale sekvenser."]
  },
  "0-1 ryggsekk (Knapsack′)": {
    p: "Gitt $n$ gjenstander med positive heltallsvekter og verdier, og positiv heltallskapasitet $W$, finn maksimal verdi for en delmengde med totalvekt høyst $W$. Knapsack′ returnerer verdien $K[n,W]$.",
    h: "$K[i,j]$ er beste verdi med de $i$ første og kapasitet $j$. Rad 0 er null. Uten gjenstand $i$ bruker du $K[i-1,j]$. Hvis den får plass, prøv også $v_i+K[i-1,j-w_i]$. Fyll radvis og behold maksimum.",
    k: "Enhver løsning tar med gjenstand $i$ eller utelater den. I begge tilfeller må resten være optimal for gjenværende kapasitet. Begge oppslag bruker forrige rad, så en gjenstand kan bare brukes én gang.",
    s: ["I eksemplet gir $K[2,5]=\\max(3,4+3)=7$; gjenstandene 1 og 2 får plass sammen.", "Bruker $\\Theta(nW)$ tabellplass for å gjøre alle delinstanser tilgjengelige. Tiden er pseudopolynomisk fordi $W$ kan være eksponentiell i sin bitlengde."]
  },
  "Knapsack(n, W), rekursiv": {
    p: "Gitt positive heltallsvekter og verdier og kapasitet $W$, returner maksimal verdi for de $i$ første gjenstandene innenfor kapasiteten.",
    h: "Uten gjenstander er verdien 0. Prøv å utelate den siste. Hvis den får plass, prøv også å ta den med, trekk vekten fra kapasiteten og legg verdien til svaret for resten.",
    k: "Ta med og utelat dekker alle lovlige valg. Begge rekursive kall fjerner den siste gjenstanden fra videre vurdering, og en bedre rest ville gitt en bedre total.",
    s: ["Når flere valg når samme par $(i,j)$ kan svaret lagres. Memoisering beregner bare nådde par. Knapsack′ fyller hele tabellen."]
  },
  "Hent ut gjenstandene (HENT-UT)": {
    p: "Gitt en ferdig optimal verditabell $K$, vektene og kapasiteten, finn en delmengde som oppnår $K[n,W]$.",
    h: "Start ved $(n,W)$. Ved lik verdi som i cellen over kan gjenstanden utelates. Ellers ta den, trekk vekten fra kapasiteten og gå til forrige rad. I figuren går vi $(3,5)\\to(2,5)\\to(1,2)\\to(0,0)$.",
    k: "Ved lik verdi finnes en optimal løsning uten gjenstanden. Ved ulik verdi er med-valget bedre, og resten har verdien i den gjenværende kapasiteten på forrige rad.",
    f: ["Tabellen må være fylt for de samme gjenstandene og kapasiteten."],
    s: ["Bruker den ferdige verditabellen direkte. Ved likhet velger den én optimal delmengde ved å utelate gjenstanden."]
  },
  "Aktivitetsutvelgelse": {
    p: "Gitt $n$ intervaller $[s_i,f_i)$, velg en delmengde med flest mulig aktiviteter uten overlapp. En aktivitet kan starte idet den forrige slutter.",
    h: "Start med tidligste slutt. Skann de øvrige i stigende sluttid. Ta en aktivitet når $s_i$ er minst sluttiden til den sist valgte.",
    k: "Bytt første aktivitet i en optimal plan med den som slutter tidligst. De andre kan fortsatt starte som før, og antallet er uendret. Resten må være optimal blant intervallene som starter etter valget, ellers kunne vi byttet ut resten med en større plan.",
    f: ["Bruk $s_i<f_i$, sorter etter sluttid, og håndter tom liste separat før den iterative pseudokoden velger aktivitet 1."],
    s: ["En lineær skanning etter sortering. Regelen maksimerer antall, og kan feile hvis aktivitetene har ulik verdi."]
  },
  "Rec-Act-Sel": {
    p: "Gitt aktivitetsintervaller sortert etter sluttid, returner flest mulig kompatible aktiviteter som kan følge etter $a_k$.",
    h: "Start ved $k+1$. Hopp over aktiviteter med $s_m<f_k$. Ta den første som får plass og kall rekursivt med $k=m$. Uten en kandidat returneres tom mengde. For hele problemet start med en fiktiv aktivitet som slutter før alle starter. I forelesningseksemplet velges $a_1$, så $a_4$ som starter etter $f_1=4$, og deretter $a_8$ og $a_{11}$.",
    k: "Tidligste lovlige slutt kan erstatte første aktivitet i en optimal restplan. Ingen av de senere aktivitetene mister plassen. En bedre løsning for den nye resten ville også forbedret hele planen.",
    f: ["Bruk $s_i<f_i$ og append eller konstanttids innsetting i resultatet."],
    s: ["Samme valg som den iterative varianten. Rekursjonen kan bruke lineær stakkplass."]
  },
  "Fraksjonell ryggsekk (kontinuerlig)": {
    p: "Gitt kapasitet $W$ og gjenstander med verdi $v_i$ og vekt $w_i$, velg en andel $x_i$ mellom 0 og 1 av hver. Maksimer $\\sum_i x_i v_i$ med $\\sum_i x_i w_i\\le W$.",
    h: "Sorter etter synkende $v_i/w_i$. Ta så mye som får plass av hver, og stopp når sekken er full eller alle er brukt.",
    k: "Målet for første gjenstand er $\\min(w_i,W)$ kilo. En optimal løsning kan fylle eventuell ledig plass med mer av den. Mangler det fortsatt noe, bytt like mye vekt fra senere gjenstander. Verdien går ikke ned. Når valget er fast, må gjenværende kapasitet brukes optimalt.",
    f: ["Positive vekter, ikke-negative verdier og kapasitet. Deling bevarer verdi per kilo."],
    s: ["En skanning etter sortering. Med hele gjenstander kan regelen velge vekt 10 og 20 (verdi 160) ved kapasitet 50, selv om vekt 20 og 30 gir 220. Verdiene er henholdsvis 60, 100 og 120. 0-1-varianten kan bruke dynamisk programmering for heltallsvekter."]
  },
  "Huffman-koding": {
    p: "Gitt et ikke-tomt alfabet med symbolfrekvenser, bygg et binært prefikskodetre som minimerer $\\sum_c f(c)d(c)$. Hvert blad er ett symbol, og $d(c)$ er bladets dybde.",
    h: "Legg ett blad per symbol i en min-haug. Ta ut to trær med lavest frekvens, koble dem som barn av en ny node, og sett den tilbake med summen av frekvensene. Gjenta til én rot gjenstår. Les koder fra rot til blad med venstre 0 og høyre 1.",
    k: "Et optimalt tre kan være fullt: en node med bare ett barn kan trekkes sammen. Et dypeste blad har da et søsken på samme dybde. Bytt inn de to sjeldneste på disse plassene. Hvert bytte gir den sjeldnere større dybde og øker ikke kostnaden. Slå sammen paret til ett symbol. Å utvide paret igjen legger alltid til summen av frekvensene, så et billigere tre for resten ville gitt et billigere helt tre.",
    f: ["Bruk ikke-negative frekvenser. Ved lik vekt kan flere trær være optimale. For ett symbol gir treet tomt kodeord, så antallet symboler i meldingen må være kjent separat."],
    s: ["Siden symboler bare ligger i blader, er ingen kode prefiks til en annen. Optimaliteten gjelder binære prefikskoder for de gitte frekvensene."]
  },
  "Decode-PFC": {
    p: "Gitt et binært prefikskodetre og en gyldig sekvens av kodeord som biter, skriv ut symbolene i samme rekkefølge.",
    h: "Les én bit. Følg venstre peker ved 0, høyre ved 1. Skriv symbolet når du når et blad, og gå tilbake til roten.",
    k: "Siden kodeordene er bladstier, kan et kodeord aldri være starten på et annet. Hvert nådd blad avslutter derfor nøyaktig ett kodeord.",
    f: ["Bitstrengen må være gyldig og bruke samme tre som ved koding. Med tomt kodeord for et alfabet med ett symbol brukes den separat lagrede meldingslengden."],
    s: ["Kan dekode fortløpende med én nodepeker. Treet må være tilgjengelig for dekoderen."]
  },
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
