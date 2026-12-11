import { type ReactNode } from "react";
import { FigurArbeidsfordeling, FigurBrikke, FigurCpuGpu, FigurFlerkjerne, FigurHeterogen, FigurLatens, FigurMsi, FigurParallellitetTyper, FigurSynk, FigurGpuMikro } from "./lec12-visuelt";
import { SimAmdahl, SimFlynn, SimKoherens, SimKonsistens, SimMinne, SimRoofline, SimSimd } from "./lec12-sim";
import { Eksamen22DKoherens, Eksamen22KCpi, EksamenD25SimdForgrening, EksamenK24ProgramC, EksamenK24ProgramD, EksamenK25Dsa, EksamenK25Flerkjerne, EksamenK25Flynn, EksamenK25Heterogen } from "./lec12-eksamen";
import { ProvSelv } from "../shared/provselv";

// Forelesning 12: parallelle datamaskiner (T7). Virtuelt minne står i forelesning 11, og parallellitetsstoffet fra F11 er flyttet hit.
// Simuleringene og eksamenskortene bruker modellen i lec12-logikk.ts. Testene står i tests/tdt4160-forelesning-12.test.mjs.

function Maal({ children }: { children: ReactNode }) {
  return <div className="t4160-mal-rad t4160-f12-mal">{children}</div>;
}

function Egen() {
  return <p className="t4160-f12-egen">Egenutviklet oppgave.</p>;
}

function Pruv({ children }: { children: ReactNode }) {
  return <div className="t4160-f12-pruv">{children}</div>;
}

// ---- Tema 12.1: parallellitet og Flynns taksonomi ----

export function Tema121() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        En prosessor kan bare gjøre så mye per sekund. Mer ytelse kommer nå fra flere kjerner, og da må programmet gi arbeid til alle kjernene.
      </p>

      <Maal>
        <strong>T7.1 · Må kunne selv:</strong> Flynns taksonomi med eksempler på SISD, SIMD og MIMD. <strong>Grunnforståelse:</strong> hvorfor uavhengige program
        er enklere å parallellisere enn ett program.
      </Maal>

      <h3>Hvorfor parallellitet</h3>
      <p>
        Klokkefrekvensen kan ikke økes mer uten at effektforbruket blir for høyt. Brikkene får likevel flere transistorer, så vi legger til kjerner.
        Ytelsen kommer da bare hvis programmene har parallellitet. Det er tema 1.4 i F2. Den historiske ytelsesforbedringen kom først fra parallellitet mellom instruksjoner,
        og nå kommer den fra parallellitet mellom tråder og applikasjoner. Derfor har alle høyytelsesprosessorer i dag flere kjerner.
      </p>

      <h3>Fire typer parallellitet</h3>
      <FigurParallellitetTyper />
      <p>Instruksjonsnivå og dataparallellitet finnes i én kjerne. Trådnivå og oppgavenivå krever flere kjerner eller flere prosessorer.</p>

      <h3>Uavhengige program er enklere</h3>
      <p>
        Uavhengige program trenger ingen koordinering, så vi kan kjøre dem samtidig. Ett program kan også deles i oppgaver som avhenger av hverandre.
        Da må vi passe på at alle avhengigheter respekteres når koden skrives, og det er vanskeligere å få til.
      </p>

      <h3>Flynns taksonomi</h3>
      <p>Flynn deler maskiner etter to spørsmål: én eller flere instruksjonsstrømmer, og én eller flere datastrømmer. Velg en klasse og se hva den gjør.</p>
      <SimFlynn />

      <h3>Eksamensoppgaver</h3>
      <EksamenK25Flynn />
      <EksamenD25SimdForgrening />

      <Pruv>
        <Egen />
        <ProvSelv
          sporsmal={<p>Et program legger til 1 til 8 tall, og en SIMD-maskin har 4 baner. Hvor mange ganger hentes instruksjonen?</p>}
          svar={<p>To ganger. Hver henting gir fire baner, så 8 / 4 = 2 hentinger. Det er en av fordelene med SIMD: én henting gjelder flere elementer.</p>}
        />
      </Pruv>
    </div>
  );
}

// ---- Tema 12.2: Amdahls lov og skalering ----

export function Tema122() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Hvor mye raskere blir et program på flere prosessorer? Svaret avhenger av hvor stor del av programmet som kan parallelliseres. Den delen som ikke kan det, setter taket.
      </p>

      <Maal>
        <strong>T7.1 · Må kunne selv:</strong> Amdahls lov for å analysere skalerbarhet, og forskjellen på sterk og svak skalering.
        <strong> Grunnforståelse:</strong> begrensninger fra kommunikasjon, synkronisering og venting.
      </Maal>

      <h3>Simulering først</h3>
      <p>Endre den parallelle andelen og antall prosessorer. Legg merke til hvor raskt speedup flater ut.</p>
      <SimAmdahl />

      <h3>Formelen</h3>
      <p>
        Den sekvensielle delen <span className="t4160-f12-tall-inline">(1 − f)</span> står fast, og den parallelle delen <span className="t4160-f12-tall-inline">f</span> deles på p.
        Speedup er <span className="t4160-f12-tall-inline">1 / ((1 − f) + f / p)</span>. Når p vokser uendelig, nærmer speedup seg <span className="t4160-f12-tall-inline">1 / (1 − f)</span>.
        Det er den samme Amdahls lov som i tema 1.4 i F2.
      </p>

      <h3>Sterk og svak skalering</h3>
      <ul className="t4160-f12-liste">
        <li>
          <strong>Sterk skalering:</strong> problemet er like stort, og vi øker bare antall prosessorer. Amdahl gjelder her.
          Eksempel: vi skal filtrere ett bilde på 4000 × 3000 piksler. Med 1, 2, 4 og 8 prosessorer er bildet like stort, og vi måler hvor mye raskere det går.
        </li>
        <li>
          <strong>Svak skalering:</strong> problemet vokser med antall prosessorer, og hver prosessor får like mye arbeid. Det er gjennomstrømmingen som øker.
          Eksempel: hver prosessor filtrerer et eget bilde på 4000 × 3000 piksler. Med 8 prosessorer blir det 8 bilder samtidig, og vi måler hvor mange bilder vi får ferdig per sekund.
        </li>
      </ul>
      <p>
        Hvilket mønster som passer, avhenger av situasjonen. Et program som skal gi raskere svar på ett fast spørsmål, har sterk skalering.
        Et program som skal behandle mer data i samme tid, har ofte svak skalering. Svak skalering kan se bra ut selv når Amdahl gir et tak for sterk skalering,
        så vi må vite hvilket problem vi faktisk løser.
      </p>
      <p>
        Når p vokser, får den sekvensielle delen en stadig større andel av kjøretiden. Til slutt dominerer den, uansett hvor mange prosessorer vi legger til.
      </p>

      <h3>Begrensninger</h3>
      <p>
        Kommunikasjon og synkronisering koster tid for hver prosessor som legges til. Prosessorer som venter på hverandre, bruker ikke maskinen.
        Simuleringen over viser både kostnaden og ventetiden.
      </p>

      <Pruv>
        <Egen />
        <ProvSelv
          sporsmal={<p>Et program har 80 % parallell del. Hva er speedup på fire prosessorer, og hva er den største speedupen vi kan oppnå?</p>}
          svar={
            <>
              <p>Speedup: 1 / ((1 − 0,8) + 0,8 / 4) = 1 / (0,2 + 0,2) = <strong>2,5</strong>.</p>
              <p>Største speedup: 1 / (1 − 0,8) = 1 / 0,2 = <strong>5</strong>, uansett hvor mange prosessorer vi har.</p>
            </>
          }
        />
      </Pruv>
    </div>
  );
}

// ---- Tema 12.3: multiprosessorer og synkronisering ----

export function Tema123() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        En multiprosessor er flere prosessorer som samarbeider. Hvordan de deler minne bestemmer hvor raskt de kan gjøre det, og hvordan de må synkronisere seg.
      </p>

      <Maal>
        <strong>T7.2 · Må kunne selv:</strong> delt og distribuert minne, styrker og svakheter, og hvorfor synkronisering er nødvendig.
        <strong> Grunnforståelse:</strong> hva UMA og NUMA betyr, og de grove trekkene i synkronisering.
      </Maal>

      <h3>Hvorfor flere prosessorer</h3>
      <p>
        SIMD gjør et godt stykke jobb på parallelle program der hver del gjør likt. Et program med irregulær kontrollflyt passer dårlig for SIMD.
        Samtidig trenger også et akselererbart program en generell CPU for resten av arbeidet, slik Amdahl viser. Multiprosessorer er infrastrukturen som akseleratorene trenger for å yte best mulig.
      </p>

      <h3>Delt eller distribuert minne</h3>
      <FigurFlerkjerne />
      <p>
        Med delt minne kan alle kjerner lese og skrive hvor som helst, og programmering er enklere. Det blir vanskeligere å skalere opp, fordi alle må dele den samme minnebussen.
        Med distribuert minne har hver node sitt eget minne. Den skalerer bedre, men kommunikasjon må skje med meldinger over nettverket.
      </p>
      <p>
        Med delt minne kan tilgangene være like raske (UMA) eller ulike (NUMA). Da er plasseringen av data avgjørende for ytelsen.
      </p>
      <SimMinne />

      <h3>Flerkjerneprosessorer</h3>
      <p>
        En flerkjerneprosessor er et delt minne-system. Hver kjerne har private L1- og L2-cacher. L2-cachene er koblet til en delt siste cache (LLC) via et nettverk på brikken (NoC).
        Bom i LLC går til minnekontrolleren og hovedminnet. Kjernene deler altså LLC og minnet, mens de nærmeste nivåene er private.
      </p>

      <h3>Synkronisering</h3>
      <p>
        Når flere tråder skriver til samme variabel, må den kritiske delen (kritisk seksjon) kjøres én tråd om gangen. Det løses med lås, som bygges av atomære instruksjoner.
        I RISC-V brukes parene <strong>load reserved</strong> og <strong>store conditional</strong>.
      </p>
      <FigurSynk />

      <h3>Eksamensoppgave</h3>
      <EksamenK25Flerkjerne />

      <Pruv>
        <Egen />
        <ProvSelv
          sporsmal={<p>To tråder øker en teller 100 ganger hver, fra 0. Hva er sluttverdien med lås, og hva kan gå galt uten lås?</p>}
          svar={
            <>
              <p>Med lås blir sluttverdien <strong>200</strong>, fordi hver økning blir med.</p>
              <p>Uten lås kan to tråder lese samme verdi, og da går én økning tapt. Sluttverdien blir da mindre enn 200.</p>
            </>
          }
        />
      </Pruv>
    </div>
  );
}

// ---- Tema 12.4: cachekoherens og konsistens ----

export function Tema124() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        To kjerner med hver sin kopi av samme adresse kan se ulike verdier. Koherens løser det for én adresse. Konsistens regulerer rekkefølgen mellom ulike adresser.
      </p>

      <Maal>
        <strong>T7.2 · Må kunne selv:</strong> behovet for å holde hurtigbuffere koherente, og de grove trekkene i hvordan det løses.
        <strong> Grunnforståelse:</strong> minnekonsistensproblemet.
      </Maal>

      <h3>Simulering først</h3>
      <p>Velg «Eksempel fra læreboken». Det er figur 5.40 i læreboken, med de samme handlingene og verdiene. Prøv deretter egne handlinger.</p>
      <SimKoherens />

      <h3>Tilstandene i MSI</h3>
      <p>Hver kopi er i én av tre tilstander. Overgangene skjer når en kjerne leser eller skriver, eller når bussen sender en melding.</p>
      <p>
        Tilstanden M betyr at kopien er endret, og at den er den eneste gyldige kopien. Minnet er da utdatert, og kopien er <strong>skitten</strong>.
        Når en annen kjerne leser, skriver kjernen med M den endrede verdien tilbake til minnet og går til S. Når en annen kjerne skriver, må den endrede verdien skrives tilbake før den nye kopien lages, og den gamle kopien blir ugyldig (I).
      </p>
      <FigurMsi />

      <h3>Eksamensoppgaver</h3>
      <Eksamen22DKoherens />
      <Eksamen22KCpi />

      <h3>Minnekonsistens</h3>
      <p>
        Koherens handler om én adresse. Konsistens handler om rekkefølgen av operasjoner på ulike adresser. Sekvensiell konsistens betyr at alle ser én global rekkefølge der hver prosess beholder sin egen.
        Maskinvare kan tillate flere utfall enn det, og da må programmet bruke minnebarrierer.
      </p>
      <SimKonsistens />

      <h3>Tre begreper</h3>
      <table className="t4160-f12-tabell">
        <thead>
          <tr><th>Begrep</th><th>Hva det gjelder</th><th>Typisk løsning</th></tr>
        </thead>
        <tbody>
          <tr><td>Synkronisering</td><td>At en kritisk seksjon kjøres i rekkefølge</td><td>Lås, bygget av atomære instruksjoner</td></tr>
          <tr><td>Koherens</td><td>Alle kjerner ser operasjonene på én adresse i samme rekkefølge</td><td>Koherensprotokoll, for eksempel MSI</td></tr>
          <tr><td>Konsistens</td><td>Hvilke rekkefølger over ulike adresser som er lovlige</td><td>Regler i maskinvaren, og minnebarrierer i programmet</td></tr>
        </tbody>
      </table>

      <Pruv>
        <Egen />
        <ProvSelv
          sporsmal={<p>Kjerne A har verdien 4 i tilstanden M. Kjerne B leser samme adresse. Hva er tilstandene etterpå, og hva er verdien i minnet?</p>}
          svar={<p>A går til <strong>S</strong>, og B får <strong>S</strong> med verdien 4. A skriver den endrede verdien tilbake, så minnet blir <strong>4</strong>.</p>}
        />
        <Egen />
        <ProvSelv
          sporsmal={<p>Kjerne A er i S, og kjerne B skriver 9. Hva skjer med kopiene?</p>}
          svar={<p>A blir <strong>I</strong> (ugyldig), og B går til <strong>M</strong> med verdien 9. Bussen sender en invalidering.</p>}
        />
      </Pruv>
    </div>
  );
}

// ---- Tema 12.5: CPU, GPU og akseleratorer ----

export function Tema125() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        CPU-en er generell, og den koster. En GPU og en domenespesifikk akselerator gjør én type oppgave mye raskere og mer effektivt. De fleste høyytelsesmaskiner kombinerer dem.
      </p>

      <Maal>
        <strong>T7.3 · Må kunne selv:</strong> hva en heterogen datamaskin er, og hvorfor høyytelsesmaskiner er det.
        Arkitekturen til en GPU, og likheter og forskjeller mellom GPU, vektorprosessorer og SIMD. Hvorfor en domenespesifikk akselerator kan være raskere enn CPU og GPU.
      </Maal>

      <h3>Heterogene datamaskiner</h3>
      <FigurHeterogen />
      <p>
        Dataparallellitet og lite forgrening gir SIMD-enheter, mens forgrening og lite parallellitet passer for CPU-en.
        Derfor fordeler vi oppgavene mellom enhetene, slik figuren under viser. Å hente og dekode en instruksjon kan bruke 10 til 4000 ganger så mye energi som én addisjon (Dally m.fl., 2020).
      </p>
      <FigurArbeidsfordeling />

      <h3>Én brikke, flere enheter</h3>
      <FigurBrikke />

      <h3>CPU mot GPU</h3>
      <p>
        En CPU har få kjerner som er raske for én tråd, og den bruker plass på kontroll og cache. En GPU har mange små enheter. Den er laget for høy gjennomstrømming,
        og den skjuler forsinkelser ved å bytte mellom mange tråder.
      </p>
      <FigurCpuGpu />

      <h3>Programmeringsmodellen og SIMT</h3>
      <p>
        Den minste enheten er en tråd. Trådene samles i warper, og alle trådene i en warp utfører samme operasjon på ulike data. For maskinen fungerer en warp som en SIMD-instruksjon.
        Programmereren skriver kode for én tråd, og maskinvaren gjør den om til SIMD. Det kalles SIMT (single instruction, multiple threads).
      </p>
      <p>
        Warper samles i thread blocks, som kjører på én streaming multiprocessor (SM). Når en warp venter på minne, bytter SM-en til en annen warp.
        Det skjuler forsinkelsene, men da må programmet ha langt mer parallellitet enn maskinen har.
      </p>
      <p>
        Likheten med vektorprosessorer er at én instruksjon gjelder mange dataelementer. Forskjellen er at vektorprosessorer har variabel vektorlengde,
        mens SIMD-instruksjoner har fast bredde. GPU-en skiller seg fra begge ved at programmereren ser en tråd, ikke en vektor.
      </p>
      <FigurGpuMikro />
      <FigurLatens />

      <h3>Forgrening i SIMD</h3>
      <p>Når grenene går ulike veier, må de kjøres i omganger. Prøv det med en gruppe på fire eller åtte baner.</p>
      <SimSimd />

      <h3>Domenespesifikke akseleratorer</h3>
      <p>
        En akselerator er bygget for ett domene, for eksempel KI. Den bruker minne, datatyper og maskinvare som passer oppgaven, og sparer på det som ikke trengs.
        I Google TPUv4 var den 1,2 til 1,7 ganger raskere enn en tilsvarende GPU, med 1,3 til 1,9 lavere effektforbruk. Prisen er at vi må bygge en ny enhet for hver type oppgave.
      </p>

      <h3>Eksamensoppgaver</h3>
      <EksamenK25Heterogen />
      <EksamenK25Dsa />

      <Pruv>
        <Egen />
        <ProvSelv
          sporsmal={<p>Hvorfor er en SIMD-maskin mer effektiv enn en CPU for et program med lite forgrening og mye data?</p>}
          svar={<p>Henting og dekoding av én instruksjon deles over mange dataelementer. Uten forgrening trenger ikke banene å vente på hverandre, så nesten alle banene er i bruk.</p>}
        />
      </Pruv>
    </div>
  );
}

// ---- Tema 12.6: Roofline og operasjonsintensitet ----

export function Tema126() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Er programmet begrenset av hvor mye maskinen kan regne, eller av hvor raskt den kan hente data? Roofline-modellen gir svaret, og viser hva en optimalisering må gjøre.
      </p>

      <Maal>
        <strong>T7.1 · Må kunne selv:</strong> Roofline-modellen og operasjonsintensiteten, og avgjøre om et program er minnebegrenset eller beregningsbegrenset.
        <strong> Grunnforståelse:</strong> hvordan optimaliseringer flytter punktet i grafen.
      </Maal>

      <h3>Simulering først</h3>
      <p>Velg et eksempel, og endre verdiene. Punktet viser hvor programmet ligger i forhold til taket.</p>
      <SimRoofline />

      <h3>Formlene</h3>
      <ul className="t4160-f12-liste">
        <li><strong>Operasjonsintensitet (AI):</strong> operasjoner per byte hentet fra minnet.</li>
        <li><strong>Knekkpunktet:</strong> topp / båndbredde. Under det er programmet minnebegrenset.</li>
        <li><strong>Oppnåelig ytelse:</strong> min(båndbredde · AI, topp).</li>
      </ul>
      <p>
        Enhetene må stemme. GFLOP/s delt på GB/s gir FLOP/byte, og det er derfor AI i FLOP/byte passer med båndbredden i GB/s.
      </p>
      <p>
        Den teoretiske toppen er et tak, ikke garantert ytelse. Et program som ligger under taket, utnytter ikke maskinen fullt ut.
        Roofline viser hvor langt unna maskinens maksimum programmet er, og hvilken grense som gjelder.
      </p>

      <h3>Eksamensoppgaver</h3>
      <EksamenK24ProgramC />
      <EksamenK24ProgramD />

      <Pruv>
        <Egen />
        <ProvSelv
          sporsmal={<p>Et program gjør 2 GFLOP og leser 4 GB. Maskinen har topp 50 GFLOP/s og båndbredde 10 GB/s. Er programmet minnebegrenset, og hva er oppnåelig ytelse?</p>}
          svar={
            <>
              <p>AI = 2 / 4 = 0,5 FLOP/byte. Minnegrensen er 10 · 0,5 = 5 GFLOP/s.</p>
              <p>5 er mindre enn toppen 50, så programmet er <strong>minnebegrenset</strong>, og oppnåelig ytelse er <strong>5 GFLOP/s</strong>.</p>
            </>
          }
        />
      </Pruv>
    </div>
  );
}

// ---- Oversikt ----

const TRINN = [
  "Se hvorfor flere kjerner og hvilke typer parallellitet som finnes",
  "Lær Amdahls lov og skalering, og hva som begrenser speedup",
  "Se hvordan multiprosessorer deler minne, og hvorfor synkronisering trengs",
  "Følg cachekoherens og minnekonsistens steg for steg",
  "Sammenlign CPU, GPU og akseleratorer, og se hvordan arbeidet fordeles",
  "Bruk Roofline-modellen til å avgjøre hva som begrenser et program",
];

export function OversiktF12() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Denne forelesningen handler om parallelle datamaskiner. Å bruke én prosessor er en grunnleggende begrensning, og multiprosessorer,
        GPU-er og akseleratorer er svarene på den. Forelesningen dekker alle punktene under T7 i læringsutbyttet.
      </p>

      <h3>Slik bruker du forelesningen</h3>
      <ol className="t4160-kjede-vertikal">
        {TRINN.map((t, n) => <li key={n}><span className="t4160-steg-nr">{n + 1}</span>{t}</li>)}
      </ol>

      <h3>Læringsmål og eksamen</h3>
      <ul className="t4160-f12-liste">
        <li><strong>T7.1</strong> Hvorfor uavhengige program er enklere å parallellisere, Amdahls lov, sterk og svak skalering, og Flynns taksonomi: tema 12.1 og 12.2. Eksamen: Ord. 25 oppgave 8 (D25 8.2), og Kont. 25 oppgave 5.1 (K25 5.1).</li>
        <li><strong>T7.1</strong> Roofline-modellen og operasjonsintensitet: tema 12.6. Ingen tidligere eksamensoppgave bruker Roofline direkte. Oppgavene i tema 12.6 bruker operasjoner per byte fra K24 oppgave 5.</li>
        <li><strong>T7.2</strong> Delt og distribuert minne, flerkjerneprosessorer, UMA og NUMA, og synkronisering: tema 12.3. Eksamen: Kont. 25 oppgave 5.2 (K25 5.2).</li>
        <li><strong>T7.2</strong> Cachekoherens og minnekonsistens: tema 12.4. Koherens har ingen oppgave i læringsutbyttedokumentets liste. Oppgavene 22D 1.4 og 22K 9 er relevante, men de står ikke der.</li>
        <li><strong>T7.3</strong> Heterogene datamaskiner, GPU-arkitektur og programmeringsmodell, likheter med SIMD og vektorprosessorer, og domenespesifikke akseleratorer: tema 12.5. Eksamen: Kont. 25 oppgave 5.3 og 5.4 (K25 5.3 og 5.4), og Kont. 24 oppgave 5 (K24 5.1 og 5.2).</li>
      </ul>

      <h3>Forenklinger i modellen</h3>
      <ul className="t4160-f12-liste">
        <li>Amdahl-simuleringen antar at den sekvensielle delen står fast, og at kommunikasjonen vokser lineært med antall prosessorer. Det er en modell, ikke en måling.</li>
        <li>Konsistensmodellen er sekvensiell konsistens. Maskinvare kan tillate flere utfall, og det løses med minnebarrierer.</li>
        <li>Roofline bruker desimale enheter: 1 GB = 10⁹ byte, og 1 GFLOP = 10⁹ operasjoner.</li>
        <li>GPU-en er forklart med warper og SIMT. Grafikkpipelinen står ikke i pensum for T7.3, og er utelatt.</li>
      </ul>

      <p className="t4160-merk">
        Læreboken etter læringsutbyttedokumentet: T7.1 kapittel 6.1 til 6.3 og 6.11. T7.2 kapittel 6.4, 6.5, 6.8, 6.6, 6.7 og 6.19, pluss 5.10 og 2.11.
        T7.3 kapittel 6.6 og 6.7. Kapittel 6.14 er ikke med, fordi dokumentet markerer det som urimelig tidkrevende.
      </p>
    </div>
  );
}
