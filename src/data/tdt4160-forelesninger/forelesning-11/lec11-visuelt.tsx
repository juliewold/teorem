import { rolleStil, type Rolle } from "../shared/farger";
import { delAdresse, beregnOppsett, oversett, type Oppsett, type Sidetabell, type Oppslagsskritt } from "./lec11-logikk";
import { ADRESSE_ROLLE, MINNE_ROLLE } from "./lec11-farger";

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

// Oppslagskjeden: ett felt per nivå, fargelagt etter utfallet. Tiden vises under hvert felt.
export function FigurOppslagskjede({ skritt, totalt }: { skritt: Oppslagsskritt[]; totalt: number }) {
  const rolle = (navn: string): Rolle => {
    if (navn === "TLB") return MINNE_ROLLE.tlbTreff;
    if (navn === "Sidetabell") return MINNE_ROLLE.gyldig;
    if (navn === "Disk" || navn === "Oppdatering") return MINNE_ROLLE.sidefeil;
    if (navn === "Hurtigbuffer") return ADRESSE_ROLLE.ppn;
    return MINNE_ROLLE.minne;
  };
  return (
    <figure className="t4160-f11-figur t4160-f11-kjede" aria-label="Oppslag gjennom TLB, sidetabell, hurtigbuffer og minne">
      <ol className="t4160-f11-kjede-liste">
        <li className="t4160-f11-kjede-felt" style={{ background: "var(--surface)", borderColor: "var(--line)", color: "var(--fg)" }}>
          <span>Prosessor</span><small>0</small>
        </li>
        {skritt.map((s, i) => {
          const st = stil(rolle(s.navn));
          return (
            <li key={i} className="t4160-f11-kjede-felt" style={{ background: st.bg, color: st.tekst, borderColor: st.c }}>
              <span>{s.navn}</span><small>{s.tid} klokkesykler</small>
            </li>
          );
        })}
      </ol>
      <p className="t4160-f11-kjede-sum">Totalt: <strong>{totalt.toLocaleString("nb-NO")}</strong> klokkesykler</p>
    </figure>
  );
}
