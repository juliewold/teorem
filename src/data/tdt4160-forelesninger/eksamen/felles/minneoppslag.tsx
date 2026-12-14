import { useState } from "react";

// Visuelle gjennomganger av adresseinndeling, hurtigbufferoppslag og adresseoversettelse (virtuelt minne).
// Figurene er laget for denne bankens undervisning. De er ikke kopier av eksamensfigurer.

const hex = (verdi: number, sifre = 8) => "0x" + verdi.toString(16).toUpperCase().padStart(sifre, "0");

export type Bitfelt = { navn: string; fra: number; til: number; farge: string };

// Bitfelt fra høyeste til laveste bit. Bredden er proporsjonal med antall bit.
export function Bitdeling({ felter, bits }: { felter: Bitfelt[]; bits: number }) {
  return (
    <div className="eks-bits" role="img" aria-label={felter.map(f => `${f.navn}: bit ${f.til} til ${f.fra}`).join(", ")}>
      <div className="eks-bits-rad">
        {felter.map(f => (
          <div key={f.navn} className="eks-bits-felt" style={{ flexGrow: f.til - f.fra + 1, background: f.farge }}>
            <span className="eks-bits-navn">{f.navn}</span>
            <span className="eks-bits-pos">bit {f.til}–{f.fra}</span>
          </div>
        ))}
      </div>
      <div className="eks-bits-skala" aria-hidden="true">
        <span>{bits - 1}</span><span>0</span>
      </div>
    </div>
  );
}

const FARGE = { tag: "#9c36b5", indeks: "#1c7ed6", offset: "#2f9e44", treff: "#2f9e44", bom: "#c92a2a" } as const;

// Hurtigbufferoppslag i ett sett med flere veier. Stegene viser adressedeling, settvalg, tagsammenligning og resultat.
export function HurtigbufferOppslag({ adresse, offsetBits, indeksBits, lagredeTagger }: {
  adresse: number; offsetBits: number; indeksBits: number; lagredeTagger: number[];
}) {
  const [aktiv, setAktiv] = useState(0);
  const tagBits = 32 - offsetBits - indeksBits;
  const tag = adresse >>> (offsetBits + indeksBits);
  const indeks = (adresse >>> offsetBits) & ((1 << indeksBits) - 1);
  const offset = adresse & ((1 << offsetBits) - 1);
  const treffVei = lagredeTagger.findIndex(t => t === tag);
  const trinn = [
    {
      tittel: "Del adressen i tre felt",
      innhold: (
        <>
          <Bitdeling bits={32} felter={[
            { navn: "tag", fra: offsetBits + indeksBits, til: 31, farge: FARGE.tag },
            { navn: "indeks", fra: offsetBits, til: offsetBits + indeksBits - 1, farge: FARGE.indeks },
            { navn: "offset", fra: 0, til: offsetBits - 1, farge: FARGE.offset },
          ]} />
          <p>Adressen er <code>{hex(adresse)}</code>. Offset er de {offsetBits} minst signifikante bitene, indeks er de neste {indeksBits}, og tag er de {tagBits} øverste.</p>
          <p>offset = {offset} · indeks = {indeks} · tag = {tag}</p>
        </>
      ),
    },
    {
      tittel: "Indeks velger et sett",
      innhold: (
        <>
          <p>Indeks = {indeks} peker ut sett nummer {indeks}. Antall sett er 2<sup>{indeksBits}</sup> = {1 << indeksBits}, og alle veiene i settet sjekkes samtidig.</p>
        </>
      ),
    },
    {
      tittel: "Sammenlign tagger i hver vei",
      innhold: (
        <>
          <ul className="eks-liste">
            {lagredeTagger.map((t, i) => (
              <li key={i}>Vei {i + 1}: lagret tag <strong>{t}</strong>, adressens tag er {tag}. {t === tag
                ? <span style={{ color: FARGE.treff }}><strong>Treff</strong></span>
                : <span style={{ color: FARGE.bom }}><strong>Bom</strong></span>}</li>
            ))}
          </ul>
        </>
      ),
    },
    {
      tittel: treffVei >= 0 ? "Treff: offset velger byten" : "Bom: hent blokken fra minnet",
      innhold: treffVei >= 0
        ? <p>Treff i vei {treffVei + 1}. Offset = {offset} velger byte nummer {offset} i blokka, og den leses uten å gå til minnet.</p>
        : <p>Ingen vei har riktig tag. Blokka hentes fra minnet og lagres i en av veiene. Offset = {offset} velger byten etterpå.</p>,
    },
  ];
  const t = trinn[aktiv];
  return (
    <div className="eks-trinn eks-minneoppslag" aria-live="polite">
      <p className="eks-trinn-tittel"><strong>Steg {aktiv + 1} av {trinn.length}: {t.tittel}</strong></p>
      <div className="eks-trinn-forklaring">{t.innhold}</div>
      <div className="eks-trinn-knapper">
        <button type="button" className="eks-knapp" onClick={() => setAktiv(a => Math.max(0, a - 1))} disabled={aktiv === 0}>Forrige</button>
        <button type="button" className="eks-knapp" onClick={() => setAktiv(a => Math.min(trinn.length - 1, a + 1))} disabled={aktiv === trinn.length - 1}>Neste</button>
      </div>
    </div>
  );
}

// Adresseoversettelse fra virtuell til fysisk adresse. Eksemplet bruker sidestørrelse 2^sideBits og er vårt eget.
export function AdresseOversettelse({ vaddr, sideBits, tlb, sidetabell }: {
  vaddr: number; sideBits: number; tlb: Record<number, number>; sidetabell: Record<number, number>;
}) {
  const [aktiv, setAktiv] = useState(0);
  const vpn = vaddr >>> sideBits;
  const sideOffset = vaddr & ((1 << sideBits) - 1);
  const tlbTreff = vpn in tlb;
  const ppn = tlbTreff ? tlb[vpn] : sidetabell[vpn];
  const fysisk = ((ppn << sideBits) | sideOffset) >>> 0;
  const trinn = [
    {
      tittel: "Del den virtuelle adressen",
      innhold: (
        <>
          <Bitdeling bits={32} felter={[
            { navn: "VPN", fra: sideBits, til: 31, farge: FARGE.tag },
            { navn: "sideoffset", fra: 0, til: sideBits - 1, farge: FARGE.offset },
          ]} />
          <p>Virtuell adresse <code>{hex(vaddr)}</code> har VPN (virtuelt sidenummer) <code>{hex(vpn, 5)}</code> og sideoffset <code>{hex(sideOffset, 4)}</code>.</p>
        </>
      ),
    },
    {
      tittel: "Sjekk TLB først",
      innhold: tlbTreff
        ? <p>Treff i TLB: VPN <code>{hex(vpn, 5)}</code> gir fysisk sidenummer <code>{hex(ppn, 5)}</code>. Sidetabellen i minnet trenger ikke leses.</p>
        : <p>Bom i TLB. VPN <code>{hex(vpn, 5)}</code> finnes ikke der, så vi må lese sidetabellen i minnet.</p>,
    },
    {
      tittel: "Les sidetabellen ved TLB-bom",
      innhold: tlbTreff
        ? <p>Dette steget hoppes over, fordi TLB-treffet allerede gir sidenummeret.</p>
        : <p>Sidetabellen indekseres med VPN, og oppføringen gir fysisk sidenummer <code>{hex(ppn, 5)}</code>. TLB lagrer oppføringen til neste gang.</p>,
    },
    {
      tittel: "Bygg den fysiske adressen",
      innhold: (
        <>
          <Bitdeling bits={32} felter={[
            { navn: "fysisk sidenummer", fra: sideBits, til: 31, farge: FARGE.indeks },
            { navn: "sideoffset", fra: 0, til: sideBits - 1, farge: FARGE.offset },
          ]} />
          <p>Fysisk adresse = fysisk sidenummer · 2<sup>{sideBits}</sup> + sideoffset = <code>{hex(fysisk)}</code>. Sideoffset er ikke endret.</p>
        </>
      ),
    },
  ];
  const t = trinn[aktiv];
  return (
    <div className="eks-trinn eks-minneoppslag" aria-live="polite">
      <p className="eks-trinn-tittel"><strong>Steg {aktiv + 1} av {trinn.length}: {t.tittel}</strong></p>
      <div className="eks-trinn-forklaring">{t.innhold}</div>
      <div className="eks-trinn-knapper">
        <button type="button" className="eks-knapp" onClick={() => setAktiv(a => Math.max(0, a - 1))} disabled={aktiv === 0}>Forrige</button>
        <button type="button" className="eks-knapp" onClick={() => setAktiv(a => Math.min(trinn.length - 1, a + 1))} disabled={aktiv === trinn.length - 1}>Neste</button>
      </div>
    </div>
  );
}
