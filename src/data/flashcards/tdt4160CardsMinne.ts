// TDT4160: kort om minnehierarkiet, minneteknologi, hurtigbuffer (cache) og virtuelt minne med TLB.
// Kildene er forelesning F9–F11, læreboka (kap. 5) og eksamensoppgavene om minnesystem og virtuelt minne.
// Ingen kort her regner ut konkrete adresser eller tall: det hører hjemme i oppgavebanken.
import type { TdtCard } from "./tdt4160Cards.ts";

const MHIER = { topic: "Minnesystemet", subtopic: "Minnehierarki og minneteknologi" } as const;
const CACHE = { topic: "Minnesystemet", subtopic: "Hurtigbuffer" } as const;
const VM = { topic: "Minnesystemet", subtopic: "Virtuelt minne og TLB" } as const;

export const tdt4160CardsMinne: TdtCard[] = [
  // ---- Minnehierarki og minneteknologi -----------------------------------------------------------------
  {
    slug: "tdt4160-minnehierarki-grunn", ...MHIER,
    question: "Hvorfor finnes det et minnehierarki?",
    answer:
      "Raskt minne er dyrt og lite, og stort minne er billig og tregt. Hierarkiet gir inntrykk av stor kapasitet og rask tilgang samtidig.\n" +
      "Det fungerer fordi programmer har lokalitet: data som er brukt nylig, brukes ofte igjen.",
  },
  {
    slug: "tdt4160-lokalitet", ...MHIER,
    question: "Hva er temporal og romlig lokalitet, og gi et eksempel på hver?",
    answer:
      "- Temporal (i tid) lokalitet: adresser som er brukt nå, brukes snart igjen. Eksempel: instruksjonene i løkkekroppen hentes i hver iterasjon.\n" +
      "- Romlig (i rom) lokalitet: adresser nær en brukt adresse brukes snart. Eksempel: neste instruksjon ligger rett etter den forrige, og elementene i en tabell leses i rekkefølge.",
  },
  {
    slug: "tdt4160-sram-dram", ...MHIER,
    question: "Hva er forskjellen mellom SRAM og DRAM?",
    answer:
      "- SRAM: 6 transistorer per celle. Raskt, lagrer uten oppfriskning, men dyrt og tar mye plass. Brukes i cacher.\n" +
      "- DRAM: 1 transistor og 1 kondensator per celle. Må oppfriskes med jevne mellomrom, tregere, men billigere og tettere. Brukes som hovedminne.",
  },
  {
    slug: "tdt4160-dram-oppfriskning", ...MHIER,
    question: "Hvorfor må DRAM oppfriskes med jevne mellomrom?",
    answer:
      "Ladningen i kondensatoren i hver celle lekker bort over tid. Verdien må leses og skrives på nytt for å bevares.",
    explanation: "Oppfriskingen skjer automatisk, men den gjør at DRAM ikke er tilgjengelig i de korte øyeblikkene den skjer.",
  },
  {
    slug: "tdt4160-hit-miss", ...MHIER,
    question: "Hva er treff (hit), bom (miss), treffrate og bomrate?",
    answer:
      "- Treff: dataene finnes på dette nivået\n" +
      "- Bom: dataene finnes ikke på dette nivået, og må hentes fra nivået under\n" +
      "- Treffrate: andelen av forespørslene som treffer. Bomrate = $1 - \\text{treffrate}$.",
  },
  {
    slug: "tdt4160-treffid-straffetid", ...MHIER,
    question: "Hva er treffid (hit time) og straffetid (miss penalty)?",
    answer:
      "- Treffid: tiden det tar å hente data fra et nivå ved treff\n" +
      "- Straffetid: tiden det tar å hente blokken fra nivået under etter et bom, pluss å sende den tilbake",
  },
  {
    slug: "tdt4160-amat-formel", ...MHIER,
    question: "Hva er formelen for gjennomsnittlig minneaksesstid (AMAT)?",
    answer: "$\\text{AMAT} = \\text{treffid} + \\text{bomrate} \\cdot \\text{straffetid}$",
    explanation: "Treffiden betales alltid. Straffetiden betales bare ved bom.",
  },
  {
    slug: "tdt4160-amat-flere-nivaa", ...MHIER,
    question: "Hvordan regnes AMAT ut for to nivåer med cache?",
    answer:
      "$\\text{AMAT} = T_{L1} + m_{L1} \\cdot (T_{L2} + m_{L2} \\cdot T_{\\text{minne}})$\n" +
      "- $m_{L2}$ er den lokale bomraten i L2, det vil si andelen av forespørslene som kommer til L2 og bommer der.",
    explanation: "Hvert nivå betaler sin egen treffid. Bare forespørslene som bommer, går videre til neste nivå.",
  },
  {
    slug: "tdt4160-tre-c-misser", ...MHIER,
    question: "Hva er de tre C-ene for cache-misser?",
    answer:
      "- Obligatoriske (compulsory) misser: første gang en blokk brukes, og den ikke kan finnes i cachen.\n" +
      "- Kapasitetsmisser (capacity): cachen er for liten til å holde arbeidssettet, selv med full assosiativitet.\n" +
      "- Konfliktmisser (conflict): flere blokker kolliderer i samme sett, selv om cachen har plass andre steder.",
    explanation: "Konfliktmisser finnes ikke i fullt assosiativ cache. Større blokker kan redusere obligatoriske misser, men øke straffetiden.",
  },

  // ---- Hurtigbuffer (cache) ----------------------------------------------------------------------------
  {
    slug: "tdt4160-cache-tilordning", ...CACHE,
    question: "Hva er forskjellen mellom direkte avbildet, n-veis settassosiativ og fullt assosiativ cache?",
    answer:
      "- Direkte avbildet: hver blokk har én fast plass, gitt av indeksfeltet. Enkel og rask, men blokker kan kollidere.\n" +
      "- N-veis settassosiativ: blokken kan ligge på n plasser i ett sett. Kompromiss mellom fart og bomrate.\n" +
      "- Fullt assosiativ: blokken kan ligge hvor som helst. Lavest bomrate, men dyr å søke i.",
    explanation: "Direkte avbildet er en cache med én vei. Fullt assosiativ er en cache der alle blokkene utgjør ett sett.",
  },
  {
    slug: "tdt4160-sett-og-vei", ...CACHE,
    question: "Hva er et sett og en vei i en assosiativ cache?",
    answer:
      "Et sett er en gruppe blokker som indeksfeltet peker på. Antall veier er antall blokker i hvert sett.\n" +
      "Ved oppslag sjekkes tagene i alle veiene i settet parallelt.",
  },
  {
    slug: "tdt4160-adresse-felt", ...CACHE,
    question: "Hvordan deles en adresse inn i tag, indeks og offset for en cache, og hva brukes hvert felt til?",
    answer:
      "- Offset: velger byten i blokken. Antall bit er $\\log_2(\\text{blokkstørrelse i byte})$.\n" +
      "- Indeks: velger settet. Antall bit er $\\log_2(\\text{antall sett})$.\n" +
      "- Tag: de øverste bitene, som sjekker om blokken i settet er den vi leter etter.",
    explanation: "Tag er resten av adressen: $\\text{adressebit} - \\text{indeksbit} - \\text{offsetbit}$. Indeksen er i de nedre bitene, rett over offset.",
  },
  {
    slug: "tdt4160-antall-blokker-sett", ...CACHE,
    question: "Hvordan regnes antall blokker og antall sett ut for en cache?",
    answer:
      "- Antall blokker = kapasitet / blokkstørrelse\n" +
      "- Antall sett = antall blokker / antall veier",
  },
  {
    slug: "tdt4160-valid-bit", ...CACHE,
    question: "Hva er gyldig-biten (valid bit) i en cache?",
    answer:
      "Gyldig-biten viser om linjen inneholder gyldige data.\n" +
      "Ved oppstart er alle linjer ugyldige, og en linje kan bare treffe hvis gyldig-biten er 1.",
  },
  {
    slug: "tdt4160-begrep-dirty", ...CACHE,
    question: "Hva betyr dirty-biten i en write-back-cache?",
    answer:
      "Den viser at blokken er endret i cachen, og at den må skrives tilbake til neste nivå før den erstattes.\n" +
      "Blokker som ikke er endret, kan kastes uten å skrives tilbake.",
  },
  {
    slug: "tdt4160-skrivestrategi", ...CACHE,
    question: "Hva er forskjellen mellom write-through og write-back?",
    answer:
      "- Write-through: hver skriving går også til neste nivå med en gang. Enkel, men gir mye trafikk.\n" +
      "- Write-back: skrivingen går bare til cachen. Blokken skrives til neste nivå når den erstattes, og bare hvis den er dirty.",
    explanation: "Write-back krever dirty-bit, men reduserer trafikken til neste nivå.",
  },
  {
    slug: "tdt4160-lru", ...CACHE,
    question: "Hva velger LRU-strategien i en assosiativ cache?",
    answer:
      "Ved bom i et fullt sett erstattes blokken som ble brukt for lengst tid siden.\n" +
      "Strategien utnytter temporal lokalitet: blokker som ikke er brukt på lenge, er mindre sannsynlige å bli brukt snart.",
  },
  {
    slug: "tdt4160-assosiativ-hvorfor", ...CACHE,
    question: "Hvorfor bruker man en assosiativ cache, når en direkte avbildet cache er enklere?",
    answer:
      "En assosiativ cache gir færre konfliktmisser, fordi blokker som ville kollidert i direkte avbildet cache kan ligge side om side.\n" +
      "Prisen er flere komparatorer, og ofte litt lengre treffid.",
  },

  // ---- Virtuelt minne og TLB ----------------------------------------------------------------------------
  {
    slug: "tdt4160-virtuelt-minne-formal", ...VM,
    question: "Hvorfor trengs virtuelt minne?",
    answer:
      "- Isolasjon: hvert program har sitt eget adresserom, og kan ikke skrive i andre programmers minne.\n" +
      "- Større adresserom: programmer kan bruke mer minne enn det som finnes fysisk, med disken som lagring.\n" +
      "- Relokering: programmer kan legges på ulike fysiske adresser uten å endres.",
  },
  {
    slug: "tdt4160-virtuell-vs-fysisk", ...VM,
    question: "Hva er forskjellen mellom en virtuell og en fysisk adresse?",
    answer:
      "Programmet bruker virtuelle adresser. Maskinvaren og operativsystemet oversetter dem til fysiske adresser i hovedminnet, via sidetabellen.",
  },
  {
    slug: "tdt4160-sidetabell", ...VM,
    question: "Hva er en sidetabell, og hva inneholder en innførsel?",
    answer:
      "Sidetabellen oversetter virtuelt sidenummer (VPN) til fysisk sidenummer (PPN). Hver innførsel inneholder PPN, en gyldig-bit og tilgangsbit for lesing, skriving og kjøring.",
    explanation: "Sidetabellen ligger i hovedminnet, og hvert program har sin egen.",
  },
  {
    slug: "tdt4160-vpn-ppn", ...VM,
    question: "Hva er VPN og PPN?",
    answer:
      "- VPN: virtuelt sidenummer, de øverste bitene av den virtuelle adressen\n" +
      "- PPN: fysisk sidenummer, som VPN oversettes til",
  },
  {
    slug: "tdt4160-sideforskyvning", ...VM,
    question: "Hvorfor er sideforskyvningen (page offset) lik i virtuell og fysisk adresse?",
    answer:
      "Siden er like stor i begge adresserommene. Sideforskyvningen er de nederste bitene, og de kopieres direkte fra den virtuelle adressen.\n" +
      "Bare sidenummeret oversettes.",
  },
  {
    slug: "tdt4160-sidefeil", ...VM,
    question: "Hva er en sidefeil (page fault), og hva gjør operativsystemet?",
    answer:
      "Den virtuelle siden finnes ikke i hovedminnet. Operativsystemet velger en ledig ramme, henter siden fra disk, oppdaterer sidetabellen og kjører instruksjonen på nytt.",
  },
  {
    slug: "tdt4160-write-back-vm", ...VM,
    question: "Hvorfor brukes write-back og ikke write-through for virtuelt minne?",
    answer:
      "En disk-aksess er svært treg. Sider skrives derfor bare tilbake til disk når de er endret (dirty) og fjernes fra hovedminnet.",
  },
  {
    slug: "tdt4160-tlb", ...VM,
    question: "Hva er en TLB (translation lookaside buffer), og hva lagrer den?",
    answer:
      "En TLB er en liten cache for sidetabellinnførsler. Den lagrer VPN → PPN, og gir PPN når VPN finnes i den (treff).\n" +
      "De fleste oversettelsene skjer dermed uten å lese sidetabellen i hovedminnet.",
  },
  {
    slug: "tdt4160-tlb-hvorfor", ...VM,
    question: "Hvorfor er TLB viktig i systemer med virtuelt minne?",
    answer:
      "Uten TLB ville hver minneaksess trenge en eller flere ekstra minneaksesser for å lese sidetabellen.\n" +
      "Med TLB blir oversettelsen nesten gratis ved treff.",
  },
  {
    slug: "tdt4160-sidetabell-storrelse", ...VM,
    question: "Hvordan regnes antall sider og antall bit i VPN ut for et virtuelt adresserom?",
    answer:
      "- Antall bit i VPN = antall bit i den virtuelle adressen minus antall bit i sideforskyvningen\n" +
      "- Antall sider = $2^{\\text{antall bit i VPN}}$\n" +
      "- Sidetabellen har én innførsel per virtuell side.",
  },
  {
    slug: "tdt4160-vm-beskyttelse", ...VM,
    question: "Hvordan gir virtuelt minne beskyttelse mellom programmer?",
    answer:
      "Sidetabellen har rettighetsbit for lesing, skriving og kjøring for hver side. Et forsøk på å bryte reglene gir et unntak til operativsystemet, som avslutter eller stopper programmet.",
  },
  // ---- Minneteknologier (tillegg) -----------------------------------------------------------------------
  {
    slug: "tdt4160-volatilt-minne", ...MHIER,
    question: "Hva er forskjellen mellom volatilt og ikke-volatilt minne?",
    answer:
      "Volatilt minne mister verdiene når strømmen skrus av, for eksempel SRAM og DRAM.\n" +
      "Ikke-volatilt minne beholder verdiene, for eksempel Flash og magnetiske harddisker.",
  },
  {
    slug: "tdt4160-minneteknologier-kostnad", ...MHIER,
    question: "Hvordan skiller SRAM, DRAM, Flash og magnetisk disk seg i aksesstid og kostnad per bit?",
    answer:
      "- SRAM: raskest, men dyrest per bit. Brukes i cacher.\n" +
      "- DRAM: tregere, men billigere per bit. Brukes som hovedminne.\n" +
      "- Flash: ikke-volatilt og billigere per bit enn DRAM, men mye tregere. Brukes i SSD-er og som lagring.\n" +
      "- Magnetisk disk: billigst per bit, og tregest. Brukes som lagring.",
    explanation: "Hver teknologi passer til et nivå i minnehierarkiet: rask og dyr nær prosessoren, stor og billig lenger unna.",
  },
  {
    slug: "tdt4160-disk-tilgang", ...MHIER,
    question: "Hvorfor er ikke magnetisk disk et random access-minne?",
    answer:
      "For å lese en adresse må lesehodet flyttes til riktig spor, og platen må rotere til riktig sektor. Ulike adresser tar derfor ulik tid å lese.\n" +
      "Det lønner seg å lese mye data når hodet først er på riktig sted.",
  },

  // ---- Hurtigbuffer i samlebånd (tillegg) ----------------------------------------------------------------
  {
    slug: "tdt4160-cache-samleband", ...CACHE,
    question: "Hvordan integreres hurtigbuffere i samlebåndet?",
    answer:
      "- Instruksjonscache brukes i IF-steget.\n" +
      "- Datacache brukes i MEM-steget, for lw og sw.\n" +
      "- Ved bom stanser samlebåndet, til blokken er hentet fra nivået under.",
  },

  // ---- Virtuelle maskiner --------------------------------------------------------------------------------
  {
    slug: "tdt4160-virtuell-maskin", ...VM,
    question: "Hva er en virtuell maskin?",
    answer:
      "En virtuell maskin er et programvarelag som later som den er en fysisk maskin. Gjesteprogrammene kjører isolert fra hverandre og fra den fysiske maskinen.\n" +
      "Flere virtuelle maskiner kan dele én fysisk maskin.",
  },
];
