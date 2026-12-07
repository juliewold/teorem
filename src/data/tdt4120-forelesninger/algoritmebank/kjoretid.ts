// Kjøretider for Algoritmebanken. Kildene er CLRS 4. utgave, forelesningslysarkene 2026 og pensumheftet 2026.
// Der kildene ikke oppgir en grense, er den utledet fra pseudokoden som vises for oppføringen.
//
// Terminologi og notasjon som i undervisningen:
//   Beste / Gjennomsnittlig / Verste  – tre tilfeller for deterministiske algoritmer (forelesning 1, 3, 4, 5).
//   Gjennomsnittlig                   – snitt over tilfeldig input (forelesning 1).
//   Forventet                         – snitt over algoritmens egne tilfeldige valg, eller hashing med uniform hashing.
//   Amortisert                        – snitt over en følge av operasjoner (forelesning 2a, 9).
//   Alle tilfeller                    – samme kjøretid i alle tilfeller.
//   Θ brukes der kildene bruker Θ, for eksempel Bellman-Ford med Θ(VE). O brukes der kildene bruker O,
//   for eksempel heap-operasjoner og union-find. Ω brukes der lysarkene bare gir en nedre grense.
//
// Rader: [tilfelle, kjøretid, hvorfor]. Fargen settes etter tilfellet, se FARGE nedenfor.
// Problemer uten kjent polynomisk algoritme får ingen kunstig kjøretid: der står «Ingen kjent polynomisk».

const RANG: Record<string, number> = { "Beste": 1, "Alle tilfeller": 2, "Forventet": 3, "Gjennomsnittlig": 3, "Amortisert": 4, "Verste": 5 };
const FARGE: Record<string, string> = { "Beste": "green", "Alle tilfeller": "blue", "Forventet": "teal", "Gjennomsnittlig": "purple", "Amortisert": "orange", "Verste": "red" };

const KT: Record<string, string[][]> = {
  "Insertion-Sort": [
    ["Beste", "$\\Theta(n)$", "allerede sortert: hvert kort gir én while-test, som er usann med én gang, og ingen flytt"],
    ["Gjennomsnittlig", "$\\Theta(n^2)$", "uniform permutasjon av ulike nøkler: halvparten av parene står i feil rekkefølge, så i snitt $\\frac{n(n-1)}{4}$ flytt"],
    ["Verste", "$\\Theta(n^2)$", "omvendt sortert: kort nr. $i$ flyttes forbi $i - 1$ kort, og $1 + 2 + \\cdots + (n - 1) = \\frac{n(n-1)}{2}$ flytt"]],
  "Merge-Sort": [
    ["Alle tilfeller", "$\\Theta(n \\lg n)$", "$\\lg n$ nivåer i rekursjonstreet, og hvert nivå koster $\\Theta(n)$"]],
  "Quicksort": [
    ["Beste", "$\\Theta(n \\lg n)$", "pivoten deler tabellen omtrent likt, så det er $\\lg n$ nivåer"],
    ["Gjennomsnittlig", "$\\Theta(n \\lg n)$", "over uniforme permutasjoner av ulike nøkler er forventet antall sammenligninger $\\sum_{k=1}^{n-1} \\frac{2(n - k)}{k + 1} = \\Theta(n \\lg n)$, samme utregning som Randomized-Quicksort"],
    ["Verste", "$\\Theta(n^2)$", "sortert input eller bare like nøkler, med siste element som pivot: $n$ nivåer"]],
  "Randomized-Quicksort": [
    ["Forventet", "$\\Theta(n \\lg n)$", "for en vilkårlig tabell med ulike nøkler og uniformt tilfeldig pivot. To elementer sammenlignes høyst én gang. Med $k$ som avstand mellom rangene er forventet antall sammenligninger $\\sum_{k=1}^{n-1} \\frac{2(n - k)}{k + 1} = \\Theta(n \\lg n)$"],
    ["Verste", "$\\Theta(n^2)$", "Med bare like nøkler blir hver deling skjev uansett pivotvalg. Med ulike nøkler kan pivoten tilfeldigvis bli et ytterpunkt i hvert kall."]],
  "Heapsort": [
    ["Beste (ulike nøkler)", "$\\Theta(n \\lg n)$", "CLRS (oppgave 6.4-5): med ulike nøkler er også beste tilfelle $\\Omega(n\\lg n)$. Utvinningsfasen gir fortsatt $n-1$ reparasjoner som hver kan gå flere nivåer ned. Bygging tar $\\Theta(n)$."],
    ["Beste (alle nøkler like)", "$\\Theta(n)$", "Beste tilfelle på lysarket (forelesning 5) er $\\Theta(n)$, og det forutsetter like nøkler. Bygging gjør ingen bytter, og hver Max-Heapify stopper med én sammenligning, siden $A[l] > A[i]$ er falsk."],
    ["Gjennomsnittlig", "$\\Theta(n \\lg n)$", "Øvre grense fra verste tilfelle, og nedre grense $\\Omega(n\\lg n)$ fra sammenligningsargumentet, også i snitt."],
    ["Verste", "$\\Theta(n \\lg n)$", "Bygging tar $\\Theta(n)$, og $n-1$ reparasjoner tar høyst $O(\\lg n)$ hver."],
  ],
  "Counting-Sort": [
    ["Alle tilfeller", "$\\Theta(n + k)$", "Nullstilling og summering går over $k+1$ tellere. Telling og plassering går hver over $n$ elementer."],
  ],
  "Radix-Sort": [
    ["Alle tilfeller", "$\\Theta(d(n + k))$", "$d$ pass med Counting-Sort, hvert med kostnad $\\Theta(n+k)$. Lineær for konstant $d$ og $k=O(n)$."],
  ],
  "Bucket-Sort": [
    ["Beste", "$\\Theta(n)$", "Én verdi per bøtte gir trivielle sorteringer. Fordeling og samling tar lineær tid."],
    ["Gjennomsnittlig", "$\\Theta(n)$", "For uavhengige, uniformt fordelte verdier i $[0,1)$: Bøtte $i$ med $b_i$ tall koster $O(1+b_i^2)$ å sortere. Hvert av de $\\binom n2$ parene deler bøtte med sannsynlighet $1/n$, så $E[\\sum_i b_i^2]=n+2\\binom n2/n=2n-1$. Fordeling og samling tar $\\Theta(n)$."],
    ["Verste", "$\\Theta(n^2)$", "Alle tall kan havne i samme bøtte i omvendt rekkefølge. Insertion-Sort der bruker $\\Theta(n^2)$."],
  ],
  "Binærsøk (Bisect)": [
    ["Beste", "$\\Theta(1)$", "tallet står midt i tabellen"],
    ["Gjennomsnittlig", "$\\Theta(\\lg n)$", "Med ulike nøkler og en uniformt valgt lagret nøkkel ligger de fleste mulige treff på dybde $\\Theta(\\lg n)$ i søketreet."],
    ["Verste", "$\\Theta(\\lg n)$", "Søkeintervallet halveres i hvert steg. Et treff på dypeste nivå krever logaritmisk mange steg."]],
  "Randomized-Select": [
    ["Beste", "$\\Theta(n)$", "Pivoten kan treffe rangen direkte etter én partisjonering."],
    ["Forventet", "$\\Theta(n)$", "Med ulike nøkler og uniformt pivotvalg er sannsynligheten minst $1/2$ for at høyst $3/4$ av området gjenstår. Det tar i snitt høyst to forsøk per slik reduksjon. Lineært arbeid per deltabell gir en geometrisk sum $O(n)$, og første partisjonering tar $\\Theta(n)$."],
    ["Verste", "$\\Theta(n^2)$", "Pivoten er alltid det minste elementet, og vi søker etter det største. Da forkastes bare pivoten i hver runde, og partisjoneringene over størrelsene $n,n-1,\\ldots,2$ gir kvadratisk tid."],
  ],
  "Select": [
    ["Verste", "$\\Theta(n)$", "Med ulike nøkler garanterer medianen av medianene at en fast andel kan forkastes. Bruk opprinnelig indeks til å skille like nøkler ved behov. De $k$ minste kan dermed finnes i $O(n)$ tid."],
  ],
  "Rotfestede trær": [
    ["Forelder / første barn / neste søsken", "$\\Theta(1)$", "Les ett felt i noden når representasjonen har den aktuelle pekeren."],
    ["Besøk alle barna", "$\\Theta(d+1)$", "Følg neste søsken for hvert av de $d$ barna, og stopp ved NIL."],
  ],
  "Tree-Search (iterativ og rekursiv)": [
    ["Beste", "$\\Theta(1)$", "Nøkkelen står i roten."],
    ["Verste", "$O(h)$", "Én sti på høyst $h+1$ noder. Dette kan bli $\\Theta(n)$ i et skjevt tre. Ved uniformt tilfeldig innsettingsrekkefølge av ulike nøkler er forventet høyde $\\Theta(\\lg n)$, som gir en forventet øvre grense for søk."],
  ],
  "Tree-Minimum, Tree-Maximum, Tree-Successor og Tree-Predecessor": [
    ["Verste", "$O(h)$", "Følger én sti ned eller opp. I et skjevt tre kan en slik sti inneholde alle $n$ noder."],
  ],
  "INORDER-TREE-WALK": [
    ["Alle tilfeller", "$\\Theta(n)$", "hver node besøkes én gang, og hvert tomt barn gir ett NIL-kall"]],
  "Tree-Insert": [
    ["Verste", "$O(h)$", "Søker etter NIL langs én sti, og oppdaterer et fast antall pekere. Sortert innsetting av ulike nøkler kan gi $\\Theta(n)$ for neste innsetting."],
  ],
  "Tree-Delete og Transplant": [
    ["Tree-Delete", "$O(h)$", "Kan måtte finne etterfølgeren langs en sti."],
    ["Transplant", "$\\Theta(1)$", "Kobler om et fast antall pekere."],
  ],
  "Stakk: PUSH og POP": [
    ["Alle tilfeller", "$\\Theta(1)$", "ingen løkke, fast antall steg"]],
  "Kø: ENQUEUE og DEQUEUE": [
    ["Alle tilfeller", "$\\Theta(1)$", "ingen løkke, fast antall steg"]],
  "Lenket liste: LIST-PREPEND og LIST-INSERT": [
    ["Alle tilfeller", "$\\Theta(1)$", "endrer et fast antall pekere"]],
  "Lenket liste: LIST-SEARCH og LIST-DELETE": [
    ["LIST-SEARCH, verste", "$\\Theta(n)$", "Et treff bakerst eller et mislykket søk krever at alle $n$ noder sjekkes."],
    ["LIST-DELETE, dobbel", "$\\Theta(1)$", "har pekeren $x$ og $x.prev$"],
    ["LIST-DELETE, enkel, verste", "$\\Theta(n)$", "Må finne forgjengeren fra listens start hvis bare noden som skal slettes er gitt."]],
  "Hashtabell med kjeding: CHAINED-HASH-INSERT": [
    ["Insert", "$\\Theta(1)$", "Hash i konstant tid og sett noden først uten duplikatsjekk."],
    ["Søk, forventet", "$\\Theta(1+\\alpha)$", "Med uniform hashing, også over uniformt valgte lagrede nøkler ved vellykket søk. Hashingen tar konstant tid."],
    ["Søk, verste", "$\\Theta(n)$", "Alle nøklene kan ligge i samme bøtte."],
    ["Delete", "$\\Theta(1)$", "Med konstant tid for hashing, gitt node og dobbeltlenket kjede."]],
  "Perfekt hashing": [
    ["Verste", "$O(1)$", "for et fast sett nøkler: to oppslag"]],
  "Tabell og matrise: adressering": [
    ["Alle tilfeller", "$\\Theta(1)$", "én formel for adressen"]],
  "Direkte adressering": [
    ["Alle tilfeller", "$\\Theta(1)$", "ett oppslag i tabellen"]],
  "Tabelldobling: TABLE-INSERT": [
    ["Amortisert", "$\\Theta(1)$", "per innsetting, over en følge av innsettinger"],
    ["Verste", "$\\Theta(n)$", "innsettingen som dobler tabellen kopierer alle elementene"]],
  "MULTIPOP (aggregert analyse)": [
    ["Ett kall", "$\\Theta(1+\\min(k,s))$", "Løkka stopper etter $k$ uttak eller når den er tom."],
    ["Amortisert per stakkoperasjon", "$O(1)$", "Fra tom stakk kan hver Push belastes for høyst én senere fjerning. Dette gjelder en sekvens av Push, Pop og Multipop."]],
  "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max": [
    ["Max-Heap-Maximum", "$\\Theta(1)$", "Leser roten."],
    ["Insert / Increase-Key", "$O(\\lg n)$", "Med ledig kapasitet for Insert og kjent indeks for Increase-Key. Nøkkelen stiger ett nivå per bytte, så i verste tilfelle går den helt til roten."],
    ["Extract-Max", "$O(\\lg n)$", "Én reparasjon fra roten med Max-Heapify. Min-variantene har de samme grensene."]],
  "MAX-HEAPIFY": [
    ["Beste", "$\\Theta(1)$", "Ordenen holder allerede ved $i$."],
    ["Verste", "$\\Theta(\\lg n)$", "Fra roten kan nøkkelen synke til et blad. Konstant arbeid per nivå, og haugens høyde er $\\lfloor \\lg n\\rfloor$. For et vilkårlig kall skriver boka og lysarkene $O(\\lg n)$."],
  ],
  "BUILD-MAX-HEAP": [
    ["Alle tilfeller", "$\\Theta(n)$", "Det er høyst $\\lceil n/2^{h+1}\\rceil$ noder med høyde $h$. Arbeidet per indre node er $O(h)$, og $\\sum_{h\\ge 1} h/2^h=2$. Avrundingen legger til høyst $O((\\lg n)^2)$. Løkka kaller Heapify på $\\lfloor n/2\\rfloor$ noder, som også gir $\\Omega(n)$."],
  ],
  "Disjunkte mengder: Make-Set, Find-Set og Union": [
    ["Make-Set", "$\\Theta(1)$", "setter opp én ny mengde"],
    ["Link", "$\\Theta(1)$", "Sammenligner rangene til to røtter og endrer én peker og eventuelt ett rangfelt."],
    ["Amortisert", "$O(\\alpha(n))$", "Find-Set følger foreldre. Union gjør to Find-Set og én Link. Med begge heuristikkene koster en sekvens på $m$ operasjoner $O(m\\alpha(n))$"]],
  "Connected-Components og Same-Component": [
    ["Alle tilfeller", "$O((V + E)\\,\\alpha(V))$", "$V$ Make-Set, to Find-Set per kant og høyst én Union per kant (CLRS 21.2). Siden Make-Set tar konstant tid, holder også $O(V + E\\,\\alpha(V))$."],
    ["Same-Component, amortisert", "$O(\\alpha(V))$", "To Find-Set etterfulgt av én sammenligning"]],
  "Grafrepresentasjoner": [
    ["Alle kanter, nabolister", "$\\Theta(V+E)$", "Les alle nabolistene. En rettet kant har én listeoppføring, og en urettet kant har to."],
    ["Alle kanter, nabomatrise", "$\\Theta(V^2)$", "Skann alle cellene i matrisen."],
    ["Ett kantoppslag, nabolister", "$O(V)$", "Søk etter $v$ i nabolista til $u$, som i verste fall har rundt $V$ oppføringer i en enkel graf."],
    ["Ett kantoppslag, nabomatrise", "$\\Theta(1)$", "Les cellen $A[u,v]$ direkte."]],
  "BFS (bredde-først-søk)": [
    ["Nabolister, beste", "$\\Theta(V)$", "$s$ når ingen andre noder, så initialiseringen av de $V$ nodene dominerer (lysark, forelesning 8)."],
    ["Nabolister, verste", "$\\Theta(V+E)$", "Initialiser alle $V$ noder, og skann bare listene til nådde noder. Når alle nås, leses $E$ oppføringer i rettet graf eller $2E$ i urettet graf."],
    ["Nabomatrise, verste", "$\\Theta(V^2)$", "Hver nådd node krever en hel rad med $V$ oppslag. I verste fall nås alle."]],
  "Print-Path (BFS)": [
    ["Med ferdig BFS-tre", "$\\Theta(k)$ for en sti med $k$ noder, $\\Theta(1)$ uten sti", "Ett kall per node på stien. En unåbar node har ingen forgjenger."],
  ],
  "DFS og DFS-Visit (dybde-først-søk)": [
    ["DFS, nabolister", "$\\Theta(V+E)$", "Ytre løkke sikrer at alle noder besøkes. Totalt én skanning av alle nabolister, med én oppføring per rettet kant og to per urettet kant."],
    ["DFS, nabomatrise", "$\\Theta(V^2)$", "Hver av de $V$ nodene krever $V$ cellesjekker i sin rad."],
    ["DFS-Visit", "$O(V+E)$", "Med nabolister er arbeidet i ett kall proporsjonalt med antall noder det oppdager pluss lengden av listene deres."],
  ],
  "Topological-Sort": [
    ["Med nabolister", "$\\Theta(V+E)$", "DFS pluss $V$ innsettinger fremst i en lenket liste, hver i konstant tid."],
    ["Med nabomatrise", "$\\Theta(V^2)$", "DFS skanner én hel rad per node."],
  ],
  "Strongly-Connected-Components": [
    ["Med nabolister", "$\\Theta(V+E)$", "To DFS-pass og én transponering. Legg hver ferdig node fremst ved første pass, så rotordenen fås uten separat sortering."],
    ["Med nabomatrise", "$\\Theta(V^2)$", "Begge DFS-pass og transponeringen skanner tabeller med $V^2$ celler."],
  ],
  "Generell graftraversering (prioritetskø)": [
    ["Beste", "$\\Omega(V)$", "Nedre grense fra lysarket (forelesning 8): søket starter ett sted og kan stoppe uten å nå andre noder. Resten avhenger av køen."],
    ["Verste", "$\\Omega(V+E)$", "Nedre grense fra lysarket: alle noder og kanter undersøkes. FIFO- og LIFO-kø gir $\\Theta(V+E)$, mens en dyrere kø gir mer."],
    ["Binærhaug, uten oppdateringer", "$O(E+V\\lg V)$", "For pseudokoden her: hver nådd node settes inn og tas ut én gang. Prim og Dijkstra oppdaterer også prioriteter, og lysarket gir dem $O(E\\lg V)$."]],
  "Generic-MST": [
    ["Ingen egen kjøretid", "Se Kruskal og Prim", "generisk metode: kjøretiden avhenger av hvordan de trygge kantene finnes"]],
  "MST-Kruskal": [
    ["Sammenhengende, enkel graf", "$O(E \\lg V)$", "Sortering i $O(E\\lg E)$, deretter $O((V+E)\\alpha(V))$ for skogen. Sammenheng gir $V\\le E+1$. For en enkel graf gir $E=O(V^2)$ også grensen $O(E\\lg V)$."]],
  "MST-Prim": [
    ["Binær haug", "$O(E \\lg V)$", "Nabolister, konstant tid for medlemskap i $Q$ og en sammenhengende graf: $V$ uttak og høyst $E$ nøkkelreduksjoner, hver i $O(\\lg V)$."],
    ["Fibonacci-haug", "$O(E + V \\lg V)$", "$V$ uttak i amortisert $O(\\lg V)$ og høyst $E$ nøkkelreduksjoner i amortisert $O(1)$."]],
  "Dijkstra": [
    ["Binær haug", "$O((V+E)\\lg V)$", "Med nabolister og alle noder i køen: $V$ uttak og høyst $E$ reduksjoner i $O(\\lg V)$ hver. Hvis alle noder nås, forenkles grensen til $O(E\\lg V)$."],
    ["Fibonacci-haug", "$O(E+V\\lg V)$", "$V$ uttak i amortisert $O(\\lg V)$ og høyst $E$ reduksjoner i amortisert $O(1)$."],
    ["Lineært valg", "$O(V^2)$", "Køen er en vanlig tabell: hvert av $V$ uttak søker gjennom den, og de $E$ kantene undersøkes én gang. $O(V^2+E)=O(V^2)$."],
  ],
  "Bellman-Ford": [
    ["Kantliste (som i pseudokoden)", "$\\Theta(VE)$", "Lysarkene oppgir $\\Theta(VE)$: $V-1$ runder gjennom alle $E$ kantene. Initialisering tar $\\Theta(V)$ og kontrollrunden $\\Theta(E)$."],
    ["Nabolister", "$O(V^2+VE)$", "CLRS oppgir denne grensen for nabolister: hver runde besøker også alle $V$ listene. Den er $O(VE)$ når $E\\ge V$."]],
  "DAG-Shortest-Paths": [
    ["Nabolister", "$\\Theta(V+E)$", "CLRS 4, s. 617. Topologisk sortering og én RELAX per kant."]],
  "Initialize-Single-Source": [
    ["Alle tilfeller", "$\\Theta(V)$", "To felt initialiseres per node, før kildens avstand settes til 0."]],
  "RELAX": [
    ["Alle tilfeller", "$\\Theta(1)$", "konstant arbeid per kant"]],
  "PRINT-PATH (sti fra π)": [
    ["Alle tilfeller", "$O(V)$", "stien har høyst $V$ noder"]],
  "Floyd-Warshall": [
    ["Alle tilfeller", "$\\Theta(n^3)$", "$n$ runder med $n^2$ celler og konstant arbeid per celle. Initialisering og plass til $D$ og $\\Pi$ er $\\Theta(n^2)$."]],
  "PRINT-ALL-PAIRS-SHORTEST-PATH": [
    ["Sti med $\\ell$ noder", "$\\Theta(\\ell)$", "Ett oppslag og én utskrift per node. Ingen sti tar konstant tid. I verste fall ligger alle $n$ nodene på stien, altså $\\Theta(n)$."]],
  "Transitive-Closure": [
    ["Alle tilfeller", "$\\Theta(n^3)$", "$n$ runder med $n^2$ celler. Én og/eller-oppdatering tar konstant tid. Den boolske matrisen bruker $\\Theta(n^2)$ plass."]],
  "Ford-Fulkerson-Method og Ford-Fulkerson": [
    ["Heltallskapasiteter", "$O(E \\cdot |f^*|)$", "Med nabolister koster hvert søk og hver oppdatering $O(V+E)$. Heltall gir høyst $|f^*|$ økninger, pluss siste søk. Når $V=O(E)$ og $|f^*|\\ge 1$, blir grensen $O(E|f^*|)$. Med irrasjonale kapasiteter terminerer metoden ikke nødvendigvis."]],
  "Edmonds-Karp": [
    ["Alle tilfeller", "$O(VE^2)$", "Hver runde metter minst én restkant. Samme rettede kant kan bli kritisk $O(V)$ ganger fordi BFS-avstanden til starten må øke med minst 2 mellom gangene. Det gir $O(VE)$ runder. Hver BFS tar $O(V+E)=O(E)$ når $V=O(E)$."]],
  "Restnett og forøkende sti": [
    ["Finne en forøkende sti", "$O(E)$", "Ett BFS- eller DFS-søk i restnettet, som har høyst $2E$ kanter. $O(V+E)=O(E)$ når alle noder ligger på en vei fra $s$ til $t$."]],
  "Minimalt snitt (maks-flyt/min-snitt)": [
    ["Etter maks-flyt", "$O(E)$", "Ett søk fra $s$ i restnettet finner nodene i $S$."]],
  "Bipartitt matching med maks-flyt": [
    ["Alle tilfeller", "$O(VE)$", "I det reduserte nettet er $V=O(E)$. En enhet per runde og høyst $V$ par gir $O(VE)$ totalt."]],
  "Stavkapping, rekursiv (CUT-ROD)": [
    ["Alle tilfeller", "$\\Theta(2^n)$", "Antall kall er $C(0)=1$ og $C(n)=1+\\sum_{j=0}^{n-1}C(j)=2C(n-1)$. Hver løkkerunde gir én kant i kalltreet, så totalt arbeid er proporsjonalt med antall kall."]],
  "Stavkapping med memoisering (CUT-ROD′)": [
    ["Alle tilfeller", "$\\Theta(n^2)$", "Første beregning av lengde $j$ prøver $j$ biter. Alle lengder nås, så vi får $1+2+\\cdots+n=n(n+1)/2$ kandidater, inkludert cache-oppslag."]],
  "Stavkapping (Rod-Cutting)": [
    ["Alle tilfeller", "$\\Theta(n^2)$", "Lengde $j$ prøver $j$ kandidater med konstant tid per oppslag. Summen er $n(n+1)/2$."]],
  "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)": [
    ["Hele prosedyren", "$\\Theta(n^2)$", "Beregningen av verdier og valg prøver $n(n+1)/2$ første biter."],
    ["Bare utskrift, verste", "$\\Theta(n)$", "Én iterasjon per bit. Øvre grense nås hvis alle bitene har lengde 1."]],
  "LCS-Length (lengste felles delsekvens)": [
    ["Alle tilfeller", "$\\Theta(mn)$", "Konstant arbeid per indre celle, pluss $m+n+1$ grunntilfeller. $\\Theta(mn)$ for positive lengder."]],
  "PRINT-LCS": [
    ["Alle tilfeller", "$O(m + n)$", "hvert kall går ett steg mot øverst til venstre"]],
  "Knapsack(n, W), rekursiv": [
    ["Verste", "$\\Theta(2^n)$", "Pseudokoden her, uten memoisering. Hvis alle får plass, gir hvert valg to kall helt ned til tomt utvalg."],
    ["Med memoisering", "$O(nW)$", "En annen variant enn pseudokoden: hvert par $(i,j)$ løses høyst én gang. Pensumheftet (appendiks E) skriver $\\Theta(nW)$, som gjelder når alle delinstansene løses."]],
  "0-1 ryggsekk (Knapsack′)": [
    ["Alle tilfeller", "$\\Theta(nW)$", "For positive $n,W$ dominerer de $n(W+1)$ cellene med to eller færre oppslag per celle. Analysen teller tabelloperasjoner med konstant kostnad."],
  ],
  "Hent ut gjenstandene (HENT-UT)": [
    ["Med ferdig tabell", "$\\Theta(n)$", "Sjekker én gjenstand per rad fra $n$ ned til 1."],
  ],
  "Aktivitetsutvelgelse": [
    ["Med sortering", "$O(n \\lg n)$", "Sorteringen etter sluttid dominerer utvalget."],
    ["Etter sortering", "$\\Theta(n)$", "Pseudokoden forutsetter sortert input: $n-1$ kompatibilitetstester og høyst én innsetting per aktivitet."]],
  "Rec-Act-Sel": [
    ["Etter sortering", "$\\Theta(n)$", "Hvert kall fortsetter der det forrige stoppet, så hver aktivitet undersøkes én gang."],
  ],
  "Fraksjonell ryggsekk (kontinuerlig)": [
    ["Med sortering", "$O(n \\lg n)$", "Beregn $n$ kilopriser, sorter dem og gå gjennom listen én gang."]],
  "Huffman-koding": [
    ["Øvre grense", "$O(n \\lg n)$", "Bygg min-haugen i $\\Theta(n)$. Hver av de $n-1$ sammenslåingene gjør to uttak og én innsetting, hver i høyst $O(\\lg n)$."],
  ],
  "Decode-PFC": [
    ["Med gitt tre", "$\\Theta(n)$", "For en gyldig bitstreng med ikke-tomme kodeord: én peker per bit og høyst én utskrift per bit."],
  ],
  "Reduksjoner (Karp, Cook og Levin)": [
    ["Ikke en algoritme", "Ingen kjøretid", "en reduksjon må være polynomisk, og det er det som gjør beviset gyldig"]],
  "CIRCUIT-SAT": [
    ["Ingen kjent polynomisk", "NP-komplett", ""]],
  "Søk vha. beslutning (FIND-PATH)": [
    ["HAS-SHORT-PATH", "$O(V+E)$", "Ett BFS-søk med nabolister, deretter ett oppslag."],
    ["FIND-SHORTEST-PATH", "$O(V\\cdot T)$", "Opptil $V$ terskler med ett kall i tid $T$ per terskel. Pensumheftet skriver $\\Theta(V)$ ganger $T$ for verste tilfelle."],
    ["FIND-SHORTEST-WEIGHTED-PATH", "$O(\\lg w)$ kall", "Binærsøk over ikke-negative heltallsvekter fra 0 til vekten $w$ av den første stien."],
    ["FIND-PATH rekursivt", "Polynomisk", "Hvis beslutningen kan tas i polynomisk tid. Hvert nivå fjerner $s$ og prøver bare kantene ut fra den, så en rettet graf gir høyst $E$ beslutningskall og $V-1$ rekursive kall. Å lage $G-s$ tar polynomisk tid."]],
  "VERIFY-SHORT-PATH": [
    ["Verste (konstant kantoppslag)", "$\\Theta(n)$", "$n-1$ kantoppslag når sertifikatet består alle testene. Med nabomatrise eller hashtabell over kantene er hvert oppslag konstant tid. Med nabolister blir hvert oppslag $O(V)$, og hele sjekken $O(nV)$."]],
  "VERIFY-LONG-PATH": [
    ["Verste (konstant kantoppslag)", "$\\Theta(n^2)$", "Lysark 115 sjekker bare lengde, endepunkter og kanter, som tar $\\Theta(n)$ med konstant tid per oppslag. Utvidelsen vår sammenligner alle $\\binom{n}{2}$ nodepar for å sikre en enkel sti, og det gir $\\Theta(n^2)$."]],
  "CLIQUE (klikk)": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Sjekke sertifikatet", "$\\binom{k}{2}$ kantoppslag", "en klikk med $k$ noder har $\\binom{k}{2}$ kanter"]],
  "SUBSET-SUM": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Tabell (pseudopolynomisk)", "$\\Theta(nt)$", "Lysark (forelesning 14): reduksjonen til binær ryggsekk, med vekt lik verdi, gir en pseudopolynomisk løsning. Én rad per tall og én kolonne per sum til $t$."]],
  "VERTEX-COVER": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Sjekke sertifikatet", "polynomisk", "Skann kantlista i $\\Theta(E)$ tid etter at de valgte nodene er markert."]],
  "HAM-CYCLE": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Sjekke sertifikatet", "polynomisk", "$\\Theta(V)$ med nabomatrise og en tabell for besøkte noder."]],
  "SAT": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Sjekke sertifikatet", "polynomisk", "tilordningen evalueres"]],
  "3-CNF-SAT": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Sjekke sertifikatet", "polynomisk", "tilordningen evalueres"]],
  "TSP": [
    ["Ingen kjent polynomisk", "NP-komplett", ""],
    ["Sjekke sertifikatet", "polynomisk", "$\\Theta(V)$ oppslag og addisjoner med vektmatrise, inkludert returkanten. Heltallsaritmetikken tar polynomisk tid i bitlengden."]],
  "Binært ryggsekkproblem": [
    ["Ingen kjent polynomisk", "NP-hardt", ""],
    ["Tabell (pseudopolynomisk)", "$\\Theta(nW)$", "ikke polynomisk når $W$ er skrevet i binær"]],
  "Lengste enkle vei": [
    ["Ingen kjent polynomisk", "NP-hardt", "korteste vei er derimot polynomisk"]]
};

// Variabler i kjøretidsuttrykkene. Vises under tabellen på detaljsiden.
export const VARIABLER = {
  "Insertion-Sort": "$n$ = antall elementer",
  "Merge-Sort": "$n$ = antall elementer",
  "Quicksort": "$n$ = antall elementer",
  "Randomized-Quicksort": "$n$ = antall elementer",
  "Heapsort": "$n$ = antall elementer",
  "Counting-Sort": "$n$ = antall elementer, $k$ = største verdi",
  "Radix-Sort": "$n$ = antall tall, $d$ = antall siffer, $k$ = verdier per siffer",
  "Bucket-Sort": "$n$ = antall tall i $[0, 1)$",
  "Binærsøk (Bisect)": "$n$ = antall elementer",
  "Randomized-Select": "$n$ = antall elementer",
  "Select": "$n$ = antall elementer",
  "Rotfestede trær": "$d$ = antall barn til noden",
  "Tree-Search (iterativ og rekursiv)": "$h$ = høyden målt i kanter, $n$ = antall noder",
  "Tree-Minimum, Tree-Maximum, Tree-Successor og Tree-Predecessor": "$h$ = høyden målt i kanter, $n$ = antall noder",
  "INORDER-TREE-WALK": "$n$ = antall noder",
  "Tree-Insert": "$h$ = høyden målt i kanter, $n$ = antall noder",
  "Tree-Delete og Transplant": "$h$ = høyden målt i kanter",
  "Hashtabell med kjeding: CHAINED-HASH-INSERT": "$n$ = antall nøkler, $m$ = antall bøtter, $\\alpha = n/m$ er lastfaktoren",
  "Tabelldobling: TABLE-INSERT": "$n$ = antall innsettinger",
  "MULTIPOP (aggregert analyse)": "$k$ = maksimalt antall uttak, $s$ = antall elementer på stakken før kallet.",
  "Prioritetskø: Max-Heap-Insert og Max-Heap-Extract-Max": "$n$ = antall elementer i heapen",
  "MAX-HEAPIFY": "$n$ = antall elementer i heapen",
  "BUILD-MAX-HEAP": "$n$ = antall elementer",
  "Disjunkte mengder: Make-Set, Find-Set og Union": "$n$ = antall elementer. $\\alpha$ vokser så sakte at den er under 5 for alle praktiske $n$",
  "Connected-Components og Same-Component": "$V$ = antall noder, $E$ = antall kanter",
  "Generell graftraversering (prioritetskø)": "$V$ = antall noder, $E$ = antall kanter",
  "BFS (bredde-først-søk)": "$V$ = antall noder, $E$ = antall kanter",
  "Print-Path (BFS)": "$k$ = antall noder på stien",
  "DFS og DFS-Visit (dybde-først-søk)": "$V$ = antall noder, $E$ = antall kanter",
  "Topological-Sort": "$V$ = antall noder, $E$ = antall kanter",
  "Strongly-Connected-Components": "$V$ = antall noder, $E$ = antall kanter",
  "MST-Kruskal": "$E$ = antall kanter, $V$ = antall noder",
  "MST-Prim": "$V$ = antall noder, $E$ = antall kanter",
  "Dijkstra": "$V$ = antall noder, $E$ = antall kanter",
  "Bellman-Ford": "$V$ = antall noder, $E$ = antall kanter",
  "DAG-Shortest-Paths": "$V$ = antall noder, $E$ = antall kanter",
  "Initialize-Single-Source": "$V$ = antall noder",
  "PRINT-PATH (sti fra π)": "$V$ = antall noder",
  "Floyd-Warshall": "$n$ = antall noder",
  "PRINT-ALL-PAIRS-SHORTEST-PATH": "$n$ = antall noder i grafen, $\\ell$ = antall noder på stien",
  "Transitive-Closure": "$n$ = antall noder",
  "Ford-Fulkerson-Method og Ford-Fulkerson": "$V$ = antall noder, $E$ = antall kanter, $f^*$ = maks-flyten",
  "Edmonds-Karp": "$V$ = antall noder, $E$ = antall kanter",
  "Restnett og forøkende sti": "$V$ = antall noder, $E$ = antall kanter",
  "Minimalt snitt (maks-flyt/min-snitt)": "$V$ = antall noder, $E$ = antall kanter",
  "Bipartitt matching med maks-flyt": "$V$ = antall noder, $E$ = antall kanter",
  "Stavkapping, rekursiv (CUT-ROD)": "$n$ = lengden på stangen",
  "Stavkapping med memoisering (CUT-ROD′)": "$n$ = lengden på stangen",
  "Stavkapping (Rod-Cutting)": "$n$ = lengden på stangen",
  "Hent ut oppdelingen (PRINT-CUT-ROD-SOLUTION)": "$n$ = lengden på stangen",
  "LCS-Length (lengste felles delsekvens)": "$m$, $n$ = lengdene på de to sekvensene",
  "PRINT-LCS": "$m$, $n$ = lengdene på de to sekvensene",
  "Knapsack(n, W), rekursiv": "$n$ = antall gjenstander, $W$ = kapasiteten",
  "Hent ut gjenstandene (HENT-UT)": "$n$ = antall gjenstander",
  "0-1 ryggsekk (Knapsack′)": "$n$ = antall gjenstander, $W$ = kapasiteten",
  "Aktivitetsutvelgelse": "$n$ = antall aktiviteter",
  "Fraksjonell ryggsekk (kontinuerlig)": "$n$ = antall gjenstander",
  "Rec-Act-Sel": "$n$ = antall aktiviteter",
  "Huffman-koding": "$n$ = antall ulike symboler i alfabetet",
  "Decode-PFC": "$n$ = antall bit i den kodede teksten",
  "Søk vha. beslutning (FIND-PATH)": "$V$ = antall noder, $E$ = antall kanter, $T$ = tid per beslutningskall",
  "VERIFY-SHORT-PATH": "$n$ = antall noder i stien",
  "VERIFY-LONG-PATH": "$n$ = antall noder i stien",
  "CLIQUE (klikk)": "$k$ = størrelsen på klikken",
  "SUBSET-SUM": "$n$ = antall tall, $t$ = summen vi leter etter",
  "VERTEX-COVER": "$k$ = størrelsen på dekket, $E$ = antall kanter",
  "Lenket liste: LIST-SEARCH og LIST-DELETE": "$n$ = antall noder i listen",
  "HAM-CYCLE": "$V$ = antall noder",
  "TSP": "$V$ = antall noder",
  "Binært ryggsekkproblem": "$n$ = antall gjenstander, $W$ = kapasiteten"
};

// Overskrifter kan presisere tilfellet, som «Beste (ulike nøkler)» eller «Nabolister, verste».
const TYPER = Object.keys(FARGE);
const iStarten = (tekst: string) => TYPER.find(t => tekst === t || tekst.startsWith(t + " ("));
const tilfelleType = (tekst: string) => iStarten(tekst) || TYPER.find(t => tekst.endsWith(", " + t.toLowerCase())) || "";
// Rader som starter med et tilfelle sorteres. Andre rader beholder rekkefølgen sin etter dem.
const rang = (tekst: string) => RANG[iStarten(tekst) || ""] || 6;

// Kjøretidsradene for én oppføring, i fast rekkefølge og med fast farge per tilfelle, både på forsiden og detaljsiden.
export function kjoretidRader(navn: string) {
  const rader = KT[navn] || [];
  return rader
    .map(([tilfelle, formel, hvorfor]: string[]) => ({ tilfelle, formel, hvorfor, farge: FARGE[tilfelleType(tilfelle)] || "red" }))
    .sort((a: { tilfelle: string }, b: { tilfelle: string }) => rang(a.tilfelle) - rang(b.tilfelle));
}
