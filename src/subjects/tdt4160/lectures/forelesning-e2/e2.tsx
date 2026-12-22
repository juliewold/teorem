import { useState, type ReactNode } from "react";
import { ForelesningOversikt, OvDuo } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import { Boks, Figur, KunnskapsTag, Svar } from "../shared/innhold";
import { EksamenBoks, EksamenSteg } from "../shared/eksamen";
import {
  FigurDLas,
  FigurDVippe,
  FigurEksamenKrets,
  FigurEksamenTid,
  FigurFsmStruktur,
  FigurKlokke,
  FigurKombinatorisk,
  FigurKritiskSti,
  FigurLasVsVippe,
  FigurRegister,
  FigurRegisterfil,
  FigurSrLas,
  FigurTrafikkTid,
  FigurTrafikkTilstand,
} from "./e2-figurer";
import {
  type Bit,
  type Flanke,
  type TrafikkTilstand,
  dLas,
  dVippe,
  EKSAMEN_FASIT,
  EKSAMEN_INPUT,
  eksamenNeste,
  eksamenUt,
  filSkriv,
  frekvens,
  k21Utgang,
  K21_FASIT,
  K21_INNGANG,
  K21_OVERGANGER,
  minstePeriode,
  registerSkriv,
  srLas,
  trafikkNeste,
} from "./sekvens";

// Ekstraforelesning 2: sekvensiell logikk. Tema 4.2 i læringsutbyttet, med kapittel A.8, A.10 og A.11 i læreboken.
// Hvert tema har samme rekkefølge som ekstraforelesning 1: hva du skal kunne, enkel forklaring, figur og simulering, metode,
// eksamen, prøv selv og oppsummering. Figurene viser kretsen og tidsdiagrammet samtidig, og hver endring forklares.

function Bryter({ tittel, aktiv, onChange, navn }: { tittel: string; aktiv: boolean; onChange: () => void; navn: string }) {
  return (
    <button type="button" className={"t4160-bit" + (aktiv ? " is-on" : "")} aria-pressed={aktiv} aria-label={`${navn}, verdi ${aktiv ? 1 : 0}. Trykk for å bytte.`} onClick={onChange}>
      {aktiv ? 1 : 0}
      <span style={{ marginLeft: 6 }}>{tittel}</span>
    </button>
  );
}

function Knapp({ children, onClick, aktiv = false }: { children: ReactNode; onClick: () => void; aktiv?: boolean }) {
  return <button type="button" className={"t4160-knapp" + (aktiv ? " is-on" : "")} onClick={onClick} aria-pressed={aktiv}>{children}</button>;
}

// ---------- Simuleringer ----------

// SR-lås: S og R settes med knapper. Låsen husker verdien mellom endringene, og viser når S = R = 1 gir udefinert tilstand.
function SrKalkulator() {
  const [s, setS] = useState<Bit>(0);
  const [r, setR] = useState<Bit>(0);
  const [lagret, setLagret] = useState<Bit>(0);
  const [udefinert, setUdefinert] = useState(false);
  const t = srLas(s, r, lagret);
  function endre(nyS: Bit, nyR: Bit) {
    const neste = srLas(nyS, nyR, lagret);
    setS(nyS);
    setR(nyR);
    setLagret(neste.q);
    setUdefinert(neste.udefinert);
  }
  return (
    <div>
      <div className="t4160-kontroll">
        <Bryter tittel="S (sett)" navn="S" aktiv={s === 1} onChange={() => endre(s === 1 ? 0 : 1, r)} />
        <Bryter tittel="R (nullstill)" navn="R" aktiv={r === 1} onChange={() => endre(s, r === 1 ? 0 : 1)} />
      </div>
      <Figur tekst="Figur: SR-lås av to NOR-porter. S setter Q til 1, R nullstiller Q, og når begge er 0 holder låsen verdien.">
        <FigurSrLas s={s} r={r} q={t.q} nq={t.nq} udefinert={udefinert} />
      </Figur>
      <p>
        {udefinert
          ? "S = R = 1 gir Q = 0 og Q̄ = 0. Det er ikke motsatte verdier, og du må slippe begge for å få en gyldig tilstand."
          : `Q er ${lagret}. Slipp S eller R for å se at låsen beholder verdien.`}
      </p>
    </div>
  );
}

// D-lås: C styrer om låsen er åpen. Når C er 1, følger Q D. Når C er 0, holder Q verdien den hadde da C gikk til 0.
function DLasKalkulator() {
  const [d, setD] = useState<Bit>(0);
  const [c, setC] = useState<Bit>(1);
  const [q, setQ] = useState<Bit>(0);
  function endre(nyD: Bit, nyC: Bit) {
    setD(nyD);
    setC(nyC);
    setQ(dLas(nyD, nyC, q));
  }
  return (
    <div>
      <div className="t4160-kontroll">
        <Bryter tittel="D" navn="D" aktiv={d === 1} onChange={() => endre(d === 1 ? 0 : 1, c)} />
        <Bryter tittel="C (klokke)" navn="C" aktiv={c === 1} onChange={() => endre(d, c === 1 ? 0 : 1)} />
      </div>
      <Figur tekst="Figur: D-lås. Når C er 1 er låsen åpen og Q = D. Når C er 0 er den låst.">
        <FigurDLas d={d} c={c} q={q} />
      </Figur>
      <p>Prøv: sett C til 1, endre D, og sett C til 0 før du endrer D igjen. Q beholder da verdien.</p>
    </div>
  );
}

// Klokkesignal: én knapp for neste flanke, og en periode som gir frekvensen. Den aktive flanken er merket.
function KlokkeKalkulator() {
  const [aktiv, setAktiv] = useState(0);
  const [periode, setPeriode] = useState(4);
  return (
    <div>
      <div className="t4160-kontroll">
        <Knapp onClick={() => setAktiv((aktiv + 1) % 4)}>Neste stigende flanke</Knapp>
        {[2, 4, 8].map(p => (
          <Knapp key={p} aktiv={periode === p} onClick={() => setPeriode(p)}>{`T = ${p} ns`}</Knapp>
        ))}
      </div>
      <Figur tekst="Figur: Klokkesignal med stigende og synkende flanker. Perioden er tiden mellom to like flanker.">
        <FigurKlokke flanker={4} aktiv={aktiv} periode={periode} />
      </Figur>
      <p>
        Med T = {periode} ns er frekvensen {frekvens(periode).toFixed(2).replace(".", ",")} GHz. Hver periode gir én stigende og én synkende flanke.
      </p>
    </div>
  );
}

// D-vippe: Q beregnes fra hele klokke- og D-historikken for valgt flanke, så figuren oppdateres når flanken byttes.
// Startverdiene viser fire klokkeflanker. D endres mellom flankene uten at Q endrer seg, og Q endrer seg på de andre flankene.
const VIS_PUNKTER = 10;

function beregnQ(klokke: Bit[], dHist: Bit[], flanke: Flanke): Bit[] {
  const q: Bit[] = [0];
  for (let i = 1; i < klokke.length; i++) q.push(dVippe(q[i - 1], dHist[i], klokke[i - 1], klokke[i], flanke));
  return q;
}

function DVippeKalkulator() {
  const [flanke, setFlanke] = useState<Flanke>("stigende");
  const [d, setD] = useState<Bit>(1);
  const [klokke, setKlokke] = useState<Bit[]>([0, 1, 0, 1, 0, 1, 0]);
  const [dHist, setDHist] = useState<Bit[]>([0, 0, 1, 1, 0, 0, 1]);
  const qAlle = beregnQ(klokke, dHist, flanke);
  const q = qAlle[qAlle.length - 1];
  const vis = (a: Bit[]) => a.slice(-VIS_PUNKTER);
  function klokkepuls() {
    const forrige = klokke[klokke.length - 1];
    setKlokke([...klokke, forrige === 1 ? 0 : 1]);
    setDHist([...dHist, d]);
  }
  return (
    <div>
      <div className="t4160-kontroll">
        <Knapp aktiv={flanke === "stigende"} onClick={() => setFlanke("stigende")}>Stigende flanke</Knapp>
        <Knapp aktiv={flanke === "synkende"} onClick={() => setFlanke("synkende")}>Synkende flanke</Knapp>
        <Bryter tittel="D" navn="D" aktiv={d === 1} onChange={() => setD(d === 1 ? 0 : 1)} />
        <Knapp onClick={klokkepuls}>Veksle klokke</Knapp>
      </div>
      <Figur tekst="Figur: D-vippe bygget av master- og slave-lås. Q endrer seg bare på den valgte flanken, og viser verdien D hadde da.">
        <FigurDVippe flanke={flanke} C={vis(klokke)} D={vis(dHist)} Q={vis(qAlle)} />
      </Figur>
      <p>
        Q er {q}. Endre D mellom flankene og se at Q ikke endrer seg før neste {flanke} flanke. Synkende og stigende flanke gir samme prinsipp.
        Begge er gyldige, og valget bestemmer når Q endrer seg.
      </p>
    </div>
  );
}

// Kritisk sti: den lengste veien mellom to vipper bestemmer minste klokkeperiode.
function KritiskStiKalkulator() {
  const [porter, setPorter] = useState(8);
  const T = minstePeriode(porter, 1);
  return (
    <div>
      <div className="t4160-kontroll">
        {[2, 4, 8].map(p => (
          <Knapp key={p} aktiv={porter === p} onClick={() => setPorter(p)}>{`${p} porter`}</Knapp>
        ))}
      </div>
      <Figur tekst="Figur: Kritisk sti. Signalet må rekke gjennom alle portene før neste klokkeflanke. Hver port tar 1 ns.">
        <FigurKritiskSti porter={porter} tPort={1} />
      </Figur>
      <p>
        Minste klokkeperiode er {T} ns, altså høyeste klokkefrekvens {frekvens(T).toFixed(3).replace(".", ",")} GHz.
        Den lengste veien begrenser hele kretsen, ikke bare den ene porten.
      </p>
    </div>
  );
}

// Registeret: fire bit, Write og en klokkeflanke. Verdien skrives bare når Write er 1.
function RegisterKalkulator() {
  const [data, setData] = useState<Bit[]>([1, 0, 1, 1]);
  const [skriv, setSkriv] = useState(true);
  const [lagret, setLagret] = useState<Bit[]>([0, 0, 0, 0]);
  return (
    <div>
      <div className="t4160-kontroll">
        {data.map((b, i) => (
          <Bryter key={i} tittel={`bit ${3 - i}`} navn={`Data bit ${3 - i}`} aktiv={b === 1} onChange={() => setData(data.map((x, j) => (j === i ? (x === 1 ? 0 : 1) : x)) as Bit[])} />
        ))}
        <Knapp aktiv={skriv} onClick={() => setSkriv(!skriv)}>{`Write = ${skriv ? 1 : 0}`}</Knapp>
        <Knapp onClick={() => setLagret(registerSkriv(lagret, data, skriv))}>Klokkeflanke</Knapp>
      </div>
      <Figur tekst="Figur: Register med fire bit. Write velger mellom ny verdi og den gamle, og klokkeflanken lagrer det valget gir.">
        <FigurRegister data={data} lagret={lagret} skriv={skriv} />
      </Figur>
      <p>Med Write = 0 beholdes den lagrede verdien, selv om data endres. Det er forskjellen fra en vanlig D-vippe.</p>
    </div>
  );
}

// Registerfil: skriving velger én rad med dekoderen, og to leseporter leser to rader samtidig.
function RegisterfilKalkulator() {
  const [filer, setFiler] = useState<Bit[][]>([[0, 0, 0, 0], [0, 1, 0, 1], [0, 0, 1, 1], [1, 1, 1, 1]]);
  const [data, setData] = useState<Bit[]>([1, 0, 1, 0]);
  const [skrivNr, setSkrivNr] = useState(2);
  const [skriv, setSkriv] = useState(true);
  const [lesA, setLesA] = useState(1);
  const [lesB, setLesB] = useState(3);
  return (
    <div>
      <div className="t4160-kontroll">
        <span>Skriv til:</span>
        {[0, 1, 2, 3].map(i => <Knapp key={i} aktiv={skrivNr === i} onClick={() => setSkrivNr(i)}>{`x${i}`}</Knapp>)}
        <Knapp aktiv={skriv} onClick={() => setSkriv(!skriv)}>{`Write = ${skriv ? 1 : 0}`}</Knapp>
        <Knapp onClick={() => setFiler(filSkriv(filer, skrivNr, data, skriv))}>Klokkeflanke</Knapp>
      </div>
      <div className="t4160-kontroll">
        <span>Data:</span>
        {data.map((b, i) => (
          <Bryter key={i} tittel={`bit ${3 - i}`} navn={`Data bit ${3 - i}`} aktiv={b === 1} onChange={() => setData(data.map((x, j) => (j === i ? (x === 1 ? 0 : 1) : x)) as Bit[])} />
        ))}
      </div>
      <div className="t4160-kontroll">
        <span>Les A:</span>
        {[0, 1, 2, 3].map(i => <Knapp key={i} aktiv={lesA === i} onClick={() => setLesA(i)}>{`x${i}`}</Knapp>)}
        <span>Les B:</span>
        {[0, 1, 2, 3].map(i => <Knapp key={i} aktiv={lesB === i} onClick={() => setLesB(i)}>{`x${i}`}</Knapp>)}
      </div>
      <Figur tekst="Figur: Registerfil med fire registre. Dekoderen velger hvilket register som skrives, og to leseporter leser to registre samtidig.">
        <FigurRegisterfil filer={filer} skrivNr={skrivNr} skriv={skriv} lesA={lesA} lesB={lesB} />
      </Figur>
      <p>
        Les A gir {filer[lesA].join("")} (x{lesA}), og Les B gir {filer[lesB].join("")} (x{lesB}). Lesing skjer uten klokke. Skriving skjer bare på klokkeflanken.
      </p>
    </div>
  );
}

// Trafikklyset som tilstandsmaskin. Bytt velges før klokkeflanken, og tilstanden skifter bare på flanken.
function TrafikkKalkulator() {
  // Startverdiene viser en hel syklus med Bytt = 1, slik at tidsdiagrammet har innhold før første klikk.
  const [t, setT] = useState<TrafikkTilstand>(0);
  const [bytt, setBytt] = useState<Bit>(1);
  const [tilstander, setTilstander] = useState<TrafikkTilstand[]>([0, 1, 2, 3, 0]);
  const [byttHistorikk, setByttHistorikk] = useState<Bit[]>([1, 1, 1, 1]);
  function klokkeflanke() {
    const neste = trafikkNeste(t, bytt);
    setT(neste);
    setTilstander([...tilstander, neste]);
    setByttHistorikk([...byttHistorikk, bytt]);
  }
  function nullstill() {
    setT(0);
    setTilstander([0]);
    setByttHistorikk([]);
  }
  const navn = ["GV grønt", "Vent 1", "GH grønt", "Vent 2"];
  const bin = (n: TrafikkTilstand) => `${(n >> 1) & 1}${n & 1}`;
  return (
    <div>
      <div className="t4160-kontroll">
        <Bryter tittel="Bytt" navn="Bytt" aktiv={bytt === 1} onChange={() => setBytt(bytt === 1 ? 0 : 1)} />
        <Knapp onClick={klokkeflanke}>Klokkeflanke</Knapp>
        <Knapp onClick={nullstill}>Nullstill</Knapp>
      </div>
      <Figur tekst="Figur: Tilstandsdiagram for trafikklyset. Bytt = 1 gir neste tilstand på klokkeflanken. Bytt = 0 gir løkken.">
        <FigurTrafikkTilstand t={t} />
      </Figur>
      <Figur tekst="Figur: Tidsdiagram for trafikklyset. Bytt, t1, t0, GV og GH vises for hver klokkeflanke.">
        <FigurTrafikkTid tilstander={tilstander} bytt={byttHistorikk} />
      </Figur>
      <p>
        Nå er tilstanden {bin(t)} ({navn[t]}). Neste tilstand er {bin(trafikkNeste(t, bytt))} når Bytt er {bytt}.
      </p>
    </div>
  );
}

// Eksamenskretsen fra D22 oppgave 2. Inngangene kan endres før du kjører, og tidsdiagrammet viser hvordan out følger tilstanden.
function EksamenKalkulator() {
  const [input, setInput] = useState<Bit[]>(EKSAMEN_INPUT);
  const [steg, setSteg] = useState(0);
  const tilstander = [{ q1: 0 as Bit, q2: 0 as Bit }];
  for (let i = 0; i < input.length; i++) tilstander.push(eksamenNeste(tilstander[i], input[i]));
  const utA = tilstander.slice(1).map(eksamenUt);
  const naa = tilstander[steg];
  const fasitOk = utA.every((u, i) => u === EKSAMEN_FASIT[i]);
  return (
    <div>
      <div className="t4160-kontroll">
        <span>Input per flanke:</span>
        {input.map((b, i) => (
          <Knapp key={i} aktiv={b === 1} onClick={() => setInput(input.map((x, j) => (j === i ? (x === 1 ? 0 : 1) : x)) as Bit[])}>{`${i + 1}: ${b}`}</Knapp>
        ))}
      </div>
      <div className="t4160-kontroll">
        <Knapp onClick={() => setSteg(Math.min(steg + 1, input.length))}>Neste flanke</Knapp>
        <Knapp onClick={() => setSteg(0)}>Nullstill</Knapp>
      </div>
      <Figur tekst="Figur: Kretsen fra D22 oppgave 2 etter den valgte flanken. Verdiene viser tilstanden etter flanken.">
        <FigurEksamenKrets input={steg > 0 ? input[steg - 1] : 0} q1={naa.q1} q2={naa.q2} ut={eksamenUt(naa)} />
      </Figur>
      <Figur tekst="Figur: Tidsskjema for flankene A til H. Løsningsforslaget gir 1 1 1 0 1 1 1 0 med inngangene fra oppgaven.">
        <FigurEksamenTid input={input} ut={utA} aktiv={Math.max(steg - 1, -1)} />
      </Figur>
      <p>
        {steg === 0
          ? "Start: Q1 = 0 og Q2 = 0 før første flanke."
          : `Etter flanke ${steg}: Q1 = ${naa.q1}, Q2 = ${naa.q2}, og out = ${eksamenUt(naa)}.`}
        {fasitOk && steg === input.length && input.every((b, i) => b === EKSAMEN_INPUT[i]) ? " Stemmer med løsningsforslaget." : ""}
      </p>
    </div>
  );
}

// Eksamen august 2021 oppgave 4a: tilstandstabellen for de radene oppgaven bruker, og utgangen X i hver tilstand etter hver inngang.
function K21Tabell() {
  const rader: Array<{ inngang: string; fra: string; til: string; x: string }> = [];
  let tilstand = "00";
  for (const inngang of K21_INNGANG) {
    const over = K21_OVERGANGER.find(o => o.fra === tilstand && o.inngang === inngang);
    const til = over ? over.til : "?";
    rader.push({ inngang, fra: tilstand, til, x: over ? String(k21Utgang(til)) : "?" });
    tilstand = til;
  }
  return (
    <table className="t4160-tabell">
      <thead><tr><th>Inngang i2 i1 i0</th><th>Fra tilstand</th><th>Til tilstand</th><th>X i ny tilstand</th></tr></thead>
      <tbody>
        {rader.map((r, i) => (
          <tr key={i}><td>{r.inngang}</td><td>{r.fra}</td><td>{r.til}</td><td>{r.x}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

// ---------- Temaene ----------

// Tema 1: SR-lås, D-lås og klokke. Kombinatorisk logikk har ingen minne, mens lås og vipper har det.
export function TemaMinne() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr><td>Forskjellen mellom kombinatorisk og sekvensiell logikk</td><td><KunnskapsTag type="grunn" /></td><td>Utgangen i sekvensiell logikk avhenger også av forrige tilstand.</td></tr>
            <tr><td>Beskrive oppførselen til SR-lås og D-lås</td><td><KunnskapsTag type="maa" /></td><td>Du må kunne si hva som skjer med Q når S, R, D og C endres.</td></tr>
            <tr><td>Forklare funksjonen til klokkesignalet og flankene</td><td><KunnskapsTag type="maa" /></td><td>Stigende og synkende flanke, og forskjellen mellom nivåstyrt og flankestyrt.</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <p>
          Hvorfor trenger vi å lagre verdier? En datamaskin må huske ting mellom klokkesykler, for eksempel adressen til neste instruksjon (PC) og
          verdiene i registrene. En kombinatorisk krets har ingen minne: utgangen er bare en funksjon av inngangene nå, og den glemmer alt når
          inngangene endrer seg.
        </p>
        <p>
          Sekvensiell logikk har minne. Utgangen avhenger også av verdien den hadde før, og den verdien lagres i kretsen. Minnet bygges ved å sende
          utgangen tilbake til inngangen. Figuren under viser SR-låsen.
        </p>
        <table className="t4160-tabell">
          <thead><tr><th></th><th>Kombinatorisk</th><th>Sekvensiell</th></tr></thead>
          <tbody>
            <tr><td>Utgangen avhenger av</td><td>inngangene nå</td><td>inngangene nå, og det som er lagret</td></tr>
            <tr><td>Har minne</td><td>nei</td><td>ja</td></tr>
            <tr><td>Eksempel</td><td>AND-port, ALU</td><td>lås, vippe, register, tilstandsmaskin</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur: Samme innganger gir ulik utgang i en AND-port og i en lås. Porten har ingen minne, og låsen husker.">
          <FigurKombinatorisk />
        </Figur>
        <p>Slik endrer verdiene seg over tid. Q endrer seg bare når S eller R settes til 1, og holder verdien ellers.</p>
        <table className="t4160-tabell">
          <thead><tr><th>Steg</th><th>S</th><th>R</th><th>Q</th><th>Q̄</th><th>Hva skjer</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>Start. Låsen holder 0.</td></tr>
            <tr><td>2</td><td>1</td><td>0</td><td>1</td><td>0</td><td>S = 1 setter Q.</td></tr>
            <tr><td>3</td><td>0</td><td>0</td><td>1</td><td>0</td><td>S går tilbake til 0. Q holder 1.</td></tr>
            <tr><td>4</td><td>0</td><td>1</td><td>0</td><td>1</td><td>R = 1 nullstiller Q.</td></tr>
            <tr><td>5</td><td>0</td><td>0</td><td>0</td><td>1</td><td>R går tilbake til 0. Q holder 0.</td></tr>
          </tbody>
        </table>
        <p>Trykk på S og R. Legg merke til at Q holder verdien når begge er 0, men at S = R = 1 gir en udefinert tilstand.</p>
        <h4>Hvordan låsen husker én bit</h4>
        <ol className="t4160-kjede-vertikal">
          <li><span className="t4160-steg-nr">1</span>Q og Q̄ er koblet tilbake til hverandre, så verdien går i ring.</li>
          <li><span className="t4160-steg-nr">2</span>Med S = R = 0 er Q = NOR(0, Q̄), altså det motsatte av Q̄. Ringen holder seg, og verdien beholdes.</li>
          <li><span className="t4160-steg-nr">3</span>S = 1 gir Q̄ = NOR(1, Q) = 0. Da blir Q = NOR(0, 0) = 1, og ringen er låst på 1.</li>
        </ol>
        <SrKalkulator />
      </section>

      <section>
        <h3>Klokke og lås mot vippe</h3>
        <p>
          Klokkesignalet deler tiden i like perioder. Flankene er overgangene: stigende fra 0 til 1, og synkende fra 1 til 0.
        </p>
        <p>
          <strong>Nivåstyring:</strong> en lås reagerer så lenge C er 1. <strong>Flankestyring:</strong> en vippe reagerer bare i det øyeblikket C
          går fra 0 til 1.
        </p>
        <table className="t4160-tabell">
          <thead><tr><th></th><th>Nivåstyrt (lås)</th><th>Flankestyrt (vippe)</th></tr></thead>
          <tbody>
            <tr><td>Når endres Q?</td><td>hele tiden mens C er 1</td><td>bare i øyeblikket C går fra 0 til 1</td></tr>
            <tr><td>Hva skjer med D mellom flankene?</td><td>Q følger D</td><td>Q ignorerer D</td></tr>
          </tbody>
        </table>
        <KlokkeKalkulator />
        <Figur tekst="Figur: D-lås og D-vippe med samme D og samme klokke. Låsen endrer Q når C er 1, og vippen endrer Q bare på den stigende flanken.">
          <FigurLasVsVippe />
        </Figur>
        <table className="t4160-tabell">
          <thead><tr><th>Steg</th><th>C</th><th>D</th><th>Q i D-lås</th><th>Q i D-vippe</th><th>Flanke på C</th><th>Hva skjer</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>–</td><td>Begge holder 0.</td></tr>
            <tr><td>2</td><td>0</td><td>1</td><td>0</td><td>0</td><td>–</td><td>C er 0, så låsen er låst. Ingen flanke.</td></tr>
            <tr><td>3</td><td>1</td><td>1</td><td>1</td><td>1</td><td>↑ stigende</td><td>C går opp: stigende flanke. Låsen følger D, og vippen tar opp D = 1.</td></tr>
            <tr><td>4</td><td>1</td><td>0</td><td>0</td><td>1</td><td>–</td><td>Låsen følger D mens C er 1. Vippen venter på neste flanke.</td></tr>
            <tr><td>5</td><td>0</td><td>0</td><td>0</td><td>1</td><td>↓ synkende</td><td>C går ned. Låsen holder 0, og vippen holder 1.</td></tr>
          </tbody>
        </table>
        <DLasKalkulator />
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <Boks tittel="Slik leser du en lås eller en vippe" variant="tips">
          <ol>
            <li>Finn klokken. Lås: er C høy? Vippe: skjer det en flanke?</li>
            <li>Lås med C = 1: Q følger D. Lås med C = 0: Q beholder verdien.</li>
            <li>Vippe: Q endrer seg bare på den valgte flanken, og tar da opp D.</li>
            <li>Kontroll: mellom to flanker skal en vippe ha samme Q, uansett hva D gjør.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="D22 oppgave 3.1: SR-lås med S = 0, R = 0, Q = 0 og Q̄ = 1 (oppgaven er 5 poeng)"
          sporsmal="Forklar i korte trekk hva som skjer når vi setter S-inngangen til 1 og tilbake til 0. Ta med tilstandene til Q og Q̄."
          finne={<p>Hva som skjer med Q og Q̄ når S går til 1 og tilbake til 0.</p>}
          gitt={["SR-låsen med S = 0, R = 0, Q = 0 og Q̄ = 1"]}
          paaKortet={["Figuren: de to kryssede NOR-portene. Den øverste gir Q̄, og den nederste gir Q."]}
          kunne={["Hva NOR-porten gir når én inngang er 1", "Hva låsen holder når S og R er 0"]}
          steg={
            <EksamenSteg>
              <li>S = 1 setter Q til 1 og Q̄ til 0. Verdiene er motsatte, som de skal være.</li>
              <li>S går tilbake til 0. Låsen holder verdien, så Q = 1 og Q̄ = 0 består.</li>
              <li>Låsen er satt, og den holder verdien til R settes til 1.</li>
            </EksamenSteg>
          }
          svar={<p>Q blir 1 og Q̄ blir 0 når S settes til 1. Når S går tilbake til 0, holder låsen Q = 1 og Q̄ = 0.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="Hva er Q etter at S har vært 1, og deretter er 0 mens R er 0?">
          <p>Q er 1. Låsen holder verdien som ble satt.</p>
        </Svar>
        <Svar sporsmal="Hvilke innganger på en SR-lås gir udefinert tilstand?">
          <p>S = 1 og R = 1 samtidig. Da blir Q og Q̄ begge 0, og de er ikke motsatte.</p>
        </Svar>
        <Svar sporsmal="En D-lås har C = 0 og D = 1, og Q er 0. Hva er Q?">
          <p>Q er 0. Låsen er låst, så den følger ikke D før C blir 1.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 4.2: minne" variant="tips">
          <ul>
            <li>Sekvensiell logikk har minne. Utgangen avhenger av innganger og tilstand.</li>
            <li>En lås endrer seg når klokken er høy. En vippe endrer seg bare på flanken.</li>
            <li>Kontroll: mellom to flanker skal en vippe holde Q, uansett hva D gjør.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// Tema 2: D-vippe, setup og kritisk sti.
export function TemaVipper() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr><td>Beskrive D-vippen som master og slave, og hvilken flanke den tar opp D på</td><td><KunnskapsTag type="maa" /></td><td>Du må kunne forklare når Q endrer seg.</td></tr>
            <tr><td>Forklare begrepet kritisk sti</td><td><KunnskapsTag type="maa" /></td><td>Den lengste veien mellom to vipper bestemmer minste klokkeperiode.</td></tr>
            <tr><td>Setup- og hold-tid</td><td><KunnskapsTag type="grunn" /></td><td>Signalet må være stabilt en kort stund rundt flanken.</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <p>
          En D-vippe er bygget av to lås i rekke. Med stigende flanke er master-låsen åpen mens klokken er lav, og slave-låsen er åpen mens den er høy.
          Når klokken går fra 0 til 1, låses master, og slave tar over. Med synkende flanke er det omvendt. Q endrer seg dermed bare på flanken, og D sjekkes bare der.
        </p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <p>Trykk på «Veksle klokke» for å gå til neste klokkeflanke. Q endrer seg bare på den valgte flanken, og endringer i D mellom flankene påvirker ikke Q.</p>
        <DVippeKalkulator />
      </section>

      <section>
        <h3>Kritisk sti</h3>
        <p>
          Signalet må rekke gjennom alle portene mellom to vipper før neste klokkeflanke. Den lengste veien kalles kritisk sti. Den bestemmer
          hvor høy klokkefrekvens kretsen kan ha.
        </p>
        <KritiskStiKalkulator />
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="D22 oppgave 7.1: 2-bit ALU, med 0 ns for koblinger og 1 ns per port"
          sporsmal="Hva er den verst tenkelige kritiske stien i ALU-en? Forutsetningen er 0 ns for koblinger og 1 ns per logisk port."
          finne={<p>Den verst tenkelige kritiske stien, og forsinkelsen langs den.</p>}
          gitt={["0 ns for koblinger", "1 ns per logisk port"]}
          paaKortet={["Løsningsforslaget: den lengste veien går fra A0 (ENA0) gjennom inngangslogikken og menteberegningen fra bit 0, til R1"]}
          kunne={["Finne den lengste veien fra en inngang til en utgang", "Summere forsinkelsen per port"]}
          steg={
            <EksamenSteg>
              <li>Finn den lengste veien i kretsen, fra A0 (ENA0) til R1, slik løsningsforslaget gjør.</li>
              <li>Tell portene på veien. Løsningsforslaget finner 8 porter.</li>
              <li>Med 1 ns per port blir den kritiske stien 8 · 1 ns = 8 ns.</li>
            </EksamenSteg>
          }
          svar={<p>Løsningsforslaget gir 8 ns: 8 logiske porter fra A0 til R1, med 1 ns per port og 0 ns for koblingene.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="Kretsen har 5 porter på lengste vei, og 1 ns per port. Hva er minste klokkeperiode, med tProp = 0 og tSetup = 0?">
          <p>5 ns. T ≥ 0 + 5 · 1 ns + 0 = 5 ns.</p>
        </Svar>
        <Svar sporsmal="Hvilken flanke tar opp D på en synkende vippe?">
          <p>Den synkende flanken, altså overgangen fra 1 til 0 på klokken.</p>
        </Svar>
      </section>

      <section>
        <h3>Utvidelse</h3>
        <details className="t4160-utvid lec-fold">
          <summary>Setup-tid, hold-tid og klokkeskjevhet</summary>
          <div className="t4160-utvid-innhold">
            <p>
              D må være stabilt en kort stund før flanken (setup-tid) og en kort stund etter (hold-tid). Lærebokens kapittel A.11 går gjennom
              klokkeskjevhet, der klokkeflanken kommer til to vipper til ulik tid. Metastabilitet, der et asynkront signal samples midt i en overgang, står i A.8.
            </p>
          </div>
        </details>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 4.2: vipper" variant="tips">
          <ul>
            <li>D-vippen tar opp D på én flanke, og Q holder seg mellom flankene.</li>
            <li>Den lengste veien mellom to vipper, kritisk sti, bestemmer høyeste klokkefrekvens.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// Tema 3: register og registerfil.
export function TemaRegistre() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr><td>Konstruere et register av D-vipper med skrivesignal</td><td><KunnskapsTag type="maa" /></td><td>Du må kunne gjengi figuren med mux foran hver vippe.</td></tr>
            <tr><td>Forklare registerfilen med to leseporter og én skriveport</td><td><KunnskapsTag type="maa" /></td><td>Dekoderen velger rad for skriving, og lesing skjer uten klokke.</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <p>
          Et register er flere D-vipper som lagres sammen. Skrivesignalet Write velger om hver vippe skal ta opp ny verdi, eller beholde den gamle.
          En registerfil er mange registre. En dekoder velger ett register for skriving, og to multipleksere velger hvilke registre som leses.
        </p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <RegisterKalkulator />
      </section>

      <section>
        <h3>Registerfil</h3>
        <p>Skriv til ett register og les to andre samtidig. Verdien skrives først etter klokkeflanken.</p>
        <p>Store minner bygges ikke av registre. Hovedminnet og hurtigbuffere bygges på andre måter, som F10 viser.</p>
        <RegisterfilKalkulator />
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <Boks tittel="Registerfilen i eksamensoppgavene" variant="ikke-pensum">
          <p>
            Eksamensoppgavene som nevner registerfilen, for eksempel D24 oppgave 2.2, spør om hvordan prosessoren bruker den. De spør ikke om
            hvordan den bygges. Byggingen står i denne forelesningen, og bruken står i F4 og F5.
          </p>
        </Boks>
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="Write er 0. Hva skjer med det lagrede registeret på klokkeflanken?">
          <p>Ingenting. Muxen velger den gamle verdien, så registeret beholder den.</p>
        </Svar>
        <Svar sporsmal="Hvor mange porter trengs for å velge ett av 4 registre for skriving?">
          <p>En dekoder med 2 adressebit og 4 utganger. Hver utgang går til én AND-port sammen med Write, så bare ett register får skrivesignal.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 4.2: register" variant="tips">
          <ul>
            <li>Register = D-vipper med mux, der Write velger ny eller gammel verdi.</li>
            <li>Registerfil = dekoder for skriving og to leseporter.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// Tema 4: tilstandsmaskiner og eksamensoppgavene som bruker dem.
export function TemaTilstand() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr><td>Forklare hva en tilstandsmaskin er</td><td><KunnskapsTag type="maa" /></td><td>Tilstander, overganger og utganger.</td></tr>
            <tr><td>Beskrive hvordan den implementeres med et tilstandsregister og logikk (figur A.10.3)</td><td><KunnskapsTag type="maa" /></td><td>Du må kunne tegne blokkene og si hva hver gjør.</td></tr>
            <tr><td>Lese tidsdiagram og kretser med vipper</td><td><KunnskapsTag type="grunn" /></td><td>Du må finne utgangene etter hver klokkeflanke.</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <p>
          En tilstandsmaskin er et sekvensielt system som har et endelig antall tilstander. Neste tilstand avhenger av tilstanden og inngangene,
          og utgangene avhenger av tilstanden. Den lagres i D-vipper. Trafikklyset er et godt eksempel: det går GV, vent, GH, vent, og tilbake.
        </p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur: Oppbygging av en tilstandsmaskin. Et tilstandsregister holder tilstanden, og kombinatorisk logikk beregner neste tilstand og utgangene.">
          <FigurFsmStruktur />
        </Figur>
        <p>Trykk på Bytt og klokkeflanken. Diagrammet og tidsdiagrammet viser tilstanden etter hver flanke.</p>
        <TrafikkKalkulator />
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="K21 oppgave 2 i): tilstandsmaskin med to vipper og tre inngangsbit"
          sporsmal="Hva er utgangssekvensen X når inngangene er 000, 001, 010, 100 og 000, og tilstanden er 00 før den første?"
          finne={<p>Utgangssekvensen X, med ett bit per inngangsmønster.</p>}
          gitt={["Tre inngangsbit i2 i1 i0", "To vipper Q1 Q0, startverdi 00"]}
          paaKortet={["Tilstandstabellen for Q1 og Q0, og utgangen X, som oppgaven har funnet ut"]}
          kunne={["Lage tilstandstabellen", "Lese X i tilstanden som nås etter hver inngang"]}
          steg={
            <EksamenSteg>
              <li>Sett opp tilstandstabellen fra figuren: Q1, Q0 og X for hver kombinasjon av tilstand og inngang.</li>
              <li>Start i tilstand 00, og følg inngangene 000, 001, 010, 100 og 000 én klokkeflanke om gangen.</li>
              <li>Les X etter hver overgang. Den første verdien hører til den første inngangen.</li>
            </EksamenSteg>
          }
          svar={<p>Sekvensen er {K21_FASIT}, altså 0, 1, 1, 1, 0.</p>}
        />
        <K21Tabell />
        <EksamenBoks
          kilde="D22 oppgave 2.1 og 2.2: to positivt flankestyrte vipper, og out etter A–H"
          sporsmal="Skriv tilstanden til out for hver av bokstavene A–H, og hvor mange unike tilstander kretsen går gjennom."
          finne={<p>Verdien av out ved hver bokstav A–H, og antall unike tilstander.</p>}
          gitt={["Input per flanke, som et tidsdiagram", "Startverdi 0 for begge vippene"]}
          paaKortet={["Figuren: AND-porten før D-vippe 1, inverteren mellom vippene, og OR-porten før out"]}
          kunne={["Lese kretsen fra vippene til utgangen", "Finne Q1 og Q2 etter hver flanke"]}
          steg={
            <EksamenSteg>
              <li>Finn tilstanden etter hver flanke. Bruk D1 = input · out og D2 = NOT Q1.</li>
              <li>Finn out fra tilstanden: out = NOT Q1 + Q2.</li>
              <li>Skriv verdiene for A–H. Tell de unike tilstandene.</li>
            </EksamenSteg>
          }
          svar={<p>Løsningsforslaget gir A–H som 1 1 1 0 1 1 1 0, og 4 unike tilstander (2² = 4), som er alle mulige tilstander for to vipper.</p>}
        />
        <EksamenKalkulator />
      </section>

      <section>
        <h3>Sammenheng med prosessoren</h3>
        <Boks tittel="Hvor sekvensiell logikk brukes" variant="pensum">
          <ul>
            <li><strong>Registre og PC</strong> i enkeltsykelprosessoren (F4) er sekvensiell logikk. Registerfilen skriver på klokkeflanken.</li>
            <li><strong>Kontrollenheten</strong> i flersykelprosessoren (F6) er en tilstandsmaskin.</li>
            <li><strong>ALU-en</strong> (F5) er kombinatorisk, men er bygget opp av de samme portene og avgjør hvor høy klokken kan være.</li>
          </ul>
        </Boks>
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="Trafikklyset er i tilstand 01 (Vent 1). Hva skjer når Bytt = 0 på klokkeflanken?">
          <p>Tilstanden blir 01 igjen. Bytt = 0 gir løkken, så GV og GH er fortsatt 0.</p>
        </Svar>
        <Svar sporsmal="Hva er neste tilstand fra 11 når Bytt = 1?">
          <p>00, altså grønt for GV. Tilstanden er ett steg fram i sekvensen, og den går tilbake til start.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 4.2: tilstandsmaskiner" variant="tips">
          <ul>
            <li>Tilstandsregister, neste-tilstand-logikk og utgangslogikk.</li>
            <li>Tidsdiagrammet viser tilstanden og utgangen etter hver klokkeflanke.</li>
            <li>Kontroll: tell tilstandene, og følg én flanke om gangen.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// Eksempelverdier for figurene i oversikten.
const D_VIPPE_KLOKKE: Bit[] = [0, 1, 0, 1, 0, 1, 0, 1];
const D_VIPPE_D: Bit[] = [1, 1, 0, 0, 1, 1, 0, 0];
const D_VIPPE_Q: Bit[] = [0, 1, 1, 0, 0, 1, 1, 0];
const REGISTERFIL: Bit[][] = [
  [0, 1, 0, 1],
  [1, 1, 0, 0],
  [0, 0, 1, 1],
  [1, 0, 0, 1],
];

// Oversikten for ekstraforelesningen: en kort innledning, en kort introduksjon til hvert tema og sammenleggbare seksjoner.
export function OversiktE2() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/e2`}
      intro={<p>Ekstraforelesningen handler om sekvensiell logikk: kretser som husker tilstand. Det er grunnlaget for registrene og kontrollenheten i resten av faget.</p>}
      seksjoner={[
        {
          id: 1,
          label: "4.2",
          title: "SR-lås, D-lås og klokke",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En SR-lås husker en verdi, og en D-lås lar inngangen styre verdien mens klokken er aktiv.</p>
                  <p>Klokkesignalet bestemmer når kretsen kan endre seg.</p>
                </>
              }
              figur={<FigurLasVsVippe />}
            />
          ),
        },
        {
          id: 2,
          label: "4.2",
          title: "D-vippe og kritisk sti",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En D-vippe endrer verdien bare på en klokkekant. Mellom klokkekantene er den stabil.</p>
                  <p>Den kritiske stien er den lengste kjeden av porter mellom to vipper, og den bestemmer klokkeperioden.</p>
                </>
              }
              figur={<FigurDVippe flanke="stigende" C={D_VIPPE_KLOKKE} D={D_VIPPE_D} Q={D_VIPPE_Q} />}
            />
          ),
        },
        {
          id: 3,
          label: "4.2",
          title: "Registre og registerfiler",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Et register er flere vipper som lagrer ett tall. Skrivesignalet bestemmer om registeret endrer verdi på neste klokkekant.</p>
                  <p>En registerfil har flere registre, og to lesinger kan skje samtidig.</p>
                </>
              }
              figur={<FigurRegisterfil filer={REGISTERFIL} skrivNr={2} skriv={false} lesA={1} lesB={3} />}
            />
          ),
        },
        {
          id: 4,
          label: "4.2",
          title: "Tilstandsmaskiner",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En tilstandsmaskin har et sett tilstander, og neste tilstand avhenger av nåværende tilstand og inngangene.</p>
                  <p>Kontrollenheten i flersykelprosessoren er en slik maskin.</p>
                </>
              }
              figur={<FigurFsmStruktur />}
            />
          ),
        },
      ]}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.e2}
      supplerende={[
        {
          tittel: "Pensum",
          children: <p>Patterson og Hennessy, vedlegg A.8, A.10 og A.11 for T4.2.</p>,
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T4.2:</strong> D23 oppgave 2, D22 oppgave 2 og 3, og K22 oppgave 2.</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Oppgaver i boka:</strong> A.36, A.37, A.38 og A.39 for T4.2.</li>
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
