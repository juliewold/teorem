import { type ReactNode } from "react";
import { ForelesningOversikt, OvDuo, OvKjede } from "../shared/oversikt";
import { KunnskapsTag } from "../shared/innhold";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import { FigurArbeidsfordeling, FigurBrikke, FigurCpuGpu, FigurFlerkjerne, FigurHeterogen, FigurLatens, FigurMsi, FigurParallellitetTyper, FigurSynk, FigurGpuMikro } from "./lec12-visuelt";
import { SimAmdahl, SimFlynn, SimKoherens, SimKonsistens, SimMinne, SimRoofline, SimSimd } from "./lec12-sim";
import { Eksamen22DKoherens, Eksamen22KCpi, EksamenD25SimdForgrening, EksamenK24ProgramC, EksamenK24ProgramD, EksamenK25Dsa, EksamenK25Flerkjerne, EksamenK25Flynn, EksamenK25Heterogen } from "./lec12-eksamen";
import { ProvSelv } from "../shared/provselv";
import { type Cache, type Handling, kjorKoherens, LAREBOKEN_540, lovligeUtfall, roofline } from "./lec12-logikk";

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

// Et kort med nummer og tittel, samme oppsett som i F7 til F11.
function Kort({ nr, tittel, children }: { nr: number; tittel: string; children: ReactNode }) {
  return (
    <div className="t4160-m10-kort">
      <div className="t4160-m10-kort-hode">
        <span className="t4160-m10-nr">{nr}</span>
        <span className="t4160-m10-tittel">{tittel}</span>
      </div>
      {children}
    </div>
  );
}

// ---- MSI steg for steg ----

// En celle viser tilstanden og verdien, for eksempel S (1). Ugyldige kopier har ingen verdi.
const celle = (c: Cache) => (c.verdi === null ? c.tilstand : `${c.tilstand} (${c.verdi})`);
const handlingTekst = (h: Handling) => (h.type === "les" ? `${h.kjerne} leser` : `${h.kjerne} skriver ${h.verdi}`);

// Tabellen regnes ut av kjorKoherens, så den stemmer med simuleringen. Hvert steg står med buss og tilstand etterpå.
function MsiTabell({ handlinger }: { handlinger: Handling[] }) {
  const { tilstander, steg } = kjorKoherens(handlinger);
  return (
    <table className="t4160-f12-tabell">
      <thead>
        <tr><th>Steg</th><th>Handling</th><th>Buss</th><th>Kjerne A</th><th>Kjerne B</th><th>Minne</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>0</td><td>Start</td><td>–</td>
          <td>{celle(tilstander[0].cache.A)}</td><td>{celle(tilstander[0].cache.B)}</td><td>{tilstander[0].minne}</td>
        </tr>
        {steg.map((s, i) => (
          <tr key={i}>
            <td>{i + 1}</td>
            <td>{handlingTekst(s.handling)}</td>
            <td>{s.buss === "Ingen" ? "–" : s.buss}</td>
            <td>{celle(tilstander[i + 1].cache.A)}</td>
            <td>{celle(tilstander[i + 1].cache.B)}</td>
            <td>{tilstander[i + 1].minne}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// To handlinger på en gang: A har en endret kopi (M), og B skriver. Det viser skrivebom mot en endret kopi.
const SKRIV_MOT_M: Handling[] = [
  { kjerne: "A", type: "skriv", verdi: 4 },
  { kjerne: "B", type: "skriv", verdi: 9 },
];

// ---- Roofline med mellomregninger ----

// Eksempelet: 2 GFLOP og 4 GB fra minnet, på en maskin med 50 GFLOP/s og 10 GB/s. Alle tallene regnes ut av roofline().
const RL = roofline(2, 4, 50, 10);

function RooflineSteg() {
  return (
    <ol className="t4160-kjede-vertikal">
      <li>
        <span className="t4160-steg-nr">1</span>
        Operasjonsintensitet: AI = {RL.ops} GFLOP / {RL.bytes} GB = <strong>{RL.ai} FLOP/byte</strong>. (1 GFLOP/GB er 1 FLOP/byte.)
      </li>
      <li>
        <span className="t4160-steg-nr">2</span>
        Knekkpunkt: topp / båndbredde = {RL.topp} GFLOP/s / {RL.bw} GB/s = <strong>{RL.knekk} FLOP/byte</strong>.
      </li>
      <li>
        <span className="t4160-steg-nr">3</span>
        Minnegrense: båndbredde · AI = {RL.bw} GB/s · {RL.ai} FLOP/byte = <strong>{RL.minneGrense} GFLOP/s</strong>.
      </li>
      <li>
        <span className="t4160-steg-nr">4</span>
        AI er under knekkpunktet ({RL.ai} &lt; {RL.knekk}), så programmet er <strong>minnebegrenset</strong>. Oppnåelig ytelse: min({RL.minneGrense}, {RL.topp}) = <strong>{RL.oppnaaelig} GFLOP/s</strong>.
      </li>
      <li>
        <span className="t4160-steg-nr">5</span>
        Tid for beregning: {RL.ops} / {RL.topp} = {RL.tidBeregning} s. Tid for minne: {RL.bytes} / {RL.bw} = {RL.tidMinne} s. Kjøretiden er den lengste: <strong>{RL.tid} s</strong>.
      </li>
      <li>
        <span className="t4160-steg-nr">6</span>
        Ytelse: {RL.ops} GFLOP / {RL.tid} s = <strong>{RL.ytelse} GFLOP/s</strong>. Det er samme tall som i steg 4.
      </li>
    </ol>
  );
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

      <Kort nr={1} tittel="Hvorfor parallellitet">
        <p>
          Klokkefrekvensen kan ikke økes mer uten at effektforbruket blir for høyt. Brikkene får likevel flere transistorer, så vi legger til kjerner.
          Ytelsen kommer da bare hvis programmene har parallellitet. Den historiske ytelsesforbedringen kom først fra parallellitet mellom instruksjoner,
          og nå kommer den fra parallellitet mellom tråder og applikasjoner.
        </p>
        <FigurParallellitetTyper />
        <p>Instruksjonsnivå og dataparallellitet finnes i én kjerne. Trådnivå og oppgavenivå krever flere kjerner eller flere prosessorer.</p>
        <p>
          Uavhengige program trenger ingen koordinering, så vi kan kjøre dem samtidig. Ett program delt i oppgaver som avhenger av hverandre,
          må respektere alle avhengighetene, og er vanskeligere å få til.
        </p>
      </Kort>

      <Kort nr={2} tittel="Flynns taksonomi">
        <p>
          Flynn deler maskiner etter to spørsmål: har vi én eller flere <strong>instruksjonsstrømmer</strong> (hva som gjøres), og én eller flere{" "}
          <strong>datastrømmer</strong> (hvilke data det gjøres på)? To ja/nei-spørsmål gir fire klasser.
        </p>
        <table className="t4160-f12-tabell">
          <thead>
            <tr><th>Klasse</th><th>Instruksjonsstrømmer</th><th>Datastrømmer</th><th>Eksempel</th></tr>
          </thead>
          <tbody>
            <tr><td>SISD</td><td>1</td><td>1</td><td>En enkel prosessor, som den vi har bygget i kurset</td></tr>
            <tr><td>SIMD</td><td>1</td><td>mange</td><td>SIMD-instruksjoner i en CPU, og GPU-er</td></tr>
            <tr><td>MISD</td><td>mange</td><td>1</td><td>Sjelden i praksis. Samme data behandles av flere ulike programmer, for eksempel for å oppdage feil</td></tr>
            <tr><td>MIMD</td><td>mange</td><td>mange</td><td>En multiprosessor, der hver kjerne kjører sitt eget program</td></tr>
          </tbody>
        </table>
        <p>Velg en klasse i simuleringen og se hva den gjør.</p>
        <SimFlynn />
        <ProvSelv
          sporsmal={<p>Et program legger til 1 til 8 tall, og en SIMD-maskin har 4 baner. Hvor mange ganger hentes instruksjonen?</p>}
          svar={<p>To ganger. Hver henting gir fire baner, så 8 / 4 = 2 hentinger. Det er en av fordelene med SIMD: én henting gjelder flere elementer.</p>}
        />
      </Kort>

      <Kort nr={3} tittel="Eksamensoppgaver">
        <EksamenK25Flynn />
        <EksamenD25SimdForgrening />
      </Kort>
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

      <Kort nr={1} tittel="Simulering først">
        <p>Endre den parallelle andelen og antall prosessorer. Legg merke til hvor raskt speedup flater ut.</p>
        <SimAmdahl />
      </Kort>

      <Kort nr={2} tittel="Formelen">
        <p>
          <span className="t4160-f12-tall-inline">f</span> er andelen av kjøretiden på én prosessor som kan parallelliseres, et tall mellom 0 og 1.
          <span className="t4160-f12-tall-inline"> p</span> er antall prosessorer. Den sekvensielle delen <span className="t4160-f12-tall-inline">(1 − f)</span> står fast,
          og den parallelle delen <span className="t4160-f12-tall-inline">f</span> deles på p.
        </p>
        <p>
          Speedup = <span className="t4160-f12-tall-inline">1 / ((1 − f) + f / p)</span>. Når p vokser uendelig, nærmer speedup seg <span className="t4160-f12-tall-inline">1 / (1 − f)</span>.
          Det er den samme Amdahls lov som i tema 1.4 i F2. Speedup er et forhold, så den har ingen enhet.
        </p>
        <ProvSelv
          sporsmal={<p>Et program har 80 % parallell del. Hva er speedup på fire prosessorer, og hva er den største speedupen vi kan oppnå?</p>}
          svar={
            <>
              <p>Speedup: 1 / ((1 − 0,8) + 0,8 / 4) = 1 / (0,2 + 0,2) = <strong>2,5</strong>.</p>
              <p>Største speedup: 1 / (1 − 0,8) = 1 / 0,2 = <strong>5</strong>, uansett hvor mange prosessorer vi har.</p>
            </>
          }
        />
      </Kort>

      <Kort nr={3} tittel="Sterk og svak skalering">
        <div className="t4160-f12-to">
          <div className="t4160-f12-kort">
            <strong>Sterk skalering</strong>
            <p>Problemet er like stort, og vi øker bare antall prosessorer. Amdahl gjelder her.</p>
            <p>Eksempel: filtrere ett bilde på 4000 × 3000 piksler med 1, 2, 4 og 8 prosessorer. Vi måler hvor mye raskere det går.</p>
          </div>
          <div className="t4160-f12-kort">
            <strong>Svak skalering</strong>
            <p>Problemet vokser med antall prosessorer, og hver får like mye arbeid. Det er gjennomstrømmingen som øker.</p>
            <p>Eksempel: hver prosessor filtrerer sitt eget bilde. Med 8 prosessorer blir det 8 bilder samtidig, og vi måler bilder per sekund.</p>
          </div>
        </div>
        <p>
          Et program som skal gi raskere svar på ett fast spørsmål, har sterk skalering. Et program som skal behandle mer data i samme tid, har ofte svak skalering.
          Svak skalering kan se bra ut selv når Amdahl gir et tak for sterk skalering, så vi må vite hvilket problem vi faktisk løser.
        </p>
      </Kort>

      <Kort nr={4} tittel="Begrensninger">
        <p>
          Når p vokser, får den sekvensielle delen en stadig større andel av kjøretiden. Til slutt dominerer den, uansett hvor mange prosessorer vi legger til.
          Kommunikasjon og synkronisering koster tid for hver prosessor som legges til. Prosessorer som venter på hverandre, bruker ikke maskinen.
          Simuleringen over viser både kostnaden og ventetiden.
        </p>
      </Kort>
    </div>
  );
}

// ---- Tema 12.3: multiprosessorer og synkronisering ----

export function Tema123() {
  const utfall = lovligeUtfall().map(u => `(${u.x1}, ${u.x2})`).join(", ");
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        En multiprosessor er flere prosessorer som samarbeider. Hvordan de deler minne bestemmer hvor raskt de kan gjøre det, og hvordan de må synkronisere seg.
      </p>

      <Maal>
        <strong>T7.2 · Må kunne selv:</strong> delt og distribuert minne, styrker og svakheter, og hvorfor synkronisering er nødvendig.
        <strong> Grunnforståelse:</strong> hva UMA og NUMA betyr, og de grove trekkene i synkronisering.
      </Maal>

      <Kort nr={1} tittel="Delt eller distribuert minne">
        <p>
          SIMD gjør et godt stykke jobb når hver del gjør likt. Et program med irregulær kontrollflyt passer dårlig for SIMD, og et akselererbart program trenger en generell CPU
          for resten av arbeidet. Multiprosessorer er infrastrukturen som akseleratorene trenger.
        </p>
        <FigurFlerkjerne />
        <div className="t4160-f12-to">
          <div className="t4160-f12-kort">
            <strong>Delt minne</strong>
            <p>Alle kjerner kan lese og skrive hvor som helst, og programmering er enklere. Men alle deler den samme minnebussen, så det er vanskelig å skalere opp.</p>
          </div>
          <div className="t4160-f12-kort">
            <strong>Distribuert minne</strong>
            <p>Hver node har sitt eget minne. Den skalerer bedre, men kommunikasjon skjer med meldinger over nettverket.</p>
          </div>
        </div>
        <p>
          Med delt minne kan tilgangene være like raske (UMA) eller ulike (NUMA). Da er plasseringen av data avgjørende for ytelsen.
        </p>
        <SimMinne />
      </Kort>

      <Kort nr={2} tittel="Flerkjerneprosessorer">
        <p>
          En flerkjerneprosessor er et delt minne-system. Hver kjerne har private L1- og L2-cacher. L2-cachene er koblet til en delt siste cache (LLC) via et nettverk på brikken (NoC).
          Bom i LLC går til minnekontrolleren og hovedminnet. Typiske størrelser: L1 er rundt 32 kiB og har en trefftid på rundt 3 klokkesykler, og L2 er rundt 1 MiB.
          L1 er liten fordi den må være rask, og L2 er større fordi den tåler litt lengre tid.
        </p>
      </Kort>

      <Kort nr={3} tittel="Hvorfor trengs synkronisering?">
        <p>
          To prosesser deler minne. Prosess 0 skriver 0 til adresse 4 og leser adresse 8 til x1. Prosess 1 skriver 1 til adresse 8 og leser adresse 4 til x2.
          Før kjøringen er minne[8] = 7 og minne[4] = 3.
        </p>
        <p>
          Lovlige utfall (x1, x2) når hver prosess holder sin rekkefølge: {utfall}. Hvis prosess 0 blir ferdig først, er x1 = 7 og x2 = 0.
          Hvis prosess 1 blir ferdig først, er x1 = 1 og x2 = 3. Utfallet (7, 3) er umulig: det ville kreve at prosess 1 leser minne[4] før prosess 0 skriver det, og at prosess 0 leser minne[8] før prosess 1 skriver det. Begge kravene kan ikke være oppfylt samtidig når hver prosess holder sin egen rekkefølge.
        </p>
        <p>
          Uten synkronisering kan altså programmet gi ulike svar fra gang til gang. Når flere tråder skriver til samme variabel, må den kritiske delen kjøres én tråd om gangen.
          Det løses med lås, som bygges av atomære instruksjoner. I RISC-V brukes parene <strong>load reserved</strong> og <strong>store conditional</strong>.
        </p>
        <FigurSynk />
      </Kort>

      <Kort nr={4} tittel="Eksamensoppgave">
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
      </Kort>

      <Kort nr={5} tittel="Maskinvaretråder: flere prosesser i samme kjerne">
        <p>
          Noen minneintensive programmer utnytter kjernen dårlig, fordi den venter på minnet. Hardware multithreading lar kjernen ha flere prosesser klare samtidig, med egen PC og egen registerfil for hver tråd.
        </p>
        <ul>
          <li><strong>Coarse MT:</strong> bytt prosess når den kjørende prosessen stanser lenge.</li>
          <li><strong>Fine MT:</strong> bytt prosess hver klokkesykel blant prosessene som ikke har stanset.</li>
          <li><strong>SMT:</strong> prosessene kjører samtidig i samme kjerne.</li>
        </ul>
        <p className="t4160-merk">
          Hardware multithreading skrur man ofte av. Beregningsintensive prosesser blir mye tregere når de deler kjernen med en annen tråd.
        </p>
      </Kort>

      <Kort nr={6} tittel="Distribuert minne i datasentre">
        <p>
          Multiprosessorer med distribuert minne skaleres langt. Hver node har sitt eget minne, og prosessene sender meldinger over nettverket.
          Datasentre for brukerforespørsler er et godt eksempel. Hvert søk er uavhengig av de andre, og en datastruktur som bare leses er enkel å fordele.
        </p>
        <p>
          Energi gir størrelsen på dette. Et datasenter med 860 MW effekt bruker 7,5 TWh i løpet av ett år. Det tilsvarer rundt 5 % av Norges årlige strømforbruk, som er rundt 140 TWh.
        </p>
      </Kort>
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

      <Kort nr={1} tittel="Koherensproblemet">
        <p>
          To kjerner, A og B, har hver sin cache. Begge kan lese samme adresse og få en kopi. Hvis A så skriver en ny verdi, får B en gammel kopi.
          Kopiene må holdes i samsvar, ellers ser kjernene ulike verdier for samme adresse.
        </p>
        <p>Velg «Eksempel fra læreboken». Det er figur 5.40 i læreboken. Prøv deretter egne handlinger.</p>
        <SimKoherens />
      </Kort>

      <Kort nr={2} tittel="MSI: tre tilstander">
        <div className="t4160-f12-to">
          <div className="t4160-f12-kort">
            <strong>I (invalid)</strong>
            <p>Kopien er ugyldig, og har ingen verdi.</p>
          </div>
          <div className="t4160-f12-kort">
            <strong>S (shared)</strong>
            <p>Kopien er lik minnet. Flere kjerner kan ha den samtidig.</p>
          </div>
          <div className="t4160-f12-kort">
            <strong>M (modified)</strong>
            <p>Kopien er endret, og er den eneste gyldige kopien. Minnet er utdatert, og kopien er <strong>skitten</strong>.</p>
          </div>
        </div>
        <FigurMsi />
      </Kort>

      <Kort nr={3} tittel="MSI steg for steg">
        <p>Lærebokens eksempel, med tilstand og verdi etter hvert steg. Verdien står i parentes.</p>
        <MsiTabell handlinger={LAREBOKEN_540} />
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>A leser: A har ingen kopi, og henter verdien fra minnet. A går til S.</li>
          <li><span className="t4160-steg-nr">2</span>B leser: B henter også verdien. Både A og B er i S.</li>
          <li><span className="t4160-steg-nr">3</span>A skriver 1: A har en delt kopi, så B blir ugyldig (I). A går til M.</li>
          <li><span className="t4160-steg-nr">4</span>B leser: A har den endrede verdien. A skriver den tilbake til minnet og går til S. B får verdien 1 og går til S.</li>
        </ol>
      </Kort>

      <Kort nr={4} tittel="Skriv mot en endret kopi">
        <p>A har en endret kopi i M. Så skriver B til samme adresse. Verdien i A må skrives tilbake før B kan få en ny kopi.</p>
        <MsiTabell handlinger={SKRIV_MOT_M} />
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>A skriver 4: A har ingen kopi, og får en eksklusiv kopi i M.</li>
          <li><span className="t4160-steg-nr">2</span>B skriver 9: A har den endrede kopien. A skriver 4 tilbake til minnet og blir ugyldig (I). B går til M med 9.</li>
        </ol>
        <p className="t4160-merk">Etter steg 2 er minnet 4, og B er den eneste gyldige kopien (9). Minnet blir utdatert til B skrives tilbake.</p>
      </Kort>

      <Kort nr={5} tittel="Eksamensoppgaver">
        <Eksamen22DKoherens />
        <Eksamen22KCpi />
      </Kort>

      <Kort nr={6} tittel="Minnekonsistens">
        <p>
          Koherens handler om én adresse. Konsistens handler om rekkefølgen av operasjoner på ulike adresser. Sekvensiell konsistens betyr at alle ser én global rekkefølge der hver prosess beholder sin egen.
          Maskinvare kan tillate flere utfall enn det, og da må programmet bruke minnebarrierer.
        </p>
        <SimKonsistens />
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
      </Kort>

      <Kort nr={7} tittel="Prøv selv">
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
      </Kort>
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

      <Kort nr={1} tittel="Heterogene datamaskiner">
        <FigurHeterogen />
        <p>
          Mye dataparallellitet og lite forgrening passer for SIMD-enheter. Mye forgrening og irregulær kontrollflyt passer for CPU-en.
          Derfor fordeler vi oppgavene mellom enhetene. Å hente og dekode en instruksjon kan bruke 10 til 4000 ganger så mye energi som én addisjon (Dally m.fl., 2020).
        </p>
        <FigurArbeidsfordeling />
        <FigurBrikke />
      </Kort>

      <Kort nr={2} tittel="CPU mot GPU">
        <div className="t4160-f12-to">
          <div className="t4160-f12-kort">
            <strong>CPU</strong>
            <p>Få kjerner som er raske for én tråd. Plass går til kontroll og cache.</p>
          </div>
          <div className="t4160-f12-kort">
            <strong>GPU</strong>
            <p>Mange små enheter. Laget for høy gjennomstrømming, og skjuler forsinkelser ved å bytte mellom mange tråder.</p>
          </div>
        </div>
        <FigurCpuGpu />
      </Kort>

      <Kort nr={3} tittel="Programmeringsmodellen og SIMT">
        <p>
          Den minste enheten er en tråd. Trådene samles i warper, og alle trådene i en warp utfører samme operasjon på ulike data. For maskinen fungerer en warp som en SIMD-instruksjon.
          Programmereren skriver kode for én tråd, og maskinvaren gjør den om til SIMD. Det kalles SIMT (single instruction, multiple threads).
        </p>
        <p>
          Warper samles i thread blocks, som kjører på én streaming multiprocessor (SM). Når en warp venter på minne, bytter SM-en til en annen warp.
          Det skjuler forsinkelsene, men da må programmet ha langt mer parallellitet enn maskinen har.
        </p>
        <p>
          Vektorprosessorer har variabel vektorlengde, mens SIMD-instruksjoner har fast bredde. GPU-en skiller seg fra begge ved at programmereren ser en tråd, ikke en vektor.
        </p>
        <FigurGpuMikro />
        <FigurLatens />
      </Kort>

      <Kort nr={4} tittel="Forgrening i SIMD">
        <p>Når grenene går ulike veier, må de kjøres i omganger. Prøv det med en gruppe på fire eller åtte baner.</p>
        <SimSimd />
        <ProvSelv
          sporsmal={<p>Hvorfor er en SIMD-maskin mer effektiv enn en CPU for et program med lite forgrening og mye data?</p>}
          svar={<p>Henting og dekoding av én instruksjon deles over mange dataelementer. Uten forgrening trenger ikke banene å vente på hverandre, så nesten alle banene er i bruk.</p>}
        />
      </Kort>

      <Kort nr={5} tittel="Domenespesifikke akseleratorer">
        <p>
          En akselerator er bygget for ett domene, for eksempel KI. Den bruker minne, datatyper og maskinvare som passer oppgaven, og sparer på det som ikke trengs.
          I Google TPUv4 var den 1,2 til 1,7 ganger raskere enn en tilsvarende GPU, med 1,3 til 1,9 lavere effektforbruk. Prisen er at vi må bygge en ny enhet for hver type oppgave.
        </p>
      </Kort>

      <Kort nr={6} tittel="Eksamensoppgaver">
        <EksamenK25Heterogen />
        <EksamenK25Dsa />
      </Kort>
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

      <Kort nr={1} tittel="Simulering først">
        <p>Velg et eksempel, og endre verdiene. Punktet viser hvor programmet ligger i forhold til taket.</p>
        <SimRoofline />
      </Kort>

      <Kort nr={2} tittel="Enhetene">
        <ul>
          <li><strong>Operasjonsintensitet (AI):</strong> FLOP per byte hentet fra minnet, i FLOP/byte. FLOP er flyttalsoperasjoner.</li>
          <li><strong>Toppytelse:</strong> maskinens beregningskapasitet, i GFLOP/s.</li>
          <li><strong>Båndbredde:</strong> hvor mange GB per sekund minnet kan levere.</li>
          <li><strong>Knekkpunktet:</strong> topp / båndbredde, i FLOP/byte. Under det er programmet minnebegrenset.</li>
          <li><strong>Oppnåelig ytelse:</strong> min(båndbredde · AI, topp), i GFLOP/s.</li>
        </ul>
        <p>
          Enhetene henger sammen: (GB/s) · (FLOP/byte) = GFLOP/s. Forelesningen bruker desimale enheter: 1 GB = 10⁹ byte, og 1 GFLOP = 10⁹ operasjoner.
        </p>
      </Kort>

      <Kort nr={3} tittel="Eksempel med mellomregninger">
        <p>Et program gjør 2 GFLOP og leser 4 GB. Maskinen har topp 50 GFLOP/s og båndbredde 10 GB/s.</p>
        <RooflineSteg />
        <ProvSelv
          sporsmal={<p>Et program gjør 2 GFLOP og leser 4 GB. Maskinen har topp 50 GFLOP/s og båndbredde 10 GB/s. Er programmet minnebegrenset, og hva er oppnåelig ytelse?</p>}
          svar={
            <>
              <p>AI = 2 / 4 = 0,5 FLOP/byte. Minnegrensen er 10 · 0,5 = 5 GFLOP/s.</p>
              <p>5 er mindre enn toppen 50, så programmet er <strong>minnebegrenset</strong>, og oppnåelig ytelse er <strong>5 GFLOP/s</strong>.</p>
            </>
          }
        />
      </Kort>

      <Kort nr={4} tittel="Merk">
        <p>
          Den teoretiske toppen er et tak, ikke garantert ytelse. Et program under taket utnytter ikke maskinen fullt ut.
          Roofline viser hvor langt unna maskinens maksimum programmet er, og hvilken grense som gjelder.
        </p>
      </Kort>

      <Kort nr={5} tittel="Eksamensoppgaver">
        <EksamenK24ProgramC />
        <EksamenK24ProgramD />
      </Kort>
    </div>
  );
}

// ---- Oversikt ----

// Skjematisk roofline. Skråningen er minnets båndbredde, og det flate taket er maskinens toppytelse.
// Til venstre for knekkpunktet er programmet minnebundet, og til høyre er det beregningsbundet.
function FigurRoofline() {
  return (
    <svg viewBox="0 0 360 230" role="img" aria-label="Roofline-modell: ytelsen øker med operasjonsintensiteten til knekkpunktet, og deretter er den konstant" className="t4160-f12-roofline" style={{ display: "block", width: 360, maxWidth: "100%", height: "auto" }}>
      <title>Roofline-modell</title>
      <line x1="40" y1="190" x2="340" y2="190" stroke="var(--muted)" strokeWidth="1.5" />
      <line x1="40" y1="20" x2="40" y2="190" stroke="var(--muted)" strokeWidth="1.5" />
      <line x1="40" y1="190" x2="227.5" y2="48.3" stroke="var(--fg)" strokeWidth="3" />
      <line x1="227.5" y1="48.3" x2="340" y2="48.3" stroke="var(--fg)" strokeWidth="3" />
      <text x="236" y="36" style={{ fill: "var(--fg)", fontSize: 12 }}>Beregningsbundet</text>
      <text x="150" y="176" style={{ fill: "var(--fg)", fontSize: 12 }}>Minnebundet</text>
      <text x="190" y="218" textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>Operasjonsintensitet</text>
      <text x="14" y="105" textAnchor="middle" transform="rotate(-90 14 105)" style={{ fill: "var(--muted)", fontSize: 12 }}>Ytelse</text>
    </svg>
  );
}

// Oversikten for forelesningen: en kort innledning, en kort introduksjon til hvert tema og sammenleggbare seksjoner.
export function OversiktF12() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f12`}
      intro={<p>Forelesningen handler om parallelle datamaskiner: hvorfor en prosessor ikke er nok, hvordan flere kjerner og akseleratorer deler arbeidet, og hva som begrenser ytelsen.</p>}
      seksjoner={[
        {
          id: 1,
          label: "7.1",
          title: "Parallellitet og Flynns taksonomi",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Parallellitet mellom uavhengige programmer er enklere å utnytte enn parallellitet inne i ett program.</p>
                  <p>Flynns taksonomi deler maskinene etter hvor mange instruksjoner og data som behandles samtidig: SISD, SIMD og MIMD.</p>
                </>
              }
              figur={<FigurParallellitetTyper />}
            />
          ),
        },
        {
          id: 2,
          label: "7.1",
          title: "Amdahls lov og skalering",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Den delen av programmet som ikke kan parallelliseres, setter en grense for speedupen.</p>
                  <p>Sterk skalering holder problemet like stort, og svak skalering gjør problemet større med flere prosessorer.</p>
                </>
              }
              figur={<OvKjede tittel="Amdahl" steg={["Seriell del", "Parallell del", "Speedup begrenset av den serielle delen"]} />}
            />
          ),
        },
        {
          id: 3,
          label: "7.2",
          title: "Multiprosessorer og synkronisering",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En flerkjerneprosessor har flere kjerner som deler minnet. Synkronisering sørger for at kjernene ikke skriver over hverandre.</p>
                  <p>Delt minne og distribuert minne har ulike styrker og svakheter.</p>
                </>
              }
              figur={<FigurFlerkjerne />}
            />
          ),
        },
        {
          id: 4,
          label: "7.2",
          title: "Cachekoherens og konsistens",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Hver kjerne har sin egen cache, og kopiene må holdes like. Det kalles cachekoherens.</p>
                  <p>Minnekonsistens bestemmer i hvilken rekkefølge skrivinger fra ulike kjerner blir synlige.</p>
                </>
              }
              figur={<FigurMsi />}
            />
          ),
        },
        {
          id: 5,
          label: "7.3",
          title: "CPU, GPU og akseleratorer",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En GPU har mange enkle kjerner, og passer for mye data med lik operasjon.</p>
                  <p>En domene-spesifikk akselerator gjør én type oppgave svært effektivt, og en moderne datamaskin er ofte heterogen.</p>
                </>
              }
              figur={<FigurCpuGpu />}
            />
          ),
        },
        {
          id: 6,
          label: "7.1",
          title: "Roofline og operasjonsintensitet",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Operasjonsintensitet er antall operasjoner per byte som hentes fra minnet.</p>
                  <p>Til venstre for knekkpunktet begrenses programmet av minnets båndbredde. Til høyre begrenses det av maskinens toppytelse.</p>
                </>
              }
              figur={<FigurRoofline />}
            />
          ),
        },
      ]}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.f12}
      supplerende={[
        {
          tittel: "Pensum",
          children: (
            <ul>
              <li><strong>T7.1:</strong> kapittel 6.1–6.3 og 6.11.</li>
              <li><strong>T7.2:</strong> kapittel 6.4, 6.5 og 6.8, 5.10 og 2.11.</li>
              <li><strong>T7.3:</strong> kapittel 6.6 og 6.7.</li>
            </ul>
          ),
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T7.1:</strong> D25 oppgave 8 og K25 oppgave 5.1.</li>
              <li><strong>T7.2:</strong> K25 oppgave 5.2.</li>
              <li><strong>T7.3:</strong> K25 oppgave 5.3 og 5.4, og K24 oppgave 5.</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>T7.1:</strong> oppgavene 6.2, 6.3 og 6.11 i boka.</li>
              <li><strong>T7.2:</strong> oppgavene 6.6, 6.7 og 6.19 i boka.</li>
              <li><strong>T7.3:</strong> ingen oppgaver. Oppgave 6.14 er urimelig tidkrevende.</li>
            </ul>
          ),
        },
        {
          tittel: "Kunnskapstyper",
          children: (
            <ul className="t4160-kunnskap-liste">
              <li><KunnskapsTag type="maa" /> Du må skrive det ut av hodet på eksamen.</li>
              <li><KunnskapsTag type="slaa" /> Det står på referansekortet eller i oppgaven. Du må vite hvor.</li>
              <li><KunnskapsTag type="grunn" /> Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</li>
            </ul>
          ),
        },
      ]}
    />
  );
}
