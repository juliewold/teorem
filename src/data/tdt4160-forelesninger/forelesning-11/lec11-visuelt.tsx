import { type CSSProperties, type ReactNode } from "react";
import { INAKTIV_STIL, rolleStil, type Rolle } from "../shared/farger";
import {
  TIDER_OPPSLAG, beregnOppsett, cacheDeling, delAdresse,
  type Hurtigbuffer, type MinneSteg, type Oppsett, type Utfall,
} from "./lec11-logikk";
import { ADRESSE_ROLLE, DISK_FARGE, UTFALL_FARGE, type UtfallStil } from "./lec11-farger";
import { lagTrinn, type NodeNavn } from "./lec11-oppslag";

// Figurene i forelesning 11. Farger kommer fra lec11-farger.ts, og tall fra lec11-logikk.ts. Teksten under figurene er kort.

const stil = (r: Rolle) => rolleStil(r);
const kr = (n: number) => n.toLocaleString("nb-NO");
const bitStreng = (n: number, bredde: number) => (bredde <= 0 ? "" : n.toString(2).padStart(bredde, "0"));
const hex = (n: number, bredde: number) => `0x${n.toString(16).toUpperCase().padStart(Math.ceil(bredde / 4), "0")}`;
const tidTekst = (n: number) => (n === 1 ? "1 klokkesyklus" : `${kr(n)} klokkesykler`);

// ---- Bitfelt: store celler med bitnummer under, og et fargekodet felt med navn og verdi under ----

const CH = 34; // høyde på en bitcelle
type FeltDef = { navn: string; bits: number; verdi: number; stil: { bg: string; c: string; tekst: string } };

// Feltene står fra venstre mot høyre, med de høyeste bitene først. Kolonnene har samme bredde, så offset står rett under hverandre.
function BitRad({ y, x0, cw, felter, bits }: { y: number; x0: number; cw: number; felter: FeltDef[]; bits: number }) {
  const starter = felter.map((_, i) => felter.slice(0, i).reduce((s, f) => s + f.bits, 0));
  return (
    <g>
      {felter.map((f, fi) => {
        const før = starter[fi];
        const start = x0 + før * cw;
        const w = f.bits * cw;
        const tegn = bitStreng(f.verdi, f.bits);
        const liten = w < 110;
        const elem = (
          <g key={fi}>
            {tegn.split("").map((c, k) => {
              const cx = start + k * cw;
              const posisjon = bits - 1 - (før + k);
              return (
                <g key={k}>
                  <rect x={cx + 1} y={y} width={cw - 2} height={CH} rx={4} strokeWidth={1.5} style={{ fill: f.stil.bg, stroke: f.stil.c }} />
                  <text x={cx + cw / 2} y={y + CH / 2 + 5} textAnchor="middle"
                    style={{ fill: f.stil.tekst, fontSize: cw < 24 ? 12 : 16, fontWeight: 700, fontFamily: "ui-monospace, monospace" }}>{c}</text>
                  <text x={cx + cw / 2} y={y + CH + 13} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>{posisjon}</text>
                </g>
              );
            })}
            <rect x={start + 3} y={y + CH + 22} width={w - 6} height={40} rx={6} strokeWidth={1} style={{ fill: f.stil.bg, stroke: f.stil.c }} />
            <text x={start + w / 2} y={y + CH + 38} textAnchor="middle" style={{ fill: f.stil.tekst, fontSize: liten ? 11 : 12, fontWeight: 700 }}>
              {`${f.navn} · ${f.bits} bit`}
            </text>
            <text x={start + w / 2} y={y + CH + 54} textAnchor="middle" style={{ fill: f.stil.tekst, fontSize: liten ? 11 : 12, fontFamily: "ui-monospace, monospace" }}>
              {`${tegn} = ${f.verdi}`}
            </text>
          </g>
        );
        return elem;
      })}
    </g>
  );
}

const vpnStil = stil(ADRESSE_ROLLE.vpn);
const ppnStil = stil(ADRESSE_ROLLE.ppn);
const offsetStil = stil(ADRESSE_ROLLE.offset);

// Bredden på en bitcelle, slik at alle bitene får plass innenfor 720 enheter i viewBox.
const cellebredde = (n: number) => Math.min(36, (720 - 130) / n);

// Den virtuelle adressen alene: VPN og offset i faste farger.
export function FigurAdresseDeling({ o, adresse }: { o: Oppsett; adresse: number }) {
  const b = beregnOppsett(o);
  if (!b.gyldig) return null;
  const { vpn, offset } = delAdresse(o, adresse);
  const n = o.adressebit;
  const cw = cellebredde(n);
  const felter: FeltDef[] = [
    { navn: "VPN", bits: b.vpnBit, verdi: vpn, stil: vpnStil },
    { navn: "Offset", bits: b.offsetBit, verdi: offset, stil: offsetStil },
  ].filter(f => f.bits > 0);
  const H = 34 + CH + 62 + 22;
  return (
    <figure className="t4160-f11-figur" aria-label={`Virtuell adresse ${hex(adresse, n)}: VPN ${vpn}, offset ${offset}`}>
      <svg viewBox={`0 0 720 ${H}`} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f11-svg">
        <text x={20} y={34 + CH / 2 + 5} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 700 }}>Virtuell</text>
        <BitRad y={34} x0={110} cw={cw} felter={felter} bits={n} />
      </svg>
      <p className="t4160-f11-hex">Adressen er {hex(adresse, n)} i heksadesimal, og {kr(adresse)} i desimal.</p>
    </figure>
  );
}

// Virtuell og fysisk adresse under hverandre. Offset står rett under hverandre, og pilene viser at VPN blir til PPN.
export function FigurVaPa({ o, adresse, ramme }: { o: Oppsett; adresse: number; ramme: number | null }) {
  const b = beregnOppsett(o);
  if (!b.gyldig) return null;
  const { vpn, offset } = delAdresse(o, adresse);
  const n = o.adressebit;
  const cw = cellebredde(n);
  const x0 = 110;
  const va: FeltDef[] = [
    { navn: "VPN", bits: b.vpnBit, verdi: vpn, stil: vpnStil },
    { navn: "Offset", bits: b.offsetBit, verdi: offset, stil: offsetStil },
  ].filter(f => f.bits > 0);
  const PA_Y = 200;
  const fysisk = ramme === null ? null : ramme * o.sidestorrelse + offset;
  const pa: FeltDef[] = ramme === null ? [] : [
    { navn: "PPN", bits: b.ppnBit, verdi: ramme, stil: ppnStil },
    { navn: "Offset", bits: b.offsetBit, verdi: offset, stil: offsetStil },
  ].filter(f => f.bits > 0);
  const paBits = b.ppnBit + b.offsetBit;
  // Den fysiske adressen er høyrejustert, så offset-kolonnene står rett under den virtuelle.
  const paX0 = x0 + Math.max(0, n - paBits) * cw;
  const vpnSenter = x0 + (b.vpnBit * cw) / 2;
  const ppnSenter = paX0 + (b.ppnBit * cw) / 2;
  const offsetSenter = x0 + b.vpnBit * cw + (b.offsetBit * cw) / 2;
  const VA_SLUTT = 34 + CH + 62;
  const H = PA_Y + CH + 62 + 14;
  return (
    <figure className="t4160-f11-figur" aria-label={`Virtuell adresse ${hex(adresse, n)} og fysisk adresse ${fysisk === null ? "ikke tildelt" : hex(fysisk, paBits)}`}>
      <svg viewBox={`0 0 720 ${H}`} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f11-svg">
        <defs>
          <marker id="f11-va-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: ppnStil.c }} />
          </marker>
        </defs>
        <text x={20} y={34 + CH / 2 + 5} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 700 }}>Virtuell</text>
        <BitRad y={34} x0={x0} cw={cw} felter={va} bits={n} />
        <text x={20} y={PA_Y + CH / 2 + 5} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 700 }}>Fysisk</text>
        {ramme === null || fysisk === null ? (
          <text x={x0 + 10} y={PA_Y + CH / 2 + 5} style={{ fill: UTFALL_FARGE.sidefeil.tekst, fontSize: 13, fontWeight: 700 }}>
            Ingen fysisk adresse. Siden er ikke i minnet.
          </text>
        ) : (
          <>
            <BitRad y={PA_Y} x0={paX0} cw={cw} felter={pa} bits={paBits} />
            <path d={`M${vpnSenter},${VA_SLUTT} L${ppnSenter},${PA_Y - 6}`} strokeWidth={2.5} fill="none"
              style={{ stroke: ppnStil.c }} markerEnd="url(#f11-va-pil)" />
            <path d={`M${offsetSenter},${VA_SLUTT} L${offsetSenter},${PA_Y - 6}`} strokeWidth={2} strokeDasharray="5 4" fill="none"
              style={{ stroke: offsetStil.c }} markerEnd="url(#f11-va-pil)" />
          </>
        )}
      </svg>
      {ramme !== null && fysisk !== null && (
        <p className="t4160-f11-merk">
          Sidetabellen bytter VPN {vpn} med ramme {ramme}. Offset {offset} står uendret. Fysisk adresse: {kr(fysisk)} = {hex(fysisk, paBits)}.
        </p>
      )}
    </figure>
  );
}

// Virtuelle sider til fysiske rammer. Sider som ikke er i minnet, står på disk. Linjene viser hvilken ramme som brukes.
export function FigurVirtuellFysisk({ antallVirtuelle, rammer, kart }: {
  antallVirtuelle: number;
  rammer: number;
  kart: Record<number, number>;
}) {
  const rad = 34;
  const topp = 18;
  const hoyde = topp + Math.max(antallVirtuelle, rammer) * rad + 12;
  const xV = 90;
  const xF = 330;
  const boks = 86;
  const sV = (v: number) => topp + v * rad;
  const sF = (f: number) => topp + f * rad;
  const vs = stil(ADRESSE_ROLLE.vpn);
  const fs = stil(ADRESSE_ROLLE.ppn);
  return (
    <figure className="t4160-f11-figur t4160-f11-svgboks">
      <svg viewBox={`0 0 460 ${hoyde}`} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f11-svg t4160-f11-svg-smal"
        aria-label={`Virtuelle sider til fysiske rammer. ${Object.keys(kart).length} av ${antallVirtuelle} sider er i minnet.`}>
        <text x={xV + boks / 2} y={12} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>Virtuelle sider</text>
        <text x={xF + boks / 2} y={12} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>Fysiske rammer</text>
        {Array.from({ length: antallVirtuelle }, (_, v) => {
          const i = kart[v];
          const iMinne = i !== undefined;
          return (
            <g key={`v${v}`}>
              <rect x={xV} y={sV(v)} width={boks} height={rad - 6} rx={4}
                style={iMinne ? { fill: vs.bg, stroke: vs.c } : { fill: "var(--surface)", stroke: "var(--line)", strokeDasharray: "4 3" }} />
              <text x={xV + boks / 2} y={sV(v) + (rad - 6) / 2 + 4} textAnchor="middle"
                style={{ fill: iMinne ? vs.tekst : "var(--muted)", fontSize: 13 }}>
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
                style={{ fill: brukt ? fs.tekst : "var(--muted)", fontSize: 13 }}>
                {`Ramme ${f}`}
              </text>
            </g>
          );
        })}
        {Object.entries(kart).map(([v, f]) => (
          <line key={`l${v}`} x1={xV + boks} y1={sV(Number(v)) + (rad - 6) / 2} x2={xF} y2={sF(f) + (rad - 6) / 2}
            style={{ stroke: fs.c, strokeWidth: 2 }} />
        ))}
      </svg>
    </figure>
  );
}

// ---- Systemet: CPU, TLB, sidetabell, hurtigbuffer, hovedminne og disk, med piler for hvert steg ----

type Node ={ x: number; y: number; w: number; h: number; tittel: string };
const NODER: Record<NodeNavn, Node> = {
  cpu: { x: 20, y: 150, w: 120, h: 64, tittel: "CPU" },
  tlb: { x: 200, y: 30, w: 150, h: 60, tittel: "TLB" },
  side: { x: 200, y: 250, w: 150, h: 60, tittel: "Sidetabell" },
  hb: { x: 400, y: 150, w: 130, h: 64, tittel: "Hurtigbuffer" },
  minne: { x: 400, y: 250, w: 130, h: 60, tittel: "Hovedminne" },
  disk: { x: 580, y: 250, w: 120, h: 60, tittel: "Disk" },
};

// Pilene har fast plass. Verdiene står i boksene, så pilene trenger ingen egen tekst.
const PILER: Record<string, string> = {
  a1: "M100,150 L230,90", // CPU til TLB: virtuell adresse
  a3: "M255,90 L255,250", // TLB til sidetabell ved bom
  a4: "M295,250 L295,90", // sidetabell til TLB: ramme
  a5: "M350,60 H465 V150", // TLB til hurtigbuffer: fysisk adresse, så hurtigbufferen er fysisk adressert
  a8: "M400,200 L140,200", // hurtigbuffer til CPU: data
  a6: "M440,214 L440,250", // hurtigbuffer til hovedminne ved bom
  a7: "M580,280 L530,280", // disk til hovedminne ved sidefeil
};

// Oppslaget i systemet, steg for steg. Steg 0 viser alle delene uten farge. Hvert steg tar med sine piler og tall.
export function FigurOppslag({ utfall, steg }: { utfall: Utfall; steg: number }) {
  const { trinn, e } = lagTrinn(utfall);
  const naa = steg > 0 ? trinn[Math.min(steg, trinn.length) - 1] : null;
  const tidTil = trinn.slice(0, steg).reduce((s, t) => s + (t.tid ?? 0), 0);
  const nodeTekst: Record<NodeNavn, string> = {
    cpu: `VA ${hex(e.adresse, 16)}`,
    tlb: utfall === "treff" ? `VPN ${e.vpn} → ramme ${e.ramme}` : `VPN ${e.vpn} mangler`,
    side: `rad ${e.vpn} · gyldig ${utfall === "sidefeil" ? 0 : 1}`,
    hb: `linje ${e.indeks} · tag ${e.tag}`,
    minne: `PA ${kr(e.fysisk)}`,
    disk: `side ${e.vpn}`,
  };
  const introdusert = (id: string) => trinn.findIndex(t => t.piler.includes(id));
  return (
    <figure className="t4160-f11-figur t4160-f11-flyt" aria-label={`Oppslag av adressen ${hex(e.adresse, 16)} steg for steg`}>
      <svg viewBox="0 0 720 320" xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f11-svg">
        <defs>
          {(["treff", "tlbBom", "cacheBom", "sidefeil"] as const).map(k => (
            <marker key={k} id={`f11-m-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" style={{ fill: UTFALL_FARGE[k].c }} />
            </marker>
          ))}
          <marker id="f11-m-grå" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--line)" }} />
          </marker>
        </defs>
        {Object.keys(PILER).map(id => {
          const i = introdusert(id);
          const kommer = i >= 0 && i < steg;
          const aktiv = naa !== null && naa.piler.includes(id);
          const farge = i >= 0 ? trinn[i].farge : UTFALL_FARGE.treff;
          const stilLinje: CSSProperties = kommer ? { stroke: farge.c } : { stroke: "var(--line)" };
          return (
            <path key={id} d={PILER[id]} fill="none" strokeWidth={aktiv ? 4 : kommer ? 2.5 : 1.5}
              strokeDasharray={kommer ? undefined : "5 4"} style={stilLinje}
              markerEnd={kommer ? `url(#f11-m-${farge.id})` : "url(#f11-m-grå)"} />
          );
        })}
        {(Object.keys(NODER) as NodeNavn[]).map(k => {
          const n = NODER[k];
          const besokt = trinn.slice(0, steg).some(t => t.noder.includes(k));
          const aktiv = naa !== null && naa.noder.includes(k);
          const s = aktiv ? naa!.farge : null;
          return (
            <g key={k}>
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={10} strokeWidth={aktiv ? 3 : 1.5}
                style={{ fill: s ? s.bg : "var(--surface)", stroke: s ? s.c : besokt ? "var(--muted)" : "var(--line)" }} />
              <text x={n.x + n.w / 2} y={n.y + 22} textAnchor="middle" style={{ fill: s ? s.tekst : "var(--fg)", fontSize: 14, fontWeight: 700 }}>{n.tittel}</text>
              <text x={n.x + n.w / 2} y={n.y + 42} textAnchor="middle" style={{ fill: s ? s.tekst : "var(--muted)", fontSize: 11 }}>{nodeTekst[k]}</text>
            </g>
          );
        })}
        {naa && (
          <text x={10} y={312} style={{ fill: naa.farge.tekst, fontSize: 13, fontWeight: 700 }}>
            Steg {steg}: {naa.tittel}
          </text>
        )}
      </svg>
      <p className="t4160-f11-flyt-tekst" role="status" aria-live="polite">
        {naa
          ? <>{naa.tekst}{naa.tid !== undefined && naa.tid > 0 && <> <small className="t4160-f11-flyt-tid">({tidTekst(naa.tid)})</small></>}</>
          : `Adressen ${hex(e.adresse, 16)} sendes fra CPU-en. Trykk «Neste steg» for å følge oppslaget.`}
      </p>
      <p className="t4160-f11-flyt-sum">Tid til nå: <strong>{kr(tidTil)}</strong> klokkesykler. Totalt for dette utfallet: <strong>{kr(e.totalt)}</strong>.</p>
    </figure>
  );
}

// ---- Sideerstatning med LRU: TLB og rammer i samme bilde ----

export function FigurSideerstatning({ steg, n, antallRammer, tlbKapasitet }: {
  steg: MinneSteg[];
  n: number;
  antallRammer: number;
  tlbKapasitet: number;
}) {
  const s = n > 0 ? steg[n - 1] : null;
  const rammer: (number | null)[] = s ? s.rammer : Array.from({ length: antallRammer }, () => null);
  const tlb: number[] = s ? s.tlb : [];
  // Sist brukt tidspunkt for hver side, opp til dette steget. Den som er lengst siden brukt, kastes først.
  const sist = new Map<number, number>();
  steg.slice(0, n).forEach((x, t) => sist.set(x.vpn, t));
  const fulle = rammer.every(v => v !== null);
  const eldst = fulle ? Math.min(...rammer.map(v => sist.get(v as number) ?? -1)) : null;
  const utfallFarge = s ? (s.utfall === "tlb-treff" ? UTFALL_FARGE.treff : s.utfall === "tlb-bom" ? UTFALL_FARGE.tlbBom : UTFALL_FARGE.sidefeil) : null;
  const tekst = (u: MinneSteg["utfall"]) => (u === "tlb-treff" ? "TLB-treff" : u === "tlb-bom" ? "TLB-bom" : "Sidefeil");
  const aktivStil = (c: UtfallStil | null): CSSProperties | undefined => (c ? { borderColor: c.c, background: c.bg, color: c.tekst } : undefined);
  return (
    <figure className="t4160-f11-figur" aria-label="Sidetabell og rammer med LRU-rekkefølge, og TLB">
      <div className="t4160-f11-seksjon">
        <span className="t4160-f11-seksjon-tittel">TLB, eldst først ({tlb.length} av {tlbKapasitet})</span>
        <div className="t4160-f11-kortrad">
          {Array.from({ length: tlbKapasitet }, (_, i) => {
            const v = tlb[i];
            const nyKort = s !== null && v !== undefined && v === s.vpn;
            return (
              <div key={i} className={`t4160-f11-ram${v === undefined ? " t4160-f11-ram-tom" : ""}`}
                style={nyKort ? aktivStil(utfallFarge) : undefined}>
                <span className="t4160-f11-ram-tittel">TLB-plass {i + 1}</span>
                <span className="t4160-f11-ram-verdi">{v === undefined ? "tom" : `side ${v}`}</span>
              </div>
            );
          })}
          {s?.tlbKastet !== null && s?.tlbKastet !== undefined && (
            <div className="t4160-f11-ram t4160-f11-ram-tom">
              <span className="t4160-f11-ram-tittel">Fjernet fra TLB</span>
              <span className="t4160-f11-ram-verdi">side {s.tlbKastet}</span>
            </div>
          )}
        </div>
      </div>
      <div className="t4160-f11-seksjon">
        <span className="t4160-f11-seksjon-tittel">Fysiske rammer, med LRU-rekkefølge</span>
        <div className="t4160-f11-kortrad">
          {rammer.map((v, i) => {
            const aktiv = s !== null && s.ramme === i;
            const forst = v !== null && fulle && sist.get(v) === eldst;
            return (
              <div key={i} className={`t4160-f11-ram${v === null ? " t4160-f11-ram-tom" : ""}`}
                style={aktiv ? aktivStil(utfallFarge) : undefined}>
                <span className="t4160-f11-ram-tittel">Ramme {i}</span>
                <span className="t4160-f11-ram-verdi">{v === null ? "tom" : `side ${v}`}</span>
                {forst && <span className="t4160-f11-ram-under">ut først (LRU)</span>}
                {aktiv && s?.utkastet !== null && s?.utkastet !== undefined && (
                  <span className="t4160-f11-ram-under">Side {s.utkastet} kastes ut{s.skrevetTilDisk ? " (dirty)" : ""}</span>
                )}
              </div>
            );
          })}
          <div className="t4160-f11-ram t4160-f11-ram-tom" style={{ borderColor: DISK_FARGE.c, background: DISK_FARGE.bg, color: DISK_FARGE.tekst }}>
            <span className="t4160-f11-ram-tittel">Disk</span>
            <span className="t4160-f11-ram-verdi">{s?.skrevetTilDisk ? `skriver side ${s.utkastet}` : s?.utfall === "sidefeil" ? `henter side ${s.vpn}` : "ingen aksess"}</span>
          </div>
        </div>
      </div>
      <p className="t4160-f11-merk">
        {s
          ? <><strong>Tilgang {n}: side {s.vpn}{s.skriv ? " (skriving)" : ""}</strong> · {tekst(s.utfall)}. Gyldige sider i sidetabellen: {s.gyldige.join(", ") || "ingen"}.</>
          : "Ingen tilganger er gjort ennå."}
      </p>
    </figure>
  );
}

// ---- Fire utfall, sammenlignet side om side. Hvert utfall har sin egen farge. ----

export function FigurUtfall() {
  const kort: { navn: string; stil: UtfallStil; mangler: string; hentes: string; hvem: string; tid: number }[] = [
    { navn: "TLB-treff", stil: UTFALL_FARGE.treff, mangler: "Ingenting. Oversettelsen finnes i TLB-en.", hentes: "Ingenting fra minnet.", hvem: "Maskinvaren", tid: TIDER_OPPSLAG.tlbTid },
    { navn: "TLB-bom", stil: UTFALL_FARGE.tlbBom, mangler: "Oversettelsen finnes ikke i TLB-en, men siden er i minnet.", hentes: "Raden hentes fra sidetabellen. Rammen legges i TLB-en.", hvem: "Maskinvaren", tid: TIDER_OPPSLAG.tlbTid + TIDER_OPPSLAG.tabellTid },
    { navn: "Cache-bom", stil: UTFALL_FARGE.cacheBom, mangler: "Oversettelsen er klar, men blokka finnes ikke i hurtigbufferen.", hentes: "Blokka hentes fra hovedminnet.", hvem: "Maskinvaren", tid: TIDER_OPPSLAG.cacheTid + TIDER_OPPSLAG.minneTid },
    { navn: "Sidefeil", stil: UTFALL_FARGE.sidefeil, mangler: "Siden er ikke i minnet (gyldig = 0).", hentes: "Siden hentes fra disk. Sidetabellen og TLB-en oppdateres, og instruksjonen kjøres på nytt.", hvem: "Operativsystemet", tid: TIDER_OPPSLAG.diskTid },
  ];
  return (
    <figure className="t4160-f11-figur" aria-label="Fire utfall for en tilgang: TLB-treff, TLB-bom, cache-bom og sidefeil">
      <div className="t4160-f11-utfall-rad">
        {kort.map(k => (
          <div key={k.navn} className="t4160-f11-utfall" style={{ borderColor: k.stil.c, background: k.stil.bg, color: k.stil.tekst }}>
            <span className="t4160-f11-utfall-tittel">{k.navn}</span>
            <span><strong>Mangler:</strong> {k.mangler}</span>
            <span><strong>Hentes:</strong> {k.hentes}</span>
            <span><strong>Hvem:</strong> {k.hvem}</span>
            <span className="t4160-f11-tidsmerke"><strong>Tid:</strong> {tidTekst(k.tid)}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

// Et bitfelt i en hurtigbuffer, brukt i figuren under.
function Felt({ rolle, tegn, navn }: { rolle: Rolle; tegn: string; navn: string }) {
  const s = stil(rolle);
  return (
    <span className="t4160-f11-felt" style={{ background: s.bg, color: s.tekst, borderColor: s.c }}>
      <span className="t4160-f11-felt-bits">{tegn}</span>
      <small className="t4160-f11-felt-navn">{navn}</small>
    </span>
  );
}

// Den virtuelle og den fysiske adressen i to rader. Indeks og blokk er like i begge, så de kan leses før oversettelsen.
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
      <p className="t4160-f11-merk">Indeks og blokk står på samme plass i begge radene. Taggen er de øverste fysiske bitene, og den sjekkes mot taggen i linja.</p>
    </figure>
  );
}

// Kombinasjonene av TLB, sidetabell og hurtigbuffer. Bare de som er mulige, og de som er umulige, er med.
const KOMBINASJONER = [
  { tlb: "treff", side: "ikke lest", cache: "bom", mulig: true, tekst: "Sidetabellen leses ikke når TLB-en gir svaret. Blokka må da hentes fra hovedminnet." },
  { tlb: "treff", side: "ikke lest", cache: "treff", mulig: true, tekst: "TLB-en gir oversettelsen, og blokka ligger i hurtigbufferen. Sidetabellen leses ikke." },
  { tlb: "bom", side: "treff", cache: "treff", mulig: true, tekst: "Oversettelsen hentes fra sidetabellen, og blokka er allerede i hurtigbufferen." },
  { tlb: "bom", side: "treff", cache: "bom", mulig: true, tekst: "Oversettelsen hentes fra sidetabellen, og blokka hentes fra hovedminnet." },
  { tlb: "bom", side: "bom", cache: "bom", mulig: true, tekst: "Sidefeil. Etter oppdateringen må blokka hentes fra hovedminnet." },
  { tlb: "treff", side: "bom", cache: "bom", mulig: false, tekst: "TLB-en har bare oversettelser for sider som er i minnet." },
  { tlb: "treff", side: "bom", cache: "treff", mulig: false, tekst: "Siden må være i minnet før blokka kan ligge i hurtigbufferen." },
  { tlb: "bom", side: "bom", cache: "treff", mulig: false, tekst: "Blokka kan ikke ligge i hurtigbufferen når siden ikke er i minnet." },
];

// Kompakt figur til oppsummeringen: én adresse gjennom sidetabellen. Tallene er fra 21D oppgave 4. Offset endres ikke.
export function FigurOversettKompakt() {
  const vpnS = stil(ADRESSE_ROLLE.vpn);
  const offS = stil(ADRESSE_ROLLE.offset);
  const ppnS = stil(ADRESSE_ROLLE.ppn);
  const boks = (x: number, y: number, w: number, s: { bg: string; c: string; tekst: string }, linje1: string, linje2: string) => (
    <g>
      <rect x={x} y={y} width={w} height={40} rx={6} strokeWidth={2} style={{ fill: s.bg, stroke: s.c }} />
      <text x={x + w / 2} y={y + 17} textAnchor="middle" style={{ fill: s.tekst, fontSize: 12, fontWeight: 700 }}>{linje1}</text>
      <text x={x + w / 2} y={y + 33} textAnchor="middle" style={{ fill: s.tekst, fontSize: 12, fontFamily: "ui-monospace, monospace" }}>{linje2}</text>
    </g>
  );
  return (
    <figure className="t4160-f11-figur" aria-label="Adresseoversettelse: VPN slås opp i sidetabellen, rammen settes foran offset, og offset er uendret">
      <svg viewBox="0 0 640 270" xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f11-svg">
        <defs>
          <marker id="f11-kompakt-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: "var(--muted)" }} />
          </marker>
        </defs>
        <text x={20} y={55} style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 700 }}>Virtuell</text>
        {boks(130, 30, 130, vpnS, "VPN · 5 bit", "00010 = 2")}
        {boks(260, 30, 250, offS, "Offset · 11 bit", "00101110001")}
        <text x={20} y={141} style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 700 }}>Sidetabell</text>
        <path d="M195,70 V116" strokeWidth={2} fill="none" style={{ stroke: "var(--muted)" }} markerEnd="url(#f11-kompakt-pil)" />
        <rect x={130} y={116} width={200} height={44} rx={6} strokeWidth={1.5} style={{ fill: "var(--surface)", stroke: "var(--line)" }} />
        <text x={230} y={134} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 700 }}>Rad 2 → ramme 00</text>
        <text x={230} y={150} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>VPN 2 slås opp i sidetabellen</text>
        <path d="M195,160 V196" strokeWidth={2} fill="none" style={{ stroke: "var(--muted)" }} markerEnd="url(#f11-kompakt-pil)" />
        <text x={20} y={221} style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 700 }}>Fysisk</text>
        {boks(130, 196, 130, ppnS, "PPN · 2 bit", "00")}
        {boks(260, 196, 250, offS, "Offset · 11 bit", "00101110001")}
        <path d="M385,70 V194" strokeWidth={2} strokeDasharray="5 4" fill="none" style={{ stroke: offS.c }} markerEnd="url(#f11-kompakt-pil)" />
        <text x={395} y={140} style={{ fill: "var(--muted)", fontSize: 11 }}>uendret</text>
        <text x={20} y={260} style={{ fill: "var(--muted)", fontSize: 11 }}>Virtuell 0001000101110001 (16 bit) blir fysisk 0000101110001 (13 bit).</text>
      </svg>
    </figure>
  );
}

export function FigurKombinasjoner(): ReactNode {
  return (
    <figure className="t4160-f11-figur" aria-label="Kombinasjoner av TLB, sidetabell og hurtigbuffer">
      <div className="t4160-f11-kombi">
        {KOMBINASJONER.map((k, i) => (
          <div key={i} className="t4160-f11-kombi-kort">
            <div className="t4160-f11-chips">
              <span className="t4160-f11-chip">TLB: {k.tlb}</span>
              <span className="t4160-f11-chip">Sidetabell: {k.side}</span>
              <span className="t4160-f11-chip">Cache: {k.cache}</span>
            </div>
            <span className="t4160-f11-verdikt" style={k.mulig
              ? { background: UTFALL_FARGE.treff.bg, color: UTFALL_FARGE.treff.tekst, borderColor: UTFALL_FARGE.treff.c }
              : { ...INAKTIV_STIL }}>
              {k.mulig ? "Mulig" : "Umulig"}
            </span>
            <p>{k.tekst}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}
