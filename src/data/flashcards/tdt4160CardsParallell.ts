// TDT4160: kort om parallelle datamaskiner: Flynns taksonomi, Amdahls lov, Roofline, multiprosessorer med
// cachekoherens (MSI), GPU-er og domenespesifikke akseleratorer. Kildene er forelesning F12, GPU-gjesteforelesningen,
// læreboka (kap. 6 og 7) og eksamensoppgavene om parallelle datamaskiner. Figurkort ligger i tdt4160CardsFigur.ts.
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
    slug: "tdt4160-flynn-mimd", ...FLYNN,
    question: "Hvilken Flynn-klasse passer en flerkjerneprosessor som kjører ulike programmer samtidig?",
    answer: "MIMD",
    explanation:
      "MIMD har mange instruksjonsstrømmer og mange datastrømmer. Hver kjerne henter sine egne instruksjoner og jobber på sine egne data.",
    distractors: ["SISD", "SIMD", "MISD"],
  },
  {
    slug: "tdt4160-flynn-gpu", ...FLYNN,
    question: "Hvilken Flynn-klasse passer best til en grafikkprosessor (GPU)?",
    answer: "SIMD",
    explanation:
      "Én instruksjon brukes på mange dataelementer samtidig. GPU-er bruker i praksis en variant som kalles SIMT.",
    distractors: ["SISD", "MISD", "MIMD"],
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
    slug: "tdt4160-amdahl-grense", ...FLYNN,
    question: "Hva er den største speedupen Amdahls lov gir når antall prosessorer går mot uendelig?",
    answer: "$\\dfrac{1}{1 - p}$, der $p$ er den parallelliserbare andelen.",
    explanation: "Når $s$ blir stor, går $p/s$ mot 0, og speedupen begrenses av den seriell delen.",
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
    slug: "tdt4160-warp", ...GPU,
    question: "Hva er en warp i en GPU?",
    answer:
      "En gruppe tråder som kjører samme instruksjon samtidig, men på ulike data.\n" +
      "Planleggeren i GPU-en velger hvilken warp som kjøres, og bytter raskt mellom warper for å skjule minneforsinkelser.",
  },
  {
    slug: "tdt4160-warp-divergens", ...GPU,
    question: "Hva skjer ved grenskjøring (divergens) i en warp?",
    answer:
      "Trådene i warpen skal kjøre samme instruksjon. Når de tar ulike veier i et hopp, kjøres de ulike veiene etter hverandre.\n" +
      "Tråder som ikke er aktive i en gren, står stille mens den andre grenen kjøres.",
    explanation: "Divergens gir lavere utnyttelse av GPU-en, fordi noen tråder bruker tid uten å gjøre nyttig arbeid.",
  },
  {
    slug: "tdt4160-address-coalescing", ...GPU,
    question: "Hva er address coalescing i en GPU?",
    answer:
      "Minneforespørsler fra trådene i en warp samles til færrest mulig minnetransaksjoner når adressene ligger nær hverandre.\n" +
      "Dermed utnyttes minnebåndbredden bedre.",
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
    slug: "tdt4160-minne-vs-regne-begrenset", ...ROOF,
    question: "Hva er forskjellen mellom et minnebegrenset og et regnebegrenset program?",
    answer:
      "- Minnebegrenset: lav operasjonell intensitet. Ytelsen begrenses av minnebåndbredden.\n" +
      "- Regnebegrenset: høy operasjonell intensitet. Ytelsen begrenses av toppytelsen til prosessoren.",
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
    slug: "tdt4160-koherens-nodvendig", ...KOH,
    question: "Hvorfor er cachekoherens nødvendig?",
    answer:
      "Uten koherens kan en kjerne lese en utdatert verdi, og programmet gir feil svar.\n" +
      "Koherensprotokollen sørger for at en skriving blir synlig for alle kjerner, og at bare én kjerne kan skrive til en blokk om gangen.",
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
    slug: "tdt4160-msi-lesmiss-i", ...KOH,
    question: "Hva skjer i MSI ved en lesemiss i tilstand I?",
    answer:
      "Blokken hentes via bussen, og tilstanden settes til S. Hvis en annen kjerne har blokken i M, må den skrives tilbake først.",
  },
  {
    slug: "tdt4160-msi-skriv-s", ...KOH,
    question: "Hva skjer i MSI når en kjerne skriver til en blokk som er i tilstand S?",
    answer:
      "Kjernen sender en bussmelding (BusUpgr) som ugyldiggjør de andre kopiene. Tilstanden går til M.",
    explanation: "Kjernen har allerede blokken, så den trenger ikke hente den på nytt.",
  },
  {
    slug: "tdt4160-msi-buss-les-m", ...KOH,
    question: "Hva skjer i MSI når en annen kjerne leser en blokk som er i tilstand M?",
    answer:
      "Eieren skriver blokken tilbake til minnet, og både eierens kopi og den nye kopien går til S.",
  },
  {
    slug: "tdt4160-msi-buss-skriv-m", ...KOH,
    question: "Hva skjer i MSI når en annen kjerne skriver til en blokk som er i tilstand M?",
    answer:
      "Eieren skriver blokken tilbake til minnet, og sin kopi går til I. Den nye skriveren får blokken i tilstand M.",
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
  {
    slug: "tdt4160-flerkjerne-cache", ...KOH,
    question: "Hvilke cachenivåer er private per kjerne, og hvilke er delt?",
    answer:
      "L1 og L2 er vanligvis private per kjerne. Den siste cachen før minnet (LLC, ofte L3) er delt mellom kjernene.",
    explanation: "Den delte cachen gjør at kjernene kan dele data uten å gå til hovedminnet.",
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
];
