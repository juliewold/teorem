import { useState, type ReactNode } from "react";
import { LosningSteg, Steg, Tall } from "../shared/eksamenskort";
import { Oppgavekort } from "../shared/oppgavekort";
import { beregnOppsett, lagSidetabell, oversett, type Oppsett } from "./lec11-logikk";
import { FigurVaPa } from "./lec11-visuelt";

// Eksamenskortene i forelesning 11. Oppgavene er omskrevet med egne ord. Løsningene følger sensorveiledningen der den finnes,
// og avvik står i kortet. Alle tall er kontrollert mot kildens PDF.

const KiB = 1024;
const MiB = 1024 * KiB;
const GiB = 1024 * MiB;
const bin = (n: number, bits: number) => n.toString(2).padStart(bits, "0");

// Eksamenskortet er sammenleggbart og lukket som standard, slik Oppgavekort er i resten av TDT4160. Kilden splittes på « · »,
// så koden står i kilden og tittelen står etter.
function Eksamenskort({ kilde, oppgave, gitt = [], kunne = [], finne, merk, kildenote, losning, svar }: {
  kilde: string;
  oppgave: ReactNode;
  gitt?: string[];
  kunne?: string[];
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
      oppgave={<>{oppgave}{gitt.length > 0 && <p><strong>Gitt:</strong> {gitt.join(" · ")}</p>}{finne && <div><strong>Finn:</strong> {finne}</div>}{merk}</>}
      kunne={kunne}
      losning={<>{kildenote && <p className="t4160-f11-merk">{kildenote}</p>}{losning}</>}
      svar={svar}
    />
  );
}

// ---- 21D oppgave 4: adresser og rammer ----

const O21D: Oppsett = { adressebit: 16, sidestorrelse: 2 * KiB, fysiskStorrelse: 8 * KiB };
const TAB_21D = lagSidetabell(O21D, { 0: 0, 1: 3, 2: 0, 3: 2, 4: 0, 5: 1, 6: 0, 7: 2 });
const OPPSLAG_21D = [
  { vpn: 2, offset: 0b00101110001 },
  { vpn: 7, offset: 0b01101000011 },
  { vpn: 3, offset: 0b00111000001 },
];

export function EksamenK21D() {
  const b = beregnOppsett(O21D);
  return (
    <Eksamenskort
      kilde="21D oppgave 4 · Virtuelt minne"
      oppgave={
        <>
          <p>16 bit virtuelle adresser, 2 kB sider og et fysisk minne på 8 kB delt i 2 kB rammer. Sidetabellen står i tabellen under.
          Oversett de tre virtuelle adressene til 13 bit fysiske adresser.</p>
          <p>De tre adressene er <strong>0001000101110001</strong>, <strong>0011101101000011</strong> og <strong>0001100111000001</strong>, i 16 bit.</p>
          <table className="t4160-f11-tabell t4160-f11-tabell-smal">
            <thead><tr><th>Virtuell side</th>{[0, 1, 2, 3, 4, 5, 6, 7].map(v => <th key={v}>{v}</th>)}</tr></thead>
            <tbody>
              <tr><th>Ramme</th>{[0, 3, 0, 2, 0, 1, 0, 2].map((f, v) => <td key={v}>{f}</td>)}</tr>
            </tbody>
          </table>
        </>
      }
      gitt={["Adresser: 16 bit", "Sider: 2 kB", "Fysisk minne: 8 kB, med 2 kB rammer"]}
      kunne={["Offset og VPN når sider og adresser er gitt", "Rammenummer skrives som binær verdi"]}
      finne={<p>De tre fysiske adressene som 13-bits binærtall, gitt sidetabellen.</p>}
      losning={
        <>
          <FigurK21D />
          <LosningSteg>
            <Steg tittel="Offset" hvorfor="En side på 2 kB er 2¹¹ byte, så de 11 minste bitene er offset.">
              <p>Offset: <Tall rolle="verdi">{b.offsetBit} bit</Tall>. VPN er de resterende <Tall rolle="kilde">{b.vpnBit} bit</Tall>.</p>
            </Steg>
            <Steg tittel="Fysisk adresse" hvorfor="8 kB med 2 kB rammer gir 4 rammer, så rammenummeret er 2 bit. De 11 bitene offset er de samme.">
              <p>Fysisk adresse = ramme (2 bit) og offset (11 bit), 13 bit i alt.</p>
            </Steg>
            {OPPSLAG_21D.map((o, i) => {
              const adr = o.vpn * 2 * KiB + o.offset;
              const r = oversett(O21D, TAB_21D, adr);
              return (
                <Steg key={i} tittel={`Oppslag ${i + 1}: VPN ${bin(o.vpn, 5)}`} hvorfor={`Rad ${o.vpn} i sidetabellen gir ramme ${r.ramme}. Offset ${bin(o.offset, 11)} står uendret.`}>
                  <p>Fysisk: <Tall rolle="mål">{bin(r.ramme ?? 0, 2)}</Tall> + <Tall rolle="verdi">{bin(o.offset, 11)}</Tall> = <strong>{bin(r.fysisk ?? 0, 13)}</strong></p>
                </Steg>
              );
            })}
          </LosningSteg>
        </>
      }
      svar={
        <>
          <p>Oppslag 1: <strong>0000101110001</strong>. Oppslag 2: <strong>1001101000011</strong>. Oppslag 3: <strong>1000111000001</strong>.</p>
          <p>Sensorveiledningen godtar også en 16-bit form.</p>
        </>
      }
      kildenote={<>Løsningen følger sensorveiledningen. Forklaringen der kaller de to rammebitene «virtuell side». Det er rammenummeret som settes inn, og kortet bruker det.</>}
      merk={
        <p className="t4160-f11-merk">Flere sider har samme ramme. Side 0, 2, 4 og 6 ligger alle i ramme 0. Det er ikke mulig uten delt minne, så tabellen er et regneeksempel. Dette er vår egen vurdering.</p>
      }
    />
  );
}

// Det første oppslaget i 21D: den virtuelle adressen og den fysiske adressen, med VPN byttet ut med rammen.
export function FigurK21D() {
  const adr = OPPSLAG_21D[0].vpn * 2 * KiB + OPPSLAG_21D[0].offset;
  const r = oversett(O21D, TAB_21D, adr);
  return <FigurVaPa o={O21D} adresse={adr} ramme={r.ramme} />;
}

// ---- 23K oppgave 5: utfylling av sidetabellen ----

const FASIT_23K5 = [1, 5, 3, 7, 10];

// Utfyllingsbrett: leseren skriver inn rammenummeret for hver side, og får svar.
function Utfylling23K() {
  const [verdier, setVerdier] = useState<string[]>(["", "", "", "", ""]);
  const [sjekket, setSjekket] = useState(false);
  const riktig = (i: number) => Number(verdier[i]) === FASIT_23K5[i];
  return (
    <div className="t4160-f11-fyll">
      <table className="t4160-f11-tabell t4160-f11-tabell-smal">
        <thead><tr><th>Virtuell side</th><th>Ramme (fylles inn)</th></tr></thead>
        <tbody>
          {FASIT_23K5.map((_, i) => (
            <tr key={i}>
              <th>{i}</th>
              <td>
                <input
                  className="t4160-f11-inndata t4160-f11-inndata-kort"
                  inputMode="numeric"
                  aria-label={`Ramme for side ${i}`}
                  value={verdier[i]}
                  onChange={e => { const v = [...verdier]; v[i] = e.target.value; setVerdier(v); setSjekket(false); }}
                />
                {sjekket && <span className="t4160-f11-svar">{riktig(i) ? " ✓" : " ✗"}</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" className="t4160-knapp" onClick={() => setSjekket(true)}>Sjekk</button>
      {sjekket && <p className="t4160-f11-merk" role="status">{verdier.every((_, i) => riktig(i)) ? "Alle rader er riktige." : "Sjekk radene som er merket med ✗."}</p>}
    </div>
  );
}

export function EksamenK23K5() {
  return (
    <Eksamenskort
      kilde="23K oppgave 5 · Virtuelt minne 1"
      oppgave={
        <>
          <p>Et program bruker 5 virtuelle sider, nummerert 0 til 4. Det fysiske minnet er vist som en liste over sideadresser, og
          du skal fylle inn rammenummeret for hver virtuelle side i sidetabellen.</p>
          <p className="t4160-f11-merk">Oppgaven har en skrivefeil: en sideadresse mangler i listen over det fysiske minnet. Svarene under følger sensorveiledningen.</p>
        </>
      }
      gitt={["5 virtuelle sider", "Fysisk minne vist som sideadresser: 0 til 10"]}
      kunne={["Hvordan en sidetabell er indeksert med VPN", "Å lese en fysisk plassering fra en liste"]}
      finne={<p>Rammen for hver av de fem virtuelle sidene, slik at sidetabellen blir riktig.</p>}
      losning={
        <>
          <LosningSteg>
            <Steg tittel="Finn plassene" hvorfor="Hver side står et sted i den fysiske listen. Sideadressen forteller hvor den er.">
              <p>Side 0 står på adresse 1, side 1 på 5, side 2 på 3, side 3 på 7 og side 4 på 10.</p>
            </Steg>
            <Steg tittel="Sett inn i sidetabellen" hvorfor="Sidetabellen er indeksert med det virtuelle sidenummeret, så hver side får sin egen rad.">
              <p>Rad 0 → ramme 1, rad 1 → ramme 5, rad 2 → ramme 3, rad 3 → ramme 7, rad 4 → ramme 10.</p>
            </Steg>
          </LosningSteg>
          <Utfylling23K />
        </>
      }
      kildenote={<>Løsningen følger sensorveiledningen.</>}
      svar={<p>Sidetabellen blir: 0 → 1, 1 → 5, 2 → 3, 3 → 7 og 4 → 10.</p>}
    />
  );
}

// ---- 23K oppgave 6: størrelse på sidetabellen ----

export function EksamenK23K6() {
  const b = beregnOppsett({ adressebit: 32, sidestorrelse: 4 * KiB, fysiskStorrelse: 4 * GiB }, 12);
  return (
    <Eksamenskort
      kilde="23K oppgave 6 · Virtuelt minne 2"
      oppgave={
        <>
          <p>32 bit adresser, 4 kB sider og 4 GB minne. Hver rad i sidetabellen har 12 ekstra bit for gyldig, dirty, segment og lignende.
          Hva er størrelsen på sidetabellen, i MB?</p>
          <p>Del b: samme forutsetninger, men med 64 bit adresser. Hvilke problem oppstår, og hvorfor? Gi utregninger og et mulig løsningsforslag.</p>
        </>
      }
      gitt={["Adresser: 32 bit", "Sider: 4 kB", "Minne: 4 GB", "12 ekstra bit per rad"]}
      kunne={["Antall rader er 2 opphøyd i antall VPN-bit", "Størrelsen per rad i byte"]}
      finne={<p>Størrelsen på sidetabellen i MB (del a), og hva som går galt med en flat tabell med 64 bit adresser (del b).</p>}
      losning={
        <>
          <LosningSteg>
            <Steg tittel="Antall rader" hvorfor="Hver virtuell side har sin rad, og VPN er adressen minus offset.">
              <p>32 − 12 = <Tall rolle="kilde">{b.vpnBit} bit</Tall> VPN, altså 2²⁰ = <Tall rolle="verdi">{b.rader.toLocaleString("nb-NO")}</Tall> rader.</p>
            </Steg>
            <Steg tittel="Størrelse per rad" hvorfor="Radene avrundes til hele byte, så 32 bit blir 4 byte.">
              <p>PPN på 20 bit og 12 kontrollbit gir <Tall rolle="mål">{b.bitPerRad} bit</Tall>, altså {b.byttePerRad} byte.</p>
            </Steg>
            <Steg tittel="Størrelse totalt" hvorfor="Rader ganger størrelse per rad.">
              <p>2²⁰ · 4 byte = 2²² byte = <Tall rolle="verdi">4 MB</Tall>.</p>
            </Steg>
            <Steg tittel="Del b: 64 bit" hvorfor="Antall rader vokser med 2 opphøyd i antall VPN-bit, så en flat tabell blir for stor.">
              <p>64 − 12 = 52 bit VPN, altså 2⁵² rader à 4 byte = 2⁵⁴ byte, omtrent 16 PB. Det er mye mer enn hele minnet.</p>
            </Steg>
          </LosningSteg>
        </>
      }
      svar={
        <>
          <p>Sidetabellen er <strong>4 MB</strong>.</p>
          <p>Med 64 bit adresser blir en flat tabell omtrent <strong>16 PB</strong> (2⁵⁴ byte). Løsningen er hierarkiske sidetabeller, der tabellen deles i nivåer. Ulempen er at hver oversettelse må gå flere oppslag, en «page walk».</p>
        </>
      }
      kildenote={<>Del a og del b følger løsningsforslaget. Trinnene i utregningen er skrevet ut her.</>}
      merk={<p className="t4160-f11-merk">Del b er merket «sommerbonus» i oppgaven, og gir 3 poeng.</p>}
    />
  );
}

// ---- 23D oppgave 1j: størrelse på sidetabellen med 4096 byte sider ----

export function EksamenK23D1j() {
  return (
    <Eksamenskort
      kilde="23D · Sidetabell"
      oppgave={<p>Sidestørrelsen er 4096 byte i et 32 bit adresserom, og systemet er byte-adressert. Hvor stor er sidetabellen?</p>}
      gitt={["Sidestørrelse: 4096 byte", "Adresser: 32 bit, byte-adressert"]}
      kunne={["Offset og antall VPN-bit", "Antall rader i sidetabellen"]}
      finne={<p>Hvor mange rader sidetabellen har, og om svaret kan gis i rader eller byte.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Offset" hvorfor="En side på 4096 byte er 2¹² byte, så 12 bit er offset.">
            <p>2¹² = 4096, så offset er <Tall rolle="verdi">12 bit</Tall>.</p>
          </Steg>
          <Steg tittel="Antall rader" hvorfor="Resten av adressen er sidenummeret, og hver side har sin rad.">
            <p>32 − 12 = 20 bit, altså 2²⁰ = <Tall rolle="kilde">1 048 576 rader</Tall>.</p>
          </Steg>
        </LosningSteg>
      }
      svar={<p>Sidetabellen har 2²⁰ = 1 048 576 rader. Svar i byte er også godtatt, men da må du begrunne hvilke bit som er med i hver rad.</p>}
      kildenote={<>Løsningen følger sensorveiledningen: 2²⁰ linjer.</>}
      merk={<p className="t4160-f11-merk">Sensorveiledningen sier at det er mulig å svare i både rader og byte. Byte-svaret krever en utregning av radinnholdet.</p>}
    />
  );
}

// ---- D24 oppgave 5.5: virtuelt minne og TLB ----

export function EksamenD24() {
  return (
    <Eksamenskort
      kilde="D24 oppgave 5.5 · Virtuelt minne"
      oppgave={<p>Hva er virtuelt minne? Nevn en fordel med virtuelt minne, og forklar kort hvordan datamaskiner får adresseoversettelsen til å gå raskt. (5 poeng)</p>}
      kunne={["Hva virtuelt minne gjør", "Hva en TLB er"]}
      finne={<p>En forklaring av virtuelt minne, en fordel, og hvordan oversettelsen gjøres raskt.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Hva virtuelt minne er" hvorfor="Det som programmet ser, skilles fra de fysiske adressene, og det gir beskyttelse.">
            <p>Virtuelt minne frikobler adressene programmet bruker fra de fysiske adressene. Fordelen er isolasjon (protection): ulike program kan ikke lese eller skrive hverandres minne.</p>
          </Steg>
          <Steg tittel="Hurtig oversettelse" hvorfor="Oversettelsen må skje nær prosessoren, og sidetabellen ligger i minnet, så den må cachet.">
            <p>Oversettelsen gjøres nær prosessorkjernen, og de siste oversettelsene lagres i en TLB, et hurtigbuffer for oversettelser.</p>
          </Steg>
        </LosningSteg>
      }
      kildenote={<>Hovedpunktene følger løsningsforslaget: isolasjon, oversettelse nær prosessoren, og TLB. Forklaringen om at sidetabellen ligger i minnet, og at oversettelsen derfor må hurtigbufferes, er vår egen. Læreboken sier det på side 588.</>}
      svar={<p>Virtuelt minne skiller programmets adresser fra de fysiske adressene. En fordel er at programmer kan isoleres fra hverandre. Oversettelsen går raskt fordi en TLB lagrer adresseoversettelsene.</p>}
    />
  );
}

// ---- D25 oppgave 7.5: TLB ----

export function EksamenD25TLB() {
  return (
    <Eksamenskort
      kilde="D25 oppgave 7.5 · TLB"
      oppgave={<p>Hva gjør en Translation Lookaside Buffer (TLB), og hvorfor er den viktig i datamaskiner som støtter virtuelt minne? (4 poeng)</p>}
      kunne={["Hva TLB-en lagrer", "Hvorfor sidetabellen ikke bør slås opp ved hver minneaksess"]}
      finne={<p>Hva TLB-en gjør, og hvorfor den er nødvendig.</p>}
      losning={
        <LosningSteg>
          <Steg tittel="Hva TLB gjør" hvorfor="Den lagrer de siste oversettelsene fra virtuell til fysisk adresse, så de ikke må hentes fra sidetabellen igjen.">
            <p>En TLB er et lite hurtigbuffer for oversettelser. Den ligger nær prosessoren.</p>
          </Steg>
          <Steg tittel="Hvorfor den trengs" hvorfor="Sidetabellen ligger i minnet. Uten TLB må hver aksess gjøre et ekstra minneoppslag først.">
            <p>Hver minneaksess må oversettes. Hvis det tar titalls klokkesykler å lese sidetabellen hver gang, blir ytelsen dårlig.</p>
          </Steg>
        </LosningSteg>
      }
      kildenote={<>Følger løsningsforslaget, også tallet «mange titalls klokkesykler».</>}
      svar={<p>En TLB lagrer oversettelser fra virtuelle til fysiske adresser nær prosessoren. Dermed slipper vi å lese sidetabellen i minnet ved hver minneaksess, og det gjør systemet raskt.</p>}
    />
  );
}
