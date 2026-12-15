// TDT4160: kort om samlebåndsprosessoren: datasti, tidsdiagram, farer, forwarding, kontrollfarer,
// unntak og høytytelsesprosessorer. Kildene er forelesning F7–F8, læreboka (kap. 4.5–4.10) og eksamensoppgavene.
// Kort som krever gjenkjenning av en markert komponent eller et tidsdiagram ligger i tdt4160CardsFigur.ts.
import type { TdtCard } from "./tdt4160Cards.ts";

const PIPE = { topic: "Samlebåndsprosessorer", subtopic: "Samlebåndets datasti og tidsdiagram" } as const;
const FARE = { topic: "Samlebåndsprosessorer", subtopic: "Farer og forwarding" } as const;
const KFARE = { topic: "Samlebåndsprosessorer", subtopic: "Kontrollfarer og unntak" } as const;
const HOY = { topic: "Samlebåndsprosessorer", subtopic: "Høytytelsesprosessorer" } as const;

export const tdt4160CardsSamleband: TdtCard[] = [
  // ---- Samlebåndets datasti og tidsdiagram ------------------------------------------------------------
  {
    slug: "tdt4160-pipeline-fem-steg", ...PIPE,
    question: "Hva er de fem stegene i samlebåndsprosessoren, og hva gjør hvert steg?",
    answer:
      "- IF (instruction fetch): hent instruksjonen fra minnet, og beregn PC + 4\n" +
      "- ID (instruction decode): dekod instruksjonen, les registrene og generer immediate\n" +
      "- EX (execute): ALU utfører operasjonen eller beregner adressen\n" +
      "- MEM (memory): les eller skriv datminnet (bare lw og sw)\n" +
      "- WB (write back): skriv resultatet til registerfilen",
  },
  {
    slug: "tdt4160-pipeline-registre", ...PIPE,
    question: "Hva er oppgaven til samlebåndsregistrene mellom stegene (IF/ID, ID/EX, EX/MEM og MEM/WB)?",
    answer:
      "De lagrer data og kontrollsignaler fra ett steg til neste, ved hver klokkekant.\n" +
      "Dermed kan flere instruksjoner være i gang samtidig, hver i sitt steg.",
    explanation: "Kontrollsignalene som trengs i senere steg, sendes videre gjennom registrene sammen med dataene.",
  },
  {
    slug: "tdt4160-pipeline-gjennomstromning", ...PIPE,
    question: "Hvorfor øker samlebånd gjennomstrømningen?",
    answer:
      "Flere instruksjoner jobber samtidig i ulike steg. I ideell drift fullføres én instruksjon per klokkesyklus, etter at pipelinen er fylt.",
    explanation: "Gjennomstrømningen øker, men tiden for én instruksjon blir ikke kortere.",
  },
  {
    slug: "tdt4160-pipeline-latens", ...PIPE,
    question: "Hvorfor blir ikke tiden for én instruksjon kortere i et samlebånd?",
    answer:
      "Hver instruksjon går fortsatt gjennom alle fem stegene, og hvert steg tar én klokkeperiode.\n" +
      "Klokkeperioden er lengden på det tregeste steget, pluss forsinkelsen i samlebåndsregistrene.",
  },
  {
    slug: "tdt4160-pipeline-ideell-cpi", ...PIPE,
    question: "Hva er ideell CPI for et samlebånd, og hva gjør at den faktiske CPI blir høyere?",
    answer:
      "Ideell CPI er 1.\n" +
      "Stall, flush og andre forsinkelser legger til sykluser, og faktisk CPI blir høyere enn 1.",
  },
  {
    slug: "tdt4160-pipeline-speedup", ...PIPE,
    question: "Hvorfor er speedup fra et samlebånd ofte lavere enn antall steg?",
    answer:
      "Speedup nærmer seg antall steg bare når stegene er like lange, og det ikke finnes farer.\n" +
      "I praksis gir farer, stall og flush, og ulik lengde på stegene, lavere speedup.",
    explanation: "Speedup er forholdet mellom klokkeperioden og CPI-en til de to prosessorene. Ulik steglengde gir en lengre klokkeperiode, og CPI over 1 trekker speedupen ned.",
  },
  {
    slug: "tdt4160-pipeline-klokkeperiode", ...PIPE,
    question: "Hvorfor er klokkeperioden i et samlebånd lik lengden på det tregeste steget?",
    answer:
      "Alle stegene kjører samtidig, og registrene mellom stegene holder mellomresultatene. Klokkeperioden må derfor være lang nok til at det tregeste steget rekker å fullføre.",
    explanation: "Derfor deler man instruksjonen i steg med omtrent lik lengde. Da utnyttes klokkeperioden best.",
  },
  {
    slug: "tdt4160-pipeline-tidsdiagram", ...PIPE,
    question: "Hva viser et tidsdiagram for samlebånd, og hva ser man i det?",
    answer:
      "For hver instruksjon og hver klokkesyklus vises hvilket steg instruksjonen er i.\n" +
      "Diagrammet viser overlapping mellom instruksjonene, og eventuelle stall (stalls) og flush (flushes).",
  },
  {
    slug: "tdt4160-pipeline-kontrollsignaler", ...PIPE,
    question: "Hvordan følger kontrollsignalene med instruksjonen gjennom samlebåndet?",
    answer:
      "Kontrollsignalene lages i ID-steget og lagres i ID/EX-registeret. De sendes videre gjennom EX/MEM og MEM/WB, og hvert steg bruker bare sine signaler.",
    explanation: "Dermed styrer hver instruksjon sitt eget steg, og signalene for en instruksjon påvirker ikke instruksjonen foran eller bak.",
  },

  // ---- Farer og forwarding ------------------------------------------------------------------------------
  {
    slug: "tdt4160-farer-typer", ...FARE,
    question: "Hva er de tre typene farer i samlebånd, og gi ett eksempel på hver?",
    answer:
      "- Datafare: en instruksjon bruker en verdi som en tidligere instruksjon ikke har skrevet ennå, for eksempel add x1 etterfulgt av sub som leser x1.\n" +
      "- Kontrollfare: utfallet av et hopp er ikke kjent når neste instruksjon hentes, for eksempel beq.\n" +
      "- Strukturell fare: to instruksjoner trenger samme maskinvare samtidig, for eksempel én minneport for både instruksjoner og data.",
  },
  {
    slug: "tdt4160-farer-handtering", ...FARE,
    question: "Hvordan håndteres de tre typene farer i samlebåndsprosessoren?",
    answer:
      "- Datafarer: forwarding fra EX/MEM og MEM/WB til ALU-inngangene. Lastbruk-fare krever ett stall først.\n" +
      "- Kontrollfarer: stall, flush av feilaktig hentede instruksjoner, tidligere beregning av hopp og forgreningsprediksjon.\n" +
      "- Strukturelle farer: duplisert maskinvare, for eksempel separate instruks- og datacacher, eller stall hvis ressursen er opptatt.",
    explanation: "Forwarding er den løsningen som gir minst straff. Stall er alltid riktig, men det koster sykluser.",
  },
  {
    slug: "tdt4160-datafare-raw", ...FARE,
    question: "Hva er en datafare av typen RAW (read after write), og hvorfor oppstår den?",
    answer:
      "En instruksjon leser et register før en tidligere instruksjon har skrevet det.\n" +
      "Det skjer fordi instruksjonene overlapper i samlebåndet, og verdien er ikke klar når den trengs i EX.",
  },
  {
    slug: "tdt4160-datafare-war-waw", ...FARE,
    question: "Hvilke andre datafarer finnes, og hvorfor oppstår de ikke i det vanlige 5-stegs samlebåndet?",
    answer:
      "- WAR (write after read) og WAW (write after write) er falske avhengigheter.\n" +
      "- De oppstår bare når instruksjoner kan fullføre i en annen rekkefølge enn programrekkefølgen, for eksempel i out-of-order-prosessorer.\n" +
      "- I det vanlige 5-stegs samlebåndet leses registrene i ID og skrives i WB, i programrekkefølge.",
  },
  {
    slug: "tdt4160-forwarding-enhet", ...FARE,
    question: "Hva gjør forwarding-enheten (forwarding unit)?",
    answer:
      "Den sender verdien fra et senere steg direkte til ALU-inngangen, i stedet for å vente på at registerfilen blir oppdatert.\n" +
      "Den sammenligner rs1 og rs2 i EX-steget med rd i EX/MEM og MEM/WB, og velger riktig kilde for ALU-inngangene.",
  },
  {
    slug: "tdt4160-forwarding-betingelser", ...FARE,
    question: "Når skal forwarding-enheten sende verdien fra EX/MEM til ALU-inngangen?",
    answer:
      "Når EX/MEM.RegWrite = 1, EX/MEM.rd er ulik x0, og EX/MEM.rd er lik ID/EX.rs1 (eller ID/EX.rs2).\n" +
      "Forwarding fra EX/MEM har prioritet fordi den verdien er nyest.",
    explanation: "Hvis MEM/WB også matcher, er det EX/MEM-verdien som skal brukes, siden den er skrevet senere i programmet.",
  },
  {
    slug: "tdt4160-forwarding-mem-wb", ...FARE,
    question: "Når skal forwarding-enheten sende verdien fra MEM/WB til ALU-inngangen?",
    answer:
      "Når MEM/WB.RegWrite = 1, MEM/WB.rd er ulik x0, MEM/WB.rd er lik ID/EX.rs1 (eller rs2), og EX/MEM ikke gir en match.",
  },
  {
    slug: "tdt4160-forwarding-vs-stall", ...FARE,
    question: "Når er forwarding nok, og når trengs stall?",
    answer:
      "Forwarding er nok når verdien er beregnet eller lest i et steg før den trengs i EX.\n" +
      "Ved lastbruk-fare trengs stall, fordi verdien fra lw først er klar etter MEM, og den avhengige instruksjonen må være i EX samtidig.",
  },
  {
    slug: "tdt4160-lastbruk-fare", ...FARE,
    question: "Hva er en lastbruk-fare (load-use), og hvordan løses den?",
    answer:
      "Instruksjonen etter lw bruker verdien som lw leser.\n" +
      "Den løses med ett stall: hazard detection-enheten holder IF og ID én syklus, og en boble settes inn i ID/EX. Deretter kan verdien videresendes fra MEM/WB.",
    explanation: "Forwarding kan ikke løse dette alene, fordi verdien fra lw først er klar etter MEM-steget.",
  },
  {
    slug: "tdt4160-hazard-enhet", ...FARE,
    question: "Hva gjør hazard detection-enheten ved lastbruk-fare?",
    answer:
      "- Den setter PC og IF/ID-registeret til å holde sin verdi (stall), slik at instruksjonen ikke går videre.\n" +
      "- Den setter kontrollsignalene i ID/EX til 0 (en boble), slik at det ikke skjer noen skriving eller minneaksess i det steget.",
  },
  {
    slug: "tdt4160-boble", ...FARE,
    question: "Hva er en boble (bubble) i et samlebånd?",
    answer:
      "En tom plass i samlebåndet, der kontrollsignalene er satt til 0. Den settes inn i stedet for en instruksjon for å forsinke instruksjonene etter.",
  },
  {
    slug: "tdt4160-stall-vs-flush", ...FARE,
    question: "Hva er forskjellen mellom stall og flush?",
    answer:
      "- Stall: holder en instruksjon tilbake i sitt steg, mens instruksjonene som allerede er lenger fremme i samlebåndet fortsetter.\n" +
      "- Flush: fjerner instruksjoner som allerede er hentet inn i samlebåndet, for eksempel etter et tatt hopp som ble predikert feil.",
  },
  {
    slug: "tdt4160-datafare-uten-forwarding", ...FARE,
    question: "Hvordan kan datafarer løses uten forwarding?",
    answer:
      "- Stall: sett inn bobler til verdien er skrevet til registerfilen.\n" +
      "- Kompilatoren omordner instruksjonene, slik at avhengige instruksjoner får mer avstand.\n" +
      "- Kompilatoren setter inn nop-instruksjoner der det ikke finnes andre instruksjoner å bruke.",
    explanation: "Forwarding løser de fleste datafarene uten stall. Det som gjenstår er lastbruk-fare, som krever ett stall selv med forwarding.",
  },

  // ---- Kontrollfarer og unntak --------------------------------------------------------------------------
  {
    slug: "tdt4160-kontrollfare", ...KFARE,
    question: "Hva er en kontrollfare, og hvordan kan den løses?",
    answer:
      "En kontrollfare oppstår fordi utfallet av et hopp først er kjent sent i samlebåndet. Instruksjonene etter hoppet er hentet inn før det er avgjort.\n" +
      "Løsninger: stall til hoppet er avgjort, flush ved feil gjetning, å beregne hoppet tidligere (i ID), og forgreningsprediksjon.",
  },
  {
    slug: "tdt4160-branch-prediction", ...KFARE,
    question: "Hva er branch prediction, og hvordan fungerer den?",
    answer:
      "Prosessoren gjetter om et hopp blir tatt, og henter instruksjoner fra den gjettede adressen.\n" +
      "Hvis gjetningen er feil, flushes de feilaktige instruksjonene. Prediksjonene lagres i en tabell, og en branch target buffer lagrer målet for hoppet.",
    explanation: "Når gjetningene stort sett er riktige, forsvinner den meste straffen for kontrollfarer.",
  },
  {
    slug: "tdt4160-begrep-1bit-2bit", ...KFARE,
    question: "Hvorfor er en 2-bits prediktor bedre enn en 1-bits prediktor i en løkke?",
    answer:
      "En 1-bits prediktor feilpredikerer to ganger per løkke: ved løkkeslutt og igjen ved ny start.\n" +
      "En 2-bits prediktor må feilpredikere to ganger på rad før prediksjonen endres. Ett avvik ved løkkeslutt endrer derfor ikke prediksjonen for neste gang.",
  },
  {
    slug: "tdt4160-unntak-vs-avbrudd", ...KFARE,
    question: "Hva er forskjellen mellom unntak (exception) og avbrudd (interrupt)?",
    answer:
      "- Unntak: skyldes instruksjonen selv, for eksempel ulovlig instruksjon, overflyt eller sidefeil.\n" +
      "- Avbrudd: kommer fra en ekstern enhet, for eksempel tastatur eller nettverkskort, og er ikke knyttet til én bestemt instruksjon.",
  },
  {
    slug: "tdt4160-presist-unntak", ...KFARE,
    question: "Hva betyr et presist unntak, og hvorfor er det viktig?",
    answer:
      "Et presist unntak betyr at alle instruksjoner før den feilende er fullført, og ingen instruksjon etter den har skrevet resultat.\n" +
      "Da kan operativsystemet håndtere feilen og eventuelt fortsette programmet, som om ingenting hadde skjedd.",
    explanation: "I et samlebånd er instruksjoner etter den feilende allerede i gang. Samlebåndet må derfor stoppe dem uten å skrive resultatene deres.",
  },

  // ---- Høytytelsesprosessorer -----------------------------------------------------------------------------
  {
    slug: "tdt4160-superskalar-vs-samleband", ...HOY,
    question: "Hva er forskjellen mellom en superskalar prosessor og et vanlig samlebånd?",
    answer:
      "- Samlebånd: én instruksjon starter per klokkesyklus.\n" +
      "- Superskalar: flere instruksjoner startes i samme syklus, hvis de er uavhengige og det finnes ledige enheter.",
    explanation: "Superskalar prosessor kan gi CPI under 1, men den krever mer maskinvare for å finne uavhengige instruksjoner.",
  },
  {
    slug: "tdt4160-issue-buffer", ...HOY,
    question: "Hva er en issue-buffer i en superskalar prosessor?",
    answer:
      "En kø av instruksjoner som venter til operandene er klare. Instruksjonene kan starte så snart de kan, uavhengig av programrekkefølgen.",
  },
  {
    slug: "tdt4160-rob", ...HOY,
    question: "Hva er en ROB (reorder buffer), og hva gjør den?",
    answer:
      "En ROB lagrer instruksjonene i programrekkefølge. Resultatene skrives til registerfilen i samme rekkefølge (commit), selv om instruksjonene er utført i en annen rekkefølge.",
    explanation: "Dette gjør at unntak kan håndteres presist, og at feil gjetning av hopp kan rulles tilbake.",
  },
  {
    slug: "tdt4160-register-renaming", ...HOY,
    question: "Hvorfor trengs register renaming, og hva gjør det?",
    answer:
      "Register renaming gir hver skriving sitt eget fysiske register. Det fjerner de falske avhengighetene WAR og WAW, slik at bare RAW-farer må håndteres.\n" +
      "Prosessoren trenger flere fysiske registre enn arkitekturregistrene.",
    explanation: "Falske avhengigheter oppstår fordi to instruksjoner tilfeldigvis bruker samme navn, ikke fordi de bruker samme verdi.",
  },
  {
    slug: "tdt4160-out-of-order", ...HOY,
    question: "Hva er out-of-order-utførelse, og hvorfor må resultatene skrives i programrekkefølge?",
    answer:
      "Instruksjoner kan utføres når operandene er klare, og ikke i programrekkefølge. Resultatene må skrives i programrekkefølge (commit).\n" +
      "Da kan unntak håndteres presist, og prosessoren kan rulle tilbake instruksjonene etter et feil gjettet hopp.",
  },
  {
    slug: "tdt4160-spekulativ-utforelse", ...HOY,
    question: "Hva er spekulativ utførelse?",
    answer:
      "Instruksjoner utføres før det er sikkert at de skal fullføres, for eksempel etter en gjettet forgrening.\n" +
      "Resultatene skrives først når de er bekreftet. Hvis gjetningen var feil, forkastes de.",
  },
  {
    slug: "tdt4160-ilp", ...HOY,
    question: "Hva er instruksjonsnivåparallellitet (ILP), og hvilke metoder utnytter den?",
    answer:
      "ILP er instruksjoner i ett program som kan utføres samtidig.\n" +
      "- Samlebånd (pipelining)\n" +
      "- Superskalar utførelse\n" +
      "- Out-of-order-utførelse med spekulasjon",
    explanation: "Sammenlignet med flerkjerneprosessorer utnytter ILP parallellitet i ett program uten at programmereren må skrive parallelle programmer.",
  },
  // ---- Fordeler, oppstart og balanse ----------------------------------------------------------------------
  {
    slug: "tdt4160-samleband-fordeler-ulemper", ...PIPE,
    question: "Hva er fordeler og ulemper med samlebåndsprosessoren sammenlignet med flersykel og enkeltsykel?",
    answer:
      "- Fordeler: høy gjennomstrømning, og kortere klokkeperiode enn enkeltsykelprosessoren.\n" +
      "- Ulemper: mer maskinvare (samlebåndsregistre), farer som krever stall og flush, og oppstartskostnad og ubalanse mellom stegene gir lavere ytelse.",
  },
  {
    slug: "tdt4160-oppstartskostnad", ...PIPE,
    question: "Hvorfor tar det n − 1 klokkesykler før et n-stegs samlebånd er fullt?",
    answer:
      "Den første instruksjonen må gå gjennom alle stegene først, og hver ny instruksjon starter én syklus etter den forrige. Det tar derfor n − 1 sykluser før alle stegene er i gang.\n" +
      "Oppstartskostnaden betyr mest for korte programmer.",
  },
  {
    slug: "tdt4160-balanse-samleband", ...PIPE,
    question: "Hvordan påvirker balansen mellom stegene ytelsen i et samlebånd?",
    answer:
      "Klokkeperioden er lengden på det tregeste steget. Hvis stegene har ulik lengde, må de raskere vente, og samlebåndet blir ikke fullt utnyttet.\n" +
      "Perfekt balanse gir den største gjennomstrømningen.",
  },

  // ---- Strategier for farer ------------------------------------------------------------------------------
  {
    slug: "tdt4160-fire-strategier-farer", ...FARE,
    question: "Hvilke fire overordnede strategier finnes for å håndtere farer?",
    answer:
      "1. Unngåelse: planlegg programmet eller kompilatoren slik at farene ikke oppstår.\n" +
      "2. Videresending: send verdien direkte fra et senere steg.\n" +
      "3. Stans: hold tilbake instruksjonene til avhengigheten er løst.\n" +
      "4. Prediksjon: gjett utfallet, og rett opp hvis gjetningen er feil.",
  },
  {
    slug: "tdt4160-avhengighet-vs-fare", ...FARE,
    question: "Hva er forskjellen mellom en avhengighet og en fare?",
    answer:
      "En avhengighet er en egenskap ved programmet: en instruksjon bruker resultatet av en annen.\n" +
      "En fare er en avhengighet som faktisk påvirker utførelsen på en gitt prosessor, og gir feil svar eller stall hvis den ikke håndteres.",
    explanation: "Samme avhengighet kan være en fare på ett samlebånd, og uten betydning på en prosessor som kjører instruksjonene langt fra hverandre.",
  },

  // ---- Static og dynamic multi-issue ---------------------------------------------------------------------
  {
    slug: "tdt4160-static-multi-issue", ...HOY,
    question: "Hva er static multi-issue, og hva er fordeler og ulemper?",
    answer:
      "Kompilatoren setter sammen instruksjoner som kan utføres samtidig, i en instruksjonspakke (VLIW).\n" +
      "- Fordel: maskinvaren blir enklere, fordi den ikke må finne uavhengige instruksjoner selv.\n" +
      "- Ulempe: kompilatoren må finne mye parallellitet, og koden som er optimalisert for én maskin, passer ikke like godt til en annen.",
  },
  {
    slug: "tdt4160-statisk-vs-dynamisk-multi-issue", ...HOY,
    question: "Hva er forskjellen mellom static og dynamic multi-issue?",
    answer:
      "- Static multi-issue: kompilatoren bestemmer hvilke instruksjoner som utføres samtidig.\n" +
      "- Dynamic multi-issue: maskinvaren finner uavhengige instruksjoner under kjøring, og kan utføre dem ut av rekkefølge.",
  },
  {
    slug: "tdt4160-tid-og-rom", ...HOY,
    question: "Hva er forskjellen mellom parallellitet i tid og parallellitet i rom?",
    answer:
      "- Parallellitet i tid: samlebånd, der hvert steg jobber med ulike instruksjoner.\n" +
      "- Parallellitet i rom: superskalar utføring, der flere instruksjoner utføres samtidig i ulike enheter.\n" +
      "Superskalare samlebånd bruker begge.",
  },
];
