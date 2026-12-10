// Læringsmålene for TDT4160 i forelesningene. Ordlyden er den offisielle fra læringsutbyttedokumentet for TDT4160 2026.
// Kodene er T-nummer. Hvert punkt står som eget mål, og de samme punktene vises i temaene.
// `temaer` er temaene i forelesningen der målet undervises.
// `delvis` markerer at målet bare er delvis dekket i denne forelesningen, og hvor resten står.
export type Laeringsmal = { kode: string; tekst: string; temaer: number[]; delvis?: string };

export const LAERINGSMAL_FOR_FORELESNING: Record<string, Laeringsmal[]> = {
  f1: [
    { kode: "T1.1", tekst: "Studenten kjenner til de 7 datamaskintypene og deres viktigste egenskaper.", temaer: [1] },
    { kode: "T1.1", tekst: "Studenten kjenner til de 7 store ideene i datamaskinarkitektur.", temaer: [1] },
    { kode: "T1.1", tekst: "Studenten kan beskrive størrelser med rett prefiks (for eksempel GB og GiB).", temaer: [1] },
    { kode: "T1.2", tekst: "Studenten kjenner rollen til applikasjonsprogramvare og systemprogramvare, herunder operativsystemet og kompilatoren.", temaer: [2] },
    { kode: "T1.2", tekst: "Studenten kan beskrive de fem hovedkomponentene i en datamaskin.", temaer: [2] },
    { kode: "T1.2", tekst: "Studenten kan forklare prinsippet om lagrede program.", temaer: [2] },
    { kode: "T1.2", tekst: "Studenten kan gjengi produksjonsprosessen for integrerte kretser.", temaer: [2] },
  ],
  // Forelesning 2 dekker T1.3, T1.4, og de delene av T2.1 og T2.2 som står i lysarkene for forelesning 2.
  // Resten av T2.1 (instruksjonsformater, maskinkode, lagring av instruksjoner og kontrollflyt) står i forelesning 3.
  f2: [
    { kode: "T1.3", tekst: "Studenten kjenner til de viktigste ytelsesmetrikkene i datamaskinarkitektur.", temaer: [1] },
    { kode: "T1.3", tekst: "Studenten forklarer forskjellen på kjøretid og gjennomstrømning og velge den mest hensiktsmessige for gitte arkitekturoppgaver.", temaer: [1] },
    { kode: "T1.3", tekst: "Studenten kan forklare «The Iron Law» og kan bruke den til å forutsi hvordan endringer i arkitekturen påvirker kjøretid.", temaer: [1] },
    { kode: "T1.3", tekst: "Studenten kjenner til hvordan spenning og klokkefrekvens påvirker effektforbruk og strømforbruk.", temaer: [1] },
    { kode: "T1.3", tekst: "Studenten vet hva en testprogramsamling er og hvorfor de brukes.", temaer: [1] },
    { kode: "T1.4", tekst: "Studenten vet hvorfor stort sett alle datamaskiner i dag har mer enn én prosessorkjerne.", temaer: [2] },
    { kode: "T1.4", tekst: "Studenten kan bruke Amdahl’s lov til å analysere ytelsesforbedring i datamaskiner.", temaer: [2] },
    { kode: "T2.1", tekst: "Studenten kjenner til de tre designprinsippene for instruksjonssettdesign og deres motivasjon.", temaer: [3], delvis: "Delvis i F2: prinsipp 1 og 2. Prinsipp 3 står i F3." },
    { kode: "T2.1", tekst: "Studenten kan oversette fra et høynivåspråk til assemblyinstruksjoner (og omvendt).", temaer: [3] },
    { kode: "T2.1", tekst: "Studenten kan oversette fra assemblyinstruksjoner til maskinkode (og omvendt).", temaer: [3], delvis: "Delvis i F2. Fullføres i F3." },
    { kode: "T2.1", tekst: "Studenten kjenner til instruksjonsformatene i RISC-V og kan forklare hvorfor de er definert slik de er.", temaer: [3], delvis: "Delvis i F2. Fullføres i F3." },
    { kode: "T2.1", tekst: "Studenten forstår hvordan instruksjoner lagres i minnet og hvordan dette utnyttes til å implementere kontrollflyt.", temaer: [3], delvis: "Delvis i F2. Fullføres i F3." },
    { kode: "T2.2", tekst: "Studenten skal kunne representere heltall som binære tall (grunntall 2) og heksadesimale tall (grunntall 16) samt kunne oversette mellom disse og tall i det desimale systemet (grunntall 10).", temaer: [4] },
    { kode: "T2.2", tekst: "Studenten skal kunne representere negative heltall på 2’s komplement form samt kunne oversette mellom dette formatet og tall i det desimale systemet.", temaer: [4] },
    { kode: "T2.2", tekst: "Studenten skal forstå hvorfor fortegnsutvidelse av et tall på 2’s komplement form beholder samme tallverdi.", temaer: [4] },
    { kode: "T2.2", tekst: "Studenten vite hva overflyt er og forstå når det oppstår.", temaer: [4] },
    { kode: "T2.2", tekst: "Studenten skal kunne utføre logiske operasjoner på binære tall, inkludert bitvis AND og OR samt logisk og aritmetisk bitskifting.", temaer: [4], delvis: "Delvis i F2: skift, og AND for maskering. Bitvis AND og OR i alle bit står i E1." },
  ],
  // Ekstraforelesning 1 repeterer T2.2 fra forelesning 2 og tar bitvis AND og OR. Den dekker også T3.2.
  e1: [
    { kode: "T2.2", tekst: "Studenten skal kunne representere heltall som binære tall (grunntall 2) og heksadesimale tall (grunntall 16) samt kunne oversette mellom disse og tall i det desimale systemet (grunntall 10).", temaer: [1], delvis: "Repetisjon fra F2." },
    { kode: "T2.2", tekst: "Studenten skal kunne representere negative heltall på 2’s komplement form samt kunne oversette mellom dette formatet og tall i det desimale systemet.", temaer: [1], delvis: "Repetisjon fra F2." },
    { kode: "T2.2", tekst: "Studenten skal forstå hvorfor fortegnsutvidelse av et tall på 2’s komplement form beholder samme tallverdi.", temaer: [1], delvis: "Repetisjon fra F2." },
    { kode: "T2.2", tekst: "Studenten vite hva overflyt er og forstå når det oppstår.", temaer: [1], delvis: "Også i F2. Her brukes overflyt i binær addisjon." },
    { kode: "T2.2", tekst: "Studenten skal kunne utføre logiske operasjoner på binære tall, inkludert bitvis AND og OR samt logisk og aritmetisk bitskifting.", temaer: [2], delvis: "Bitvis AND og OR er i tema 2. Skift står i F2." },
    { kode: "T3.2", tekst: "Studenten skal kjenne til de logiske portene AND, OR, og inverter og deres symboler samt kunne beskrive oppførselen deres med sannhetstabeller.", temaer: [2] },
    { kode: "T3.2", tekst: "Studenten skal kjenne til symbolene og kunne gjengi sannhetstabellene for kombinerte logiske porter (NAND og NOR) og mer avanserte kretser (multiplekser og dekoder).", temaer: [2, 4] },
    { kode: "T3.2", tekst: "Studenten skal kunne oversette mellom boolske uttrykk på sum-av-produkt form og sannhetstabeller.", temaer: [3] },
    { kode: "T3.2", tekst: "Studenten skal kjenne til konseptet buss og notasjonen for adressering av enkeltlinjer i busser.", temaer: [4] },
  ],
};

export function laeringsmalForTema(lecKey: string, temaId: number): Laeringsmal[] {
  return (LAERINGSMAL_FOR_FORELESNING[lecKey] ?? []).filter(mal => mal.temaer.includes(temaId));
}
