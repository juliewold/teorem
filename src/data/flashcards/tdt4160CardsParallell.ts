// TDT4160: kort om parallelle datamaskiner: Flynns taksonomi, Amdahls lov, Roofline, multiprosessorer med
// cachekoherens (MSI), GPU-er og domenespesifikke akseleratorer. Kildene er forelesning F12, GPU-gjesteforelesningen,
// læreboka (kap. 6 og 7) og eksamensoppgavene om parallelle datamaskiner.
import type { TdtCard } from "./tdt4160Cards.ts";

const FLYNN = { topic: "Parallelle datamaskiner", subtopic: "Flynn og Amdahls lov" } as const;
const ROOF = { topic: "Parallelle datamaskiner", subtopic: "Roofline" } as const;
const KOH = { topic: "Parallelle datamaskiner", subtopic: "Multiprosessorer og cachekoherens" } as const;
const GPU = { topic: "Parallelle datamaskiner", subtopic: "GPU og akseleratorer" } as const;

export const tdt4160CardsParallell: TdtCard[] = [
  // ---- Flynn og Amdahls lov ----------------------------------------------------------------------------
  {
    slug: "tdt4160-flynn-klasser", ...FLYNN,
    question: "Hva er de fire klassene i Flynns taksonomi?",
    answer:
      "- SISD: én instruksjonsstrøm og én datastrøm (en vanlig enkeltkjerne)\n" +
      "- SIMD: én instruksjonsstrøm og mange datastrømmer (vektorenheter, GPU-er)\n" +
      "- MISD: mange instruksjonsstrømmer og én datastrøm (sjelden)\n" +
      "- MIMD: mange instruksjonsstrømmer og mange datastrømmer (flerkjerneprosessorer)",
  },
  {
    slug: "tdt4160-amdahl-formel", ...FLYNN,
    question: "Hva er Amdahls lov, og hva betyr symbolene?",
    answer:
      "$\\text{Speedup} = \\dfrac{1}{(1 - p) + \\dfrac{p}{s}}$\n" +
      "- $p$: andelen av programmet som kan parallelliseres\n" +
      "- $s$: speedupen for den parallelle delen, for eksempel antall prosessorer\n" +
      "- $1 - p$: den seriell delen, som ikke kan parallelliseres",
    explanation: "Den seriell delen blir ikke raskere, og den bestemmer den øvre grensen for speedup.",
  },
  {
    slug: "tdt4160-amdahl-konsekvens", ...FLYNN,
    question: "Hva er konsekvensen av Amdahls lov for flerkjerneprosessorer?",
    answer:
      "Seriell kode begrenser speedupen, uansett hvor mange kjerner som legges til. Hvis en stor andel av programmet er seriell, blir gevinsten liten.\n" +
      "Derfor må programmer parallelliseres grundig, og seriell kode må minimeres.",
  },
  {
    slug: "tdt4160-simt", ...FLYNN,
    question: "Hva er SIMT (single instruction, multiple threads)?",
    answer:
      "Mange tråder kjører samme instruksjon samtidig, men hver tråd har egne registre og egne dataelementer.\n" +
      "Det er GPU-ens modell, som ligner SIMD men gir programmereren trådbasert programmering.",
  },
  {
    slug: "tdt4160-akselerator", ...GPU,
    question: "Hva er en akselerator, og hvorfor brukes den?",
    answer:
      "En akselerator er spesialisert maskinvare som gjør én type oppgave mer effektivt enn en generell prosessor, for eksempel en GPU eller en domenespesifikk akselerator.\n" +
      "Den brukes fordi CPU-er er generelle og dermed ikke like effektive for spesialiserte oppgaver.",
  },
  {
    slug: "tdt4160-heterogen", ...GPU,
    question: "Hva er en heterogen datamaskin, og hvorfor er dagens datamaskiner heterogene?",
    answer:
      "En heterogen datamaskin har prosesseringselementer med ulike egenskaper, for eksempel CPU-er, GPU-er og domenespesifikke akseleratorer (DSA).\n" +
      "Dagens datamaskiner er heterogene fordi ytelsen til generelle CPU-er øker mindre per generasjon. Spesialiserte akseleratorer gir mye høyere ytelse og lavere energiforbruk for bestemte oppgaver.",
    explanation: "Ideen er at hver oppgave kjøres på den enheten som er best egnet til den. CPU-en styrer resten.",
  },
  {
    slug: "tdt4160-dsa-strategier", ...GPU,
    question: "Hvilke to strategier brukes for å oppnå høy effektivitet i domenespesifikke akseleratorer (DSA)?",
    answer:
      "1. Tilpass minnet til oppgaven: bruk egne buffere og strømmelesing av store datamengder i stedet for generelle hurtigbuffere.\n" +
      "2. Tilpass datatypene: bruk ikke flere bit enn nødvendig. Det gir mindre og raskere ALU-er og minner.",
    explanation: "Begge strategiene reduserer arbeidet per operasjon, og det er grunnen til at en DSA kan bruke mindre energi enn en generell CPU.",
  },
  {
    slug: "tdt4160-uma-numa", ...GPU,
    question: "Hva er forskjellen mellom UMA og NUMA?",
    answer:
      "- UMA (uniform memory access): alt minnet har lik tilgangstid for alle prosessorene.\n" +
      "- NUMA (non-uniform memory access): tilgangstiden avhenger av hvilken minnedel som aksesseres. Tilgang til minne i en annen node er tregere enn lokal tilgang.",
  },

  // ---- Roofline ----------------------------------------------------------------------------------------
  {
    slug: "tdt4160-roofline-formel", ...ROOF,
    question: "Hva er den oppnåelige ytelsen i Roofline-modellen?",
    answer:
      "$\\min(P_{\\text{topp}},\\, I \\cdot B)$\n" +
      "- $P_{\\text{topp}}$: toppytelsen til maskinen\n" +
      "- $I$: operasjonell intensitet til programmet\n" +
      "- $B$: minnebåndbredden",
    explanation: "Den minste av de to grensene avgjør ytelsen: enten regnekapasiteten, eller hvor raskt data kan leveres fra minnet.",
  },
  {
    slug: "tdt4160-roofline-intensitet", ...ROOF,
    question: "Hva er operasjonell intensitet?",
    answer:
      "Antall flyttallsoperasjoner per byte som hentes fra minnet.\n" +
      "Lav intensitet betyr at programmet bruker mye minne per operasjon, og høy intensitet betyr at det gjenbruker data godt.",
  },
  {
    slug: "tdt4160-roofline-ridge", ...ROOF,
    question: "Hva er knekkpunktet (ridge point) i Roofline-modellen?",
    answer:
      "Intensiteten der de to grensene møtes: $I = P_{\\text{topp}} / B$.\n" +
      "Til venstre for knekkpunktet er programmet minnebegrenset. Til høyre er det regnebegrenset.",
  },
  {
    slug: "tdt4160-roofline-tiltak", ...ROOF,
    question: "Hvordan kan ytelsen økes for et minnebegrenset program?",
    answer:
      "Øk den operasjonelle intensiteten, for eksempel ved å gjenbruke data i hurtigbuffer, forbedre datalokaliteten og redusere antall minneaksesser.\n" +
      "Å øke toppytelsen hjelper lite for et minnebegrenset program.",
  },

  // ---- Multiprosessorer og cachekoherens ---------------------------------------------------------------
  {
    slug: "tdt4160-koherensproblem", ...KOH,
    question: "Hva er cachekoherensproblemet, og hvorfor oppstår det?",
    answer:
      "Flere kjerner kan ha egne kopier av samme minneadresse i sine cacher. Når én kjerne skriver til sin kopi, kan de andre kopiene bli utdaterte.\n" +
      "Problemet er å sikre at alle kjerner ser en konsistent verdi for samme adresse.",
  },
  {
    slug: "tdt4160-msi-tilstander", ...KOH,
    question: "Hva er de tre tilstandene i MSI-protokollen?",
    answer:
      "- Modified (M): blokken er endret og bare denne kjernen har den. Minnet er utdatert.\n" +
      "- Shared (S): blokken er lest og kan finnes i flere cacher. Den er lik minnet.\n" +
      "- Invalid (I): blokken er ugyldig, og kjernen må hente den på nytt før den kan brukes.",
  },
  {
    slug: "tdt4160-synkronisering", ...KOH,
    question: "Hvorfor trenger flere kjerner låser og synkroniseringsprimitiver?",
    answer:
      "For at bare én kjerne skal oppdatere en delt variabel om gangen.\n" +
      "Atomiske instruksjoner, for eksempel test-and-set eller compare-and-swap, gjør at lesing og skriving skjer uten avbrudd. Låser bygges på dem.",
  },
  {
    slug: "tdt4160-flerkjerne-utfordringer", ...KOH,
    question: "Hvilke utfordringer har flerkjerneprosessorer, og hvordan kan de løses?",
    answer:
      "- Parallellisering: seriell kode begrenser speedupen (Amdahl). Løses ved å skrive parallelle programmer og minimere den seriell delen.\n" +
      "- Cachekoherens: kopier av samme blokk i ulike cacher kan bli utdaterte. Løses med en koherensprotokoll, for eksempel MSI.\n" +
      "- Synkronisering: kjerner må ikke oppdatere delte data samtidig. Løses med atomiske instruksjoner og låser.\n" +
      "- Minnekonsistens: rekkefølgen av skrivinger kan se ulik ut for ulike kjerner. Løses med en konsistensmodell og synkroniseringsinstruksjoner.\n" +
      "- Minnebåndbredde og effekt: kjernene deler minnet, og båndbredden blir en flaskehals. Løses med store delte cacher, bedre datalokalitet og akseleratorer.",
  },

  // ---- GPU og akseleratorer ----------------------------------------------------------------------------
  {
    slug: "tdt4160-gpu-kjennetegn", ...GPU,
    question: "Hva kjennetegner en GPU sammenlignet med en CPU?",
    answer:
      "- Mange enkle kjerner som utfører samme instruksjon på mange dataelementer (SIMT).\n" +
      "- Optimalisert for gjennomstrømning, ikke for lav latens for én tråd.\n" +
      "- Mye av brikken brukes til regnekjerner, og mindre til kontrollogikk og store cacher.",
  },
  // ---- Minnekonsistens, delt og distribuert minne (tillegg) ----------------------------------------------
  {
    slug: "tdt4160-minnekonsistens", ...KOH,
    question: "Hva er minnekonsistens, og hvordan skiller det seg fra cachekoherens?",
    answer:
      "- Koherens gjelder én minneadresse: alle kjerner må se skrivingene til den adressen i en rimelig rekkefølge.\n" +
      "- Konsistens gjelder rekkefølgen av operasjoner på ulike adresser. Den bestemmer hvilke rekkefølger som er lovlige, og maskinen må sørge for at bare de lovlige kan oppstå.",
    explanation: "Konsistensmodellen er avtalen mellom maskinvare og programmerer om hvilke rekkefølger som kan observeres.",
  },
  {
    slug: "tdt4160-delt-vs-distribuert-minne", ...KOH,
    question: "Hva er forskjellen mellom multiprosessorer med delt minne og med distribuert minne?",
    answer:
      "- Delt minne: alle prosessorer deler ett adresserom. Det er enkelt å programmere, men vanskelig å skalere, og koherens og synkronisering må håndteres.\n" +
      "- Distribuert minne: hver prosessor har sitt eget minne, og prosessorene kommuniserer ved å sende meldinger. Det skalerer bedre, men programmeringen blir mer krevende.",
  },

  // ---- SIMD (tillegg) ------------------------------------------------------------------------------------
  {
    slug: "tdt4160-simd-instruksjoner", ...FLYNN,
    question: "Hva er SIMD-instruksjoner, og hva brukes de til?",
    answer:
      "SIMD-instruksjoner utfører samme operasjon på flere dataelementer samtidig, for eksempel fire 32-bit tall i ett register.\n" +
      "De brukes til oppgaver der samme operasjon gjøres på mange data, for eksempel bilde-, lyd- og grafikkbehandling.",
  },
  { slug: "tdt4160-msi-s-til-m", ...KOH, figureKey: "t4160-msi:msi-quiz", question: "Hva er overgangen markert med ? fra S til M ved PrWr, og hvilken bussmelding sendes?", answer: "BusUpgr. Kjernen har allerede kopien, så den sender BusUpgr for å ugyldiggjøre de andre kopiene, og går til M." },
];
