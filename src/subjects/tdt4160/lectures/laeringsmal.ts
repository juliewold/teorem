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
  // Forelesning 2 dekker T1.3, T1.4, og de delene av T2.1 og T2.2 som hører til forelesning 2.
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
  // Ekstraforelesning 2 dekker T4.2 (sekvensiell logikk). Ordlyden er fra læringsutbyttedokumentet.
  e2: [
    { kode: "T4.2", tekst: "Studenten skal kunne beskrive oppførselen til komponentene SR-lås, D-lås, og D-vippe.", temaer: [1, 2] },
    { kode: "T4.2", tekst: "Studenten skal kunne konstruere registre og registerfiler med kombinatoriske og sekvensielle logiske komponenter (kunne gjengi og forklare figur A.8.8 og figur A.8.9).", temaer: [3] },
    { kode: "T4.2", tekst: "Studenten skal kunne forklare hva en tilstandsmaskin er og beskrive hvordan den implementeres i maskinvare (kunne gjengi og forklare figur A.10.3).", temaer: [4] },
    { kode: "T4.2", tekst: "Studenten skal kunne forklare funksjonen til klokkesignalet i en datamaskin og begrepet «kritisk sti».", temaer: [1, 2] },
  ],
  // Forelesning 4 dekker alle fire punktene i T3.1 (enkeltsykelprosessor). Eksamensutvidelser står i temaene, men er ikke egne mål.
  f4: [
    { kode: "T3.1", tekst: "Studenten skal kunne forklare begrepene datasti og kontrollenhet.", temaer: [1, 2, 3] },
    { kode: "T3.1", tekst: "Studenten skal kunne forklare mikroarkitekturen til enkeltsykelprosessoren (kunne gjengi og forklare figur 4.21).", temaer: [2] },
    { kode: "T3.1", tekst: "Studenten skal kunne sette opp rett kontrollord for en instruksjon, inkludert korrekt bruk av «don’t care».", temaer: [3, 4] },
    { kode: "T3.1", tekst: "Studenten skal kunne identifisere instruksjonstype fra et kontrollord.", temaer: [3, 4] },
  ],
  // Forelesning 5 dekker T3.3 (aritmetisk-logisk enhet). Flyttallsregning står i forelesning 6, og den delen er markert som delvis.
  f5: [
    { kode: "T3.3", tekst: "Studenten skal kunne konstruere en 32-bit aritmetisk-logisk enhet (ALU) som kan gjøre addisjon og subtraksjon samt logisk AND og OR og nulldeteksjon (gjengi og forklare figurene A.5.7, A.5.8, og A.5.12).", temaer: [1, 2, 3, 4] },
    { kode: "T3.3", tekst: "Studenten skal kunne utføre multiplikasjon og divisjon av binære tall og beskrive hvordan disse implementeres i maskinvare.", temaer: [5] },
    { kode: "T3.3", tekst: "Studenten skal kunne oppgi fordeler og ulemper med å representere tall i et «fixed-point» format.", temaer: [6] },
    { kode: "T3.3", tekst: "Studenten skal kunne motivere for hvorfor vi trenger flyttall og beskrive prinsippene for hvordan addisjon og multiplikasjon med flyttallsverdier utføres i maskinvare.", temaer: [6], delvis: "Motivasjonen er her. Regning med flyttall står i forelesning 6." },
    { kode: "T3.3", tekst: "Studenten skal kunne konvertere fra desimaltall til flyttall og motsatt.", temaer: [], delvis: "Står i forelesning 6." },
    { kode: "T3.3", tekst: "Studenten skal kjenne til hvordan man implementerer SIMD-instruksjoner og hva de brukes til.", temaer: [5] },
  ],
  // Forelesning 6 dekker resten av T3.3 (flyttall) og T4.1 (flersykelprosessor), og begynner på T4.2 (kritisk sti).
  f6: [
    { kode: "T3.3", tekst: "Studenten skal kunne motivere for hvorfor vi trenger flyttall og beskrive prinsippene for hvordan addisjon og multiplikasjon med flyttallsverdier utføres i maskinvare.", temaer: [1, 3], delvis: "Prinsippene står her. Kretsene for skifter, adder og avrunder på bitnivå er ikke tegnet." },
    { kode: "T3.3", tekst: "Studenten skal kunne konvertere fra desimaltall til flyttall og motsatt.", temaer: [1, 2] },
    { kode: "T4.1", tekst: "Studenten skal kunne forklare mikroarkitekturen til en flersykelprosessor (kunne gjengi og forklare figur e.4.5.4).", temaer: [4], delvis: "Datastien er forenklet. Den fullstendige figuren e.4.5.4 i læreboken er ikke gjengitt her." },
    { kode: "T4.1", tekst: "Studenten skal kunne forklare hvorfor kontrollenheten til flersykelprosessoren blir en tilstandsmaskin.", temaer: [5] },
    { kode: "T4.1", tekst: "Studenten skal kunne beskrive sammenhengen mellom kontrollordet til flersykelprosessoren og tilstanden i tilstandsmaskinen.", temaer: [5] },
    { kode: "T4.1", tekst: "Studenten skal kunne beskrive fordeler og ulemper ved flersykelprosessoren sammenliknet med enkeltsykelprosessoren.", temaer: [4, 6] },
    { kode: "T4.2", tekst: "Studenten skal kunne forklare funksjonen til klokkesignalet i en datamaskin og begrepet «kritisk sti».", temaer: [6], delvis: "Kritisk sti står her. Klokkesignalet og D-vippen står i ekstraforelesning 2." },
  ],
  // Forelesning 7 dekker T5.1 (samlebåndsprosessor med 5 steg). Forwarding, stans og prediksjon står i forelesning 8.
  f7: [
    { kode: "T5.1", tekst: "Studenten skal kunne beskrive fordeler og ulemper ved samlebåndsprosessoren sammenliknet med flersykelprosessoren og enkeltsykelprosessoren.", temaer: [1] },
    { kode: "T5.1", tekst: "Studenten skal kunne forklare hvordan oppstartskostnad og balanse mellom steg i samlebåndet påvirker ytelse.", temaer: [1, 3, 5] },
    { kode: "T5.1", tekst: "Studenten skal kunne beskrive forskjellen mellom avhengigheter og farer samt gjengi de tre hovedgruppene av farer (strukturfarer, datafarer, og kontrollfarer).", temaer: [6] },
    { kode: "T5.1", tekst: "Studenten skal kjenne til de fire overordnede strategiene for å håndtere farer (unngåelse, videresending, stans, og prediksjon).", temaer: [6], delvis: "Strategiene nevnes her. Videresending, stans og prediksjon forklares i forelesning 8." },
    { kode: "T5.1", tekst: "Studenten skal kunne forklare den grunnleggende mikroarkitekturen til 5-stegs samlebåndsprosessoren (kunne gjengi og forklare figur 4.43).", temaer: [2, 3], },
    { kode: "T5.1", tekst: "Studenten skal kunne forklare hvordan kontroll implementeres i 5-stegs samlebåndsprosessoren.", temaer: [4] },
    { kode: "T5.1", tekst: "Studenten skal kunne forklare hvordan videresending og stans kan brukes til å håndtere datafarer samt kunne analysere hvordan strategiene påvirker prosessorens ytelse.", temaer: [6], delvis: "Datafarene vises her. Løsningene og analysen står i forelesning 8." },
    { kode: "T5.1", tekst: "Studenten skal kunne forklare hvordan kontrollfarer kan håndteres med stans og prediksjon samt analysere hvordan strategiene påvirker prosessorens ytelse.", temaer: [6], delvis: "Kontrollfaren vises her. Stans, prediksjon og analysen står i forelesning 8." },
  ],
  // Forelesning 8 dekker strategiene for å løse farer. Videresending, stans og prediksjon står her, og er ikke lenger «delvis» i F7.
  f8: [
    { kode: "T5.1", tekst: "Studenten skal kunne beskrive forskjellen mellom avhengigheter og farer samt gjengi de tre hovedgruppene av farer (strukturfarer, datafarer, og kontrollfarer).", temaer: [1] },
    { kode: "T5.1", tekst: "Studenten skal kjenne til de fire overordnede strategiene for å håndtere farer (unngåelse, videresending, stans, og prediksjon).", temaer: [1, 2, 3] },
    { kode: "T5.1", tekst: "Studenten skal kunne forklare hvordan videresending og stans kan brukes til å håndtere datafarer samt kunne analysere hvordan strategiene påvirker prosessorens ytelse.", temaer: [2] },
    { kode: "T5.1", tekst: "Studenten skal kunne forklare hvordan kontrollfarer kan håndteres med stans og prediksjon samt analysere hvordan strategiene påvirker prosessorens ytelse.", temaer: [3] },
    { kode: "T5.2", tekst: "Studenten skal kunne forklare begrepene unntak og avbrudd, inkludert presise unntak.", temaer: [4] },
    { kode: "T5.2", tekst: "Studenten skal kunne beskrive hvordan presise unntak kan implementeres i 5-stegssamlebåndet.", temaer: [4] },
    { kode: "T5.2", tekst: "Studenten skal kjenne til prinsippene bak hvordan presise unntak implementeres i prosessorer som utfører instruksjoner ut-av-rekkefølge.", temaer: [4], delvis: "Prinsippene for ut-av-rekkefølge står i forelesning 9." },
  ],
  // Forelesning 9 dekker prosessorer med høyere ytelse (T5.3), ut-av-rekkefølge og speculation (T5.2 og T5.3), og
  // lokalitet og minnehierarki (T6.1). Hurtigbuffer, aksesstid og skriveprinsipper står i forelesning 10 og 11.
  f9: [
    { kode: "T5.2", tekst: "Studenten skal kjenne til prinsippene bak hvordan presise unntak implementeres i prosessorer som utfører instruksjoner ut-av-rekkefølge.", temaer: [3, 4] },
    { kode: "T5.3", tekst: "Studenten skal kunne beskrive hvordan en prosessor utnytter parallellitet i tid og parallellitet i rom.", temaer: [1] },
    { kode: "T5.3", tekst: "Studenten skal kunne gjenkjenne og beskrive RAW, WAW og WAR farer og avhengighetene som skaper dem.", temaer: [2] },
    { kode: "T5.3", tekst: "Studenten skal forstå prinsippene bak hvordan «register renaming» fjerner WAW og WAR farer.", temaer: [2] },
    { kode: "T5.3", tekst: "Studenten skal kjenne til fordeler og ulemper med «static multi-issue» prosessorer.", temaer: [1] },
    { kode: "T5.3", tekst: "Studenten skal kjenne til prinsippene bak hvordan prosessorer som utfører instruksjoner ut av rekkefølge («out of order») implementeres («dynamic multi-issue»).", temaer: [3] },
    { kode: "T5.3", tekst: "Studenten skal kunne forklare begrepet «speculation».", temaer: [4] },
    { kode: "T6.1", tekst: "Studenten skal kunne forklare begrepene lokalitet i tid og lokalitet i rom og vite hvorfor lokalitet oppstår.", temaer: [6] },
    { kode: "T6.1", tekst: "Studenten skal forstå hvordan og hvorfor et hierarki av minner kan gi illusjonen av ett stort og raskt minne.", temaer: [6] },
    { kode: "T6.1", tekst: "Studenten skal forstå hvordan vi konstruerer et direktetilordnet hurtigbuffer, og hvordan det kan utvides til blokker med mer enn ett ord.", temaer: [6], delvis: "Dette står i forelesning 10." },
    { kode: "T6.1", tekst: "Studenten kunne forklare hvordan hurtigbuffere kan integreres i en samlebåndsarkitektur.", temaer: [6], delvis: "Dette står i forelesning 10." },
    { kode: "T6.1", tekst: "Studenten skal kjenne til prinsippene for hvordan hurtigbuffere håndterer skriveoperasjoner.", temaer: [6], delvis: "Dette står i forelesning 10." },
    { kode: "T6.1", tekst: "Studenten skal kunne beregne hvordan minneaksesstid påvirker datamaskinens ytelse.", temaer: [6], delvis: "Dette står i forelesning 10." },
  ],
  // Forelesning 10 dekker minneteknologier (T6.2) og hurtigbuffer, adresseinndeling, skriving, aksesstid og lokalitet (T6.1).
  // T6.3 (TLB og virtuelt minne) står i forelesning 11.
  f10: [
    { kode: "T6.2", tekst: "Studenten skal kunne forklare begrepene volatilt og ikke-volatilt minne samt statisk og dynamisk minne.", temaer: [1] },
    { kode: "T6.2", tekst: "Studenten skal kjenne til omtrentlig aksesstid og kostnad per bit for SRAM, DRAM, Flash, og magnetisk disk og kunne forklare hvordan dette påvirker hvordan teknologiene brukes i minnehierarkiet.", temaer: [1] },
    { kode: "T6.2", tekst: "Studenten skal kunne konstruere et SRAM minne fra grunnleggende kombinatoriske og sekvensielle komponenter (kunne gjengi og forklare figur A.9.3).", temaer: [1], delvis: "4×2-oppbygningen med dekoder og latcher vises i tema 10.1. Skrivesignal og tristate-utgang fra figur A.9.3 forklares i teksten." },
    { kode: "T6.2", tekst: "Studenten skal kunne beskrive prinsippene for hvordan vi konstruerer DRAM minner (kunne gjengi og forklare figur A.9.5 og A.9.6).", temaer: [1], delvis: "Cellen (figur A.9.5) vises i tema 10.1. Brikkeoppbyggingen med rad- og kolonneadressering (figur A.9.6) forklares i teksten, ikke som figur." },
    { kode: "T6.1", tekst: "Studenten skal forstå hvordan vi konstruerer et direktetilordnet hurtigbuffer (kunne gjengi og forklare figur 5.10) samt hvordan det kan utvides til å håndtere hurtigbufferblokker som består av mer enn ett ord.", temaer: [2, 3], delvis: "Figuren står i læreboken." },
    { kode: "T6.1", tekst: "Studenten kunne forklare hvordan hurtigbuffere kan integreres i en samlebåndsarkitektur.", temaer: [5] },
    { kode: "T6.1", tekst: "Studenten skal kjenne til prinsippene for hvordan hurtigbuffere håndterer skriveoperasjoner.", temaer: [5] },
    { kode: "T6.1", tekst: "Studenten skal kunne beregne hvordan minneaksesstid påvirker datamaskinens ytelse.", temaer: [6] },
    { kode: "T6.1", tekst: "Studenten skal kunne beregne hvordan treffraten i flernivå-hurtigbuffere påvirker den gjennomsnittlige aksesstiden.", temaer: [6] },
    { kode: "T6.1", tekst: "Studenten skal forstå hvorfor settassosiative og fullassosiative hurtigbuffere kan øke treffraten, og hvordan de konstrueres (gjengi og forklar figur 5.18).", temaer: [4], delvis: "Figuren står i læreboken." },
    { kode: "T6.1", tekst: "Studenten skal kjenne til hvordan man på programvarenivå kan påvirke treffraten i hurtigbuffere.", temaer: [7] },
  ],
  // Forelesning 11 dekker virtuelt minne (T6.3). T6.1-punktet om ytelse utvides her med TLB, sidetabell og sidefeil.
  f11: [
    { kode: "T6.3", tekst: "Studenten skal kunne forklare hvordan virtuelle adresser oversettes til fysiske adresser, inkludert arbeidsfordelingen mellom maskinvare og programvare.", temaer: [1, 2] },
    { kode: "T6.3", tekst: "Studenten skal kunne forklare hvordan et «Translation Lookaside Buffer (TLB)» brukes til å implementere rask adresseoversettelse.", temaer: [3] },
    { kode: "T6.3", tekst: "Studenten skal kunne forklare hvordan virtuelt minne kan brukes til å beskytte prosesser fra hverandres minneaksesser.", temaer: [4] },
    { kode: "T6.3", tekst: "Studenten skal kunne forklare hvordan sidefeil håndteres.", temaer: [4] },
    { kode: "T6.3", tekst: "Studenten skal kunne forklare hva en virtuell maskin er.", temaer: [5] },
    { kode: "T6.1", tekst: "Studenten skal kunne beregne hvordan minneaksesstid påvirker datamaskinens ytelse.", temaer: [5], delvis: "Utvidet her med TLB, sidetabell og sidefeil. Det grunnleggende står i forelesning 10." },
  ],
  // Forelesning 12 dekker alle punktene under T7 (parallelle datamaskiner). Ordlyden er den offisielle fra læringsutbyttedokumentet for 2026.
  f12: [
    { kode: "T7.1", tekst: "Studenten skal kunne forklare hvorfor det er enklere å utnytte parallellitet mellom uavhengige program enn innad i ett program.", temaer: [1] },
    { kode: "T7.1", tekst: "Studenten skal kunne bruke Amdahls lov til å analysere skalerbarheten til parallelle programmer.", temaer: [2] },
    { kode: "T7.1", tekst: "Studenten skal kjenne til konseptene sterk og svak skalering og kunne bruke dem til å vurdere skalerbarheten til ulike applikasjoner.", temaer: [2] },
    { kode: "T7.1", tekst: "Studenten skal kunne forklare Flynns taksonomi og kunne gi eksempler på SISD, SIMD, og MIMD maskiner.", temaer: [1] },
    { kode: "T7.1", tekst: "Studenten skal kunne bruke Roofline-modellen og konseptet operasjonsintensitet til å analysere hvorvidt en applikasjon er minnebundet eller beregningsbundet på en gitt datamaskin.", temaer: [6] },
    { kode: "T7.2", tekst: "Studenten kan beskrive den overordnede arkitekturen til multiprosessorer med delt minne og distribuert minne samt kjenne til deres styrker og svakheter.", temaer: [3] },
    { kode: "T7.2", tekst: "Studenten skal kunne beskrive den overordnede arkitekturen til en flerkjerneprosessor og kunne motivere for hvorfor arkitekturen er som den er.", temaer: [3] },
    { kode: "T7.2", tekst: "Studenten skal kunne forklare hvorfor synkronisering er nødvendig og de grove trekkene i hvordan synkronisering implementeres.", temaer: [3] },
    { kode: "T7.2", tekst: "Studenten skal kjenne til behovet for å holde hurtigbuffere koherente og de grove trekkene i hvordan det løses.", temaer: [4] },
    { kode: "T7.2", tekst: "Studenten skal kunne beskrive minnekonsistensproblemet og kjenne til de grove trekkene i hvordan det løses.", temaer: [4] },
    { kode: "T7.3", tekst: "Studenten skal vite hva en heterogen datamaskin er og kunne forklare hvorfor datamaskiner med høy ytelse typisk er heterogene.", temaer: [5] },
    { kode: "T7.3", tekst: "Studenten skal kunne forklare den overordnede arkitekturen til grafikkprosessorer (GPUer) samt kunne beskrive programmeringsmodellen som benyttes når man bruker GPUer til generell beregning.", temaer: [5] },
    { kode: "T7.3", tekst: "Studenten skal kunne beskrive likheter og forskjeller mellom GPUer, vektorprosessorer, og SIMD-instruksjoner.", temaer: [5] },
    { kode: "T7.3", tekst: "Studenten skal kunne forklare hva en domenespesifikk akselerator (DSA) er og motivere for hvorfor disse kan oppnå høyere ytelse enn mer generelle arkitekturer (altså CPUer og GPUer).", temaer: [5] },
  ],
  // Forelesning 3 fullfører T2.1 (prinsipp 3, maskinkode, formater og kontrollflyt i minnet) og dekker T2.3 og T2.4.
  f3: [
    { kode: "T2.1", tekst: "Studenten kjenner til de tre designprinsippene for instruksjonssettdesign og deres motivasjon.", temaer: [1], delvis: "Prinsipp 1 og 2 står i F2. Prinsipp 3 står her." },
    { kode: "T2.1", tekst: "Studenten kan oversette fra assemblyinstruksjoner til maskinkode (og omvendt).", temaer: [1] },
    { kode: "T2.1", tekst: "Studenten kjenner til instruksjonsformatene i RISC-V og kan forklare hvorfor de er definert slik de er.", temaer: [1] },
    { kode: "T2.1", tekst: "Studenten forstår hvordan instruksjoner lagres i minnet og hvordan dette utnyttes til å implementere kontrollflyt.", temaer: [2] },
    { kode: "T2.3", tekst: "Studenten vet hvilke oppgaver som skal utføres ved et funksjonskall og kan forklare konseptet kallkonvensjon.", temaer: [3] },
    { kode: "T2.3", tekst: "Studenten kjenner RISC-V minnekartet (kan gjengi og forklare figur 2.13).", temaer: [3] },
    { kode: "T2.3", tekst: "Studenten forstår forskjellen på statiske og dynamiske data.", temaer: [3] },
    { kode: "T2.4", tekst: "Studenten kjenner til hvordan tekst representeres i en datamaskin.", temaer: [4] },
    { kode: "T2.4", tekst: "Studenten skal vite hvordan vi håndterer store konstanter og (unngår) lange hopp (PC-relativ adressering).", temaer: [4] },
    { kode: "T2.4", tekst: "Studenten skal kunne forklare RISC-Vs fire adressemodi.", temaer: [4] },
    { kode: "T2.4", tekst: "Studenten skal kunne forklare skrittene involvert i oversettelse og oppstart av programmer (kunne gjengi og forklare figur 2.20).", temaer: [4] },
  ],
};

export function laeringsmalForTema(lecKey: string, temaId: number): Laeringsmal[] {
  return (LAERINGSMAL_FOR_FORELESNING[lecKey] ?? []).filter(mal => mal.temaer.includes(temaId));
}
