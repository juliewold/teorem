import { INAKTIV_STIL, rolleStil, type Rolle } from "../shared/farger";
import {
  EKSEMPEL, TIDER_OPPSLAG, beregnOppsett, cacheDeling, delAdresse, eksempelOppslag, oversett,
  type Hurtigbuffer, type Oppsett, type Sidetabell, type Utfall,
} from "./lec11-logikk";
import { ADRESSE_ROLLE, MINNE_ROLLE } from "./lec11-farger";
import { type ReactNode } from "react";

// Figurene i forelesning 11. Alle farger kommer fra rolleStil, og tekst og piler er plassert i SVG-en eller i rutenett, så de ikke overlapper.

const stil = (r: Rolle) => rolleStil(r);
const bitStreng = (n: number, bredde: number) => n.toString(2).padStart(bredde, "0");
const hex = (n: number, bredde: number) => `0x${n.toString(16).toUpperCase().padStart(Math.ceil(bredde / 4), "0")}`;

// Adressen som bit, med VPN og offset i faste farger. Under bitene står hvilken del som er hva, og hvilke tall den gir.
export function FigurAdresseDeling({ o, adresse }: { o: Oppsett; adresse: number }) {
  const b = beregnOppsett(o);
  if (!b.gyldig) return null;
  const { vpn, offset } = delAdresse(o, adresse);
  const tegn = bitStreng(adresse, o.adressebit);
  const vpnTegn = bitStreng(vpn, b.vpnBit);
  const offsetTegn = bitStreng(offset, b.offsetBit);
  const deler = [
    { navn: "VPN", bits: b.vpnBit, verdi: vpn, rolle: ADRESSE_ROLLE.vpn, tegn: vpnTegn },
    { navn: "Offset", bits: b.offsetBit, verdi: offset, rolle: ADRESSE_ROLLE.offset, tegn: offsetTegn },
  ];
  return (
    <figure className="t4160-f11-figur" aria-label={`Adresse ${tegn}, VPN ${vpnTegn}, offset ${offsetTegn}`}>
      <div className="t4160-f11-bitrad" role="img" aria-label={`${o.adressebit} bit: ${tegn}`}>
        {tegn.split("").map((c, i) => {
          const r = i < b.vpnBit ? ADRESSE_ROLLE.vpn : ADRESSE_ROLLE.offset;
          const s = stil(r);
          return (
            <span key={i} className="t4160-f11-bit" style={{ background: s.bg, color: s.tekst, borderColor: s.c }}>{c}</span>
          );
        })}
      </div>
      <div className="t4160-f11-delrad">
        {deler.map(d => {
          const s = stil(d.rolle);
          return (
            <span key={d.navn} className="t4160-f11-del" style={{ background: s.bg, color: s.tekst, borderColor: s.c }}>
              {d.navn} ({d.bits} bit): {d.tegn} = {d.verdi}
            </span>
          );
        })}
      </div>
      <p className="t4160-f11-hex">Adressen er {hex(adresse, o.adressebit)} i heksadesimal, og {adresse} i desimal.</p>
    </figure>
  );
}

// Virtuelle sider til fysiske rammer. Sider som ikke er i minnet, står på disk. Pilene viser hvilken ramme som brukes.
export function FigurVirtuellFysisk({ antallVirtuelle, rammer, kart, etikett = true }: {
  antallVirtuelle: number;
  rammer: number;
  kart: Record<number, number>;
  etikett?: boolean;
}) {
  const rad = 34;
  const topp = 18;
  const hoyde = topp + Math.max(antallVirtuelle, rammer) * rad + 12;
  const xV = 90;
  const xF = 330;
  const boks = 86;
  const sV = (v: number) => topp + v * rad;
  const sF = (f: number) => topp + f * rad;
  const vs = { bg: stil(ADRESSE_ROLLE.vpn).bg, c: stil(ADRESSE_ROLLE.vpn).c, t: stil(ADRESSE_ROLLE.vpn).tekst };
  const fs = { bg: stil(ADRESSE_ROLLE.ppn).bg, c: stil(ADRESSE_ROLLE.ppn).c, t: stil(ADRESSE_ROLLE.ppn).tekst };
  return (
    <figure className="t4160-f11-figur t4160-f11-svgboks">
      <svg viewBox={`0 0 460 ${hoyde}`} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f11-svg"
        aria-label={`Virtuelle sider til fysiske rammer. ${Object.keys(kart).length} av ${antallVirtuelle} sider er i minnet.`}>
        {etikett && (
          <>
            <text x={xV + boks / 2} y={12} textAnchor="middle" className="t4160-f11-svgtekst" style={{ fill: "var(--muted)", fontSize: 12 }}>Virtuelle sider</text>
            <text x={xF + boks / 2} y={12} textAnchor="middle" className="t4160-f11-svgtekst" style={{ fill: "var(--muted)", fontSize: 12 }}>Fysiske rammer</text>
          </>
        )}
        {Array.from({ length: antallVirtuelle }, (_, v) => {
          const i = kart[v];
          const iMinne = i !== undefined;
          return (
            <g key={`v${v}`}>
              <rect x={xV} y={sV(v)} width={boks} height={rad - 6} rx={4}
                style={iMinne ? { fill: vs.bg, stroke: vs.c } : { fill: "var(--surface)", stroke: "var(--line)", strokeDasharray: "4 3" }} />
              <text x={xV + boks / 2} y={sV(v) + (rad - 6) / 2 + 4} textAnchor="middle"
                style={{ fill: iMinne ? vs.t : "var(--muted)", fontSize: 13 }}>
                {`Side ${v}${iMinne ? "" : " (disk)"}`}
              </text>
            </g>
          );
        })}
        {Array.from({ length: rammer }, (_, f) => {
          const brukt = Object.values(kart).includes(f);
          return (
            <g key={`f${f}`}>
              <rect x={xF} y={sF(f)} width={boks} height={rad - 6} rx={4}
                style={brukt ? { fill: fs.bg, stroke: fs.c } : { fill: "var(--surface)", stroke: "var(--line)" }} />
              <text x={xF + boks / 2} y={sF(f) + (rad - 6) / 2 + 4} textAnchor="middle"
                style={{ fill: brukt ? fs.t : "var(--muted)", fontSize: 13 }}>
                {`Ramme ${f}`}
              </text>
            </g>
          );
        })}
        {Object.entries(kart).map(([v, f]) => {
          const x1 = xV + boks;
          const y1 = sV(Number(v)) + (rad - 6) / 2;
          const x2 = xF;
          const y2 = sF(f) + (rad - 6) / 2;
          return <line key={`l${v}`} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: stil(ADRESSE_ROLLE.ppn).c, strokeWidth: 2 }} />;
        })}
      </svg>
    </figure>
  );
}

// Oversettelsen i tre trinn: VPN finner raden, rammen erstatter VPN, og offset blir stående.
export function FigurOversettelse({ o, adresse, tabell }: { o: Oppsett; adresse: number; tabell: Sidetabell }) {
  const b = beregnOppsett(o);
  if (!b.gyldig) return null;
  const r = oversett(o, tabell, adresse);
  const vpnTegn = bitStreng(r.vpn, b.vpnBit);
  const offsetTegn = bitStreng(r.offset, b.offsetBit);
  const ppnTegn = r.ramme === null ? null : bitStreng(r.ramme, b.ppnBit);
  const fysisk = r.fysisk === null ? null : bitStreng(r.fysisk, b.ppnBit + b.offsetBit);
  const brikke = (rolle: Rolle, tekst: string, tittel?: string) => {
    const s = stil(rolle);
    return <span className="t4160-f11-brikke" style={{ background: s.bg, color: s.tekst, borderColor: s.c }} title={tittel}>{tekst}</span>;
  };
  return (
    <figure className="t4160-f11-figur t4160-f11-oversettelse" aria-label="Oversettelse av virtuell adresse til fysisk adresse">
      <div className="t4160-f11-trinn">
        <span className="t4160-f11-trinn-tittel">1 · Virtuell adresse</span>
        <div>{brikke(ADRESSE_ROLLE.vpn, `VPN ${vpnTegn} (${r.vpn})`)} {brikke(ADRESSE_ROLLE.offset, `offset ${offsetTegn} (${r.offset})`)}</div>
      </div>
      <div className="t4160-f11-pil" aria-hidden="true">VPN velger raden i sidetabellen</div>
      <div className="t4160-f11-trinn">
        <span className="t4160-f11-trinn-tittel">2 · Sidetabell, rad {r.vpn}</span>
        <div>
          {r.sidefeil
            ? <span className="t4160-f11-brikke" style={{ background: stil(MINNE_ROLLE.sidefeil).bg, color: stil(MINNE_ROLLE.sidefeil).tekst, borderColor: stil(MINNE_ROLLE.sidefeil).c }}>Gyldig = 0: sidefeil</span>
            : <>{brikke(MINNE_ROLLE.gyldig, "gyldig = 1")} {brikke(ADRESSE_ROLLE.ppn, `ramme ${ppnTegn} (${r.ramme})`)}</>}
        </div>
      </div>
      <div className="t4160-f11-pil" aria-hidden="true">Rammen erstatter VPN. Offset blir stående.</div>
      <div className="t4160-f11-trinn">
        <span className="t4160-f11-trinn-tittel">3 · Fysisk adresse</span>
        <div>
          {r.sidefeil
            ? <span className="t4160-f11-brikke">Ingen fysisk adresse ennå</span>
            : <>{brikke(ADRESSE_ROLLE.ppn, `ramme ${ppnTegn}`)} {brikke(ADRESSE_ROLLE.offset, `offset ${offsetTegn}`)} = {fysisk} ({r.fysisk})</>}
        </div>
      </div>
    </figure>
  );
}

// Et bitfelt i en adresse, med bitene og navnet på feltet under. Fargen følger rollen.
function Felt({ rolle, tegn, navn }: { rolle: Rolle; tegn: string; navn: string }) {
  const s = stil(rolle);
  return (
    <span className="t4160-f11-felt" style={{ background: s.bg, color: s.tekst, borderColor: s.c }}>
      <span className="t4160-f11-felt-bits">{tegn}</span>
      <small className="t4160-f11-felt-navn">{navn}</small>
    </span>
  );
}

const kr = (n: number) => n.toLocaleString("nb-NO");
const tidTekst = (n: number) => (n === 1 ? "1 klokkesyklus" : `${kr(n)} klokkesykler`);

// Den virtuelle og den fysiske adressen i to rader. Indeks og blokk står på samme plass i begge, så de kan leses før oversettelsen.
export function FigurCacheDeling({ o, c, adresse, ppn }: { o: Oppsett; c: Hurtigbuffer; adresse: number; ppn: number }) {
  const b = beregnOppsett(o);
  const d = cacheDeling(o, c, adresse, ppn);
  if (!b.gyldig || !d.innenforSide || d.fysisk === null) return null;
  const { vpn, offset } = delAdresse(o, adresse);
  const restBit = b.offsetBit - d.indeksBit - d.blokkBit;
  const rest = Math.floor(offset / 2 ** (d.indeksBit + d.blokkBit));
  const indeks = { rolle: ADRESSE_ROLLE.indeks, tegn: bitStreng(d.indeks, d.indeksBit), navn: `indeks · ${d.indeksBit} bit` };
  const blokk = { rolle: ADRESSE_ROLLE.offset, tegn: bitStreng(d.blokk, d.blokkBit), navn: `blokk · ${d.blokkBit} bit` };
  const resten = { rolle: ADRESSE_ROLLE.offset, tegn: bitStreng(rest, restBit), navn: `offset · ${restBit} bit` };
  return (
    <figure className="t4160-f11-figur" aria-label={`Virtuell adresse ${bitStreng(adresse, o.adressebit)}, fysisk adresse ${bitStreng(d.fysisk, b.ppnBit + b.offsetBit)}. Indeks og blokk er like i begge.`}>
      <div className="t4160-f11-rad">
        <span className="t4160-f11-radtittel">Virtuell</span>
        <div className="t4160-f11-felt-rad">
          <Felt rolle={ADRESSE_ROLLE.vpn} tegn={bitStreng(vpn, b.vpnBit)} navn={`VPN · ${b.vpnBit} bit`} />
          <Felt {...indeks} />
          <Felt {...blokk} />
          {restBit > 0 && <Felt {...resten} />}
        </div>
      </div>
      <div className="t4160-f11-rad">
        <span className="t4160-f11-radtittel">Fysisk</span>
        <div className="t4160-f11-felt-rad">
          <Felt rolle={ADRESSE_ROLLE.ppn} tegn={bitStreng(ppn, b.ppnBit)} navn={`PPN · ${b.ppnBit} bit`} />
          <Felt {...indeks} />
          <Felt {...blokk} />
          {restBit > 0 && <Felt {...resten} />}
        </div>
      </div>
      <p className="t4160-f11-merk">Se på indeksen og blokken i de to radene. De er like. Taggen er PPN, og den sjekkes mot taggen i linja.</p>
    </figure>
  );
}

// Oppslaget steg for steg for adressen 0x2971. Hvert steg viser bitene som brukes, og hva som skjer. Tidene er de samme som i simuleringen.
export function FigurMinnehierarki({ utfall }: { utfall: Utfall }) {
  const e = eksempelOppslag(utfall);
  const b = beregnOppsett(EKSEMPEL.oppsett);
  const cd = cacheDeling(EKSEMPEL.oppsett, EKSEMPEL.cache, e.adresse, e.ramme);
  const tid = (navn: string) => e.skritt.find(s => s.navn === navn)?.tid ?? 0;
  const vpnTegn = bitStreng(e.vpn, b.vpnBit);
  const ppnTegn = bitStreng(e.ramme, b.ppnBit);
  const offsetTegn = bitStreng(e.offset, b.offsetBit);
  const indeksTegn = bitStreng(cd.indeks, cd.indeksBit);
  const blokkTegn = bitStreng(cd.blokk, cd.blokkBit);
  const sidefeil = utfall === "sidefeil";
  const bom = utfall !== "treff";
  const steg: { tittel: string; tid?: number; felt: ReactNode; tekst: ReactNode }[] = [
    {
      tittel: "Prosessoren sender en virtuell adresse",
      felt: <><Felt rolle={ADRESSE_ROLLE.vpn} tegn={vpnTegn} navn={`VPN · ${b.vpnBit} bit`} /><Felt rolle={ADRESSE_ROLLE.offset} tegn={offsetTegn} navn={`offset · ${b.offsetBit} bit`} /></>,
      tekst: <>Adressen er {hex(e.adresse, EKSEMPEL.oppsett.adressebit)} = {kr(e.adresse)}. VPN og offset deles som i figuren over.</>,
    },
    {
      tittel: "TLB: VPN slås opp",
      tid: tid("TLB"),
      felt: <><Felt rolle={ADRESSE_ROLLE.vpn} tegn={vpnTegn} navn="VPN" /></>,
      tekst: utfall === "treff"
        ? <><span className="t4160-f11-chip" style={{ ...stil(MINNE_ROLLE.tlbTreff), border: `1px solid ${stil(MINNE_ROLLE.tlbTreff).c}` }}>Treff</span> PPN er {ppnTegn} ({e.ramme}). Oversettelsen er klar.</>
        : <><span className="t4160-f11-chip" style={{ ...stil(MINNE_ROLLE.tlbBom), border: `1px solid ${stil(MINNE_ROLLE.tlbBom).c}` }}>Bom</span> Oversettelsen må hentes fra sidetabellen.</>,
    },
    ...(bom ? [{
      tittel: "Sidetabellen: rad " + e.vpn + " leses",
      tid: tid("Sidetabell"),
      felt: <Felt rolle={ADRESSE_ROLLE.vpn} tegn={vpnTegn} navn={`rad ${e.vpn}`} />,
      tekst: sidefeil
        ? <><span className="t4160-f11-chip" style={{ ...stil(MINNE_ROLLE.sidefeil), border: `1px solid ${stil(MINNE_ROLLE.sidefeil).c}` }}>gyldig = 0</span> Det er en sidefeil.</>
        : <><span className="t4160-f11-chip" style={{ ...stil(MINNE_ROLLE.gyldig), border: `1px solid ${stil(MINNE_ROLLE.gyldig).c}` }}>gyldig = 1</span> PPN er {ppnTegn} ({e.ramme}). TLB-en lagrer oversettelsen.</>,
    }] : []),
    ...(sidefeil ? [{
      tittel: "Operativsystemet henter siden fra disk",
      tid: tid("Disk"),
      felt: <span className="t4160-f11-chip" style={{ ...stil(MINNE_ROLLE.disk), border: `1px solid ${stil(MINNE_ROLLE.disk).c}` }}>Disk</span>,
      tekst: <>Siden legges i ramme {e.ramme}. Sidetabellen og TLB-en oppdateres, og instruksjonen kjøres på nytt.</>,
    }] : []),
    {
      tittel: "Fysisk adresse",
      felt: <><Felt rolle={ADRESSE_ROLLE.ppn} tegn={ppnTegn} navn={`PPN · ${b.ppnBit} bit`} /><Felt rolle={ADRESSE_ROLLE.offset} tegn={offsetTegn} navn="offset" /></>,
      tekst: <>PPN erstatter VPN, og offset står uendret: {bitStreng(e.fysisk, b.ppnBit + b.offsetBit)} = {kr(e.fysisk)}.</>,
    },
    {
      tittel: "Hurtigbuffer: linje og blokk",
      tid: tid("Hurtigbuffer"),
      felt: <><Felt rolle={ADRESSE_ROLLE.indeks} tegn={indeksTegn} navn={`indeks · ${cd.indeksBit} bit`} /><Felt rolle={ADRESSE_ROLLE.offset} tegn={blokkTegn} navn={`blokk · ${cd.blokkBit} bit`} /></>,
      tekst: utfall === "treff"
        ? <><span className="t4160-f11-chip" style={{ ...stil(MINNE_ROLLE.cacheTreff), border: `1px solid ${stil(MINNE_ROLLE.cacheTreff).c}` }}>Treff</span> Linje {e.indeks} har tag {ppnTegn}. Byte {e.blokk} i blokka er {e.data}.</>
        : <><span className="t4160-f11-chip" style={{ ...stil(MINNE_ROLLE.cacheBom), border: `1px solid ${stil(MINNE_ROLLE.cacheBom).c}` }}>Bom</span> Linje {e.indeks} har en annen tag. Taggen må være {ppnTegn}.</>,
    },
    ...(bom ? [{
      tittel: "Hovedminne: blokka hentes inn",
      tid: tid("Hovedminne"),
      felt: <Felt rolle={MINNE_ROLLE.minne} tegn={`${kr(e.blokkStart)}–${kr(e.blokkStart + EKSEMPEL.cache.blokkBytes - 1)}`} navn="byte i minnet" />,
      tekst: <>Blokka legges i linje {e.indeks}, med tag {ppnTegn}. {sidefeil ? "Den nye siden er ikke i hurtigbufferen, så blokka må hentes fra minnet." : null} Byte {e.blokk} er {e.data}.</>,
    }] : []),
  ];
  return (
    <figure className="t4160-f11-figur t4160-f11-flyt" aria-label={`Oppslag av adressen ${hex(e.adresse, EKSEMPEL.oppsett.adressebit)} steg for steg`}>
      <ol className="t4160-f11-flyt-liste">
        {steg.map((s, i) => (
          <li key={i} className="t4160-f11-flyt-steg">
            <span className="t4160-f11-flyt-nr">{i + 1}</span>
            <div className="t4160-f11-flyt-innhold">
              <div className="t4160-f11-flyt-hode">
                <span className="t4160-f11-flyt-tittel">{s.tittel}</span>
                {s.tid !== undefined && <small className="t4160-f11-flyt-tid">{tidTekst(s.tid)}</small>}
              </div>
              <div className="t4160-f11-felt-rad">{s.felt}</div>
              <p className="t4160-f11-flyt-tekst">{s.tekst}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="t4160-f11-flyt-sum">Totalt: <strong>{kr(e.totalt)}</strong> klokkesykler.</p>
    </figure>
  );
}

// De tre typene bom, med det som mangler, det som hentes, hvem som gjør det, og tiden.
const TYPER_BOM = [
  { navn: "TLB-bom", rolle: MINNE_ROLLE.tlbBom, mangler: "Oversettelsen finnes ikke i TLB-en, men siden er i minnet.", hentes: "Raden hentes fra sidetabellen i minnet.", hvem: "Maskinvaren", tid: TIDER_OPPSLAG.tabellTid },
  { navn: "Cache-bom", rolle: MINNE_ROLLE.cacheBom, mangler: "Adressen er oversatt, men blokka finnes ikke i hurtigbufferen.", hentes: "Blokka hentes fra hovedminnet.", hvem: "Maskinvaren", tid: TIDER_OPPSLAG.minneTid },
  { navn: "Sidefeil", rolle: MINNE_ROLLE.sidefeil, mangler: "Siden er ikke i fysisk minne (gyldig = 0). Blokka er heller ikke i hurtigbufferen.", hentes: "Siden hentes fra disk. Sidetabellen og TLB-en oppdateres, og instruksjonen kjøres på nytt.", hvem: "Operativsystemet", tid: TIDER_OPPSLAG.diskTid },
];

export function FigurTreTyperBom() {
  return (
    <figure className="t4160-f11-figur" aria-label="Tre typer bom: TLB-bom, cache-bom og sidefeil">
      <div className="t4160-f11-bom-rad">
        {TYPER_BOM.map(t => {
          const s = stil(t.rolle);
          return (
            <div key={t.navn} className="t4160-f11-bom-kort">
              <span className="t4160-f11-bom-navn" style={{ background: s.bg, color: s.tekst, border: `1px solid ${s.c}` }}>{t.navn}</span>
              <p><strong>Mangler:</strong> {t.mangler}</p>
              <p><strong>Hentes:</strong> {t.hentes}</p>
              <p><strong>Hvem:</strong> {t.hvem}. <strong>Tid:</strong> {tidTekst(t.tid)}.</p>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

// Kombinasjonene av TLB, sidetabell og hurtigbuffer, med minst én bom. Lærebokens figur 5.32.
const KOMBINASJONER = [
  { tlb: "treff", side: "ikke lest", cache: "bom", mulig: true, tekst: "Sidetabellen leses ikke når TLB-en treffer. Dette er mulig, men blir aldri oppdaget." },
  { tlb: "bom", side: "treff", cache: "treff", mulig: true, tekst: "Oversettelsen hentes fra sidetabellen, og blokka er allerede i hurtigbufferen." },
  { tlb: "bom", side: "treff", cache: "bom", mulig: true, tekst: "Oversettelsen hentes fra sidetabellen, og blokka hentes fra hovedminnet." },
  { tlb: "bom", side: "bom", cache: "bom", mulig: true, tekst: "Sidefeil. Etter oppdateringen må blokka hentes fra hovedminnet." },
  { tlb: "treff", side: "bom", cache: "bom", mulig: false, tekst: "TLB-en har bare oversettelser for sider som er i minnet." },
  { tlb: "treff", side: "bom", cache: "treff", mulig: false, tekst: "Siden må være i minnet før blokka kan ligge i hurtigbufferen." },
  { tlb: "bom", side: "bom", cache: "treff", mulig: false, tekst: "Blokka kan ikke ligge i hurtigbufferen når siden ikke er i minnet." },
];

export function FigurKombinasjoner() {
  return (
    <figure className="t4160-f11-figur" aria-label="Kombinasjoner av TLB, sidetabell og hurtigbuffer, med minst én bom">
      <div className="t4160-f11-kombi">
        {KOMBINASJONER.map((k, i) => (
          <div key={i} className="t4160-f11-kombi-kort">
            <div className="t4160-f11-chips">
              <span className="t4160-f11-chip">TLB: {k.tlb}</span>
              <span className="t4160-f11-chip">Sidetabell: {k.side}</span>
              <span className="t4160-f11-chip">Cache: {k.cache}</span>
            </div>
            <span className="t4160-f11-verdikt" style={k.mulig ? { background: stil(MINNE_ROLLE.tlbTreff).bg, color: stil(MINNE_ROLLE.tlbTreff).tekst, borderColor: stil(MINNE_ROLLE.tlbTreff).c } : INAKTIV_STIL}>
              {k.mulig ? "Mulig" : "Umulig"}
            </span>
            <p>{k.tekst}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}
