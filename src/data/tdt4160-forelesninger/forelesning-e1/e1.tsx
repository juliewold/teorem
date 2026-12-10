import { useState, type ReactNode } from "react";
import { Boks, Figur, KunnskapsTag, Svar } from "../shared/innhold";
import { EksamenBoks, EksamenSteg } from "../shared/eksamen";
import { bitStil, brikkeStil, ROLLE_FOR } from "../shared/farger";
import { FigurBitvis, FigurBuss, FigurDekoder, FigurHalvadderer, FigurMux, FigurPort, FigurSopKrets, FigurSubtraksjon } from "./e1-figurer";
import {
  STREK,
  addisjon,
  addisjonKolonner,
  bitIBuss,
  bitvis,
  evaluerSop,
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

const PORTER: Port[] = ["AND", "OR", "NAND", "NOR"];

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

// Symbolet for porten, og sannhetstabellen der raden med de valgte inngangene er uthevet.
function PorterKalkulator() {
  const [port, setPort] = useState<Port>("AND");
  const [a, setA] = useState<Bit>(1);
  const [b, setB] = useState<Bit>(0);
  const ut = portUt(port, a, b);
  return (
    <div className="t4160-konverter">
      <div className="t4160-konverter-felt">
        <Felt tittel="Port">
          <select value={port} onChange={e => setPort(e.target.value as Port)}>
            {PORTER.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </Felt>
        <Bitvalg tittel="Inngang A" verdi={a} onChange={setA} />
        <Bitvalg tittel="Inngang B" verdi={b} onChange={setB} />
      </div>
      <FigurPort port={port} a={a} b={b} />
      <table className="t4160-tabell">
        <thead><tr><th>A</th><th>B</th><th>Ut</th></tr></thead>
        <tbody>
          {sannhetstabell(2).map(([x, y]) => (
            <tr key={`${x}${y}`} className={x === a && y === b ? "is-aktiv" : undefined}>
              <td>{x}</td>
              <td>{y}</td>
              <td>{portUt(port, x, y)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Med A = {a} og B = {b} er utgangen <strong>{ut}</strong>.</p>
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

// ---------- Tema 2.2: Binær addisjon og overflyt ----------

export function TemaBinaer() {
  return (
    <div className="t4160-tema">
      <section>
        <h3>Hva skal du kunne til eksamen?</h3>
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr>
              <td>Legge sammen to binære tall med n bit, sifre for sifre</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Metoden må du kunne uten hjelp. Den brukes i ALU-oppgavene i tema 3.3.</td>
            </tr>
            <tr>
              <td>Ufortegnet overflyt: bærtallet ut av den mest signifikante biten</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Du må se når summen ikke får plass i antall bit.</td>
            </tr>
            <tr>
              <td>Fortegnsoverflyt med to's komplement</td>
              <td><KunnskapsTag type="grunn" /></td>
              <td>Du må forstå hvorfor resultatet kan få feil fortegn. Regelen står i metoden under.</td>
            </tr>
            <tr>
              <td>Heksadesimal, to's komplement og fortegnsutvidelse</td>
              <td><KunnskapsTag type="maa" /></td>
              <td>Repetisjon. Metoden står under «Repetisjon: heks og to’s komplement».</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <h4>Binær addisjon</h4>
        <p>Binær addisjon fungerer som desimal, men 1 + 1 = 10. Du skriver 0 og tar med 1 som bærtall til neste posisjon til venstre.</p>
        <p>Eksempel: 0111 + 0001 = 1000. Sifrene 1 + 1 gir 0 med bærtall 1, og bærtallet går videre til venstre.</p>

        <h4>Ufortegnet overflyt</h4>
        <p>Med n bit har du n siffer. Summen 0xF + 1 i 4 bit er 16, men 4 bit rommer bare 0 til 15. Svaret blir 0000, og bærtallet ut av den mest signifikante biten er 1. Det er ufortegnet overflyt.</p>

        <h4>Fortegnsoverflyt</h4>
        <p>Med to's komplement og 4 bit er området −8 til 7. Summen 7 + 1 = 8 får ikke plass, og bitmønsteret 1000 tolkes som −8. To positive tall kan altså gi et negativt svar, og det samme skjer med to negative tall som gir et positivt svar. Når fortegnene er ulike, kan det ikke bli fortegnsoverflyt.</p>

        <h4>Repetisjon: heks og to’s komplement</h4>
        <p>Hvert heksasiffer tilsvarer fire bit. 0xF9 er 1111 1001, altså 249. Grupper bitene i fire fra høyre for å gå den andre veien.</p>
        <p>Med to’s komplement er den mest signifikante biten fortegnsbiten. 1101 i 4 bit er −8 + 4 + 1 = −3. For å finne −5 i 8 bit: 5 er 0000 0101. Inverter til 1111 1010, og legg til 1. Da får du 1111 1011.</p>
        <p>Fortegnsutvidelse: kopier fortegnsbiten til de nye bitene til venstre. 1111 1011 (−5 i 8 bit) blir 1111 1111 1011 i 12 bit. Verdien endrer seg ikke.</p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur 1: Subtraksjon med to's komplement. 7 − 3 blir 7 + (−3), og bærtallet ut forkastes.">
          <FigurSubtraksjon />
        </Figur>
        <p>Endre bitene i A og B og se hva som skjer med summen. Trykk på et forhåndsvalg for å se overflyt.</p>
        <BinaerAddisjon />
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <Boks tittel="Addisjon av to tall med n bit" variant="tips">
          <ol>
            <li>Skriv tallene under hverandre med like mange bit.</li>
            <li>Start til høyre. Legg sammen de to bitene og bærtallet fra posisjonen til høyre. Skriv sifferet, og gi bærtall videre hvis summen er 2 eller mer.</li>
            <li>Bærtallet ut av den venstre biten er ufortegnet overflyt.</li>
            <li>Med fortegn: sjekk fortegnsbitene. Har tallene samme fortegn, men svaret har motsatt fortegn, er det fortegnsoverflyt.</li>
          </ol>
        </Boks>
        <Boks tittel="Repetisjon: heks og to’s komplement" variant="tips">
          <ol>
            <li>Heks til binær: skriv hvert siffer som fire bit.</li>
            <li>To’s komplement til desimal: er den mest signifikante biten 0, er tallet vanlig binært. Er den 1, tolker du bitene uten fortegn og trekker fra 2<sup>n</sup>. For 1111 1011: 251 − 256 = −5.</li>
            <li>Negativt tall til to’s komplement: skriv tallet positivt i binær, inverter bitene, og legg til 1.</li>
            <li>Fortegnsutvidelse: kopier fortegnsbiten til venstre.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="D22 oppgave 6: ALU med 2 bit"
          sporsmal="Regn ut A + B med 2 bit når A = 2 og B = 3. Hva blir resultatet, og er det bærtall ut?"
          kunne={["Binær addisjon sifre for sifre", "Bærtall ut fra den mest signifikante biten"]}
          steg={
            <EksamenSteg>
              <li>2 i 2 bit er 10, og 3 i 2 bit er 11.</li>
              <li>10 + 11 = 101 (fem). Det får ikke plass i 2 bit.</li>
              <li>De to minst signifikante bitene blir 01, og bærtallet ut er 1.</li>
            </EksamenSteg>
          }
          svar={<p>Svaret er 01 med bærtall ut lik 1. Figuren i oppgaven viser ALU-en med kontrollsignalene INVA, ENA, ENB og F0/F1. Å finne verdiene for dem er tema 3.3, ikke tema 3.2.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv</h3>
        <Svar sporsmal="Hva er 0x2A i binær og desimalt?">
          <p>0x2A er 0010 1010, altså <strong>42</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er 1101 i 4 bit med to’s komplement, og hva er −3 i 8 bit?">
          <p>1101 er −8 + 4 + 1 = <strong>−3</strong>. −3 i 8 bit er 0000 0011 invertert til 1111 1100, pluss 1, altså <strong>1111 1101</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er 0101 + 0110 uten fortegn, og er det bærtall ut?">
          <p>1011, altså 11. Det er ingen bærtall ut, men med fortegn er det fortegnsoverflyt, for 5 + 6 = 11 får ikke plass i området −8 til 7.</p>
        </Svar>
        <Svar sporsmal="Hva er 1111 + 0001 i 4 bit uten fortegn?">
          <p>0000 med bærtall ut lik <strong>1</strong>. Summen 16 får ikke plass i 4 bit.</p>
        </Svar>
        <Svar sporsmal="Hva er 1001 + 1000 i 4 bit uten fortegn?">
          <p>10001. Resultatet i 4 bit er <strong>0001</strong>, og bærtallet ut er 1, siden 9 + 8 = 17.</p>
        </Svar>
        <Svar sporsmal="Hva er 0111 + 0001 i 4 bit med fortegn?">
          <p>1000, altså −8. Det er <strong>fortegnsoverflyt</strong>, for 7 + 1 = 8 får ikke plass.</p>
        </Svar>
        <Svar sporsmal="Hva er 1000 + 1111 i 4 bit med fortegn?">
          <p>Bærtall ut er 1, og svaret er 0111, altså 7. Det er <strong>fortegnsoverflyt</strong>, for −8 + −1 = −9 får ikke plass.</p>
        </Svar>
      </section>

      <section>
        <h3>Oppsummering</h3>
        <Boks tittel="Det viktigste fra tema 2.2 i ekstraforelesning 1" variant="tips">
          <ul>
            <li>Binær addisjon går sifre for sifre fra høyre, med bærtall.</li>
            <li>Bærtall ut av den mest signifikante biten betyr at resultatet ikke fikk plass, med ufortegnet tall.</li>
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
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr><td>Symbol og sannhetstabell for AND, OR og inverter</td><td><KunnskapsTag type="maa" /></td><td>Du må tegne symbolene og fylle ut tabellene uten hjelp.</td></tr>
            <tr><td>Symbol og sannhetstabell for NAND og NOR</td><td><KunnskapsTag type="maa" /></td><td>En sirkel på utgangen betyr inverter.</td></tr>
            <tr><td>Bitvis AND og OR på binære tall</td><td><KunnskapsTag type="maa" /></td><td>Hver bitposisjon behandles for seg, uten bærtall.</td></tr>
            <tr><td>Lage NOT, AND og OR med bare NAND-porter</td><td><KunnskapsTag type="maa" /></td><td>Brukes i D23, oppgave 1f.</td></tr>
            <tr><td>Sannhetstabell med «don’t care» (X)</td><td><KunnskapsTag type="grunn" /></td><td>X betyr at verdien ikke spiller noen rolle. Du må kjenne igjen notasjonen.</td></tr>
            <tr><td>Kombinatorisk logikk: utgangen avhenger bare av inngangene nå</td><td><KunnskapsTag type="grunn" /></td><td>Forutsetningen for alt i denne forelesningen.</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <p>Kombinatorisk logikk er kretser der utgangen bare avhenger av inngangene akkurat nå. Det finnes ingen minne i kretsen. Porter er byggeklossene.</p>
        <ul>
          <li><strong>AND</strong> gir 1 bare når alle innganger er 1.</li>
          <li><strong>OR</strong> gir 1 når minst én inngang er 1.</li>
          <li><strong>Inverter</strong> snur verdien: 0 blir 1, og 1 blir 0.</li>
        </ul>
        <p>En sirkel på utgangen betyr inverter. NAND er AND med sirkel, og NOR er OR med sirkel. Sannhetstabellene under er utledet fra AND og OR.</p>
        <p>Med n innganger har sannhetstabellen 2<sup>n</sup> rader. Verdier som ikke påvirker utgangen, skrives som <strong>X</strong> («don’t care»).</p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <p>Velg port og endre inngangene. Raden som gjelder, er uthevet i tabellen.</p>
        <PorterKalkulator />
        <h4>Bitvis AND og OR</h4>
        <Figur tekst="Figur 2: Bitvis AND og OR. Hver kolonne regnes for seg, og det er ingen bærtall mellom kolonnene.">
          <FigurBitvis />
        </Figur>
        <p>Velg to bitmønstre med samme lengde og en operasjon. Hver bit regnes for seg.</p>
        <BitvisKalkulator />
        <h4>En krets: halvadderen</h4>
        <p>Kretsen har fire NAND-porter og én inverter. Trykk på A og B, og følg verdien fra inngangene til C og D.</p>
        <HalvadderKalkulator />
      </section>

      <section>
        <h3>Metode steg for steg</h3>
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
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="D23 oppgave 1f: porttyper"
          sporsmal="Hvor mange ulike typer logiske porter trengs for å bygge en digitalelektrisk datamaskin?"
          kunne={["NAND kan lage NOT, AND og OR"]}
          steg={
            <EksamenSteg>
              <li>NOT A = NAND(A, A)</li>
              <li>AND(A, B) = NOT(NAND(A, B))</li>
              <li>OR(A, B) = NAND(NOT A, NOT B)</li>
            </EksamenSteg>
          }
          svar={<p>Én type er nok, nemlig NAND (NOR fungerer også). Med NAND kan du lage de andre portene.</p>}
        />
        <EksamenBoks
          kilde="D22 oppgave 4 (5 p) og 5 (4 p): kombinatorisk krets"
          sporsmal="Fyll inn sannhetstabellen for C og D. Hvilken funksjon har kretsen, med C og D tolket sammen med A og B?"
          kunne={["Gå port for port fra inngangene", "Halvadderen: summen og bærtallet"]}
          steg={
            <EksamenSteg>
              <li>Første NAND-port gir g1 = NAND(A, B). Den brukes i de to neste NAND-portene og i inverteren som gir D.</li>
              <li>Regn ut hver port for de fire kombinasjonene av A og B. Prøv det i figuren over.</li>
              <li>Se om C og D følger et kjent mønster, og beskriv det med ord.</li>
            </EksamenSteg>
          }
          svar={
            <>
              <ul>
                <li>A = 0, B = 0: C = 0, D = 0</li>
                <li>A = 0, B = 1: C = 1, D = 0</li>
                <li>A = 1, B = 0: C = 1, D = 0</li>
                <li>A = 1, B = 1: C = 0, D = 1</li>
              </ul>
              <p>Kretsen er en halvadderer: C = A XOR B (summen), og D = A AND B (bærtallet).</p>
            </>
          }
        />
      </section>

      <section>
        <h3>Prøv selv</h3>
        <Svar sporsmal="Hva er NAND(1, 1), og hva er NOR(0, 0)?">
          <p>NAND(1, 1) = 0, og NOR(0, 0) = 1.</p>
        </Svar>
        <Svar sporsmal="Hva er 1010 AND 0110, og hva er 1010 OR 0110?">
          <p>AND gir <strong>0010</strong>, og OR gir <strong>1110</strong>.</p>
        </Svar>
        <Svar sporsmal="For Ut = (A AND B) OR C: for hvilke rader er utgangen 1?">
          <p>Rad 001, 011, 101, 110 og 111. Utgangen er 1 når C = 1, eller når A = B = 1.</p>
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
            <li>Bitvis operasjoner gjøres for hver bit for seg, uten bærtall.</li>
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
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr><td>Lese og skrive boolske uttrykk med +, · og strek over</td><td><KunnskapsTag type="maa" /></td><td>Du må bruke notasjonen riktig i svarene.</td></tr>
            <tr><td>Lage sum av produkter fra en sannhetstabell</td><td><KunnskapsTag type="maa" /></td><td>Metoden må du kunne uten hjelp.</td></tr>
            <tr><td>Lage sannhetstabell fra et sum av produkter-uttrykk</td><td><KunnskapsTag type="maa" /></td><td>Den andre veien i samme oversettelse.</td></tr>
            <tr><td>Tegne kretsen fra et uttrykk</td><td><KunnskapsTag type="grunn" /></td><td>Du må forstå sammenhengen mellom uttrykk og krets.</td></tr>
            <tr><td>Forenkle uttrykk med boolsk algebra</td><td><KunnskapsTag type="grunn" /></td><td>Nevnes i lysarkene, men er ikke et eget mål i læringsutbyttet.</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <p>Boolsk algebra er et språk for logiske uttrykk. <em>A + B</em> betyr A eller B. <em>A · B</em> betyr A og B. <em>Ā</em> betyr ikke A.</p>
        <p>Sannhetstabeller blir fort store, og et uttrykk er mer kompakt.</p>
        <p>
          Sum av produkter er en fast metode for å gå fra tabell til uttrykk. Du lager ett produkt for hver rad der utgangen er 1.
          En variabel står uten strek når den er 1 på raden, og med strek når den er 0. Produktene legges sammen med +.
        </p>
        <p>
          Eksempel: utgangen er 1 på radene 011 og 110. Rad 011 betyr A = 0, B = 1 og C = 1, så produktet er {`A${STREK}BC`}.
          Rad 110 gir {`ABC${STREK}`}. Uttrykket er {`A${STREK}BC + ABC${STREK}`}.
        </p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <Figur tekst="Figur 3: Fra sannhetstabell til uttrykk og krets. Radene der O er 1, gir ett produktledd hver. Kretsen er samme uttrykk, med én AND-port per ledd og en OR-port til slutt.">
          <FigurSopKrets />
        </Figur>
        <p>Trykk på utgangen i en rad for å endre den. Uttrykket oppdateres med én gang.</p>
        <SopKalkulator />
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <Boks tittel="Fra sannhetstabell til sum av produkter" variant="tips">
          <ol>
            <li>Finn radene der utgangen er 1.</li>
            <li>For hver slik rad skriver du et produkt av alle variablene. Der verdien er 0, setter du strek over variabelen.</li>
            <li>Legg produktene sammen med +.</li>
            <li>Kontroll: sett inn en rad i uttrykket. Bare produktet for den raden skal bli 1.</li>
          </ol>
        </Boks>
        <Boks tittel="Fra uttrykk til sannhetstabell" variant="tips">
          <p>Lag en rad for hver kombinasjon av variablene. Sett utgangen til 1 på rader der minst ett produkt er sant.</p>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="D23 oppgave 3: krets med A1A0 og B1B0 inn og C3–C0 ut"
          sporsmal="Hvilken funksjon utfører kretsen, når inngangene er to 2-bit tall og utgangene er et 4-bit tall?"
          kunne={["Sannhetstabell med 16 rader", "Lese utgangene som ett tall"]}
          steg={
            <EksamenSteg>
              <li>Lag en sannhetstabell med de fire inngangsbitene, altså 16 rader.</li>
              <li>For hver rad leser du verdien på utgangene C3–C0 som et tall.</li>
              <li>Se om tallene følger et kjent regnestykke, og si funksjonen med ord.</li>
            </EksamenSteg>
          }
          svar={<p>Kretsen er en 2-bit ganger 2-bit multiplikator. Med A = A1A0 og B = B1B0 gir C3C2C1C0 produktet A · B, altså 0 til 9 i fire bit.</p>}
        />
      </section>

      <section>
        <h3>Prøv selv</h3>
        <Svar sporsmal="Skriv sum av produkter for A eller B, der utgangen er 1 på radene 01, 10 og 11.">
          <p>{`A${STREK}B + AB${STREK} + AB`}</p>
        </Svar>
        <Svar sporsmal="Skriv sum av produkter der utgangen er 1 bare på radene 000 og 111.">
          <p>{`A${STREK}B${STREK}C${STREK} + ABC`}</p>
        </Svar>
        <Svar sporsmal="Hva er uttrykket for AB̅ med to variabler?">
          <p>Det er bare rad 10 som gir 1, så uttrykket er <strong>{`AB${STREK}`}</strong>.</p>
        </Svar>
        <Svar sporsmal="Hva er A + Ā?">
          <p>Det er 1 for begge verdiene av A, så uttrykket er <strong>1</strong>.</p>
        </Svar>
        <Svar sporsmal="Hvilket uttrykk gir kretsen med én inverter på A, en AND-port på A̅ og B, en AND-port på B og C, og en OR-port på utgangene?">
          <p>{`O = (A${STREK} · B) + (B · C)`}</p>
          <p>Les kretsen fra inngangene mot utgangen. Hver AND-port gir ett produktledd, og OR-porten legger leddene sammen.</p>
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
        <table className="t4160-tabell">
          <thead><tr><th>Mål</th><th>Type</th><th>Hva det betyr på eksamen</th></tr></thead>
          <tbody>
            <tr><td>Multiplekser: velge mellom to innganger med velgesignal</td><td><KunnskapsTag type="maa" /></td><td>Symbol og sannhetstabell må du kunne.</td></tr>
            <tr><td>Dekoder: n inngangsbit gir 2<sup>n</sup> utganger, der bare én er 1</td><td><KunnskapsTag type="maa" /></td><td>Symbol og sannhetstabell må du kunne.</td></tr>
            <tr><td>Buss og notasjonen A[4-0] for en enkelt bit</td><td><KunnskapsTag type="maa" /></td><td>Du må finne en bit i en buss, og lese verdien av bussen.</td></tr>
            <tr><td>Adressedekoding og minnekart</td><td><KunnskapsTag type="grunn" /></td><td>Brukes i eksamensoppgavene om minne og buss. Oppgavene har figurer, og de må du lese der.</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h3>Enkel forklaring</h3>
        <p>
          <strong>Multiplekser</strong> (MUX) sender én av to innganger videre. Velgesignalet S avgjør hvilken: S = 0 gir I0, og S = 1 gir I1.
          Uttrykket er {`Ut = S${STREK}I0 + SI1`}.
        </p>
        <p>
          <strong>Dekoder</strong> gjør et binært tall om til ett valgt signal. Med to inngangsbit er det fire utganger, og utgangen med samme nummer
          som tallet på inngangen er 1. Inngangen 10 gir utgang 2. Lysarkene nevner også encoder, som gjør det motsatte.
        </p>
        <p>
          <strong>Buss</strong> er et signal med flere bit. A[4-0] er fem bit, der A[4] er den mest signifikante. Bit nummer 2 er den tredje fra høyre.
          Busser kan være delt mellom enheter, og da trenger vi en mekanisme som sikrer at bare én enhet bruker bussen om gangen.
        </p>
      </section>

      <section>
        <h3>Visuelt og interaktivt</h3>
        <h4>Multiplekser</h4>
        <MuxKalkulator />
        <h4>Dekoder</h4>
        <p>Endre inngangen. Utgangen med samme nummer som tallet på inngangen lyser.</p>
        <DekoderKalkulator />
        <Figur tekst="Figur 4: Buss med fem bit. Bit 4 og bit 2 er 1, og 16 + 4 gir 20.">
          <FigurBuss />
        </Figur>
        <h4>Buss</h4>
        <p>Endre bitene i bussen og velg hvilken bit du vil lese.</p>
        <BussKalkulator />
      </section>

      <section>
        <h3>Metode steg for steg</h3>
        <Boks tittel="Multiplekser" variant="tips">
          <ol>
            <li>Les velgesignalet S.</li>
            <li>Utgangen er I0 når S = 0, og I1 når S = 1.</li>
            <li>Kontroll: finn raden i tabellen med samme S, I0 og I1.</li>
          </ol>
        </Boks>
        <Boks tittel="Dekoder og buss" variant="tips">
          <ol>
            <li>Gjør inngangen om til et tall. Sett utgangen med samme nummer til 1, og de andre til 0.</li>
            <li>Tell bitene i en buss fra høyre, og start på 0. A[i] er bit nummer i.</li>
            <li>Verdien av bussen er summen av 2<sup>i</sup> for hver bit som er 1.</li>
          </ol>
        </Boks>
      </section>

      <section>
        <h3>Eksamensoppgaver og løsningsmetode</h3>
        <EksamenBoks
          kilde="K22 oppgave 3: minnekart med multiplekser"
          sporsmal="Hvilken adresselinje styrer CS på hver enhet, hvilke faste verdier går inn i multiplekseren, og overlapper enhetene?"
          gitt={["8-bits mikroprosessor med 16 adresselinjer", "Multiplekser med to faste verdier, 0 og 1"]}
          kunne={["CS er aktiv lav: CS = 0 gir tilgang", "Adresseområdet for hver enhet"]}
          steg={
            <EksamenSteg>
              <li>Finn adresselinjen som går direkte til CS på hver enhet.</li>
              <li>For multiplekseren: finn hvilke adresselinjer som styrer valget, og hvilke faste verdier som går inn.</li>
              <li>Skriv opp adresseområdet for hver enhet, og sjekk om to enheter overlapper.</li>
            </EksamenSteg>
          }
          svar={<p>M1 styres av A11, og er valgt når A11 = 0. Sensorveiledningen bruker den mest signifikante adressebiten som styrebit for multiplekseren, og godtar begge tolkningene av select-linjene. Skriv hvilken tolkning du bruker.</p>}
        />
        <EksamenBoks
          kilde="K23 oppgave 2: buss og digitallogikk"
          sporsmal="Hvilke adresseområder har enhetene på bussen, og hva er problemet med bussen?"
          gitt={["Adressekart for bussen", "Datalinjene drives når W er 0"]}
          kunne={["Enable-logikken for hver enhet", "Overlappende adresser gir flere drivere på datalinjene"]}
          steg={
            <EksamenSteg>
              <li>Finn Enable-logikken for hver enhet. RAM1 får Enable fra en XOR-port på to adresselinjer, RAM2 fra én adresselinje, og ROM fra en kombinasjon av adresselinjer med en NOR-port.</li>
              <li>Bruk Enable til å finne adresseområdene. Les hver enhet nibble for nibble.</li>
              <li>Sjekk om to enheter kan ha Enable samtidig. Da kan de drive datalinjene samtidig.</li>
            </EksamenSteg>
          }
          svar={<p>Sensorveiledningen har ROM på 0x20 til 0x2F. Hovedproblemet er overlappende adressedekoding, slik at flere enheter kan drive datalinjene samtidig.</p>}
        />
        <EksamenBoks
          kilde="K24 oppgave 2.1: adressedekoding med Les-signal"
          sporsmal="Hvilken verdi havner på databussen for hver kombinasjon av Adresse og Les? Svar som desimaltall."
          gitt={["CPU med registrene Adresse og Les", "To SRAM-brikker med tabeller over minneinnholdet"]}
          kunne={["En brikke svarer bare når Enable er 1", "Velg brikken og les verdien på adressen"]}
          steg={
            <EksamenSteg>
              <li>Les av figuren: Les[0] styrer Enable på SRAM 1, og Les[1] styrer Enable på SRAM 2. SRAM 1 får Adresse[3:0], og SRAM 2 får Adresse[7:4].</li>
              <li>Velg den brikken som har Enable = 1, og les verdien på adressen den får.</li>
            </EksamenSteg>
          }
          svar={
            <ul>
              <li>Adresse 00110011, Les 01: SRAM 1 på adresse 0011 = 3, verdi 8.</li>
              <li>Adresse 00110011, Les 10: SRAM 2 på adresse 0011 = 3, verdi 96.</li>
              <li>Adresse 01001100, Les 10: SRAM 2 på adresse 0100 = 4, verdi 65.</li>
              <li>Adresse 10011010, Les 01: SRAM 1 på adresse 1010 = 10, verdi 71.</li>
            </ul>
          }
        />
      </section>

      <section>
        <h3>Prøv selv</h3>
        <Svar sporsmal="Multiplekser: S = 1, I0 = 0 og I1 = 1. Hva er utgangen?">
          <p>Utgangen er I1, altså <strong>1</strong>.</p>
        </Svar>
        <Svar sporsmal="Dekoder: inngangen er 11. Hvilken utgang er 1?">
          <p>Utgang 3 er <strong>1</strong>, og de tre andre utgangene er 0.</p>
        </Svar>
        <Svar sporsmal="Buss: A[4-0] = 10100. Hva er A[4], A[2] og A[0], og hva er tallet?">
          <p>A[4] = 1, A[2] = 1, A[0] = 0. Tallet er <strong>20</strong>.</p>
        </Svar>
        <Svar sporsmal="Buss: hva er A[1] i 10110?">
          <p>Bit nummer 1 er <strong>1</strong>. Bitene fra høyre er 0, 1, 1, 0 og 1.</p>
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

// Oversikten for ekstraforelesningen: læringsmål, eksamen, pensum og hva som er dekket i forelesning 2.
export function OversiktE1() {
  return (
    <div className="t4160-tema">
      <p className="t4160-ingress">Denne ekstraforelesningen bygger videre på forelesning 2. Du lærer logiske porter, sannhetstabeller, boolske uttrykk og kretsene multiplekser og dekoder.</p>

      <h3>Hva skal du kunne?</h3>
      <ul>
        <li><strong>Tema 2.2:</strong> binær addisjon og overflyt. Heks, to's komplement og fortegnsutvidelse repeteres fra forelesning 2.</li>
        <li><strong>Tema 3.2:</strong> logiske porter og sannhetstabeller, boolske uttrykk og sum av produkter, multiplekser, dekoder og busser.</li>
      </ul>

      <h3>Kunnskapstyper</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Type</th><th>Hva betyr det?</th></tr></thead>
        <tbody>
          <tr><td><KunnskapsTag type="maa" /></td><td>Du må skrive det ut av hodet på eksamen.</td></tr>
          <tr><td><KunnskapsTag type="slaa" /></td><td>Det står på referansearket eller i oppgaven. Du må vite hvor.</td></tr>
          <tr><td><KunnskapsTag type="grunn" /></td><td>Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</td></tr>
        </tbody>
      </table>

      <h3>Eksamen og læringsmål</h3>
      <table className="t4160-tabell">
        <thead><tr><th>Læringsmål</th><th>Eksamensoppgaver (fra læringsutbyttedokumentet)</th></tr></thead>
        <tbody>
          <tr><td>T2.2 Heltall og logiske operasjoner</td><td>K26 oppgave 1, D25 oppgave 1.</td></tr>
          <tr><td>T3.2 Kombinatorisk logikk</td><td>K24 oppgave 2, D23 oppgave 3, K23 oppgave 2, D22 oppgave 4 og 5, K22 oppgave 3.</td></tr>
        </tbody>
      </table>

      <Boks tittel="Sammenheng med andre forelesninger" variant="tips">
        <ul>
          <li>T2.2 er også oppført i forelesning 2. Der står heks, to's komplement, fortegnsutvidelse og overflyt. Skift står bare i forelesning 2.</li>
          <li>Binær addisjon og ALU-en, som bruker den, er tema 3.3 i forelesning 5.</li>
          <li>Sekvensiell logikk, med flip-flopper og tilstandsmaskiner, er ekstraforelesning 2.</li>
        </ul>
      </Boks>

      <h3>Pensum</h3>
      <p>
        Pensum er Patterson og Hennessy, <em>Computer Organization and Design, RISC-V Edition</em>. Tema 2.2 er kapittel 2.4 (også oppgitt i lysarkene).
        Tema 3.2 er vedlegg A: kapittel A-1 til A-3, A.5, A.7, A.8, A.10 og A.11.
      </p>
    </div>
  );
}
