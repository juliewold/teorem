// TDT4160: kort om ytelse, datamaskintyper, de sju store idéene og hva som ligger under overflaten.
// Kildene er forelesning F1, læringsmålene for 2026, læreboka (kap. 1) og eksamensoppgavene.
import type { TdtCard } from "./tdt4160Cards.ts";

const CPU = { topic: "Introduksjon og ytelse", subtopic: "CPU-tid og speedup" } as const;
const OVER = { topic: "Introduksjon og ytelse", subtopic: "Under overflaten" } as const;

export const tdt4160CardsYtelse: TdtCard[] = [
  // ---- CPU-tid og speedup ------------------------------------------------------------------------------
  {
    slug: "tdt4160-cpu-tid-formel", ...CPU,
    question: "Hva er formelen for CPU-tid, og hva betyr hver faktor?",
    answer:
      "$\\text{CPU-tid} = \\text{IC} \\cdot \\text{CPI} \\cdot T_{\\text{klokke}}$\n" +
      "- IC: antall instruksjoner som kjøres\n" +
      "- CPI: gjennomsnittlig antall klokkesykluser per instruksjon\n" +
      "- $T_{\\text{klokke}}$: lengden på én klokkesyklus, $T = 1/f$",
    explanation:
      "Programmet kjører IC instruksjoner. Hver instruksjon bruker CPI sykluser i snitt, og hver syklus varer $T_{\\text{klokke}}$. " +
      "Formelen er den eneste man trenger for å sammenligne to maskiner på samme program.",
  },
  {
    slug: "tdt4160-cpi-gjennomsnitt", ...CPU,
    question: "Hvordan regnes gjennomsnittlig CPI ut fra instruksjonsmiksen?",
    answer:
      "$\\text{CPI} = \\sum_i f_i \\cdot \\text{CPI}_i$\n" +
      "- $f_i$: andelen av instruksjonstype $i$ i programmet (summen av $f_i$ er 1)\n" +
      "- $\\text{CPI}_i$: antall sykluser som instruksjonstype $i$ bruker",
    explanation:
      "Samme formel brukes for flersykel- og samlebåndsprosessorer. For et samlebånd er ideell CPI 1, og faktisk CPI øker med stall og flush.",
  },
  {
    slug: "tdt4160-speedup-definisjon", ...CPU,
    question: "Hva er speedup, og hvordan regnes den ut?",
    answer:
      "$\\text{Speedup} = T_{\\text{gammel}} / T_{\\text{ny}}$\n" +
      "Speedup større enn 1 betyr at den nye løsningen er raskere.",
    explanation: "Speedup måler forholdet mellom utførelsestid før og etter en forbedring, for det samme programmet.",
  },
  {
    slug: "tdt4160-kjoretid-gjennomstromning", ...CPU,
    question: "Hva er forskjellen mellom kjøretid og gjennomstrømning (throughput)?",
    answer:
      "- Kjøretid: hvor lang tid én jobb tar fra start til slutt\n" +
      "- Gjennomstrømning: hvor mange jobber som fullføres per tidsenhet",
    explanation:
      "Et samlebånd øker gjennomstrømningen, men gjør ikke den enkelte instruksjonen raskere. Den går fortsatt gjennom alle stegene.",
  },
  {
    slug: "tdt4160-ytelse-effekt-energi", ...CPU,
    question: "Hvordan henger ytelse, effekt og energi sammen?",
    answer:
      "Energi = effekt · tid, og effekt er energi per tidsenhet.\n" +
      "Høyere ytelse krever ofte høyere effekt. Effekt og varme begrenser hvor mye en prosessor kan gjøre, så effekt er like viktig som ytelse.",
    explanation: "Brikken blir varm av effekten, og kjøling setter en øvre grense for klokkefrekvens og ytelse.",
  },

  // ---- Datamaskintyper og de 7 store idéene -----------------------------------------------------------

  // ---- Under overflaten ---------------------------------------------------------------------------------
  {
    slug: "tdt4160-lagret-program", ...OVER,
    question: "Hva er lagret-program-prinsippet, og hvorfor er det viktig?",
    answer:
      "Instruksjoner og data lagres i det samme minnet. CPU-en henter instruksjoner fra minnet og utfører dem i rekkefølge, styrt av programtelleren.",
    explanation: "Programmer kan endres og kjøres på samme maskinvare uten at maskinvaren må bygges om.",
  },
  {
    slug: "tdt4160-fem-hovedkomponenter", ...OVER,
    question: "List de fem hovedkomponentene i en datamaskin og deres funksjon.",
    answer:
      "- Inndata: tar inn data fra omverdenen\n" +
      "- Utdata: sender data til omverdenen\n" +
      "- Minne: lagrer instruksjoner og data\n" +
      "- Kontrollenhet: styrer hva som skal utføres og i hvilken rekkefølge\n" +
      "- Datamaskin (datapath): utfører operasjonene, med ALU og registre",
  },
  // ---- Parallelle datamaskiner og ytelse ----------------------------------------------------------------
];
