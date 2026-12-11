import { type ReactNode } from "react";
import { LosningSteg, Steg } from "../shared/eksamenskort";
import { Oppgavekort } from "../shared/oppgavekort";
import { f12Stil, type F12Rolle } from "./lec12-farger";
import { FigurAkseleratorOppsett } from "./lec12-visuelt";
import { cpiEnkeltkjerne, grenseFlerkjerne } from "./lec12-logikk";

// Eksamenskortene i forelesning 12. Oppgavene er omskrevet med egne ord, og tallene er kontrollert mot kildene.
// Hvert kort sier om løsningen følger sensorveiledningen eller løsningsforslaget, og der det finnes et avvik står det i kildenoten.


// Eksamenskortet i forelesning 12 er sammenleggbart og lukket som standard, slik Oppgavekort er i resten av TDT4160.
// Kilden splittes på « · », så koden står først og tittelen etter. Poeng, gitte opplysninger og ting studenten ikke trenger
// står i oppgaveteksten.
function Eksamenskort({ kilde, del, oppgave, gitt = [], kunne = [], ikkeNodvendig = [], finne, merk, kildenote, losning, svar }: {
  kilde: string;
  del?: string;
  oppgave: ReactNode;
  gitt?: string[];
  kunne?: string[];
  ikkeNodvendig?: string[];
  finne?: ReactNode;
  merk?: ReactNode;
  kildenote?: ReactNode;
  losning: ReactNode;
  svar: ReactNode;
}) {
  const [kode, tittel] = kilde.split(" · ");
  return (
    <Oppgavekort
      kilde={tittel ? kode : "Eksamen"}
      tittel={tittel ?? kode}
      oppgave={<>
        {oppgave}
        {del && <p><strong>Poeng:</strong> {del}</p>}
        {gitt.length > 0 && <p><strong>Gitt:</strong> {gitt.join(" · ")}</p>}
        {finne && <div><strong>Finn:</strong> {finne}</div>}
        {ikkeNodvendig.length > 0 && <p><strong>Trenger du ikke:</strong> {ikkeNodvendig.join(" · ")}</p>}
        {merk}
      </>}
      kunne={kunne}
      losning={<>{kildenote && <p className="t4160-f12-merk">{kildenote}</p>}{losning}</>}
      svar={svar}
    />
  );
}

// Mellomverdi med F12-rolle. Samme farger som i figurene, og samme tekstfarge som brikkene i resten av forelesningen.
function Tall({ rolle, children }: { rolle: F12Rolle; children: ReactNode }) {
  const s = f12Stil(rolle);
  return <span className="t4160-ek-tall" style={{ background: s.bg, color: s.tekst, borderColor: s.c }}>{children}</span>;
}
// ---- K25 oppgave 5.1: Flynn-klassifisering av GPU-en ----

export function EksamenK25Flynn() {
  return (
    <Eksamenskort
      kilde="K25 oppgave 5.1 · Flynns taksonomi"
      del="5 poeng"
      oppgave={<p>Forklar prinsippene bak Flynns taksonomi. Hvordan klassifiserer du en grafikkprosessor, og hvorfor?</p>}
      kunne={["SISD, SIMD, MISD og MIMD", "Hva en instruksjonsstrøm og en datastrøm er"]}
      finne={<p>De to dimensjonene i Flynns taksonomi, og hvilken klasse en GPU hører til.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="To dimensjoner" hvorfor="Klassen bestemmes av om maskinen har én eller flere instruksjonsstrømmer, og én eller flere datastrømmer. Det gir fire kombinasjoner.">
            <div className="t4160-f12-flynn-grid" aria-label="Flynns fire klasser">
              <span className="t4160-f12-flynn-celle"><strong>SISD</strong>: én instruksjon, én datastrøm</span>
              <span className="t4160-f12-flynn-celle"><strong>SIMD</strong>: én instruksjon, mange datastrømmer</span>
              <span className="t4160-f12-flynn-celle"><strong>MISD</strong>: mange instruksjoner, én datastrøm</span>
              <span className="t4160-f12-flynn-celle"><strong>MIMD</strong>: mange instruksjoner, mange datastrømmer</span>
            </div>
          </Steg>
          <Steg tittel="Hva en GPU gjør" hvorfor="Klassen avgjøres av hva maskinen gjør, ikke av hvor mange enheter den har.">
            <p>Hver instruksjonsstrøm i en GPU brukes på mange datastrømmer samtidig. Den har altså <Tall rolle="instruksjon">én instruksjonsstrøm</Tall> og <Tall rolle="data">mange datastrømmer</Tall>.</p>
          </Steg>
          <Steg tittel="Klassifisering" hvorfor="Det er én instruksjonsstrøm som brukes på mange data. Det er definisjonen av SIMD.">
            <p>En GPU er <Tall rolle="resultat">SIMD</Tall>.</p>
          </Steg>
        </LosningSteg>
      }
      kildenote={<>Følger sensorveiledningen: en GPU klassifiseres vanligvis som SIMD, og andre godt begrunnede svar gir uttelling.</>}
      svar={<p>Flynns taksonomi deler maskiner etter antall instruksjonsstrømmer og datastrømmer: SISD, SIMD, MISD og MIMD. En GPU har én instruksjonsstrøm som brukes på mange datastrømmer, så den er <strong>SIMD</strong>.</p>}
    />
  );
}

// ---- D25 oppgave 8.2: SISD mot SIMD og forgrening ----

export function EksamenD25SimdForgrening() {
  return (
    <Eksamenskort
      kilde="D25 oppgave 8.2 · SISD og SIMD"
      del="6 poeng"
      oppgave={<p>Hva er den viktigste forskjellen mellom en SISD-maskin og en SIMD-maskin? Nevn en fordel og en utfordring med SIMD-maskiner.</p>}
      gitt={["SIMD-maskinen behandler fire dataelementer, d0 til d3, om gangen", "Operasjonen legger til 1 på d0 og d1, og trekker fra 1 på d2 og d3"]}
      kunne={["Hva maskering betyr", "Hvorfor en instruksjon kan hentes én gang for mange data"]}
      finne={<p>Forskjellen, én fordel, og hvordan forgrening løses når elementene tar ulike grener.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Forskjellen" hvorfor="Det er antall datastrømmer som én instruksjon behandler, som skiller dem.">
            <p>SISD: én instruksjon på <Tall rolle="data">ett</Tall> dataelement. SIMD: én instruksjon på <Tall rolle="data">mange</Tall> dataelementer.</p>
          </Steg>
          <Steg tittel="Fordel" hvorfor="Kostnaden ved å hente og dekode én instruksjon blir fordelt på mange elementer, så effektiviteten øker.">
            <p>Henting og dekoding er <Tall rolle="resultat">delt</Tall> over alle banene.</p>
          </Steg>
          <Steg tittel="Utfordring: forgrening" hvorfor="Alle banene deler samme instruksjon. Den ene grenen må kjøres først, og den andre etterpå, mens de andre banene er maskert.">
            <p>Første sykel: d0 + 1 og d1 + 1, med d2 og d3 <Tall rolle="advarsel">maskert</Tall>.</p>
            <p>Andre sykel: d2 − 1 og d3 − 1, med d0 og d1 <Tall rolle="advarsel">maskert</Tall>.</p>
            <p>Det blir to sykler, mot én uten forgrening.</p>
          </Steg>
        </LosningSteg>
      }
      kildenote={<>Følger løsningsforslaget. Faglærers anmerkning gir inntil 2 poeng for forskjell, fordel og utfordring hver for seg, og alle tre momentene må besvares.</>}
      svar={<p>SISD utfører én operasjon på ett dataelement, og SIMD utfører én operasjon på flere. En fordel er at henting og dekoding av én instruksjon deles over mange elementer. En utfordring er forgrening: elementene som tar ulik gren, må kjøres i to omganger med maskering.</p>}
    />
  );
}

// ---- K25 oppgave 5.2: utfordringer i flerkjerneprosessorer ----

export function EksamenK25Flerkjerne() {
  return (
    <Eksamenskort
      kilde="K25 oppgave 5.2 · Flerkjerneprosessorer"
      del="5 poeng"
      oppgave={<p>Nevn én sentral utfordring i flerkjerneprosessorer, og forklar kort hvordan den løses.</p>}
      kunne={["Synkronisering med lås og atomære instruksjoner", "Hurtigbufferkoherens og konsistens"]}
      finne={<p>En utfordring, og en kort forklaring på hvordan den løses.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Velg én utfordring" hvorfor="Kjernene deler minne, og det gir de tre problemene synkronisering, koherens og konsistens.">
            <p>Vi velger <Tall rolle="advarsel">hurtigbufferkoherens</Tall>.</p>
          </Steg>
          <Steg tittel="Problemet" hvorfor="To kjerner kan ha hver sin kopi av samme adresse. Uten koherens kan kopiene bli ulike.">
            <p>Én kjerne skriver til en blokk, mens en annen har en eldre kopi.</p>
          </Steg>
          <Steg tittel="Løsningen" hvorfor="En koherensprotokoll sørger for at bare én kjerne kan skrive til en blokk om gangen. Andre kopier blir ugyldige.">
            <p>Protokoller som <Tall rolle="tilstand">MSI</Tall> gir en kjerne eksklusiv tilgang før den skriver.</p>
          </Steg>
        </LosningSteg>
      }
      kildenote={<>Følger sensorveiledningen. Den gir poeng for alle velbegrunnede forslag, og nevner synkronisering, hurtigbufferkoherens og minnekonsistens.</>}
      svar={<p>Hurtigbufferkoherens er en utfordring: kjerner kan ha ulike verdier for samme adresse. Den løses med en koherensprotokoll, for eksempel MSI, der en kjerne må få eksklusiv tilgang før den skriver.</p>}
    />
  );
}

// ---- K25 oppgave 5.3: heterogen datamaskin ----

export function EksamenK25Heterogen() {
  return (
    <Eksamenskort
      kilde="K25 oppgave 5.3 · Heterogen datamaskin"
      del="5 poeng"
      oppgave={<p>Hva er en heterogen datamaskin? Hvorfor er dagens datamaskiner heterogene?</p>}
      kunne={["Heterogen betyr enheter med ulike egenskaper", "Hvorfor en CPU er generell, og hva det koster"]}
      finne={<p>Definisjonen av en heterogen datamaskin, og begrunnelsen for at dagens maskiner er det.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Definisjon" hvorfor="Heterogen betyr ulike typer enheter. I en homogen maskin er alle prosessorene like.">
            <p>Enhetene kan være CPU-er, GPU-er og domenespesifikke akseleratorer (DSA-er).</p>
          </Steg>
          <Steg tittel="Hvorfor" hvorfor="CPU-er er laget for å være generelle, og det gjør dem dyre per oppgave. Spesialiserte enheter gjør det de er gode til raskere og mer effektivt.">
            <p>Forbedringen av CPU-er har stoppet opp, så ytelsen må komme fra <Tall rolle="resultat">spesialiserte enheter</Tall>. CPU-en tar resten.</p>
          </Steg>
        </LosningSteg>
      }
      kildenote={<>Følger sensorveiledningen: alle godt begrunnede svar gir uttelling. Løsningen er skrevet ut i to trinn.</>}
      svar={<p>En heterogen datamaskin har enheter med ulike egenskaper, for eksempel CPU, GPU og DSA. Dagens datamaskiner er heterogene fordi CPU-er ikke blir raskere nok av seg selv, og fordi spesialiserte enheter gir mer ytelse per energi.</p>}
    />
  );
}

// ---- K25 oppgave 5.4: strategier i DSA-er ----

export function EksamenK25Dsa() {
  return (
    <Eksamenskort
      kilde="K25 oppgave 5.4 · Domenespesifikke akseleratorer"
      del="5 poeng"
      oppgave={<p>Forklar to strategier som gir høy effektivitet i domenespesifikke akseleratorer (DSA-er).</p>}
      kunne={["Tilpasse minne og datatyper til domenet"]}
      finne={<p>To strategier, og en kort forklaring på hver.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Velg to" hvorfor="Sensoren godtar to av fem strategier. Andre godt begrunnede svar gir også poeng.">
            <p>Vi bruker <Tall rolle="resultat">tilpass minnesystemet</Tall> og <Tall rolle="resultat">ikke bruk flere bit enn nødvendig</Tall>.</p>
          </Steg>
          <Steg tittel="Tilpass minnesystemet" hvorfor="Minnet kan få båndbredde og størrelse som passer domenet, for eksempel dedikerte minner til vektene i en KI-akselerator.">
            <p>Minnet er laget for oppgaven, ikke for alle oppgaver.</p>
          </Steg>
          <Steg tittel="Ikke bruk flere bit enn nødvendig" hvorfor="Mindre datatyper gir flere operasjoner per klokkesykel og mindre minnetrafikk per operasjon.">
            <p>I KI er <Tall rolle="data">4, 8 eller 16 bit</Tall> vanlig.</p>
          </Steg>
        </LosningSteg>
      }
      kildenote={<>Følger sensorveiledningen. Den godtar to av fem strategier, og andre godt begrunnede svar gir poeng. Eksemplene om KI-akseleratorer er egne.</>}
      svar={<p>To strategier er å tilpasse minnesystemet til domenet, og å ikke bruke flere bit i datatypen enn nødvendig. For eksempel bruker KI-akseleratorer ofte 4, 8 eller 16 bit.</p>}
    />
  );
}

// ---- 22D oppgave 1.4: koherens når mange kjerner deler minne ----

export function Eksamen22DKoherens() {
  return (
    <Eksamenskort
      kilde="22D oppgave 1.4 · Koherens"
      del="Del 1.4 av oppgave 1, som totalt gir 12 poeng"
      oppgave={
        <p>
          En prosessor har 512 kjerner, og hver har sin egen L1-cache. Hovedminnet er 8 GB. Du skriver et flertrådet program som behandler et 128 GB datasett, uten operativsystem.
          Fire kjerner jobber med samme GB av datasettet. Resultatet er fullt av feil. Hvilke antakelser om minnehierarkiet kan ha ført til problemet?
        </p>
      }
      merk={<p className="t4160-f12-merk">Oppgaven er på nynorsk. Her er den skrevet på bokmål.</p>}
      gitt={["512 kjerner, hver med egen L1-cache", "Hovedminne 8 GB", "Datasett 128 GB", "Ingen operativsystem"]}
      kunne={["Koherens mellom cache-er", "Minnebarrierer og synkronisering"]}
      finne={<p>Hvilken antakelse om minnet som ikke holder når flere kjerner skriver til samme del.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Ulike kopier" hvorfor="Hver kjerne har sin egen L1-cache. Når to kjerner skriver til samme adresse, kan kopiene bli ulike.">
            <p>Kjernene ser <Tall rolle="advarsel">ulike verdier</Tall> for samme adresse.</p>
          </Steg>
          <Steg tittel="Hvorfor det skjer her" hvorfor="Fire kjerner jobber med samme GB. Da leser og skriver de samme adresser, så delingen er kjernen i problemet.">
            <p>Ingen koherens mellom cache-ene er den mest åpenbare antakelsen.</p>
          </Steg>
          <Steg tittel="Løsningen" hvorfor="En kjerne må se oppdateringene fra en annen før den bruker dem.">
            <p><Tall rolle="synk">Minnebarrierer</Tall> og andre synkroniseringsmekanismer.</p>
          </Steg>
        </LosningSteg>
      }
      kildenote={<>Følger sensorveiledningen. Svar som problematiserer at flere kjerner jobber med samme del av minnet, premieres. Minnebarrierer er nevnt som løsning.</>}
      svar={<p>Antakelsen som ikke holder, er at cache-ene er koherente. Når fire kjerner jobber med samme del av minnet, kan de se ulike verdier. Løsningen er minnebarrierer og andre synkroniseringsmekanismer.</p>}
    />
  );
}

// ---- 22K oppgave 9: CPI og flerkjerne ----

export function Eksamen22KCpi() {
  const cpi1 = cpiEnkeltkjerne(345622, 10_000_000, 10);
  const grense = grenseFlerkjerne(cpi1, 452123, 10_000_000, 14);
  return (
    <Eksamenskort
      kilde="22K oppgave 9 · CPI og flerkjerne"
      del="5 poeng"
      oppgave={
        <p>
          En samlebåndsprosessor med én kjerne har CPI 1, bortsett fra bom i cachen. Profilen viser 345 622 L1-bom av 10 000 000 aksesser, og bomstraffen er 10 klokkesykler.
          En flerkjerneprosessor har en lignende L1-cache og MSI-koherens. Den har 452 123 bom av 10 000 000 aksesser, og bomstraffen er 14 klokkesykler. En treff gir én klokkesykel.
          Hvor lav CPI må flerkjerneprosessoren ha før det lønner seg å gå bort fra én kjerne?
        </p>
      }
      gitt={["Enkeltkjerne: 345 622 bom av 10 000 000, straff 10", "Flerkjerne: 452 123 bom av 10 000 000, straff 14", "Treff: 1 klokkesykel"]}
      ikkeNodvendig={["Detaljene i MSI-protokollen"]}
      kunne={["CPI = 1 + bomrate · straff", "Å sammenligne to CPI-er"]}
      finne={<p>CPI for én kjerne, og hvilken CPI flerkjerne må være under.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="CPI for én kjerne" hvorfor="Hver aksess er en bom eller en treff. Grunnkostnaden er 1 klokkesykel per instruksjon, og bommene legger til straffen.">
            <p>CPI = 1 + (345 622 / 10 000 000) · 10 = 1 + 0,0345622 · 10 = <Tall rolle="resultat">{cpi1.toFixed(4).replace(".", ",")}</Tall></p>
          </Steg>
          <Steg tittel="Grensen for flerkjerne" hvorfor="Flerkjerneprosessoren må være raskere, så CPI-en må være lavere enn 1,3456. Vi trekker fra bomdelen først, og får grensen for den delen som ikke er bom.">
            <p>
              1,3456 &gt; X + (452 123 / 10 000 000) · 14, og bomdelen er 0,0452123 · 14 = 0,6330. Da er <Tall rolle="advarsel">X &lt; 1,3456 − 0,6330 = {grense.toFixed(4).replace(".", ",")}</Tall>.
            </p>
          </Steg>
          <Steg tittel="Svaret" hvorfor="Grensen er den delen av CPI-en som ikke er bom. Den må være under 0,71 for at flerkjerne skal være bedre.">
            <p>CPI-en må være under <Tall rolle="resultat">0,71</Tall> i den delen som ikke er bom.</p>
          </Steg>
        </LosningSteg>
      }
      kildenote={
        <>
          Løsningsforslaget skriver 1,36 for CPI for én kjerne, men regningen gir 1,3456, som avrundet til to desimaler er 1,35. Grensen 0,71 stemmer bare med 1,3456: med 1,36 ville den blitt 0,73. Vi har brukt 1,3456 i regningen.
        </>
      }
      svar={<p>CPI for én kjerne er 1,35. Flerkjerneprosessoren må ha en CPI under 1,35 for å være bedre, og den delen som ikke er bom, må være under 0,71.</p>}
    />
  );
}

// ---- K24 oppgave 5.1: program C på akselerator ----

export function EksamenK24ProgramC() {
  return (
    <Eksamenskort
      kilde="K24 oppgave 5.1 · Akselerator, program C"
      del="10 poeng"
      oppgave={
        <>
          <p>
            Odd Rune vil få lavest mulig kjøretid for program C. Programmet har et datasett på 8 GB, 10 operasjoner per byte og en utdata på 1 GB.
            Figuren viser CPU-en og akseleratoren med hvert sitt minne. Gjør de nødvendige antakelsene.
          </p>
          <FigurAkseleratorOppsett />
        </>
      }
      gitt={["Datasett 8 GB, 10 Ops/B, utdata 1 GB", "CPU: 2 GOps/s, minne 32 GB/s", "Akselerator: 10 GOps/s, minne 512 GB/s", "Buss mellom CPU og akselerator: 4 GB/s"]}
      kunne={["Når en oppgave er beregningsbundet eller minnebundet", "Speedup som forhold mellom kjøretider"]}
      finne={<p>Kjøretiden på CPU og på akselerator, og hvilken enhet som gir lavest kjøretid.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="CPU" hvorfor="Minnetid og beregningstid skjer parallelt, så den lengste bestemmer kjøretiden.">
            <p>Minne: 8 / 32 = 0,25 s. Beregning: 8 · 10 = 80 GOps, og 80 / 2 = <Tall rolle="tilstand">40 s</Tall>.</p>
            <p>40 s er større enn 0,25 s, så programmet er beregningsbundet på CPU-en.</p>
          </Steg>
          <Steg tittel="Akselerator" hvorfor="Alle overføringer skjer over den svakeste bussen, og de legges til beregningen. Beregningen tar den lengste av beregning og minne.">
            <p>Inn: 8 / 4 = <Tall rolle="synk">2 s</Tall>. Beregning: 80 / 10 = <Tall rolle="resultat">8 s</Tall>. Minne: 8 / 512 = 0,016 s. Ut: 1 / 4 = <Tall rolle="synk">0,25 s</Tall>.</p>
          </Steg>
          <Steg tittel="Total tid" hvorfor="Overføringen inn skjer før beregningen, og overføringen ut skjer etter. Beregningen er den lengste delen, så den teller.">
            <p>2 + 8 + 0,25 = <Tall rolle="resultat">10,25 s</Tall>.</p>
          </Steg>
          <Steg tittel="Speedup" hvorfor="Overføringene tar tid, så speedup blir mindre enn 5. Det er et eksempel på Amdahls lov: den delen som ikke blir raskere, begrenser gevinsten.">
            <p>40 / 10,25 = <Tall rolle="resultat">3,9</Tall>. Akseleratoren er 5 ganger raskere i beregningen, men ikke for hele programmet.</p>
          </Steg>
        </LosningSteg>
      }
      kildenote={
        <>
          Løsningsforslaget skriver minnetiden på akseleratoren som 0,01 s. Regnestykket 8 GB / 512 GB/s gir 0,0156 s, som er en avrundingsfeil i løsningsforslaget. Minnetiden kjører parallelt med beregningen, så den lengste av dem, 8 s, bestemmer tiden. Feilen endrer derfor ikke totaltiden 10,25 s eller konklusjonen.
        </>
      }
      merk={<p className="t4160-f12-merk">Oppgave 5 gir 20 poeng. Del 5.1 gir 10 poeng.</p>}
      svar={<p>Program C bør kjøres på akseleratoren. Kjøretiden blir 10,25 s mot 40 s på CPU-en, altså en speedup på 3,9. Gevinsten er mindre enn 5 fordi overføringene tar tid, og det er Amdahls lov i praksis.</p>}
    />
  );
}

// ---- K24 oppgave 5.2: program D på CPU ----

export function EksamenK24ProgramD() {
  return (
    <Eksamenskort
      kilde="K24 oppgave 5.2 · Akselerator, program D"
      del="10 poeng"
      oppgave={<p>Odd Rune vil få lavest mulig kjøretid for program D. Datasettet er 2 GB, programmet gjør 0,5 operasjoner per byte, og utdata er 1 GB. Bruk figuren i oppgave 5.1, og gjør de nødvendige antakelsene.</p>}
      gitt={["Datasett 2 GB, 0,5 Ops/B, utdata 1 GB", "Samme maskin som i 5.1"]}
      kunne={["Når en oppgave er beregningsbundet eller minnebundet", "Når overføringene er større enn gevinsten"]}
      finne={<p>Kjøretiden på CPU og på akselerator, og hvilken enhet som bør brukes.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="CPU" hvorfor="Det er den lengste av minne og beregning som bestemmer kjøretiden.">
            <p>Minne: 2 / 32 = 0,06 s. Beregning: 2 · 0,5 = 1 GOps, og 1 / 2 = <Tall rolle="tilstand">0,5 s</Tall>.</p>
          </Steg>
          <Steg tittel="Akselerator" hvorfor="Overføringene inn og ut legges til, og beregningen er den lengste av de to delene.">
            <p>Inn: 2 / 4 = <Tall rolle="synk">0,5 s</Tall>. Beregning: 1 / 10 = <Tall rolle="resultat">0,1 s</Tall>. Minne: 2 / 512 = 0,004 s. Ut: 1 / 4 = <Tall rolle="synk">0,25 s</Tall>.</p>
            <p>Total: 0,5 + 0,1 + 0,25 = <Tall rolle="resultat">0,85 s</Tall>.</p>
          </Steg>
          <Steg tittel="Valg" hvorfor="Overføringene koster mer enn det akseleratoren vinner i beregningen. Datasettet er for lite til å kompensere for det.">
            <p>0,85 s er mer enn 0,5 s, så CPU-en er raskere.</p>
          </Steg>
        </LosningSteg>
      }
      kildenote={<>Løsningen følger løsningsforslaget. Vi har skrevet ut alle mellomregningene.</>}
      svar={<p>Program D bør kjøres på CPU-en. Akseleratoren bruker 0,85 s, mot 0,5 s på CPU-en. Datasettet er for lite til at gevinsten i beregningen dekker overføringstiden. Det er også et eksempel på Amdahls lov.</p>}
    />
  );
}
