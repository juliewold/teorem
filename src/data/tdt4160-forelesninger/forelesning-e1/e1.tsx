import { useState, type ReactNode } from "react";
import { ForelesningOversikt, OvDuo } from "../shared/oversikt";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import { Boks, Figur, KunnskapsTag, Svar } from "../shared/innhold";
import { EksamenBoks, EksamenSteg } from "../shared/eksamen";
import { bitStil, brikkeStil, ROLLE_FOR } from "../shared/farger";
import { FigurBitvis, FigurBuss, FigurDekoder, FigurHalvadderer, FigurMux, FigurPort, FigurSopKrets, FigurSubtraksjon, FigurSramValg } from "./e1-figurer";
import {
  STREK,
  addisjon,
  addisjonKolonner,
  bitIBuss,
  bitvis,
  evaluerSop,
  halvadderer,
  mux,
  portUt,
  produkter,
  sannhetstabell,
  sumAvProdukterTekst,
  tallMedFortegn,
  tallUtenFortegn,
  tilBits,
  tilHex,
  type Bit,
  type Port,
} from "./logikk";

// Ekstraforelesning 1: kombinatorisk logikk. Tema 2.2 repeterer det som står i forelesning 2, og bygger videre med binær addisjon.
// Tema 3.2 er logiske porter, boolske uttrykk, multiplekser, dekoder og busser.
// Hvert tema har samme rekkefølge som forelesning 2: hva du skal kunne, enkel forklaring, visuelt, metode, eksamen, prøv selv, oppsummering.
// Eksamensreferansene er hentet fra oppgavesettene og sensorveiledningene.

// Porttypene i kalkulatoren. Inverteren kommer med, fordi den er den enkleste porten og har bare én inngang.
const PORTER: Port[] = ["AND", "OR", "NOT", "NAND", "NOR"];
const PORT_NAVN: Record<Port, string> = { AND: "AND", OR: "OR", NOT: "Inverter (NOT)", NAND: "NAND", NOR: "NOR" };

function Felt({ tittel, children }: { tittel: string; children: ReactNode }) {
  return <label>{tittel}{children}</label>;
}

function sett<T>(liste: T[], indeks: number, verdi: T): T[] {
  return liste.map((gammel, i) => (i === indeks ? verdi : gammel));
}

// Gjør et bitmønster lengre med nuller foran, eller kortere ved å ta de minst signifikante bitene.
function tilLengde(bits: Bit[], lengde: number): Bit[] {
  if (bits.length >= lengde) return bits.slice(bits.length - lengde);
  const nuller: Bit[] = Array.from({ length: lengde - bits.length }, () => 0 as Bit);
  return [...nuller, ...bits];
}

// En bit som kan trykkes på for å bytte mellom 0 og 1.
function BitKnapp({ verdi, onChange, navn }: { verdi: Bit; onChange: (ny: Bit) => void; navn: string }) {
  return (
    <button
      type="button"
      className={"t4160-bit" + (verdi === 1 ? " is-on" : "")}
      style={bitStil(verdi)}
      aria-pressed={verdi === 1}
      aria-label={`${navn}, verdi ${verdi}. Trykk for å bytte.`}
      onClick={() => onChange(verdi === 1 ? 0 : 1)}
    >
      {verdi}
    </button>
  );
}

// En rad med bit. Uten onChange vises bitene bare, for eksempel for summen.
function BitRad({ tittel, bits, onChange, liten = false }: { tittel: string; bits: Bit[]; onChange?: (ny: Bit[]) => void; liten?: boolean }) {
  return (
    <div className={"t4160-bitrad" + (liten ? " is-liten" : "")} role="group" aria-label={tittel}>
      <span className="t4160-bitrad-tittel">{tittel}</span>
      {bits.map((verdi, i) => {
        const vekt = bits.length - 1 - i;
        return onChange ? (
          <BitKnapp key={i} verdi={verdi} navn={`${tittel}, bit ${vekt}`} onChange={ny => onChange(sett(bits, i, ny))} />
        ) : (
          <span key={i} className={"t4160-bit t4160-bit-vis" + (verdi === 1 ? " is-on" : "")} style={bitStil(verdi)}>{verdi}</span>
        );
      })}
    </div>
  );
}

function Bitvalg({ tittel, verdi, onChange }: { tittel: string; verdi: Bit; onChange: (ny: Bit) => void }) {
  return (
    <div className="t4160-bitvalg">
      <span>{tittel}</span>
      <BitKnapp verdi={verdi} navn={tittel} onChange={onChange} />
    </div>
  );
}

// ---------- Interaktive figurer ----------

const FORHANDSVALG_ADDISJON = [
  { tittel: "0xF + 1 i 4 bit", a: "1111", b: "0001" },
  { tittel: "7 + 1 med fortegn", a: "0111", b: "0001" },
  { tittel: "−8 + −1 med fortegn", a: "1000", b: "1111" },
];

// Binær addisjon. Bitene i A og B kan endres, og summen, bærtallene og overflyt oppdateres med én gang.
function BinaerAddisjon() {
  const [a, setA] = useState<Bit[]>(tilBits("0111"));
  const [b, setB] = useState<Bit[]>(tilBits("0001"));
  const res = addisjon(a, b);
  const ua = tallUtenFortegn(a);
  const ub = tallUtenFortegn(b);
  const fa = tallMedFortegn(a);
  const fb = tallMedFortegn(b);

  function velgAntallBit(lengde: number) {
    setA(gammel => tilLengde(gammel, lengde));
    setB(gammel => tilLengde(gammel, lengde));
  }

  return (
    <div className="t4160-konverter">
      <div className="t4160-konverter-felt">
        <Felt tittel="Antall bit">
          <select value={a.length} onChange={e => velgAntallBit(Number(e.target.value))}>
            {[4, 8].map(k => <option key={k} value={k}>{k} bit</option>)}
          </select>
        </Felt>
      </div>
      <div className="t4160-forhand" role="group" aria-label="Forhåndsvalg">
        {FORHANDSVALG_ADDISJON.map(valg => (
          <button key={valg.tittel} type="button" onClick={() => { setA(tilBits(valg.a)); setB(tilBits(valg.b)); }}>
            {valg.tittel}
          </button>
        ))}
      </div>
      <BitRad tittel="A" bits={a} onChange={setA} />
      <BitRad tittel="B" bits={b} onChange={setB} />
      <BitRad tittel="Sum" bits={res.sum} />
      <BitRad tittel="Bærtall inn" bits={res.baerInn} liten />
      <ul>
        <li>
          Ufortegnet: {ua} + {ub} = {ua + ub}. Med {a.length} bit får bare tallene 0 til {2 ** a.length - 1} plass, og svaret blir {tallUtenFortegn(res.sum)}.
        </li>
        <li>
          {res.baerUt === 1
            ? <strong>Bærtall ut: 1. Ufortegnet overflyt: summen får ikke plass.</strong>
            : <>Bærtall ut: 0. Ingen ufortegnet overflyt.</>}
        </li>
        <li>
          Med fortegn: {fa} + {fb} = {fa + fb}. Svaret blir {tallMedFortegn(res.sum)}.{" "}
          {res.fortegnsOverflyt
            ? <strong>Fortegnsoverflyt: svaret har feil fortegn.</strong>
            : <>Ingen fortegnsoverflyt.</>}
        </li>
      </ul>
      <KolonneTabell a={a} b={b} />
    </div>
  );
}

// Addisjonen sifre for sifre, fra høyre. Bærtallet er amber, og det er bærtallet inn i posisjonen som regnes ut.
// Hver rad er ett steg: a + b + bærtall inn gir sum og bærtall ut.
function KolonneTabell({ a, b }: { a: Bit[]; b: Bit[] }) {
  const kolonner = addisjonKolonner(a, b);
  return (
    <>
      <h4>Steg for steg, fra høyre</h4>
      <table className="t4160-tabell">
        <thead>
          <tr><th>Posisjon</th><th>A</th><th>B</th><th>Bærtall inn</th><th>Sum</th><th>Bærtall ut</th></tr>
        </thead>
        <tbody>
          {kolonner.map(k => (
            <tr key={k.posisjon}>
              <td>bit {k.posisjon}</td>
              <td><span className="t4160-bit t4160-bit-vis" style={bitStil(k.a)}>{k.a}</span></td>
              <td><span className="t4160-bit t4160-bit-vis" style={bitStil(k.b)}>{k.b}</span></td>
              <td><span className="t4160-bit t4160-bit-vis" style={k.baerInn === 1 ? brikkeStil(ROLLE_FOR.tilstand) : bitStil(0)}>{k.baerInn}</span></td>
              <td><span className="t4160-bit t4160-bit-vis" style={bitStil(k.sum)}>{k.sum}</span></td>
              <td><span className="t4160-bit t4160-bit-vis" style={k.baerUt === 1 ? brikkeStil(ROLLE_FOR.tilstand) : bitStil(0)}>{k.baerUt}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="t4160-merk">Bærtall ut fra en posisjon er bærtall inn i posisjonen til venstre. Bit 0 er den minst signifikante, altså den lengst til høyre.</p>
    </>
  );
}

// Symbolet for porten, og sannhetstabellen der raden med de valgte inngangene er uthevet. Inverteren har bare inngang A.
function PorterKalkulator() {
  const [port, setPort] = useState<Port>("AND");
  const [a, setA] = useState<Bit>(1);
  const [b, setB] = useState<Bit>(0);
  const erInverter = port === "NOT";
  const ut = portUt(port, a, b);
  return (
    <div className="t4160-konverter">
      <div className="t4160-konverter-felt">
        <Felt tittel="Port">
          <select value={port} onChange={e => setPort(e.target.value as Port)}>
            {PORTER.map(p => <option key={p} value={p}>{PORT_NAVN[p]}</option>)}
          </select>
        </Felt>
        <Bitvalg tittel="Inngang A" verdi={a} onChange={setA} />
        {!erInverter && <Bitvalg tittel="Inngang B" verdi={b} onChange={setB} />}
      </div>
      <FigurPort port={port} a={a} b={b} />
      <table className="t4160-tabell">
        <thead><tr><th>A</th>{!erInverter && <th>B</th>}<th>Ut</th></tr></thead>
        <tbody>
          {sannhetstabell(erInverter ? 1 : 2).map(rad => {
            const x: Bit = rad[0];
            const y: Bit = erInverter ? 0 : rad[1];
            const aktiv = x === a && (erInverter || y === b);
            return (
              <tr key={rad.join("")} className={aktiv ? "is-aktiv" : undefined}>
                <td>{x}</td>
                {!erInverter && <td>{y}</td>}
                <td>{portUt(port, x, y)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p>
        {erInverter
          ? <>Med A = {a} er utgangen <strong>{ut}</strong>.</>
          : <>Med A = {a} og B = {b} er utgangen <strong>{ut}</strong>.</>}
      </p>
    </div>
  );
}

// Bitvis AND og OR på to bitmønstre med samme lengde. Hver bitposisjon behandles for seg, og det er ingen bærtall.
function BitvisKalkulator() {
  const [a, setA] = useState("11001010");
  const [b, setB] = useState("10100110");
  const [port, setPort] = useState<"AND" | "OR">("AND");
  const gyldig = /^[01]{1,8}$/.test(a) && /^[01]{1,8}$/.test(b) && a.length === b.length;
  const resultat = gyldig ? bitvis(port, tilBits(a), tilBits(b)) : null;
  return (
    <div className="t4160-konverter">
      <div className="t4160-konverter-felt">
        <Felt tittel="Tall A (binært)">
          <input type="text" inputMode="numeric" value={a} onChange={e => setA(e.target.value.replace(/\s/g, ""))} />
        </Felt>
        <Felt tittel="Tall B (binært)">
          <input type="text" inputMode="numeric" value={b} onChange={e => setB(e.target.value.replace(/\s/g, ""))} />
        </Felt>
        <Felt tittel="Operasjon">
          <select value={port} onChange={e => setPort(e.target.value as "AND" | "OR")}>
            <option value="AND">Bitvis AND</option>
            <option value="OR">Bitvis OR</option>
          </select>
        </Felt>
      </div>
      {resultat ? (
        <ul>
          <li>Binært: <strong>{resultat.join("")}</strong></li>
          <li>Heksadesimalt: <strong>0x{tilHex(resultat)}</strong></li>
        </ul>
      ) : (
        <p>Skriv like mange bit i A og B, med bare 0 og 1. Du kan bruke 1 til 8 bit.</p>
      )}
    </div>
  );
}

// Halvadderen fra D22 oppgave 4 og 5. Du trykker på A og B, og følger signalene gjennom porten. Aktive ledninger er farget.
function HalvadderKalkulator() {
  const [a, setA] = useState<Bit>(0);
  const [b, setB] = useState<Bit>(0);
  return (
    <div className="t4160-konverter">
      <div className="t4160-konverter-felt">
        <Bitvalg tittel="Inngang A" verdi={a} onChange={setA} />
        <Bitvalg tittel="Inngang B" verdi={b} onChange={setB} />
      </div>
      <FigurHalvadderer a={a} b={b} />
      <p>
        Med A = {a} og B = {b} er summen C = <strong>{a ^ b}</strong> og bærtallet D = <strong>{a & b}</strong>. Det er
        halvadderens regel: C er A XOR B, og D er A AND B.
      </p>
    </div>
  );
}

// Alle fire kombinasjonene av A og B, med verdien på hver mellomport. C er 1 bare når A og B er ulike, og D er 1 bare når begge er 1.
function HalvadderTabell() {
  return (
    <table className="t4160-tabell">
      <thead><tr><th>A</th><th>B</th><th>g1</th><th>g2</th><th>g3</th><th>C</th><th>D</th></tr></thead>
      <tbody>
        {sannhetstabell(2).map(([x, y]) => {
          const h = halvadderer(x, y);
          return (
            <tr key={`${x}${y}`}>
              <td>{x}</td><td>{y}</td><td>{h.g1}</td><td>{h.g2}</td><td>{h.g3}</td><td>{h.c}</td><td>{h.d}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

const SOP_NAVN = ["A", "B", "C"];

// Sannhetstabell for tre innganger. Utgangen kan endres i hver rad, og uttrykket oppdateres.
// «Uttrykk gir» regnes ut fra produktene i uttrykket. Den skal alltid være lik utgangen, og det er kontrollen.
function SopKalkulator() {
  const [ut, setUt] = useState<Bit[]>([0, 0, 0, 1, 0, 0, 1, 0]);
  const rader = sannhetstabell(3);
  const produktene = produkter(ut, 3);
  return (
    <div className="t4160-konverter">
      <table className="t4160-tabell">
        <thead>
          <tr>
            <th style={brikkeStil(ROLLE_FOR.kilde)}>A</th>
            <th style={brikkeStil(ROLLE_FOR.kilde2)}>B</th>
            <th style={brikkeStil(ROLLE_FOR.mål)}>C</th>
            <th>Ut (trykk for å endre)</th>
            <th>Uttrykk gir</th>
          </tr>
        </thead>
        <tbody>
          {rader.map((rad, i) => (
            <tr key={i}>
              <td>{rad[0]}</td>
              <td>{rad[1]}</td>
              <td>{rad[2]}</td>
              <td>
                <button
                  type="button"
                  className={"t4160-bit" + (ut[i] === 1 ? " is-on" : "")}
                  aria-pressed={ut[i] === 1}
                  aria-label={`Rad ${rad.join("")}, utgang ${ut[i]}. Trykk for å bytte.`}
                  onClick={() => setUt(gammel => sett(gammel, i, gammel[i] === 1 ? 0 : 1))}
                >
                  {ut[i]}
                </button>
              </td>
              <td>{evaluerSop(produktene, rad)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Sum av produkter: <strong>{sumAvProdukterTekst(SOP_NAVN, ut)}</strong></p>
    </div>
  );
}

// Multiplekser: velgesignalet S avgjør om utgangen er I0 eller I1. Raden med de valgte verdiene er uthevet i tabellen.
function MuxKalkulator() {
  const [velg, setVelg] = useState<Bit>(0);
  const [i0, setI0] = useState<Bit>(1);
  const [i1, setI1] = useState<Bit>(0);
  const ut = mux(velg, i0, i1);
  return (
    <div className="t4160-konverter">
      <div className="t4160-konverter-felt">
        <Bitvalg tittel="S" verdi={velg} onChange={setVelg} />
        <Bitvalg tittel="I0" verdi={i0} onChange={setI0} />
        <Bitvalg tittel="I1" verdi={i1} onChange={setI1} />
      </div>
      <FigurMux s={velg} i0={i0} i1={i1} />
      <p>
        S = {velg}, så utgangen er {velg === 0 ? "I0" : "I1"} = <strong>{ut}</strong>.
      </p>
      <MuxSteg velg={velg} i0={i0} i1={i1} />
      <table className="t4160-tabell">
        <thead><tr><th>S</th><th>I0</th><th>I1</th><th>Ut</th></tr></thead>
        <tbody>
          {sannhetstabell(3).map(rad => (
            <tr key={rad.join("")} className={rad[0] === velg && rad[1] === i0 && rad[2] === i1 ? "is-aktiv" : undefined}>
              <td>{rad[0]}</td>
              <td>{rad[1]}</td>
              <td>{rad[2]}</td>
              <td>{mux(rad[0], rad[1], rad[2])}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Tallene i de to brikkene er laget til figuren. De er ikke hentet fra eksamen.
const EKSEMPEL_SRAM1 = [5, 12, 7, 9, 3, 15, 2, 11, 6, 13, 4, 10, 8, 1, 14, 0];
const EKSEMPEL_SRAM2 = [9, 2, 13, 6, 11, 0, 7, 4, 15, 8, 3, 12, 5, 14, 1, 10];

// Adresse og Les. Trykk på bitene, og følg hvilken brikke som svarer og hvilket halvbyte den bruker.
function SramKalkulator() {
  const [bits, setBits] = useState<Bit[]>([0, 0, 1, 1, 0, 0, 1, 1]);
  const [les, setLes] = useState<Bit[]>([1, 0]);
  return (
    <div className="t4160-konverter">
      <BitRad tittel="Adresse" bits={bits} onChange={setBits} />
      <div className="t4160-konverter-felt">
        <Bitvalg tittel="Les[0]" verdi={les[0]} onChange={v => setLes([v, les[1]])} />
        <Bitvalg tittel="Les[1]" verdi={les[1]} onChange={v => setLes([les[0], v])} />
      </div>
      <FigurSramValg bits={bits} les={les} sram1={EKSEMPEL_SRAM1} sram2={EKSEMPEL_SRAM2} />
    </div>
  );
}

// Dekoder med to inngangsbit. Utgangen med nummer lik tallet på inngangen er 1.
function DekoderKalkulator() {
  const [inn, setInn] = useState<Bit[]>([1, 0]);
  const nummer = tallUtenFortegn(inn);
  return (
    <div className="t4160-konverter">
      <BitRad tittel="Inngang" bits={inn} onChange={setInn} />
      <p>Inngangen er <strong>{inn.join("")}</strong>, altså tallet {nummer}. Utgang {nummer} er 1.</p>
      <FigurDekoder inn={inn} />
    </div>
  );
}

// Buss med fem bit, A[4-0]. Du kan velge hvilken bit du vil lese.
function BussKalkulator() {
  const [buss, setBuss] = useState<Bit[]>(tilBits("10100"));
  const [indeks, setIndeks] = useState(2);
  return (
    <div className="t4160-konverter">
      <BitRad tittel="A[4-0]" bits={buss} onChange={setBuss} />
      <ul>
        <li>Binært: <strong>{buss.join("")}</strong>. Desimalt: {tallUtenFortegn(buss)}. Heksadesimalt: 0x{tilHex(buss)}.</li>
      </ul>
      <div className="t4160-konverter-felt">
        <Felt tittel="Velg bit">
          <select value={indeks} onChange={e => setIndeks(Number(e.target.value))}>
            {[4, 3, 2, 1, 0].map(i => <option key={i} value={i}>A[{i}]</option>)}
          </select>
        </Felt>
      </div>
      <p>A[{indeks}] = <strong>{bitIBuss(buss, indeks)}</strong></p>
    </div>
  );
}

// Ett produkt for én rad: en variabel står uten strek når den er 1, og med strek når den er 0.
function produktTekst(navn: string[], rad: Bit[]): string {
  return navn.map((v, i) => (rad[i] === 1 ? v : `${v}${STREK}`)).join("");
}

// Fra tabell til uttrykk: radene der utgangen er 1 får hvert sitt produkt. Radene med utgang 0 får ingen plass i uttrykket.
const TABELL_NAVN = ["A", "B", "C"];
const TABELL_UT: Bit[] = [0, 0, 0, 1, 0, 0, 1, 0];

function TabellTilUttrykk() {
  const rader = sannhetstabell(3);
  return (
    <>
      <table className="t4160-tabell">
        <thead>
          <tr><th>A</th><th>B</th><th>C</th><th>Ut</th><th>Produkt for raden</th></tr>
        </thead>
        <tbody>
          {rader.map((rad, i) => (
            <tr key={i} className={TABELL_UT[i] === 1 ? "is-aktiv" : undefined}>
              <td>{rad[0]}</td><td>{rad[1]}</td><td>{rad[2]}</td><td>{TABELL_UT[i]}</td>
              <td>{TABELL_UT[i] === 1 ? produktTekst(TABELL_NAVN, rad) : "–"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Utgangen er 1 på radene 011 og 110, så uttrykket er <strong>{sumAvProdukterTekst(TABELL_NAVN, TABELL_UT)}</strong>.</p>
    </>
  );
}

// Don't care: rad 11 kan ikke oppstå, så utgangen der er X. Vi velger X = 1 eller X = 0, og velger det enkleste uttrykket.
function DontCareEksempel() {
  const rader = sannhetstabell(2);
  const ut = ["0", "1", "1", "X"];
  const medX1: Bit[] = [0, 1, 1, 1];
  const medX0: Bit[] = [0, 1, 1, 0];
  return (
    <>
      <table className="t4160-tabell">
        <thead>
          <tr><th>A</th><th>B</th><th>Ut</th><th>Med X = 1</th><th>Med X = 0</th></tr>
        </thead>
        <tbody>
          {rader.map((rad, i) => (
            <tr key={i}>
              <td>{rad[0]}</td><td>{rad[1]}</td><td>{ut[i]}</td><td>{medX1[i]}</td><td>{medX0[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul>
        <li>Med X = 1 blir utgangen 1 for 01, 10 og 11. Det er <strong>A + B</strong>, og én OR-port er nok.</li>
        <li>Med X = 0 blir utgangen 1 for 01 og 10. Det er <strong>Ā · B + A · B̄</strong>, som krever flere porter.</li>
        <li>Vi velger X = 1, fordi det gir den enkleste kretsen. Rad 11 kan ikke oppstå, så begge valgene gir en riktig krets.</li>
      </ul>
    </>
  );
}

// De viktigste reglene i boolsk algebra. Hver regel kan kontrolleres ved å sette inn 0 og 1 for variablene.
function BoolskeRegler() {
  return (
    <table className="t4160-tabell">
      <thead><tr><th>Regel</th><th>Hvorfor den stemmer</th></tr></thead>
      <tbody>
        <tr><td><code>A · 1 = A</code> og <code>A + 0 = A</code></td><td>Med 1 i AND beholdes A. Med 0 i OR beholdes A.</td></tr>
        <tr><td><code>A · 0 = 0</code> og <code>A + 1 = 1</code></td><td>Med 0 i AND blir resultatet 0. Med 1 i OR blir resultatet 1.</td></tr>
        <tr><td><code>A · Ā = 0</code> og <code>A + Ā = 1</code></td><td>A og Ā er alltid ulike, så den ene av dem er 1 og den andre 0.</td></tr>
        <tr><td>De Morgan: <code>(A · B)‾ = Ā + B̄</code></td><td>Samme som NAND: ikke både A og B, altså ikke A, eller ikke B.</td></tr>
        <tr><td>De Morgan: <code>(A + B)‾ = Ā · B̄</code></td><td>Samme som NOR: verken A eller B, altså ikke A og ikke B.</td></tr>
      </tbody>
    </table>
  );
}

// Trinnene i multiplekseren med de valgte verdiene. Det ene produktet blir alltid 0, og det andre gir verdien som S velger.
function MuxSteg({ velg, i0, i1 }: { velg: Bit; i0: Bit; i1: Bit }) {
  const inv = (1 - velg) as Bit;
  const leddA = inv & i0;
  const leddB = velg & i1;
  return (
    <ol className="t4160-kjede-vertikal">
      <li><span className="t4160-steg-nr">1</span>S = {velg}, så S̄ = {inv}.</li>
      <li><span className="t4160-steg-nr">2</span>S̄ · I0 = {inv} · {i0} = <strong>{leddA}</strong>.</li>
      <li><span className="t4160-steg-nr">3</span>S · I1 = {velg} · {i1} = <strong>{leddB}</strong>.</li>
      <li><span className="t4160-steg-nr">4</span>Ut = {leddA} + {leddB} = <strong>{leddA | leddB}</strong>.</li>
    </ol>
  );
}

// ---------- Tema 2.2: Binær addisjon og overflyt ----------

export function TemaBinaer() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <ul className="t4160-kunnskap-liste">
          <li><KunnskapsTag type="maa" /> Legge sammen to binære tall med n bit, sifre for sifre.</li>
          <li><KunnskapsTag type="maa" /> Ufortegnet overflyt: når bærtallet ut av den mest signifikante biten er 1.</li>
          <li><KunnskapsTag type="grunn" /> Fortegnsoverflyt med to's komplement.</li>
          <li><KunnskapsTag type="maa" /> Heksadesimal, to's komplement og fortegnsutvidelse. Dette repeteres fra forelesning 2.</li>
        </ul>
      </section>

      <section>
        <h3>Binær addisjon</h3>
        <p>Binær addisjon fungerer som desimal, men 1 + 1 = 10. Du skriver 0 og tar med 1 som bærtall til neste posisjon til venstre.</p>
        <p className="t4160-formel">0111 + 0001 = 1000</p>
        <p>Med figuren kan du følge bærtallene ett steg av gangen. Endre bitene og se hva som skjer med summen.</p>
        <BinaerAddisjon />
      </section>

      <section>
        <h3>Ufortegnet overflyt</h3>
        <p>Med n bit har du n siffer. Summen 0xF + 1 i 4 bit er 16, men 4 bit rommer bare 0 til 15. Svaret blir 0000, og bærtallet ut av den mest signifikante biten er 1.</p>
      </section>

      <section>
        <h3>Fortegnsoverflyt</h3>
        <p>Med to's komplement og 4 bit er området −8 til 7. Summen 7 + 1 = 8 får ikke plass, og bitmønsteret 1000 tolkes som −8.</p>
        <p>To positive tall kan gi et negativt svar, og to negative tall kan gi et positivt svar. Når fortegnene er ulike, kan det ikke bli fortegnsoverflyt.</p>
        <Figur tekst="Subtraksjon med to's komplement. 7 − 3 blir 7 + (−3), og bærtallet ut forkastes.">
          <FigurSubtraksjon />
        </Figur>
      </section>

      <section>
        <h3>Repetisjon: heks og to's komplement</h3>
        <p>Hvert heksasiffer tilsvarer fire bit. 0xF9 er 1111 1001, altså 249.</p>
        <p>Med to's komplement er den mest signifikante biten fortegnsbiten. 1101 i 4 bit er −8 + 4 + 1 = −3. For å finne −5 i 8 bit: 5 er 0000 0101. Inverter til 1111 1010, og legg til 1. Da får du 1111 1011.</p>
        <p>Fortegnsutvidelse: kopier fortegnsbiten til de nye bitene til venstre. 1111 1011 (−5 i 8 bit) blir 1111 1111 1011 i 12 bit.</p>
      </section>

      <section>
        <h3>Metode</h3>
        <Boks tittel="Addisjon av to tall med n bit" variant="tips">
          <ol>
            <li>Skriv tallene under hverandre med like mange bit.</li>
            <li>Start til høyre. Legg sammen de to bitene og bærtallet fra posisjonen til høyre. Skriv sifferet, og gi bærtall videre hvis summen er 2 eller mer.</li>
            <li>Bærtallet ut av den venstre biten er ufortegnet overflyt.</li>
            <li>Med fortegn: har tallene samme fortegn, men svaret har motsatt fortegn, er det fortegnsoverflyt.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgave</h3>
        <EksamenBoks
          kilde="D22 oppgave 6.1: 2-bit ALU, A + B"
          sporsmal="En 2-bit ALU skal beregne A + B med A = 2 og B = 3. Oppgaven viser ALU-en med kontrollsignaler."
          finne={<p>Resultatet av A + B med to bit, og om det er bærtall ut.</p>}
          kunne={["Binær addisjon sifre for sifre", "Bærtall ut fra den mest signifikante biten"]}
          merk={<p>Oppgaven ber også om innstillingene til ALU-ens kontrollsignaler. Det hører til tema 3.3. Her gjør du bare addisjonen.</p>}
          steg={
            <EksamenSteg>
              <li><strong>Binært:</strong> 2 er 10, og 3 er 11.</li>
              <li><strong>Addisjon:</strong> 10 + 11 = 101, altså 5. Det får ikke plass i 2 bit.</li>
              <li><strong>Resultat:</strong> de to minst signifikante bitene er 01, og bærtallet ut er 1.</li>
            </EksamenSteg>
          }
          svar={<p>Resultatet er 01 med bærtall ut lik 1.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <p className="t4160-merk">Øvingsoppgaver. De er ikke eksamensoppgaver.</p>
        <Svar sporsmal="Hva er 0x2A i binær og desimalt?">
          <p>0x2A er 0010 1010, altså <strong>42</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er 1101 i 4 bit med to's komplement, og hva er −3 i 8 bit?">
          <p>1101 er −8 + 4 + 1 = <strong>−3</strong>. −3 i 8 bit er <strong>1111 1101</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er 0101 + 0110 uten fortegn, og er det bærtall ut?">
          <p>1011, altså 11. Det er ingen bærtall ut. Med fortegn er det fortegnsoverflyt, fordi 5 + 6 = 11 er utenfor −8 til 7.</p>
        </Svar>
        <Svar sporsmal="Hva er 1111 + 0001 i 4 bit uten fortegn?">
          <p>0000 med bærtall ut lik <strong>1</strong>. Summen 16 får ikke plass i 4 bit.</p>
        </Svar>
        <Svar sporsmal="Hva er 0111 + 0001 i 4 bit med fortegn?">
          <p>1000, altså −8. Det er <strong>fortegnsoverflyt</strong>, for 7 + 1 = 8 får ikke plass.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 2.2 i ekstraforelesning 1" variant="tips">
          <ul>
            <li>Binær addisjon går sifre for sifre fra høyre, med bærtall.</li>
            <li>Bærtall ut av den mest signifikante biten betyr at resultatet ikke fikk plass, med ufortegnede tall.</li>
            <li>Med fortegn er det overflyt når to tall med samme fortegn gir et svar med motsatt fortegn.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// ---------- Tema 3.2: Logiske porter og sannhetstabeller ----------

export function TemaPorter() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <ul className="t4160-kunnskap-liste">
          <li><KunnskapsTag type="maa" /> Symbol og sannhetstabell for AND, OR og inverter.</li>
          <li><KunnskapsTag type="maa" /> Symbol og sannhetstabell for NAND og NOR. En sirkel på utgangen betyr inverter.</li>
          <li><KunnskapsTag type="maa" /> Bitvis AND og OR på binære tall.</li>
          <li><KunnskapsTag type="maa" /> NOT, AND og OR laget av bare NAND-porter.</li>
          <li><KunnskapsTag type="grunn" /> Sannhetstabell med «don’t care» (X).</li>
          <li><KunnskapsTag type="grunn" /> Kombinatorisk logikk: utgangen avhenger bare av inngangene akkurat nå.</li>
        </ul>
      </section>

      <section>
        <h3>Porter</h3>
        <p>Kombinatorisk logikk er kretser uten minne. Utgangen avhenger bare av inngangene akkurat nå. Porter er byggeklossene.</p>
        <ul>
          <li><strong>AND</strong> gir 1 bare når alle innganger er 1.</li>
          <li><strong>OR</strong> gir 1 når minst én inngang er 1.</li>
          <li><strong>Inverter</strong> snur verdien.</li>
        </ul>
        <p>NAND er AND med sirkel, og NOR er OR med sirkel. Med n innganger har sannhetstabellen 2<sup>n</sup> rader.</p>
        <p>Porter er bygget av transistorer. Vi tegner dem som symboler, fordi transistornivået blir for detaljert til å følge med på. Synteseverktøy gjør overgangen når datamaskinen lages.</p>
        <p>Velg en port og endre inngangene. Raden som passer med inngangene, er uthevet i tabellen.</p>
        <PorterKalkulator />
        <h4>Når gir hver port 1?</h4>
        <table className="t4160-tabell">
          <thead><tr><th>Port</th><th>Utgangen er 1 når</th><th>Eksempel med A = 1 og B = 0</th></tr></thead>
          <tbody>
            <tr><td>AND</td><td>alle innganger er 1</td><td>1 · 0 = 0, fordi B er 0</td></tr>
            <tr><td>OR</td><td>minst én inngang er 1</td><td>1 + 0 = 1, fordi A er 1</td></tr>
            <tr><td>NOT</td><td>inngangen er 0</td><td>Ā = 0, fordi A er 1</td></tr>
            <tr><td>NAND</td><td>ikke alle innganger er 1</td><td>NAND(1, 0) = 1, fordi B er 0</td></tr>
            <tr><td>NOR</td><td>alle innganger er 0</td><td>NOR(1, 0) = 0, fordi A er 1</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Bitvis AND og OR</h3>
        <p>Hver bitposisjon behandles for seg. Det er ingen bærtall mellom posisjonene.</p>
        <Figur tekst="Bitvis AND og OR. Hver kolonne regnes for seg.">
          <FigurBitvis />
        </Figur>
        <BitvisKalkulator />
      </section>

      <section>
        <h3>En krets: halvadderen</h3>
        <p>Kretsen har fire NAND-porter og en inverter. Trykk på A og B, og følg verdien fra inngangene til C og D.</p>
        <HalvadderKalkulator />
        <h4>Alle fire kombinasjonene</h4>
        <p>Samme krets, rad for rad. g1, g2 og g3 er mellomverdiene i figuren.</p>
        <HalvadderTabell />
      </section>

      <section>
        <h3>Metode</h3>
        <Boks tittel="Sannhetstabell for en krets" variant="tips">
          <ol>
            <li>Lag en rad for hver kombinasjon av innganger, i binær telleorden.</li>
            <li>Gå port for port fra innganger mot utgang, og skriv verdien ut av hver port.</li>
            <li>For NAND og NOR: gjør AND eller OR først, og inverter deretter.</li>
            <li>For bitvis operasjon: gjør porten for hver bit, og ikke mellom bitene.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver</h3>
        <EksamenBoks
          kilde="D22 oppgave 4 og 5: halvadderen (5 + 4 poeng)"
          sporsmal="Fyll inn sannhetstabellen for kretsen med utgangene C og D, og beskriv hva kretsen gjør."
          finne={<p>Verdiene av C og D for hver kombinasjon av A og B, og hva kretsen gjør.</p>}
          paaKortet={["Figuren: NAND-porten til venstre gir g1 = NAND(A, B)", "Figuren: g2 og g3 bruker g1 sammen med A og B. Inverteren etter g1 gir D."]}
          kunne={["Gå port for port og skriv verdien ut av hver port", "Kjenne igjen en halvadder"]}
          steg={
            <EksamenSteg>
              <li><strong>g1:</strong> g1 = NAND(A, B). Med A = 1 og B = 1 er g1 = 0.</li>
              <li><strong>C:</strong> g2 = NAND(A, g1) og g3 = NAND(g1, B). Den fjerde NAND-porten gir C = NAND(g2, g3), som er XOR av A og B. C er 1 når A og B er ulike.</li>
              <li><strong>D:</strong> inverteren etter g1 gir NOT g1, som er AND av A og B.</li>
              <li>Figuren viser kretsen med A = 1 og B = 1. Her er C = 0 og D = 1.</li>
            </EksamenSteg>
          }
          svar={<p>Løsningsforslaget: C = A XOR B og D = A AND B. Kretsen teller antall 1-bit i A og B, der D er den mest signifikante biten og C den minst signifikante.</p>}
        />
        <Figur tekst="Halvadderen med A = 1 og B = 1. Lysene på ledningene viser verdien i hver port.">
          <FigurHalvadderer a={1} b={1} />
        </Figur>
        <EksamenBoks
          kilde="D23 oppgave 1f: porttyper"
          sporsmal="Hvor mange, og hvilke typer, logiske porter trenger man for å bygge en digitalelektrisk datamaskin?"
          finne={<p>Hvor mange porttyper som er nok, og hvordan én type kan gi de andre.</p>}
          kunne={["NAND kan lage NOT, AND og OR"]}
          steg={
            <EksamenSteg>
              <li><strong>NOT:</strong> NOT A = NAND(A, A).</li>
              <li><strong>AND:</strong> AND(A, B) = NOT(NAND(A, B)).</li>
              <li><strong>OR:</strong> OR(A, B) = NAND(NOT A, NOT B).</li>
            </EksamenSteg>
          }
          svar={<p>Løsningsforslaget: én type, enten NOR eller NAND. Begge er universelle. Utregningen under er vår egen forklaring.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="Hva er NAND(1, 1), og hva er NOR(0, 0)?">
          <p>NAND(1, 1) = 0, og NOR(0, 0) = 1.</p>
        </Svar>
        <Svar sporsmal="Hva er 1010 AND 0110, og hva er 1010 OR 0110?">
          <p>AND gir <strong>0010</strong>, og OR gir <strong>1110</strong>.</p>
        </Svar>
        <Svar sporsmal="Hvordan lager du NOT A med bare NAND-porter?">
          <p><strong>NAND(A, A)</strong>. Begge innganger er A, så NAND gir ikke A.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 3.2: porter" variant="tips">
          <ul>
            <li>AND gir 1 når alle er 1, OR gir 1 når minst én er 1, og inverter snur.</li>
            <li>Sirkel på utgangen er inverter, så NAND og NOR er AND og OR med sirkel.</li>
            <li>Bitvise operasjoner gjøres for hver bit for seg, uten bærtall.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// ---------- Tema 3.2: Boolsk algebra og sum av produkter ----------

export function TemaBoolsk() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <ul className="t4160-kunnskap-liste">
          <li><KunnskapsTag type="maa" /> Lese og skrive boolske uttrykk med +, · og strek over.</li>
          <li><KunnskapsTag type="maa" /> Lage sum av produkter fra en sannhetstabell, og den andre veien.</li>
          <li><KunnskapsTag type="grunn" /> Tegne kretsen fra et uttrykk.</li>
        </ul>
      </section>

      <section>
        <h3>Fra tabell til uttrykk</h3>
        <p>Boolsk algebra er et språk for logiske uttrykk. <em>A + B</em> betyr A eller B. <em>A · B</em> betyr A og B. <em>Ā</em> betyr ikke A.</p>
        <p>Sum av produkter er en fast metode: lag ett produkt for hver rad der utgangen er 1. En variabel står uten strek når den er 1 på raden, og med strek når den er 0.</p>
        <p>Eksempel: utgangen er 1 på radene 011 og 110. Rad 011 gir {`A${STREK}BC`}, og rad 110 gir {`ABC${STREK}`}. Uttrykket er {`A${STREK}BC + ABC${STREK}`}.</p>
        <TabellTilUttrykk />
        <Figur tekst="Fra sannhetstabell til uttrykk og krets. Radene der utgangen er 1, gir ett produktledd hver.">
          <FigurSopKrets />
        </Figur>
        <p>Trykk på utgangen i en rad for å endre den. Uttrykket oppdateres med én gang.</p>
        <SopKalkulator />
        <p>Den andre veien, fra uttrykk til tabell: sett inn alle kombinasjoner av A og B i uttrykket. {`A${STREK}B + AB${STREK}`} gir 1 på radene 01 og 10, og 0 på de andre radene. Det er XOR av A og B.</p>
        <p>Noen rader spiller ingen rolle for utgangen, for eksempel fordi inngangen aldri kan oppstå. Da skriver du X («don’t care»). Du kan sette X til 0 eller 1, og velger det som gir enklest krets. Forelesning 4 bruker det samme for kontrollsignalene.</p>
        <DontCareEksempel />
      </section>

      <section>
        <h3>Boolske regler</h3>
        <p>Reglene brukes til å forenkle uttrykk. Du trenger dem ikke utenat, men du må kunne se dem i et uttrykk.</p>
        <BoolskeRegler />
      </section>

      <section>
        <h3>Metode</h3>
        <Boks tittel="Fra sannhetstabell til sum av produkter" variant="tips">
          <ol>
            <li>Finn radene der utgangen er 1.</li>
            <li>For hver slik rad skriver du et produkt av alle variablene. Der verdien er 0, setter du strek over variabelen.</li>
            <li>Legg produktene sammen med +.</li>
            <li>Kontroll: sett inn en rad i uttrykket. Bare produktet for den raden skal bli 1.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgave</h3>
        <EksamenBoks
          kilde="D23 oppgave 3b: 2 × 2-bit krets (5 poeng)"
          sporsmal="Figuren har en mystisk funksjon. A0, A1, B0 og B1 er inngangene, og C3, C2, C1 og C0 er utgangene. B0 og B1 går igjen to ganger i kretsen. Hvilken funksjon utfører den kombinatoriske kretsen?"
          finne={<p>Funksjonen kretsen utfører, med ord.</p>}
          kunne={["Sannhetstabell med 16 rader", "Lese utgangene som ett tall"]}
          steg={
            <EksamenSteg>
              <li><strong>Tabell:</strong> lag en sannhetstabell med de fire inngangsbitene, altså 16 rader.</li>
              <li><strong>Tall:</strong> les utgangene C3–C0 som ett tall i hver rad.</li>
              <li><strong>Mønster:</strong> se om tallene følger et kjent regnestykke.</li>
            </EksamenSteg>
          }
          svar={<p>Løsningsforslaget: kretsen er en 2 × 2-bit multiplikator. Med A = A1A0 og B = B1B0 gir C3C2C1C0 produktet A · B.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="Skriv sum av produkter for A eller B, der utgangen er 1 på radene 01, 10 og 11.">
          <p>{`A${STREK}B + AB${STREK} + AB`}</p>
        </Svar>
        <Svar sporsmal="Skriv sum av produkter der utgangen er 1 bare på radene 000 og 111.">
          <p>{`A${STREK}B${STREK}C${STREK} + ABC`}</p>
        </Svar>
        <Svar sporsmal="Hva er A + Ā?">
          <p>Det er 1 for begge verdiene av A, så uttrykket er <strong>1</strong>.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 3.2: uttrykk" variant="tips">
          <ul>
            <li>Sum av produkter: ett produkt per rad der utgangen er 1.</li>
            <li>Strek over en variabel betyr at den er 0 på den raden.</li>
            <li>Kontroll: sett inn en rad, og bare produktet for den raden blir 1.</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// ---------- Tema 3.2: Multiplekser, dekoder og busser ----------

export function TemaBusser() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <ul className="t4160-kunnskap-liste">
          <li><KunnskapsTag type="maa" /> Multiplekser: velge mellom to innganger med velgesignal.</li>
          <li><KunnskapsTag type="maa" /> Dekoder: n inngangsbit gir 2<sup>n</sup> utganger, der bare én er 1.</li>
          <li><KunnskapsTag type="maa" /> Buss og notasjonen A[4-0] for en enkelt bit.</li>
          <li><KunnskapsTag type="grunn" /> Adressedekoding og minnekart.</li>
        </ul>
      </section>

      <section>
        <h3>Multiplekser</h3>
        <p>En multiplekser (MUX) sender én av to innganger videre. Velgesignalet S avgjør hvilken: S = 0 gir I0, og S = 1 gir I1.</p>
        <p className="t4160-formel">{`Ut = S${STREK}I0 + SI1`}</p>
        <Figur tekst="Velgesignalet S velger mellom I0 og I1.">
          <FigurMux s={0} i0={1} i1={0} />
        </Figur>
        <MuxKalkulator />
      </section>

      <section>
        <h3>Dekoder</h3>
        <p>En dekoder gjør et binært tall om til ett valgt signal. Med to inngangsbit er det fire utganger, og utgangen med samme nummer som tallet på inngangen er 1. Inngangen 10 gir utgang 2.</p>
        <DekoderKalkulator />
        <p>Hver utgang er ett produkt av begge inngangene. Bare ett produkt kan være 1 om gangen, så bare én utgang er 1.</p>
        <p>Den motsatte kretsen kalles en encoder. Den tar en utgang som er 1, og gjør den om til et binært tall.</p>
        <table className="t4160-tabell">
          <thead><tr><th>Utgang</th><th>Produkt</th><th>Er 1 når inngangen er</th></tr></thead>
          <tbody>
            <tr><td>0</td><td>Ā · B̄</td><td>00</td></tr>
            <tr><td>1</td><td>Ā · B</td><td>01</td></tr>
            <tr><td>2</td><td>A · B̄</td><td>10</td></tr>
            <tr><td>3</td><td>A · B</td><td>11</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Buss</h3>
        <p>En buss er et signal med flere bit. A[4-0] er fem bit, der A[4] er den mest signifikante. Bit nummer 2 er den tredje fra høyre.</p>
        <Figur tekst="Buss med fem bit. Bit 4 og bit 2 er 1, og 16 + 4 gir 20.">
          <FigurBuss />
        </Figur>
        <BussKalkulator />
        <p>Busser kan være delt mellom enheter. Da trenger vi en mekanisme som sikrer at bare én enhet driver bussen om gangen.</p>
      </section>

      <section>
        <h3>Adressedekoding: hvilken brikke svarer?</h3>
        <p>Adressen er 8 bit. Les avgjør hvilken brikke som svarer, og hver brikke bruker sitt halvbyte av adressen. Med Les[0] = 1 svarer SRAM 1, og den bruker bit 3–0. Med Les[1] = 1 svarer SRAM 2, og den bruker bit 7–4.</p>
        <SramKalkulator />
      </section>

      <section>
        <h3>Metode</h3>
        <Boks tittel="Multiplekser, dekoder og buss" variant="tips">
          <ol>
            <li><strong>Multiplekser:</strong> les S. Utgangen er I0 når S = 0, og I1 når S = 1.</li>
            <li><strong>Dekoder:</strong> gjør inngangen om til et tall. Sett utgangen med samme nummer til 1, og de andre til 0.</li>
            <li><strong>Buss:</strong> tell bitene fra høyre, og start på 0. Verdien er summen av 2<sup>i</sup> for hver bit som er 1.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver</h3>
        <EksamenBoks
          kilde="K22 oppgave 3: minnekart (10 poeng)"
          sporsmal="Skriv hele minnekartet for M1 og M2. Figuren viser at A9 er koblet til M1, og at A0 til A5 er koblet til M2. Multiplekseren er koblet til to adresselinjer og to faste verdier (0 og 1)."
          finne={<p>Adresseområdet for M1 og M2, skrevet som hex.</p>}
          kunne={["Enhetene svarer bare for sine egne adresser", "Adresseområdet for hver enhet"]}
          merk={<p>Løsningsforslaget gjelder MSB på adressen som MSB på MUX-velgeren. Oppgaven sier ikke noe om det, så begge tolkningene godtas.</p>}
          steg={
            <EksamenSteg>
              <li><strong>M1</strong> får blokker på 2 KiB, med en start hver 4 KiB: 0x0000–0x07FF, 0x1000–0x17FF, 0x2000–0x27FF og så videre, til 0xE000–0xE7FF.</li>
              <li><strong>M2</strong> får tre blokker: 0x0000–0x0FFF, 0x2000–0x2FFF og 0x4000–0x5FFF.</li>
              <li><strong>Accel</strong> får de samme blokkene som M2: 0x0000–0x0FFF, 0x2000–0x2FFF og 0x4000–0x5FFF.</li>
            </EksamenSteg>
          }
          svar={<p>Skriv hvert adresseområde for M1, M2 og Accel som egen linje. Flere linjer for samme enhet er godkjent.</p>}
        />
        <EksamenBoks
          kilde="K23 oppgave 2: buss og digitallogikk (5 + 5 poeng)"
          sporsmal="Skriv ned adressekartet til bussen. Bussen har et problem: hva er problemene, og hvorfor?"
          gitt={["Datalinjene drives når W er 0", "ROM-en drives når den er påslått"]}
          finne={<p>Adressekartet for ROM og RAM, og hva som er problemet med bussen.</p>}
          merk={<p>Oppgaven har også et tredje spørsmål (3 poeng): kan enhetene skrive og lese hverandre via bussen? Det er ikke med her.</p>}
          kunne={["Enable-logikken for hver enhet", "Overlappende adresser gir flere drivere på datalinjene"]}
          steg={
            <EksamenSteg>
              <li><strong>ROM:</strong> 0x20–0x2F.</li>
              <li><strong>RAM1:</strong> bruk et nibble-kart, for eksempel xx1x.x0xx og xx0x.x1xx.</li>
              <li><strong>Problem:</strong> adressedekodingen er fragmentert, og flere enheter kan ha Enable samtidig.</li>
            </EksamenSteg>
          }
          svar={<p>ROM ligger på 0x20 til 0x2F. Hovedproblemet er overlappende adressedekoding, slik at flere enheter kan drive datalinjene samtidig.</p>}
        />
        <EksamenBoks
          kilde="K24 oppgave 2.1: verdier fra SRAM (8 poeng)"
          sporsmal="CPUen har registrene Adresse og Les. To SRAM-brikker svarer bare når Enable er 1. Fyll inn hvilken verdi som havner på databussen for kombinasjoner av Adresse og Les."
          finne={<p>Verdien på databussen for kombinasjoner av Adresse og Les, i desimal.</p>}
          paaKortet={["Figuren i oppgaven: Les[0] og Les[1] går til Enable på SRAM 1 og SRAM 2", "Figuren i oppgaven: adressebitene 3–0 og 7–4 går til hver sin brikke"]}
          kunne={["Les bestemmer hvilken brikke som svarer", "Hver brikke bruker sitt halvbyte av adressen"]}
          merk={<p>Tabellene i oppgaven er ikke gjengitt her. Figuren under viser samme mekanisme med egne tall.</p>}
          steg={
            <EksamenSteg>
              <li><strong>Les = 01:</strong> Les[0] gir SRAM 1. Den bruker de fire minst signifikante bitene. Adresse 00110011 gir adresse 0011 = 3, og verdien er 8.</li>
              <li><strong>Les = 10:</strong> Les[1] gir SRAM 2. Den bruker de fire mest signifikante bitene. Adresse 00110011 gir adresse 0011 = 3, og verdien er 96.</li>
              <li><strong>Les = 10, adresse 01001100:</strong> de fire mest signifikante bitene er 0100 = 4, og verdien i SRAM 2 er 65.</li>
              <li><strong>Les = 01, adresse 10011010:</strong> de fire minst signifikante bitene er 1010 = 10, og verdien i SRAM 1 er 71.</li>
            </EksamenSteg>
          }
          svar={<p>Løsningsforslaget: 8, 96, 65 og 71 for de fire eksemplene. For andre kombinasjoner brukes samme regel: Les velger brikke, og halvbyte velger rad.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv: egenutviklede spørsmål</h3>
        <Svar sporsmal="Multiplekser: S = 1, I0 = 0 og I1 = 1. Hva er utgangen?">
          <p>Utgangen er I1, altså <strong>1</strong>.</p>
        </Svar>
        <Svar sporsmal="Dekoder: inngangen er 11. Hvilken utgang er 1?">
          <p>Utgang 3 er <strong>1</strong>, og de tre andre utgangene er 0.</p>
        </Svar>
        <Svar sporsmal="Buss: A[4-0] = 10100. Hva er A[4], A[2] og A[0], og hva er tallet?">
          <p>A[4] = 1, A[2] = 1, A[0] = 0. Tallet er <strong>20</strong>.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 3.2: MUX, dekoder og buss" variant="tips">
          <ul>
            <li>MUX: velgesignalet S velger mellom I0 og I1.</li>
            <li>Dekoder: én utgang er 1, og det er utgangen med nummer lik inngangen.</li>
            <li>Buss: A[i] er bit i, og bit 4 er den mest signifikante i A[4-0].</li>
          </ul>
        </Boks>
      </section>
    </div>
  );
}

// Oversikten for ekstraforelesningen: en kort innledning, en kort introduksjon til hvert tema og sammenleggbare seksjoner.
export function OversiktE1() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/e1`}
      intro={<p>Ekstraforelesningen gir deg digitalteknikken som trengs i resten av faget: binær addisjon, logiske porter og hvordan enkle kretser bygges av dem.</p>}
      seksjoner={[
        {
          id: 1,
          label: "2.2",
          title: "Binær addisjon og overflyt",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En halvadder legger sammen to bit og gir en sum og et bærtall. En fulladder tar også inn bærtallet fra forrige bit.</p>
                  <p>Overflyt oppstår når resultatet ikke får plass i antall bit som er til rådighet.</p>
                </>
              }
              figur={<FigurHalvadderer a={1} b={1} />}
            />
          ),
        },
        {
          id: 2,
          label: "3.2",
          title: "Logiske porter og sannhetstabeller",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>AND, OR og NOT er de enkleste portene. En sannhetstabell viser utgangen for hver kombinasjon av inngangene.</p>
                  <p>NAND og NOR er kombinasjoner av disse, og er enklere å bygge i maskinvare.</p>
                </>
              }
              figur={<FigurPort port="AND" a={1} b={0} />}
            />
          ),
        },
        {
          id: 3,
          label: "3.2",
          title: "Boolsk algebra og sum av produkter",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En sannhetstabell kan skrives som et boolsk uttrykk. Sum av produkter er et uttrykk der hver rad med utgang 1 blir et produkt, og radene legges sammen.</p>
                  <p>Det gir en krets med to nivåer av porter.</p>
                </>
              }
              figur={<FigurSopKrets />}
            />
          ),
        },
        {
          id: 4,
          label: "3.2",
          title: "Multiplekser, dekoder og busser",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En multiplekser velger én av flere innganger, og en dekoder aktiverer én av flere utganger ut fra en adresse.</p>
                  <p>En buss er flere ledninger som sammen bærer et tall, og enkeltlinjene adresseres med nummer.</p>
                </>
              }
              figur={<FigurBuss />}
            />
          ),
        },
      ]}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.e1}
      supplerende={[
        {
          tittel: "Pensum",
          children: <p>Patterson og Hennessy, vedlegg A.1–A.3 for T3.2.</p>,
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T2.2</strong> (delt med forelesning 2): se forelesning 2.</li>
              <li><strong>T3.2:</strong> K24 oppgave 2, D23 oppgave 3, K23 oppgave 2, D22 oppgave 4 og 5, og K22 oppgave 3.</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Oppgaver i boka:</strong> A.5, A.7, A.8, A.10 og A.11 for T3.2.</li>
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
