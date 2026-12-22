// TDT4160: kort om samlebåndsprosessoren: datasti, tidsdiagram, farer, forwarding, kontrollfarer,
// unntak og høytytelsesprosessorer. Kildene er forelesning F7–F8, læreboka (kap. 4.5–4.10) og eksamensoppgavene.
// Figurer brukes bare der de støtter forklaringen.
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
    slug: "tdt4160-pipeline-tidsdiagram", ...PIPE,
    question: "Hva viser et tidsdiagram for samlebånd, og hva ser man i det?",
    answer:
      "For hver instruksjon og hver klokkesyklus vises hvilket steg instruksjonen er i.\n" +
      "Diagrammet viser overlapping mellom instruksjonene, og eventuelle stall (stalls) og flush (flushes).",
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
    slug: "tdt4160-stall-vs-flush", ...FARE,
    question: "Hva er forskjellen mellom stall og flush?",
    answer:
      "- Stall: holder en instruksjon tilbake i sitt steg, mens instruksjonene som allerede er lenger fremme i samlebåndet fortsetter.\n" +
      "- Flush: fjerner instruksjoner som allerede er hentet inn i samlebåndet, for eksempel etter et tatt hopp som ble predikert feil.",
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
    slug: "tdt4160-unntak-vs-avbrudd", ...KFARE,
    question: "Hva er forskjellen mellom unntak (exception) og avbrudd (interrupt)?",
    answer:
      "- Unntak: skyldes instruksjonen selv, for eksempel ulovlig instruksjon, overflyt eller sidefeil.\n" +
      "- Avbrudd: kommer fra en ekstern enhet, for eksempel tastatur eller nettverkskort, og er ikke knyttet til én bestemt instruksjon.",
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
    slug: "tdt4160-statisk-vs-dynamisk-multi-issue", ...HOY,
    question: "Hva er forskjellen mellom static og dynamic multi-issue?",
    answer:
      "- Static multi-issue: kompilatoren bestemmer hvilke instruksjoner som utføres samtidig.\n" +
      "- Dynamic multi-issue: maskinvaren finner uavhengige instruksjoner under kjøring, og kan utføre dem ut av rekkefølge.",
  },
];
