import { useState, type ReactNode } from "react";
import { LosningSteg, Steg, Tall } from "../shared/eksamenskort";
import { Oppgavekort } from "../shared/oppgavekort";
import { ProvSelv } from "../shared/provselv";
import { EKS_23D, EKS_23D_REDESIGN, EKS_23D_SEKV, EKS_D24, EKS_D25, EKS_K25, EKS_K26, amat, amdahl, beregn, simuler } from "./lec10-logikk";
import { FigurAdresse, FigurAmatBidrag } from "./lec10-visuelt";

// Eksamenskortene i forelesning 10. Oppgavene er parafraser, og tallene kommer fra lec10-logikk.ts,
// som er testet i tests/tdt4160-forelesning-10.test.mjs. Sjekk mot eksamensoppgaven før du bruker tallene.

const nb = (n: number, d = 2) => (Number.isInteger(n) ? n.toString() : n.toFixed(d)).replace(".", ",");

// Eksamenskortene bruker samme Oppgavekort som forelesning 9: sammenleggbare, lukket som standard, med kilde, tittel,
// «Må kunne selv», nummererte løsningssteg og svar sist. Kilden deles ved « · », så kortet får en kort kilde og en tittel.
function Eksamenskort({ kilde, oppgave, gitt = [], kunne = [], finne, merk, losning, svar }: {
  kilde: string;
  oppgave: ReactNode;
  gitt?: string[];
  kunne?: string[];
  finne?: ReactNode;
  merk?: ReactNode;
  losning: ReactNode;
  svar: ReactNode;
}) {
  const [kode, tittel] = kilde.split(" · ");
  return (
    <Oppgavekort
      kilde={tittel ? kode : "Eksamen"}
      tittel={tittel ?? kode}
      oppgave={
        <>
          {oppgave}
          {gitt.length > 0 && <p><strong>Gitt:</strong> {gitt.join(" · ")}</p>}
          {finne && <div><strong>Finn:</strong> {finne}</div>}
          {merk}
        </>
      }
      kunne={kunne}
      losning={losning}
      svar={svar}
    />
  );
}

// Fylles inn av leseren for 22D: tag, indeks, offset og utfall for hver adresse. Riktige svar vises først etter sjekk.
const RAD_22D = [
  { hex: "0x2DB3", tag: "001011011", indeks: "011", offset: "0011", utfall: "bom" },
  { hex: "0x06FC", tag: "000001101", indeks: "111", offset: "1100", utfall: "bom" },
  { hex: "0x2DB8", tag: "001011011", indeks: "011", offset: "1000", utfall: "treff" },
  { hex: "0xAAAB", tag: "101010101", indeks: "010", offset: "1011", utfall: "bom" },
] as const;

type Felt = "tag" | "indeks" | "offset" | "utfall";

function Utfyllingsbrett() {
  const [svar, setSvar] = useState<Record<string, string>>({});
  const [sjekket, setSjekket] = useState(false);
  const nokkel = (rad: number, felt: Felt) => `${rad}-${felt}`;
  const riktig = (rad: number, felt: Felt) => {
    const v = (svar[nokkel(rad, felt)] ?? "").trim().toLowerCase();
    return v === RAD_22D[rad][felt].toLowerCase();
  };
  return (
    <div className="t4160-f10-brett">
      <table>
        <thead>
          <tr><th>Adresse</th><th>Tag (9 bit)</th><th>Indeks (3 bit)</th><th>Offset (4 bit)</th><th>Bom eller treff</th></tr>
        </thead>
        <tbody>
          {RAD_22D.map((r, rad) => (
            <tr key={r.hex}>
              <td>{r.hex}</td>
              {(["tag", "indeks", "offset", "utfall"] as const).map(felt => {
                const k = nokkel(rad, felt);
                const ok = sjekket && riktig(rad, felt);
                const feil = sjekket && !riktig(rad, felt);
                return (
                  <td key={felt}>
                    <input
                      value={svar[k] ?? ""}
                      onChange={e => { setSvar({ ...svar, [k]: e.target.value }); setSjekket(false); }}
                      aria-label={`Rad ${rad + 1}, ${felt}`}
                      className={ok ? "is-riktig" : feil ? "is-feil" : undefined}
                      size={felt === "utfall" ? 7 : 10}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" className="t4160-knapp" onClick={() => setSjekket(true)}>Sjekk svarene</button>
      {sjekket && (
        <p className="t4160-f10-brett-status">
          {RAD_22D.every((_, rad) => (["tag", "indeks", "offset", "utfall"] as const).every(felt => riktig(rad, felt)))
            ? "Alle svarene stemmer."
            : "Noen felt stemmer ikke. Sjekk tallene i de markerte feltene."}
        </p>
      )}
    </div>
  );
}

export function EksamenK26() {
  const niva = [
    { navn: "Nivå 1", latens: 2, bomrate: 0.1 },
    { navn: "Nivå 2", latens: 15, bomrate: 0.5 },
  ];
  const a = amat(niva, 50);
  return (
    <Eksamenskort
      kilde="K26 6.1–6.2 · Gjennomsnittlig minneaksesstid"
      oppgave={
        <>
          <p>Nivå 1 har latens 2 klokkesykler og treffrate 90 %. Nivå 2 har latens 15 og treffrate 50 %. Minnet har latens 50.
          Hva blir gjennomsnittlig minneaksesstid for systemet?</p>
        </>
      }
      gitt={["Latens nivå 1: 2", "Treffrate nivå 1: 90 %", "Latens nivå 2: 15", "Treffrate nivå 2: 50 %", "Latens minnet: 50"]}
      kunne={["AMAT for to nivåer", "Lokal bomrate per nivå"]}
      finne={<p>Gjennomsnittlig minneaksesstid i klokkesykler, og en forklaring av utregningen.</p>}
      losning={
        <>
          <LosningSteg>
            <Steg tittel="Lokal bomrate per nivå" hvorfor="Nivå 2 får bare de forespørslene som bommer i nivå 1. Derfor er bomraten i nivå 2 en lokal rate.">
              <p>Nivå 1 bommer 10 %. Nivå 2 bommer 50 % av forespørslene som kommer dit.</p>
            </Steg>
            <Steg tittel="Andelen som når hvert nivå" hvorfor="Hvert nivå får en andel av alle forespørslene, og andelen er produktet av bomratene over.">
              <p>Nivå 1 får alle forespørslene: 1. Nivå 2 får 0,1. Minnet får 0,1 × 0,5 = 0,05.</p>
            </Steg>
            <Steg tittel="Bidrag per nivå" hvorfor="Hver andel ganges med latensen for nivået, og summen er gjennomsnittet.">
              <p>1 × 2 + 0,1 × 15 + 0,05 × 50 = 2 + 1,5 + 2,5 = <Tall rolle="verdi">{nb(a.total)}</Tall> klokkesykler.</p>
            </Steg>
          </LosningSteg>
          <FigurAmatBidrag trinn={a.trinn} total={a.total} />
        </>
      }
      svar={
        <>
          <p>Gjennomsnittlig minneaksesstid er <strong>{nb(a.total)} klokkesykler</strong>.</p>
          <p>Forklaring: AMAT er summen av latens × andel som når hvert nivå. Nivå 2 får bare 10 % av forespørslene, og minnet får 5 %.</p>
        </>
      }
    />
  );
}

export function EksamenK25() {
  const b = beregn(EKS_K25);
  return (
    <Eksamenskort
      kilde="K25 4.2–4.4 · Adresseformat og taglagring"
      oppgave={
        <p>Anta et direktetilordnet hurtigbuffer på 256 KiB med 64 byte blokker. Minneadressene er 32 bit, og minnet er byte-adresserbart.
        Hvilke bit brukes til offset, indeks og tag? Hvor mye kapasitet trengs til å lagre tagene?</p>
      }
      merk={<FigurAdresse f={EKS_K25} />}
      gitt={["Kapasitet: 256 KiB", "Blokkstørrelse: 64 byte", "Direktetilordnet", "Adresser: 32 bit"]}
      kunne={["Offset = log₂(blokkstørrelse)", "Indeks = log₂(antall sett)", "Tag = adressebit − indeks − offset"]}
      finne={<p>Hvor mange bit som er offset, indeks og tag, og hvor mange bit tagene til alle linjene tar.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Offset" hvorfor="En blokk på 64 byte krever 6 bit for å velge byten innen blokka, fordi 2⁶ = 64.">
            <p>Offset: <Tall rolle="verdi">{b.offsetBit} bit</Tall>.</p>
          </Steg>
          <Steg tittel="Antall blokker og sett" hvorfor="Direktetilordnet betyr ett sett per blokk, så antall sett er lik antall blokker.">
            <p>256 KiB / 64 byte = 4 096 blokker = 4 096 sett, og 2¹² = 4 096.</p>
          </Steg>
          <Steg tittel="Indeks" hvorfor="Indeksen må kunne velge ett av 4 096 sett, og 2¹² = 4 096.">
            <p>Indeks: <Tall rolle="kilde">{b.indeksBit} bit</Tall>.</p>
          </Steg>
          <Steg tittel="Tag" hvorfor="Resten av adressen er tag, og den må lagres for å skille blokker som deler sett.">
            <p>Tag: 32 − 12 − 6 = <Tall rolle="instruksjon">{b.tagBit} bit</Tall>.</p>
          </Steg>
          <Steg tittel="Lagring av tagene" hvorfor="Det er én tag per linje, og det er 4 096 linjer.">
            <p>4 096 × 14 bit = 57 344 bit = 56 Kibit. Gyldig-bit og andre overhead-bit kommer i tillegg.</p>
          </Steg>
        </LosningSteg>
      }
      svar={
        <>
          <p>Offset: 6 bit (bit 5–0). Indeks: 12 bit (bit 17–6). Tag: 14 bit (bit 31–18).</p>
          <p>Taglagring: 4 096 × 14 bit = 56 Kibit.</p>
        </>
      }
    />
  );
}

export function EksamenD25() {
  const b = beregn(EKS_D25);
  const niva = [
    { navn: "Nivå 1", latens: 3, bomrate: 0.15 },
    { navn: "Nivå 2", latens: 10, bomrate: 0.3 },
  ];
  const a = amat(niva, 75);
  return (
    <Eksamenskort
      kilde="D25 7.1–7.4 · Adresseformat og aksesstid"
      oppgave={
        <>
          <p>Anta et 2-veis settassosiativt hurtigbuffer på 256 KiB med 128 byte blokker. Minneadressene er 32 bit, og minnet er byte-adresserbart.
          Hvilke bit brukes til offset, indeks og tag?</p>
          <p>Nivå 1 har latens 3 og bomrate 15 %. Nivå 2 har latens 10 og bomrate 30 %. Minnet har latens 75. Hva blir gjennomsnittlig aksesstid?</p>
        </>
      }
      merk={<FigurAdresse f={EKS_D25} />}
      gitt={["Kapasitet: 256 KiB", "Blokkstørrelse: 128 byte", "2-veis settassosiativ", "Adresser: 32 bit"]}
      kunne={["Offset, indeks og tag for settassosiativ cache", "AMAT for to nivåer"]}
      finne={<p>Adresseformatet, og gjennomsnittlig aksesstid i klokkesykler.</p>}
      losning={
        <>
          <LosningSteg>
            <Steg tittel="Offset" hvorfor="En blokk på 128 byte krever 7 bit, fordi 2⁷ = 128.">
              <p>Offset: <Tall rolle="verdi">{b.offsetBit} bit</Tall>.</p>
            </Steg>
            <Steg tittel="Sett" hvorfor="Det er 2 veier per sett, så antall sett er halvparten av antall blokker.">
              <p>256 KiB / 128 byte = 2 048 blokker. 2 048 / 2 = 1 024 sett, og 2¹⁰ = 1 024.</p>
            </Steg>
            <Steg tittel="Indeks og tag" hvorfor="Indeksen velger sett, og tag er resten av adressen.">
              <p>Indeks: <Tall rolle="kilde">{b.indeksBit} bit</Tall>. Tag: 32 − 10 − 7 = <Tall rolle="instruksjon">{b.tagBit} bit</Tall>.</p>
            </Steg>
            <Steg tittel="Bidrag per nivå" hvorfor="Hvert nivå får en andel av forespørslene, og andelen er produktet av de lokale bomratene over.">
              <p>1 × 3 + 0,15 × 10 + 0,15 × 0,3 × 75 = 3 + 1,5 + 3,375 = <Tall rolle="verdi">{nb(a.total, 3)}</Tall> klokkesykler.</p>
            </Steg>
          </LosningSteg>
          <FigurAmatBidrag trinn={a.trinn} total={a.total} />
        </>
      }
      svar={
        <>
          <p>Offset 7 bit, indeks 10 bit, tag 15 bit. Gjennomsnittlig aksesstid er <strong>{nb(a.total, 3)} klokkesykler</strong>.</p>
          <p>Forklaring: 3 + 0,15 · 10 + 0,15 · 0,3 · 75.</p>
        </>
      }
    />
  );
}

export function EksamenD24() {
  const b = beregn(EKS_D24);
  const niva = [
    { navn: "Nivå 1", latens: 1, bomrate: 0.2 },
    { navn: "Nivå 2", latens: 10, bomrate: 0.4 },
  ];
  const a = amat(niva, 100);
  return (
    <Eksamenskort
      kilde="D24 5.2–5.3 · Adresseinndeling og aksesstid"
      oppgave={
        <>
          <p>Du skal lage et direktetilordnet hurtigbuffer som kan lagre 32 KiB med data. Minneadressene er 32 bit, og blokkstørrelsen er 32 bit.
          Hvordan deler du inn adressen?</p>
          <p>Hurtigbufferet er nivå 1 med treffrate 80 % og latens 1. Minnet har latens 100. Du legger til et nivå 2 med treffrate 60 % og latens 10.
          Hva blir gjennomsnittlig minneaksesstid?</p>
        </>
      }
      gitt={["Kapasitet: 32 KiB", "Direktetilordnet", "Blokkstørrelse: 32 bit = 4 byte", "Adresser: 32 bit"]}
      kunne={["Offset = log₂(blokkstørrelse i byte)", "Indeks = log₂(antall linjer)", "AMAT med lokale bomrater"]}
      finne={<p>Offset, indeks og tag, og gjennomsnittlig aksesstid med to nivåer.</p>}
      losning={
        <>
          <LosningSteg>
            <Steg tittel="Offset" hvorfor="En blokk på 4 byte krever 2 bit, fordi 2² = 4.">
              <p>Offset: <Tall rolle="verdi">{b.offsetBit} bit</Tall>.</p>
            </Steg>
            <Steg tittel="Antall linjer" hvorfor="Direktetilordnet betyr én linje per sett, så antall sett er antall linjer.">
              <p>32 KiB / 4 byte = 8 192 linjer = 2¹³.</p>
            </Steg>
            <Steg tittel="Indeks og tag" hvorfor="Indeksen må velge én av 8 192 linjer, og tag er resten av adressen.">
              <p>Indeks: <Tall rolle="kilde">{b.indeksBit} bit</Tall>. Tag: 32 − 13 − 2 = <Tall rolle="instruksjon">{b.tagBit} bit</Tall>.</p>
            </Steg>
            <Steg tittel="Gjennomsnittlig aksesstid" hvorfor="Nivå 2 får bare de forespørslene som bommer i nivå 1, og minnet får de som bommer i nivå 2.">
              <p>1 + 0,2 × (10 + 0,4 × 100) = 1 + 0,2 × 50 = <Tall rolle="verdi">{nb(a.total)} klokkesykler</Tall>.</p>
            </Steg>
          </LosningSteg>
        </>
      }
      svar={
        <>
          <p>Offset 2 bit, indeks 13 bit, tag 17 bit. Gjennomsnittlig aksesstid er <strong>{nb(a.total)} klokkesykler</strong>.</p>
        </>
      }
    />
  );
}

export function EksamenK24() {
  const a = amat([{ navn: "Nivå 1", latens: 1, bomrate: 0.1 }], 20);
  const b = amat([{ navn: "Nivå 1", latens: 1, bomrate: 0.5 }], 20);
  return (
    <Eksamenskort
      kilde="K24 4.2 · Gjennomsnittlig minneaksesstid for to programmer"
      oppgave={
        <p>Systemet har ett nivå hurtigbuffer og hovedminne. Det tar 1 klokkesykel å hente data fra hurtigbufferet, og 20 klokkesykler fra minnet.
        Program A har 90 % treffprosent, og program B har 50 %. Hva blir gjennomsnittlig minneaksesstid for hvert program?</p>
      }
      gitt={["Treff i hurtigbufferet: 1 klokkesykel", "Minnet: 20 klokkesykler", "Program A: 90 % treff", "Program B: 50 % treff"]}
      kunne={["AMAT med én hurtigbuffer", "Bomraten er 1 − treffraten"]}
      finne={<p>Gjennomsnittlig minneaksesstid for program A og for program B.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Program A" hvorfor="Bomraten er 1 − 0,9 = 0,1, og bare de 10 % som bommer, går til minnet.">
            <p>1 + 0,1 × 20 = <Tall rolle="verdi">{nb(a.total)} klokkesykler</Tall>.</p>
          </Steg>
          <Steg tittel="Program B" hvorfor="Bomraten er 1 − 0,5 = 0,5, så halvparten av forespørslene går til minnet.">
            <p>1 + 0,5 × 20 = <Tall rolle="verdi">{nb(b.total)} klokkesykler</Tall>.</p>
          </Steg>
        </LosningSteg>
      }
      svar={
        <p>Program A: <strong>{nb(a.total)} klokkesykler</strong>. Program B: <strong>{nb(b.total)} klokkesykler</strong>.</p>
      }
    />
  );
}

export function EksamenK22D() {
  return (
    <Eksamenskort
      kilde="22D 8 · Direktetilordnet hurtigbuffer"
      oppgave={
        <>
          <p>Anta et minne og en direktetilordnet cache med disse egenskapene: byte-adresserbart lager, 16 bit adresser, 8 linjer, og 16 byte per blokk.</p>
          <p>Hvor mange bit brukes til tag, indeks og block offset? Gjør oppslagene i rekkefølge med en tom cache. Skriv tag, indeks og om det er bom eller treff for hver adresse.</p>
        </>
      }
      gitt={["Byte-adresserbart", "16 bit adresser", "8 linjer", "16 byte per blokk"]}
      kunne={["Offset = log₂(16) = 4 bit", "Indeks = log₂(8) = 3 bit", "Tag = 16 − 3 − 4 = 9 bit"]}
      finne={<p>Antall bit i tag, indeks og offset, og utfallet for hver av de fire adressene.</p>}
      merk={<Utfyllingsbrett />}
      losning={
        <>
          <LosningSteg>
            <Steg tittel="Bit i adressen" hvorfor="Kapasiteten og blokkstørrelsen bestemmer offset, og antall linjer bestemmer indeksen. Tag er resten.">
              <p>Offset: <Tall rolle="verdi">4 bit</Tall>. Indeks: <Tall rolle="kilde">3 bit</Tall>. Tag: <Tall rolle="instruksjon">9 bit</Tall>.</p>
            </Steg>
            <Steg tittel="Adresse 1: 0x2DB3" hvorfor="Linjen er tom, så det er en bom. Linjen blir fylt med tag 001011011.">
              <p>Tag 001011011, indeks 011, offset 0011. Bom.</p>
            </Steg>
            <Steg tittel="Adresse 2: 0x06FC" hvorfor="Indeks 111 er en annen linje enn adresse 1, så også dette er en bom.">
              <p>Tag 000001101, indeks 111, offset 1100. Bom.</p>
            </Steg>
            <Steg tittel="Adresse 3: 0x2DB8" hvorfor="Tag og indeks er de samme som i adresse 1. Linjen er gyldig og har samme tag, så det er treff.">
              <p>Tag 001011011, indeks 011, offset 1000. Treff.</p>
            </Steg>
            <Steg tittel="Adresse 4: 0xAAAB" hvorfor="Indeks 010 er en tom linje, så det er bom.">
              <p>Tag 101010101, indeks 010, offset 1011. Bom.</p>
            </Steg>
          </LosningSteg>
          <p className="t4160-f10-merk-liten">Merk: Fasiten skriver offset 101 for siste adresse. Riktig offset er 1011, fire bit.</p>
        </>
      }
      svar={
        <>
          <p>Tag 9 bit, indeks 3 bit, offset 4 bit.</p>
          <p>Utfall: bom, bom, treff, bom.</p>
        </>
      }
    />
  );
}

export function EksamenK22K() {
  return (
    <Eksamenskort
      kilde="22K 4 · Matrisesnutter i hurtigbufferen"
      oppgave={
        <p>Du skal kjøre en av to kodesnutter på en CPU med hurtigbuffer. Hurtigbufferen er 16 floats, fullt assosiativ, LRU, og write-back med write-allocate.
        Matrisene x og y ligger i minnet. Hvis blokkene er 4 floats, hvilken snutt kjører du helst? Hvis blokkene er 2 floats, hva kjører du?</p>
      }
      gitt={["Cache: 16 floats, fullt assosiativ", "LRU-utkastelse", "Write-back, write-allocate", "Tom cache når programmet starter"]}
      kunne={["Romlig lokalitet: nabo-elementer i samme blokk", "Hvordan adresser avgjør om neste aksess treffer"]}
      finne={<p>Hvilken snutt som gir færrest bom, for hver blokkstørrelse, med begrunnelse.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Aksessmønsteret" hvorfor="Det som avgjør bommene, er om neste aksess ligger i samme blokk som den forrige.">
            <p>Snutt 1 leser y kolonnevis. Snutt 2 leser y radvis, og radene ligger etter hverandre i minnet.</p>
          </Steg>
          <Steg tittel="Blokker på 4 floats" hvorfor="Når en blokk er en hel rad av y, bruker snutt 2 hele blokka før den går videre.">
            <p>Snutt 2 gir færre bom, og den kjører du.</p>
          </Steg>
          <Steg tittel="Blokker på 2 floats" hvorfor="Blokkene er så små at begge snuttene utnytter lokaliteten like dårlig, og utfallet blir likt.">
            <p>Snuttene gir like mange bom, så det er ingen forskjell.</p>
          </Steg>
        </LosningSteg>
      }
      svar={
        <>
          <p>Med 4 floats per blokk kjører du snutt 2, fordi y leses radvis og hver blokk brukes helt.</p>
          <p>Med 2 floats per blokk er snuttene like gode.</p>
        </>
      }
    />
  );
}

export function EksamenK23D() {
  const seq = EKS_23D_SEKV;
  const forste = simuler(EKS_23D, seq);
  const begge = simuler(EKS_23D, [...seq, ...seq]);
  const andre = begge.bom - forste.bom;
  const redesign = simuler(EKS_23D_REDESIGN, [...seq, ...seq]);
  const redesignForste = simuler(EKS_23D_REDESIGN, seq);
  const redesignAndre = redesign.bom - redesignForste.bom;
  return (
    <Eksamenskort
      kilde="23D 6 · Cache med 4-veis settassosiativ, 2 sett"
      oppgave={
        <>
          <p>Du designer en cache for en 8-bits maskin, med 2-byte linjer og byte-adresserbart minne. Første forsøk er 4-veis settassosiativ med 2 sett og tilfeldig utkastelse.
          Cachen er write-back. Programmet gjør ni tilganger i rekkefølge.</p>
          <p>Hvor mange bit trengs til tag, indeks og offset? Hvor mange bit er overhead? Hvor mange bom får du første og andre gang programmet kjører? Foreslå et redesign med mindre overhead som gir 100 % treff i andre kjøring.</p>
        </>
      }
      gitt={["8-bits adresser", "2 byte per linje", "4-veis, 2 sett", "Tilfeldig utkastelse", "Write-back"]}
      kunne={["Tag, indeks og offset fra adresseformatet", "Overhead = tag + gyldig-bit + dirty-bit per linje"]}
      finne={<p>Adresseinndeling, overhead, antall bom i første og andre kjøring, og et redesign.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Adresseformat" hvorfor="Offset velger byte i linja, indeks velger sett, og tag er resten av de 8 bitene.">
            <p>Offset: <Tall rolle="verdi">1 bit</Tall>. Indeks: <Tall rolle="kilde">1 bit</Tall>. Tag: <Tall rolle="instruksjon">6 bit</Tall>.</p>
          </Steg>
          <Steg tittel="Overhead" hvorfor="Hver linje lagrer tag, gyldig-bit og dirty-bit. Tilfeldig utkastelse trenger ingen ekstra bit.">
            <p>6 + 1 + 1 = 8 bit per linje. Med 8 linjer: 8 × 8 = <Tall rolle="verdi">64 bit</Tall>.</p>
          </Steg>
          <Steg tittel="Bom i første kjøring" hvorfor="Den andre tilgangen til samme adresse treffer, og de andre adressene er første gangs tilgang.">
            <p>Første kjøring: <Tall rolle="verdi">{forste.bom} bom</Tall> av 9 tilganger.</p>
          </Steg>
          <Steg tittel="Bom i andre kjøring" hvorfor="Når alle blokkene er i cachen, treffer hver tilgang den gangen.">
            <p>Andre kjøring: <Tall rolle="verdi">{andre} bom</Tall>.</p>
          </Steg>
          <Steg tittel="Redesign" hvorfor="Med 4 sett og 2 veier blir tag 5 bit. Overhead blir mindre, og vi regner uten LRU-bits, fordi redesignet ikke krever dem.">
            <p>4 sett og 2 veier: tag 5 bit, indeks 2 bit, offset 1 bit. Overhead: 8 × (5 + 1 + 1) = <Tall rolle="verdi">56 bit</Tall>.
            Andre kjøring gir <Tall rolle="verdi">{redesignAndre} bom</Tall>.</p>
          </Steg>
        </LosningSteg>
      }
      svar={
        <>
          <p>Tag 6 bit, indeks 1 bit, offset 1 bit. Overhead 64 bit. Første kjøring: {forste.bom} bom. Andre kjøring: {andre} bom.</p>
          <p>Redesign: 4 sett og 2 veier, med tag 5 bit og overhead 56 bit. Andre kjøring gir 100 % treff.</p>
        </>
      }
    />
  );
}

export function EksamenK21D() {
  const sekundTotalt = 100 * 0.8 * (10 + 0.6 * 200);
  return (
    <Eksamenskort
      kilde="21D 6 · Cacheytelse for L2"
      oppgave={
        <p>Et spesielt slemt program har L2-treffrate 0,4. Det er 80 % lastinger, og resten er aritmetikk. L2 bruker 10 ns per aksess, og nivået under L2 bruker 200 ns.
        Hvor stor del av minneaksessene går til nivået under L2? Hvor lang tid bruker maskinen på lastingene for 100 instruksjoner?</p>
      }
      gitt={["L2-treffrate: 0,4", "80 % lastinger", "L2: 10 ns", "Nivået under L2: 200 ns", "100 instruksjoner"]}
      kunne={["Andelen som går videre er 1 − treffrate", "Tid per last = L2-tid + bomrate × tid under L2"]}
      finne={<p>Andelen av minneaksessene som går til nivået under L2, og total tid på lastingene.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Andel til neste nivå" hvorfor="Det som ikke treffer L2, går videre til nivået under.">
            <p>1 − 0,4 = 0,6, altså <Tall rolle="verdi">60 %</Tall>.</p>
          </Steg>
          <Steg tittel="Tid per last" hvorfor="Hver last går innom L2, og 60 % av dem går også til nivået under.">
            <p>10 + 0,6 × 200 = <Tall rolle="verdi">130 ns</Tall>.</p>
          </Steg>
          <Steg tittel="Antall lastinger" hvorfor="Av 100 instruksjoner er 80 % lastinger.">
            <p>100 × 0,8 = 80 lastinger. 80 × 130 = <Tall rolle="verdi">{nb(sekundTotalt, 0)} ns</Tall>.</p>
          </Steg>
        </LosningSteg>
      }
      svar={
        <p>60 % av minneaksessene går til nivået under L2. Lastingene bruker totalt <strong>{nb(sekundTotalt, 0)} ns</strong>.</p>
      }
    />
  );
}

// Teoretisk øving 6: oppgave 1, som brukes som «Prøv selv» og ikke som eksamenskort.
// ---- Kort for oppgaver som ikke var dekket: K26 6.3–6.4, K25 4.1, K24 4.1 og 4.3, D24 5.4 og Ord. 21 oppgave 2–3 ----

export function EksamenK26Storrelse() {
  const b = beregn(EKS_K26);
  return (
    <Eksamenskort
      kilde="K26 6.3–6.4 · Størrelsen på hurtigbufferet"
      oppgave={
        <>
          <p>Et to-veis settassosiativt hurtigbuffer har adresseformatet under. Minnet er byte-adresserbart. Hvor stort er hurtigbufferet?</p>
          <ul>
            <li>Tag: bit 31–14 (18 bit)</li>
            <li>Indeks: bit 13–5 (9 bit)</li>
            <li>Offset: bit 4–0 (5 bit)</li>
          </ul>
        </>
      }
      gitt={["To veier, altså to blokker per sett", "Tag: 18 bit", "Indeks: 9 bit", "Offset: 5 bit", "Byte-adresserbart minne"]}
      kunne={["Offset gir byte per blokk: 2^offset", "Indeks gir antall sett: 2^indeks", "Kapasitet = sett × blokker per sett × byte per blokk"]}
      finne={<p>Kapasiteten til hurtigbufferet i KiB.</p>}
      merk={<p className="t4160-merk">Skill mellom 32 byte per blokk og 2 blokker per sett. Offset gir byte per blokk, ikke antall blokker.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Byte per blokk" hvorfor="Offset er de minst signifikante bitene, og de velger en byte innen blokka. Offset på 5 bit gir 2⁵ byte per blokk.">
            <p>2⁵ = <Tall rolle="verdi">{EKS_K26.blokk} byte per blokk</Tall>.</p>
          </Steg>
          <Steg tittel="Antall sett" hvorfor="Indeksen velger et sett. Indeks på 9 bit gir 2⁹ sett.">
            <p>2⁹ = <Tall rolle="verdi">{b.sett} sett</Tall>.</p>
          </Steg>
          <Steg tittel="Blokker per sett" hvorfor="Det er to veier. Hver vei er én blokk, så hvert sett har to blokker. Dette er antall blokker, ikke antall byte.">
            <p>To-veis gir <Tall rolle="verdi">2 blokker per sett</Tall>.</p>
          </Steg>
          <Steg tittel="Kapasitet" hvorfor="Antall blokker ganges med størrelsen på hver blokk.">
            <p>Blokker totalt: {b.sett} × 2 = {b.blokker}. Kapasitet: {b.blokker} × {EKS_K26.blokk} byte = {b.dataBit / 8} byte = <Tall rolle="verdi">{b.dataBit / 8 / 1024} KiB</Tall>.</p>
          </Steg>
        </LosningSteg>
      }
      svar={<p>Hurtigbufferet er <strong>32 KiB</strong>. Det er 512 sett, 2 blokker per sett og 32 byte per blokk.</p>}
    />
  );
}

export function EksamenK25Lokalitet() {
  return (
    <Eksamenskort
      kilde="K25 4.1 · Lokalitet i tabellene a og b"
      oppgave={<p>Hvilke former for lokalitet oppstår når tabellene a og b aksesseres i kodesnutten i oppgaven?</p>}
      merk={<p className="t4160-merk">Kodesnutten står som bilde i eksamensoppgaven og er ikke i tekstlaget. Kortet følger beskrivelsen av aksessmønsteret i løsningsforslaget.</p>}
      gitt={["Tabell a og tabell b", "Kodesnutten med ytre løkke (i) og indre løkke (j)"]}
      kunne={["Lokalitet i tid: samme element brukes igjen snart", "Lokalitet i rom: nærliggende elementer brukes etter hverandre"]}
      finne={<p>Hvilke lokalitetsformer som gjelder for hver av tabellene, og hvorfor.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Tabell a" hvorfor="Element i brukes om igjen i hver iterasjon av den ytre løkka. Nabo-elementene ligger i samme blokk.">
            <p>Lokalitet i tid: element i aksesseres SIZE ganger i hver iterasjon av den ytre løkka. Lokalitet i rom: element i+1 ligger ofte i samme blokk.</p>
          </Steg>
          <Steg tittel="Tabell b" hvorfor="Partall-indeksene brukes om igjen i den indre løkka. Det holder bare hvis hurtigbufferet rekker å holde dem.">
            <p>Lokalitet i tid: elementene 0, 2, 4, … brukes om igjen, hvis SIZE er liten nok til at de får plass. Lokalitet i rom: sannsynlig, fordi en int er 32 bit og en blokk er omtrent 64 byte.</p>
          </Steg>
        </LosningSteg>
      }
      svar={<p>Tabell a har lokalitet i tid og i rom. Tabell b har lokalitet i tid hvis SIZE er liten, og sannsynligvis lokalitet i rom.</p>}
    />
  );
}

export function EksamenK24Hierarki() {
  return (
    <Eksamenskort
      kilde="K24 4.1 · Hvorfor minnehierarkiet virker"
      oppgave={<p>Hvorfor har datamaskiner et minnehierarki, og hvorfor virker det?</p>}
      kunne={["Illusjonen av stort og raskt minne", "Lokalitet i rom og lokalitet i tid"]}
      finne={<p>Hva hierarkiet gir, og hvorfor det fungerer.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Hvorfor" hvorfor="Det raske minnet er lite og dyrt. Det store minnet er billig og tregt. Hierarkiet gir oss begge deler.">
            <p>Hierarkiet skaper illusjonen av et stort og raskt minne.</p>
          </Steg>
          <Steg tittel="Hvorfor det virker" hvorfor="Det fungerer bare fordi programmene har lokalitet.">
            <p>Lokalitet i tid: adresser som er brukt nylig, brukes ofte igjen. Lokalitet i rom: adresser nær en nylig brukt adresse brukes ofte snart.</p>
          </Steg>
        </LosningSteg>
      }
      svar={<p>Hierarkiet gir illusjonen av et stort og raskt minne. Det virker fordi programmer har lokalitet i rom og lokalitet i tid.</p>}
    />
  );
}

export function EksamenK24Replacement() {
  return (
    <Eksamenskort
      kilde="K24 4.3 · Replacement policy"
      oppgave={<p>Når trenger et hurtigbufferet en «replacement policy»? Beskriv en vanlig replacement policy.</p>}
      kunne={["Når en blokk kan plasseres på flere steder", "LRU: kast den blokka som er brukt sist for lengst siden"]}
      finne={<p>Hvilke cacheorganiseringer som trenger en policy, og hvordan LRU velger hvem som kastes.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Når trengs det" hvorfor="En policy trengs bare når det er et valg om hvor en blokk skal plasseres.">
            <p>Sett-assosiative og fullt assosiative cacher trenger en policy, fordi en blokk kan ligge på flere steder. Direktetilordnede cacher trenger ikke en, fordi en blokk bare kan ligge på ett sted.</p>
          </Steg>
          <Steg tittel="LRU" hvorfor="LRU kaster den blokka som ble brukt sist for lengst siden.">
            <p>LRU (Least Recently Used) kaster den blokka som ble aksessert sist av de blokkene som kan kastes ut.</p>
          </Steg>
        </LosningSteg>
      }
      svar={<p>En policy trengs når en blokk kan ligge på flere steder. En vanlig policy er LRU, som kaster den blokka som er brukt sist for lengst siden.</p>}
    />
  );
}

export function EksamenD24Speedup() {
  const to = amat([{ navn: "Nivå 1", latens: 1, bomrate: 0.2 }, { navn: "Nivå 2", latens: 10, bomrate: 0.4 }], 100).total;
  const en = amat([{ navn: "Nivå 1", latens: 1, bomrate: 0.2 }], 100).total;
  const forhold = to / en;
  const speedup = amdahl(0.3, forhold);
  return (
    <Eksamenskort
      kilde="D24 5.4 · Speed-up med to nivåer"
      oppgave={<p>Program A bruker 30 % av kjøretiden på å vente på minnet med ett nivå hurtigbuffer. Hva blir speed-up med to nivåer sammenliknet med ett nivå?</p>}
      gitt={["Ett nivå: 80 % treff, latens 1, minne 100", "To nivåer: nivå 2 har 60 % treff og latens 10", "30 % av kjøretiden venter på minnet"]}
      kunne={["AMAT med ett og to nivåer", "Amdahls lov: den uendrede delen står fast"]}
      finne={<p>Speed-up, altså forholdet mellom gammel og ny kjøretid.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="AMAT med ett nivå" hvorfor="Hver forespørsel betaler nivå 1. Bommene betaler minnet også.">
            <p>1 + 0,2 × 100 = <Tall rolle="verdi">{nb(en, 0)}</Tall> klokkesykler.</p>
          </Steg>
          <Steg tittel="AMAT med to nivåer" hvorfor="Nivå 2 betaler de 20 % som bommer i nivå 1. Minnet betaler de 8 % som bommer i begge.">
            <p>1 + 0,2 × 10 + 0,08 × 100 = <Tall rolle="verdi">{nb(to, 0)}</Tall> klokkesykler.</p>
          </Steg>
          <Steg tittel="Forholdet" hvorfor="Forholdet viser hvor mye kortere minnetiden blir med to nivåer.">
            <p>{nb(to, 0)} / {nb(en, 0)} = <Tall rolle="verdi">{nb(forhold, 2)}</Tall>.</p>
          </Steg>
          <Steg tittel="Speed-up" hvorfor="70 % av kjøretiden er uendret. De 30 % som venter på minnet, skaleres med forholdet over (Amdahls lov).">
            <p>Ny kjøretid = 0,7 + 0,3 × {nb(forhold, 2)} = {nb(0.7 + 0.3 * forhold, 3)}. Speed-up = 1 / {nb(0.7 + 0.3 * forhold, 3)} = <Tall rolle="verdi">{nb(speedup, 2)}</Tall>.</p>
          </Steg>
        </LosningSteg>
      }
      svar={<p>Speed-up er <strong>{nb(speedup, 2)}</strong>, altså ca. 17 % raskere.</p>}
    />
  );
}

export function EksamenOrd21Hierarki() {
  return (
    <Eksamenskort
      kilde="Ord. 21 (november) oppgave 2 og 3 · Minnehierarki"
      oppgave={
        <>
          <p>Oppgave 2: Dra minnetypene inn i riktig boks i trekanten, basert på hvilke faktorer som er prioritert: kapasitet, aksesstid eller balansen mellom dem.</p>
          <p>Oppgave 3: Sorter minnetypene etter aksesstid, med kortest aksesstid øverst.</p>
        </>
      }
      kunne={["Prioriteringene i minnehierarkiet", "Rekkefølgen etter aksesstid, med typiske verdier fra tabellen over"]}
      finne={<p>Hvilket minne som er balansert mot hva, og rekkefølgen etter aksesstid.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Trekanten" hvorfor="Hvert nivå er valgt for å balansere to egenskaper.">
            <p>Platelageret er balansert mot kapasitet. L2-cachen er balansert mot aksesstid. DRAM er balansert mellom de to.</p>
          </Steg>
          <Steg tittel="Rekkefølge etter aksesstid" hvorfor="Den raskeste er øverst. Tallene er typiske verdier for 2020.">
            <p>SRAM i cachen (0,5–2,5 ns), DRAM (50–70 ns), flash (5 000–50 000 ns), magnetisk disk (5 000 000–20 000 000 ns).</p>
          </Steg>
        </LosningSteg>
      }
      svar={
        <>
          <p>Kapasitet, aksesstid og balanse: disk for kapasitet, L2-cache for aksesstid, og DRAM midt imellom.</p>
          <p className="t4160-merk">Merk: løsningsforslaget gir bare den overordnede organiseringen i tekst, ikke en fullstendig rekkefølge. Rekkefølgen over følger tabellen over minneteknologiene.</p>
        </>
      }
    />
  );
}

export function ProvAksesstid() {
  const a = amat([{ navn: "L1", latens: 3, bomrate: 0.08 }, { navn: "L2", latens: 55, bomrate: 0 }], 0);
  const b = amat([{ navn: "L1", latens: 3, bomrate: 0.15 }, { navn: "L2", latens: 40, bomrate: 0.15 }], 280);
  return (
    <ProvSelv
      sporsmal={
        <>
          <p><strong>a)</strong> L1 har aksesstid 3 ns og bomprosent 8 %. L2 har aksesstid 55 ns og bommer aldri. Hva er gjennomsnittlig aksesstid?</p>
          <p><strong>b)</strong> L1 har aksesstid 3 ns og treffprosent 85 %. L2 har aksesstid 40 ns og bomprosent 15 %. Hovedminnet har 280 ns. Hva er gjennomsnittlig aksesstid?</p>
        </>
      }
      svar={
        <>
          <p>a) 3 + 0,08 × 55 = <strong>{nb(a.total)} ns</strong>.</p>
          <p>b) 3 + 0,15 × (40 + 0,15 × 280) = 3 + 0,15 × 82 = <strong>{nb(b.total)} ns</strong>.</p>
        </>
      }
    />
  );
}

