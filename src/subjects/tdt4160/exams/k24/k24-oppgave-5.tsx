import { AnnotertFigur, SeEtter, Verdi, type FigurTrinn } from "../felles/figurer";
import { FIGURFARGE as F } from "../felles/figurfarger";
import { EksamenKort, Losning, OppgaveGruppe, Steg } from "../felles/kort";

// K24 oppgave 5: akseleratorer. Tallene er hentet fra figuren og tabellen i oppgavesettet (side 15–16).
// Oppgaven har flere gyldige svar. Vi følger løsningsforslagets modell: beregningen gjøres i parallell
// med minneoverføringen, og overføringene til og fra akseleratoren legges til.

// Ytelse og båndbredde fra figuren. Alle enheter er GB/s og GOps/s.
const CPU_MINNE_GBS = 32;
const CPU_GOPS = 2;
const ACC_MINNE_GBS = 512;
const ACC_GOPS = 10;
const BUSS_GBS = 4; // mellom CPU og akselerator. Den smaleste bussen styrer overføringene.

const PROGRAM_C = { datasett: 8, opsPerByte: 10, utdata: 1 };
const PROGRAM_D = { datasett: 2, opsPerByte: 0.5, utdata: 1 };

function beregn(p: typeof PROGRAM_C) {
  const ops = p.datasett * p.opsPerByte; // GOps
  const cpu = {
    minne: p.datasett / CPU_MINNE_GBS,
    beregning: ops / CPU_GOPS,
  };
  const cpuTotal = Math.max(cpu.minne, cpu.beregning);
  const acc = {
    inn: p.datasett / BUSS_GBS,
    minne: p.datasett / ACC_MINNE_GBS,
    beregning: ops / ACC_GOPS,
    ut: p.utdata / BUSS_GBS,
  };
  const accTotal = acc.inn + Math.max(acc.minne, acc.beregning) + acc.ut;
  return { ops, cpu, cpuTotal, acc, accTotal };
}

const C = beregn(PROGRAM_C);
const D = beregn(PROGRAM_D);

const sek = (x: number) => `${x.toLocaleString("nb", { maximumFractionDigits: 3 })} s`;

// Stablede bolker som viser hvor lang tid hvert ledd tar. Bredden er proporsjonal med tiden.
function Bolker({ deler }: { deler: { navn: string; tid: number }[] }) {
  const total = deler.reduce((s, d) => s + d.tid, 0);
  return (
    <div className="eks-bolker" role="img" aria-label={deler.map(d => `${d.navn}: ${sek(d.tid)}`).join(", ")}>
      {deler.map(d => (
        <div key={d.navn} className="eks-bolk" style={{ width: `${(d.tid / total) * 100}%` }}>
          <span>{d.navn}</span>
          <small>{sek(d.tid)}</small>
        </div>
      ))}
    </div>
  );
}

// Koordinatene for akseleratorfiguren (1641 × 1081). Markeringene viser datastrømmen i de tre stegene.
const AKSELERATOR_TRINN: FigurTrinn[] = [
  {
    tittel: "Inn: datasettet over bussen",
    forklaring: "Datasettet flyttes fra CPU til akseleratoren over bussen på 4 GB/s. Denne bussen er den smaleste, så den bestemmer tiden: 8 GB / 4 GB/s = 2 s.",
    markeringer: [
      { form: "boks", x: 13, y: 708, w: 590, h: 350, farge: F.blaa },
      { form: "boks", x: 945, y: 715, w: 590, h: 350, farge: F.blaa },
      { form: "pil", punkter: [[605, 883], [940, 883]], farge: F.blaa },
    ],
  },
  {
    tittel: "Beregning i akseleratoren",
    forklaring: "Beregningen og minnet i akseleratoren kjører parallelt, så det lengste leddet bestemmer tiden. For program C er beregningen lengst: 80 GOps / 10 GOps/s = 8 s.",
    markeringer: [
      { form: "boks", x: 945, y: 715, w: 590, h: 350, farge: F.oransje },
      { form: "boks", x: 945, y: 20, w: 590, h: 350, farge: F.oransje },
      { form: "pil", punkter: [[1240, 375], [1240, 715]], farge: F.oransje },
    ],
  },
  {
    tittel: "Ut: resultatet tilbake over bussen",
    forklaring: "Resultatet på 1 GB sendes tilbake til CPU-minnet over den samme bussen: 1 GB / 4 GB/s = 0,25 s.",
    markeringer: [
      { form: "boks", x: 13, y: 708, w: 590, h: 350, farge: F.lilla },
      { form: "boks", x: 13, y: 13, w: 590, h: 350, farge: F.lilla },
      { form: "pil", punkter: [[940, 883], [605, 883]], farge: F.lilla },
    ],
  },
];

export function K24Oppgave5() {
  return (
    <OppgaveGruppe sett="K24" nummer={5} tittel="Akseleratorer">
      <AnnotertFigur
        fil="eksamen-k24/k24-5-akselerator.png"
        alt="CPU med 2 GOps/s og CPU-minne på 256 GB med 32 GB/s, akselerator med 10 GOps/s og akseleratorminne på 40 GB med 512 GB/s, og 4 GB/s mellom CPU og akselerator"
        tekst={<>Figuren fra oppgavesettet. Båndbreddene er mellom enhetene og minnene, og ytelsen er i GOps/s.</>}
        bredde={1641}
        hoyde={1081}
        trinn={AKSELERATOR_TRINN}
      />
      <p className="eks-merk">
        Odd Rune har fått seg ny jobb og vil imponere sin nye arbeidsgiver. Han ser for seg å oppnå dette gjennom å akselerere bedriftens viktigste dataprogrammer, men det har gått over et halvt år siden han foreleste om akseleratorer. Han trenger derfor hjelp av deg.
      </p>
      <table className="eks-tabell-liten">
        <caption>Tabellen under angir nøkkelparameterne til bedriftens viktigste programmer:</caption>
        <thead><tr><th scope="col"></th><th scope="col">Program C</th><th scope="col">Program D</th></tr></thead>
        <tbody>
          <tr><th scope="row">Datasett</th><td>8 GB</td><td>2 GB</td></tr>
          <tr><th scope="row">Operasjoner per byte</th><td>10 Ops/B</td><td>0.5 Ops/B</td></tr>
          <tr><th scope="row">Størrelse på utdata</th><td>1 GB</td><td>1 GB</td></tr>
        </tbody>
      </table>

      <EksamenKort
        sett="K24"
        del="5.1"
        tittel="Program C"
        poeng={10}
        bankId="k24-5.1"
        oppgave={<p>Hvordan kan Odd Rune oppnå lavest mulig kjøretid på Program C? Gjør alle nødvendige antagelser.</p>}
        finne={<p>Hvor lang tid det tar på CPUen, og på akseleratoren når vi tar med overføringene. Så velger vi den raskeste.</p>}
        kunne={["Beregningsbundet mot minnebundet", "Overføring = datamengde / båndbredde"]}
        kildenote={<>Følger løsningsforslaget. Vi har avrundet minneoverføringen på akseleratoren til 0,016 s i stedet for 0,01 s. Det endrer ikke konklusjonen.</>}
        steg={
          <Losning>
            <Steg tittel="Regn ut beregningen på CPUen" hvorfor="Beregningen tar tid i ALU, og den tar tid å hente dataene. Den lengste av de to er det som bestemmer tiden, fordi de skjer parallelt.">
              <p>Operasjoner = 8 GB · 10 Ops/B = <Verdi rolle="verdi">{C.ops} GOps</Verdi></p>
              <p>Beregning = {C.ops} GOps / {CPU_GOPS} GOps/s = <Verdi rolle="mål">{sek(C.cpu.beregning)}</Verdi></p>
              <p>Minneoverføring = 8 GB / {CPU_MINNE_GBS} GB/s = {sek(C.cpu.minne)}</p>
              <p>Totalt på CPUen = <Verdi rolle="tilstand">{sek(C.cpuTotal)}</Verdi>, siden programmet er beregningsbundet</p>
            </Steg>
            <Steg tittel="Regn ut på akseleratoren" hvorfor="Akseleratoren må få datasettet inn før den kan regne, og resultatet må tilbake til CPU-minnet etterpå. Disse overføringene tas med, fordi de skjer før og etter beregningen.">
              <p>Inn: 8 GB / {BUSS_GBS} GB/s = <Verdi rolle="kilde">{sek(C.acc.inn)}</Verdi></p>
              <p>Beregning: {C.ops} GOps / {ACC_GOPS} GOps/s = <Verdi rolle="mål">{sek(C.acc.beregning)}</Verdi></p>
              <p>Minne på akseleratoren: 8 GB / {ACC_MINNE_GBS} GB/s = {sek(C.acc.minne)}</p>
              <p>Ut: 1 GB / {BUSS_GBS} GB/s = <Verdi rolle="minne">{sek(C.acc.ut)}</Verdi></p>
              <p>Totalt = {sek(C.acc.inn)} + {sek(C.acc.beregning)} + {sek(C.acc.ut)} = <Verdi rolle="tilstand">{sek(C.accTotal)}</Verdi></p>
            </Steg>
            <Steg tittel="Sammenlign" hvorfor="Vi velger den enheten som er raskest totalt, og tar ikke bare hensyn til beregningen.">
              <Bolker deler={[
                { navn: "CPU", tid: C.cpuTotal },
                { navn: "Akselerator", tid: C.accTotal },
              ]} />
              <p>Speed-up = {sek(C.cpuTotal)} / {sek(C.accTotal)} = <Verdi rolle="verdi">{(C.cpuTotal / C.accTotal).toFixed(1).replace(".", ",")}</Verdi></p>
              <SeEtter>at overføringen på 2 s + 0,25 s er en stor del av tiden. Akseleratoren er 5 ganger raskere i beregningen, men ikke i totalen. Dette er Amdahls lov.</SeEtter>
            </Steg>
          </Losning>
        }
        svar={<p>Odd Rune bør kjøre Program C på akseleratoren. Den totale tiden blir ca. {sek(C.accTotal)}, mot {sek(C.cpuTotal)} på CPUen.</p>}
      />

      <EksamenKort
        sett="K24"
        del="5.2"
        tittel="Program D"
        poeng={10}
        bankId="k24-5.2"
        oppgave={<p>Hvordan kan Odd Rune oppnå lavest mulig kjøretid på Program D? Gjør alle nødvendige antagelser.</p>}
        finne={<p>Om overføringene til akseleratoren er verdt det for et lite datasett, eller om CPUen er raskest.</p>}
        kunne={["Amdahls lov: overhead begrenser speed-up", "Samme metode som i 5.1: beregning, overføringer og total tid"]}
        kildenote={<>Følger løsningsforslaget. Vi har avrundet minneoverføringene til 0,063 s og 0,004 s. Det endrer ikke konklusjonen.</>}
        steg={
          <Losning>
            <Steg tittel="Regn ut på CPUen" hvorfor="Datasettet er lite, så beregningen er kort. Vi sjekker om den er lengre enn minneoverføringen.">
              <p>Operasjoner = 2 GB · 0,5 Ops/B = <Verdi rolle="verdi">{D.ops} GOps</Verdi></p>
              <p>Beregning = {D.ops} GOps / {CPU_GOPS} GOps/s = <Verdi rolle="mål">{sek(D.cpu.beregning)}</Verdi></p>
              <p>Minneoverføring = 2 GB / {CPU_MINNE_GBS} GB/s = {sek(D.cpu.minne)}</p>
              <p>Totalt på CPUen = <Verdi rolle="tilstand">{sek(D.cpuTotal)}</Verdi></p>
            </Steg>
            <Steg tittel="Regn ut på akseleratoren" hvorfor="Her må vi flytte 2 GB inn og 1 GB ut. Det koster mer enn beregningen vinner.">
              <p>Inn: 2 GB / {BUSS_GBS} GB/s = <Verdi rolle="kilde">{sek(D.acc.inn)}</Verdi></p>
              <p>Beregning: {D.ops} GOps / {ACC_GOPS} GOps/s = <Verdi rolle="mål">{sek(D.acc.beregning)}</Verdi></p>
              <p>Ut: 1 GB / {BUSS_GBS} GB/s = <Verdi rolle="minne">{sek(D.acc.ut)}</Verdi></p>
              <p>Totalt = {sek(D.acc.inn)} + {sek(D.acc.beregning)} + {sek(D.acc.ut)} = <Verdi rolle="tilstand">{sek(D.accTotal)}</Verdi></p>
            </Steg>
            <Steg tittel="Sammenlign" hvorfor="Overføringene er lengre enn tiden akseleratoren sparer i beregning.">
              <Bolker deler={[
                { navn: "CPU", tid: D.cpuTotal },
                { navn: "Akselerator", tid: D.accTotal },
              ]} />
              <SeEtter>at akseleratoren bruker 0,75 s på overføring og bare 0,1 s på beregning. Datasettet er for lite til at den høyere ytelsen kompenserer.</SeEtter>
            </Steg>
          </Losning>
        }
        svar={<p>Odd Rune bør kjøre Program D på CPUen. Den totale tiden blir {sek(D.cpuTotal)}, mot {sek(D.accTotal)} på akseleratoren.</p>}
      />
    </OppgaveGruppe>
  );
}
