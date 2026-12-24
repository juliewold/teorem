import { type ReactNode } from "react";
import { PASTELL_DEMPET, PASTELL_TEKST, ROLLE_FOR, rolleStil, type Rolle } from "../shared/farger";
import { amat, beregn, splitt, tomCache, type Format, type Linje, type Resultat, type Steg } from "./lec10-logikk";
import { BOM_BG, BOM_FARGE, DEL_ROLLE, HENDELSE_ROLLE, TREFF_FARGE } from "./lec10-farger";

// Farger for begreper i tekst og figurer. Tag, indeks og offset har sine adresse-roller. Treff og bom er grønne og røde.
type Farge = { bg: string; tekst: string; c: string; side?: string };
const FARGE = {
  treff: { bg: rolleStil(ROLLE_FOR.kilde).bg, tekst: rolleStil(ROLLE_FOR.kilde).tekst, c: TREFF_FARGE } as Farge,
  bom: { bg: BOM_BG, tekst: BOM_FARGE, c: BOM_FARGE } as Farge,
  tid: rolleStil(ROLLE_FOR.verdi) as Farge,
  straff: rolleStil(ROLLE_FOR.tilstand) as Farge,
  tag: rolleStil(DEL_ROLLE.tag) as Farge,
  indeks: rolleStil(DEL_ROLLE.indeks) as Farge,
  offset: rolleStil(DEL_ROLLE.offset) as Farge,
};
export type FargeNavn = keyof typeof FARGE;

// Et begrep med fast farge, brukt i formler og forklaringer: «treff», «bom», «tag» og så videre.
export function Brikke({ f, children }: { f: FargeNavn; children: ReactNode }) {
  const s = FARGE[f];
  return (
    <span style={{ background: s.bg, color: s.tekst, border: `1px solid ${s.c}`, borderRadius: 6, padding: "0 6px", fontWeight: 600, whiteSpace: "nowrap" }}>
      {children}
    </span>
  );
}

// Utfallet av en tilgang, med grønn for treff og rød for bom.
export function Utfall({ treff }: { treff: boolean }) {
  return <Brikke f={treff ? "treff" : "bom"}>{treff ? "Treff" : "Bom"}</Brikke>;
}

// Formel som står alene. Den bruker vanlig tekst med brikker for begrepene, slik at de skilles fra resten.
export function Formel({ children }: { children: ReactNode }) {
  return <p className="t4160-f10-formel">{children}</p>;
}

// Adressen som bit-celler. Hver bit har sin plass, og tag, indeks og offset får sine faste farger. Ved 32 bit blir cellene
// smalere, men alle bitene og verdiene vises fortsatt.
export function FigurAdresse({ f, adr, visBits = true }: { f: Format; adr?: number; visBits?: boolean }) {
  const b = beregn(f);
  if (!b.gyldig) return null;
  const n = f.adressebit;
  const W = 720;
  const celle = Math.min(52, (W - 40) / n);
  const x0 = (W - celle * n) / 2;
  const venstreX = (p: number) => x0 + (n - 1 - p) * celle;
  type Del = { navn: string; bits: number; farge: FargeNavn; hoy: number; lav: number };
  const alleDeler: Del[] = [
    { navn: "Tag", bits: b.tagBit, farge: "tag", hoy: n - 1, lav: b.offsetBit + b.indeksBit },
    { navn: "Indeks", bits: b.indeksBit, farge: "indeks", hoy: b.offsetBit + b.indeksBit - 1, lav: b.offsetBit },
    { navn: "Offset", bits: b.offsetBit, farge: "offset", hoy: b.offsetBit - 1, lav: 0 },
  ];
  const deler: Del[] = alleDeler.filter(d => d.bits > 0);
  const verdi = adr !== undefined ? splitt(adr, f) : null;
  const delTekst = (d: (typeof deler)[number]): string => {
    if (!verdi) return "";
    const v = d.navn === "Tag" ? verdi.tag : d.navn === "Indeks" ? verdi.indeks : verdi.offset;
    return v.toString(2).padStart(d.bits, "0");
  };
  const hoyde = verdi ? 186 : 128;
  const hex = verdi ? `0x${(adr ?? 0).toString(16).toUpperCase().padStart(Math.ceil(n / 4), "0")}` : "";
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox={`0 0 ${W} ${hoyde}`} width={W} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label={`Adresseformat med ${n} bit: ${deler.map(d => `${d.navn} ${d.bits} bit`).join(", ")}`}>
        {deler.map(d => {
          const s = FARGE[d.farge];
          const venstre = venstreX(d.hoy);
          const hoyreKant = venstreX(d.lav) + celle;
          return (
            <g key={d.navn}>
              <rect x={venstre + 2} y={6} width={hoyreKant - venstre - 4} height={46} rx={8} strokeWidth={2} style={{ fill: s.bg, stroke: s.c }} />
              <text x={(venstre + hoyreKant) / 2} y={26} textAnchor="middle" style={{ fill: s.tekst, fontSize: 14, fontWeight: 600 }}>{d.navn}</text>
              <text x={(venstre + hoyreKant) / 2} y={44} textAnchor="middle" style={{ fill: s.tekst, fontSize: 12 }}>{d.bits} bit</text>
            </g>
          );
        })}
        {Array.from({ length: n }, (_, k) => {
          const p = n - 1 - k;
          const d = deler.find(x => p <= x.hoy && p >= x.lav);
          const s = d ? FARGE[d.farge] : null;
          const bit = d && verdi ? delTekst(d)[d.hoy - p] : null;
          return (
            <g key={p}>
              <rect x={venstreX(p) + 2} y={62} width={celle - 4} height={36} rx={6} strokeWidth={1.5}
                style={{ fill: s && bit !== null ? s.bg : "var(--surface)", stroke: s ? s.c : "var(--line)" }} />
              {bit !== null && (
                <text x={venstreX(p) + celle / 2} y={86} textAnchor="middle" style={{ fill: s?.tekst, fontSize: 16, fontWeight: 600, fontFamily: "ui-monospace, monospace" }}>{bit}</text>
              )}
              {visBits && <text x={venstreX(p) + celle / 2} y={116} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>{p}</text>}
            </g>
          );
        })}
        {verdi && (
          <text x={W / 2} y={142} textAnchor="middle" style={{ fontFamily: "ui-monospace, monospace", fontSize: 15, fontWeight: 600 }}>
            {deler.map((d, k) => (
              <tspan key={d.navn}>
                <tspan style={{ fill: FARGE[d.farge].side ?? FARGE[d.farge].c }}>{delTekst(d)}</tspan>
                {k < deler.length - 1 && <tspan style={{ fill: "var(--muted)" }}>{"  ·  "}</tspan>}
              </tspan>
            ))}
          </text>
        )}
        {verdi && (
          <text x={W / 2} y={170} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13 }}>
            Desimal {adr} · heksadesimal {hex}
          </text>
        )}
      </svg>
    </div>
  );
}

// Tall med så mange desimaler som trengs, opptil fire, uten etterfølgende nuller.
const kortDesimal = (n: number) => Number(n.toFixed(4)).toString().replace(".", ",");

// Aksesstiden fordelt på nivåene. Hvert segment er bidraget i klokkesykler.
export function FigurAmatBidrag({ trinn, total }: { trinn: ReturnType<typeof amat>["trinn"]; total: number }) {
  const w = 640;
  const x0 = 20;
  const bredde = w - 40;
  const sum = trinn.reduce((s, t) => s + t.bidrag, 0) || 1;
  const posisjoner = trinn.reduce<{ x: number; w: number }[]>((acc, t) => {
    const forrige = acc.length ? acc[acc.length - 1] : { x: x0, w: 0 };
    return [...acc, { x: forrige.x + forrige.w, w: Math.max((t.bidrag / sum) * bredde, 2) }];
  }, []);
  const farger: Rolle[] = [ROLLE_FOR.verdi, ROLLE_FOR.kilde, ROLLE_FOR.minne, ROLLE_FOR.valg];
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox={`0 0 ${w} 130`} width={w} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label={`Gjennomsnittlig aksesstid ${total.toFixed(2)} klokkesykler, delt i bidrag fra hvert nivå`}>
        {trinn.map((t, k) => {
          const { x: x1, w: w2 } = posisjoner[k];
          const r = rolleStil(farger[k % farger.length]);
          return (
            <g key={k}>
              <rect x={x1} y={30} width={w2} height={44} fill={r.bg} stroke={r.c} strokeWidth={2} />
              {w2 > 90 && (
                <text x={x1 + w2 / 2} y={58} textAnchor="middle" style={{ fill: r.tekst, fontSize: 13, fontWeight: 600 }}>
                  {t.bidrag.toFixed(2).replace(".", ",")}
                </text>
              )}
            </g>
          );
        })}
        <text x={x0} y={20} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>Gjennomsnittlig aksesstid: {total.toFixed(2).replace(".", ",")} klokkesykler</text>
        <text x={x0} y={100} style={{ fill: "var(--muted)", fontSize: 12 }}>
          {trinn.map(t => `${t.navn}: ${kortDesimal(t.andel)} × ${t.latens}`).join("  ·  ")}
        </text>
      </svg>
    </div>
  );
}

// Hurtigbufferen og hovedminnet i ett bilde. Hver linje viser gyldig-bit, dirty-bit, tag og blokk, før og etter den valgte
// tilgangen. Pilene viser hvilken blokk som hentes inn, og hvilken som skrives til minnet.
// `visMinne = false` brukes når en hurtigbuffer vises alene.
export function Hurtigbufferbilde({ f, r, n, visMinne = true }: { f: Format; r: Resultat; n: number; visMinne?: boolean }) {
  const b = beregn(f);
  const cur: Steg | null = n > 0 ? r.steg[n - 1] : null;
  const etter: Linje[][] = cur ? cur.linjer : tomCache(f);
  const fore: Linje[][] = n > 1 ? r.steg[n - 2].linjer : tomCache(f);
  const blokkNr = (adr: number) => Math.floor(adr / f.blokk);
  const blokker = [...new Set(r.steg.map(s => blokkNr(s.adr)))].sort((x, y) => x - y);
  // Hvor mange ganger hver blokk er skrevet til minnet, til og med aktiv tilgang.
  const skrevet = new Map<number, number>();
  for (const s of r.steg.slice(0, n)) {
    if (!s.skrevetTilMinne) continue;
    const k = s.utkastet?.dirty ? s.utkastet.blokkNr : blokkNr(s.adr);
    skrevet.set(k, (skrevet.get(k) ?? 0) + 1);
  }
  const lru = f.veier > 1;
  const rader = etter.flatMap((rad, s) => rad.map((_, v) => ({ s, v })));
  const antRader = Math.max(rader.length, blokker.length, 1);
  const rad = antRader > 8 ? 34 : 40;
  const TOPP = 50;
  const H = TOPP + antRader * rad + 30;
  const kolonner = [
    { navn: "Sett og vei", w: 96 },
    { navn: "Gyldig", w: 60 },
    { navn: "Dirty", w: 60 },
    { navn: "Tag", w: 120 },
    { navn: "Blokk", w: 100 },
    ...(lru ? [{ navn: "LRU", w: 104 }] : []),
  ];
  const tabellBredde = kolonner.reduce((s, k) => s + k.w, 0);
  const MX = 10;
  const MW = 180;
  const CX = visMinne ? 250 : 10;
  const W = CX + tabellBredde + 10;
  const kolX = kolonner.map((_, i) => CX + kolonner.slice(0, i).reduce((s, k) => s + k.w, 0));
  const binaer = (t: number) => t.toString(2).padStart(b.tagBit, "0");
  const linjeTekst = (l: Linje) => ({
    gyldig: l.gyldig ? "1" : "0",
    dirty: l.dirty ? "1" : "0",
    tag: l.gyldig ? binaer(l.tag) : "–",
    blokk: l.gyldig ? `blokk ${l.blokkNr}` : "tom",
  });
  const minneKant = MX + MW;
  const arrowId = (navn: string) => `f10-hb-${navn}`;
  const aktivBlokk = cur ? blokkNr(cur.adr) : null;
  const minnePos = (k: number) => blokker.indexOf(k);
  const cacheRad = (s: number, v: number) => s * f.veier + v;
  const ym = (k: number) => TOPP + minnePos(k) * rad + (rad - 6) / 2;
  const yc = (i: number, dy = 0) => TOPP + i * rad + (rad - 6) / 2 + dy;
  const bane = (y1: number, y2: number) => {
    const mx = (minneKant + CX) / 2;
    return `M${minneKant},${y1} C${mx},${y1} ${mx},${y2} ${CX},${y2}`;
  };
  // Pilene. Innhenting fra minnet er gul og peker mot hurtigbufferen. Skriving til minnet er stiplet og peker mot minnet.
  const piler: { d: string; farge: string; stiplet: boolean; mot: "cache" | "minne" }[] = [];
  if (visMinne && cur && cur.veiValgt !== null && cur.innlastet && minnePos(blokkNr(cur.adr)) >= 0) {
    piler.push({ d: bane(ym(blokkNr(cur.adr)), yc(cacheRad(cur.indeks, cur.veiValgt))), farge: rolleStil(HENDELSE_ROLLE.innlasting).c, stiplet: false, mot: "cache" });
  }
  if (visMinne && cur && cur.utkastet?.dirty && cur.veiValgt !== null && minnePos(cur.utkastet.blokkNr) >= 0) {
    piler.push({ d: bane(ym(cur.utkastet.blokkNr), yc(cacheRad(cur.indeks, cur.veiValgt), 6)), farge: rolleStil(HENDELSE_ROLLE.dirty).c, stiplet: true, mot: "minne" });
  }
  if (visMinne && cur && cur.skrevetTilMinne && !cur.utkastet?.dirty && cur.veiValgt !== null && minnePos(aktivBlokk ?? -1) >= 0) {
    piler.push({ d: bane(ym(aktivBlokk!), yc(cacheRad(cur.indeks, cur.veiValgt), -6)), farge: rolleStil(ROLLE_FOR.valg).c, stiplet: true, mot: "minne" });
  }
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg"
        aria-label="Hurtigbufferen og hovedminnet: linjene med gyldig-bit, dirty-bit, tag og blokk før og etter tilgangen, og pilene for blokker som hentes inn eller skrives til minnet">
        <defs>
          {[
            { id: arrowId("innlasting"), c: rolleStil(HENDELSE_ROLLE.innlasting).c },
            { id: arrowId("dirty"), c: rolleStil(HENDELSE_ROLLE.dirty).c },
            { id: arrowId("valg"), c: rolleStil(ROLLE_FOR.valg).c },
          ].map(m => (
            <marker key={m.id} id={m.id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" style={{ fill: m.c }} />
            </marker>
          ))}
        </defs>
        {visMinne && <text x={MX} y={18} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>Hovedminne</text>}
        <text x={CX} y={18} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>Hurtigbuffer</text>
        {kolonner.map((k, i) => (
          <text key={k.navn} x={kolX[i] + k.w / 2} y={TOPP - 12} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>{k.navn}</text>
        ))}

        {visMinne && blokker.map((k, i) => {
          const y = TOPP + i * rad;
          const s = rolleStil(ROLLE_FOR.minne);
          const aktiv = k === aktivBlokk;
          const aktivFarge = cur ? (cur.treff ? FARGE.treff : FARGE.bom) : null;
          const c = skrevet.get(k) ?? 0;
          return (
            <g key={`m-${k}`}>
              <rect x={MX} y={y} width={MW} height={rad - 6} rx={6} strokeWidth={aktiv ? 3 : 1.5}
                style={{ fill: s.bg, stroke: aktiv && aktivFarge ? aktivFarge.c : s.c }} />
              <text x={MX + 10} y={y + 15} style={{ fill: s.tekst, fontSize: 12, fontWeight: 600 }}>Blokk {k}</text>
              <text x={MX + 10} y={y + 28} style={{ fill: s.tekst, fontSize: 11 }}>adresse {k * f.blokk}–{k * f.blokk + f.blokk - 1}</text>
              {c > 0 && <text x={MX + MW - 8} y={y + 15} textAnchor="end" style={{ fill: s.tekst, fontSize: 11, fontWeight: 600 }}>skrevet {c}×</text>}
            </g>
          );
        })}

        {rader.map(({ s, v }, i) => {
          const l = etter[s][v];
          const g = fore[s][v];
          const y = TOPP + i * rad;
          const aktiv = cur !== null && cur.indeks === s && cur.veiValgt === v;
          const stil = aktiv && cur ? (cur.treff ? FARGE.treff : FARGE.bom) : null;
          const nu = linjeTekst(l);
          const foer = n > 1 ? linjeTekst(g) : linjeTekst(tomCache(f)[s][v]);
          const endret = (k: keyof ReturnType<typeof linjeTekst>) => n > 0 && foer[k] !== nu[k];
          const celler: { k: string; tekst: string; foer: string | null }[] = [
            { k: "sett", tekst: `Sett ${s} · vei ${v}`, foer: null },
            { k: "gyldig", tekst: nu.gyldig, foer: endret("gyldig") ? foer.gyldig : null },
            { k: "dirty", tekst: nu.dirty, foer: endret("dirty") ? foer.dirty : null },
            { k: "tag", tekst: nu.tag, foer: endret("tag") ? foer.tag : null },
            { k: "blokk", tekst: nu.blokk, foer: endret("blokk") ? foer.blokk : null },
          ];
          if (lru) {
            const rang = cur ? cur.rekkefolge[s].indexOf(v) : -1;
            const tekst = !l.gyldig ? "ledig" : rang === 0 ? "ut først" : `rang ${rang + 1}`;
            celler.push({ k: "lru", tekst, foer: null });
          }
          return (
            <g key={`c-${s}-${v}`}>
              <rect x={CX} y={y} width={tabellBredde} height={rad - 6} rx={6} strokeWidth={aktiv ? 3 : 1.5}
                style={{ fill: stil ? stil.bg : "var(--surface)", stroke: stil ? stil.c : "var(--line)" }} />
              {celler.map((c, j) => {
                const cx = kolX[j] + kolonner[j].w / 2;
                const harFoer = c.foer !== null;
                return (
                  <g key={c.k}>
                    <text x={cx} y={harFoer ? y + 15 : y + 21} textAnchor="middle"
                      style={{ fill: stil ? stil.tekst : "var(--fg)", fontSize: 13, fontWeight: aktiv || c.k === "sett" ? 600 : 400, fontFamily: c.k === "tag" || c.k === "blokk" ? "ui-monospace, monospace" : undefined }}>
                      {c.tekst}
                    </text>
                    {harFoer && (
                      <text x={cx} y={y + 29} textAnchor="middle" style={{ fill: stil ? PASTELL_DEMPET : "var(--muted)", fontSize: 11 }}>før: {c.foer}</text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {piler.map((p, i) => (
          <path key={i} d={p.d} fill="none" strokeWidth={2.5} strokeDasharray={p.stiplet ? "6 5" : undefined}
            style={{ stroke: p.farge }}
            markerEnd={p.mot === "cache" ? `url(#${arrowId("innlasting")})` : undefined}
            markerStart={p.mot === "minne" ? `url(#${p.farge === rolleStil(HENDELSE_ROLLE.dirty).c ? arrowId("dirty") : arrowId("valg")})` : undefined} />
        ))}
        <text x={10} y={H - 10} style={{ fill: "var(--muted)", fontSize: 12 }}>
          {visMinne ? "Gul pil: blokk hentes inn fra minnet. Stiplet pil: skrives til minnet. Grønn ramme: treff. Rød ramme: bom." : "Grønn ramme: treff. Rød ramme: bom."}
        </text>
      </svg>
    </div>
  );
}

// Begrepene som forklarer hverandre: byte, ord, blokk, linje og sett.
export function FigurBegreper() {
  const w = 640;
  const bytes = Array.from({ length: 16 }, (_, k) => k);
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox={`0 0 ${w} 360`} width={w} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="Byte, ord og blokk i minnet, og linje og sett i hurtigbufferen">
        <text x={20} y={22} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>Minnet: byte, ord og blokk</text>
        {bytes.map(k => {
          const s = rolleStil(ROLLE_FOR.kilde);
          return (
            <g key={k}>
              <rect x={20 + k * 37} y={36} width={33} height={32} rx={4} fill={k < 4 ? s.bg : "var(--surface)"} stroke={s.c} strokeWidth={1.5} />
              <text x={20 + k * 37 + 16.5} y={57} textAnchor="middle" style={{ fill: k < 4 ? PASTELL_TEKST : "var(--fg)", fontSize: 12 }}>{k}</text>
            </g>
          );
        })}
        <line x1={20} y1={82} x2={20 + 4 * 37 - 4} y2={82} stroke="var(--fg)" strokeWidth={2} />
        <text x={20} y={100} style={{ fill: "var(--fg)", fontSize: 12 }}>1 ord = 4 byte = 32 bit</text>
        <line x1={20} y1={114} x2={20 + 16 * 37 - 4} y2={114} stroke="var(--fg)" strokeWidth={2} />
        <text x={20} y={132} style={{ fill: "var(--fg)", fontSize: 12 }}>1 blokk = 16 byte = 4 ord</text>
        <text x={20} y={152} style={{ fill: "var(--muted)", fontSize: 12 }}>1 byte = 8 bit. Blokka er enheten som flyttes mellom nivåene.</text>

        <text x={20} y={184} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>Hurtigbufferen: linje og sett</text>
        {[
          { x: 20, w: 50, t: "V", r: ROLLE_FOR.valg, sub: "gyldig" },
          { x: 74, w: 50, t: "D", r: ROLLE_FOR.minne, sub: "dirty" },
          { x: 128, w: 110, t: "tag", r: ROLLE_FOR.instruksjon, sub: "adressebits" },
          { x: 242, w: 378, t: "blokk (data)", r: ROLLE_FOR.kilde, sub: "16 byte" },
        ].map(b => {
          const s = rolleStil(b.r);
          return (
            <g key={b.t}>
              <rect x={b.x} y={196} width={b.w} height={44} rx={6} fill={s.bg} stroke={s.c} strokeWidth={2} />
              <text x={b.x + b.w / 2} y={216} textAnchor="middle" style={{ fill: s.tekst, fontSize: 13, fontWeight: 600 }}>{b.t}</text>
              <text x={b.x + b.w / 2} y={232} textAnchor="middle" style={{ fill: s.tekst, fontSize: 11 }}>{b.sub}</text>
            </g>
          );
        })}
        <text x={20} y={260} style={{ fill: "var(--muted)", fontSize: 12 }}>En linje er én plass i cachen. Den holder én blokk, pluss gyldig-bit, dirty-bit og tag.</text>

        <text x={20} y={290} style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>Et sett: linjene som indeksen velger</text>
        {[0, 1].map(v => (
          <g key={v}>
            <rect x={20 + v * 310} y={304} width={300} height={34} rx={6} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.5} />
            <text x={30 + v * 310} y={326} style={{ fill: "var(--fg)", fontSize: 12 }}>Vei {v}: V · D · tag · blokk</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// Assosiativitet: adressen velger sett, og alle veiene i settet sammenlignes samtidig.
// 4-veis settassosiativt hurtigbuffer, som figur 5.18 i læreboken. Indeksen velger samme sett i alle veiene,
// tag sammenlignes med tagen i hver vei, og Hit og Data kommer fra de veiene som treffer.
export function FigurAssosiativ() {
  const veier = [0, 1, 2, 3];
  const kol = [140, 255, 370, 485];
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox="0 0 640 300" width={640} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="Fire-veis settassosiativ cache: indeksen velger samme sett i alle veiene, tag sammenlignes med hver vei, og 4-til-1-multiplekseren velger dataene fra veien som treffer">
        <defs>
          <marker id="f10-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
          </marker>
        </defs>
        {/* Adressen: tag og indeks */}
        <rect x={60} y={10} width={420} height={34} rx={6} fill={rolleStil(DEL_ROLLE.tag).bg} stroke={rolleStil(DEL_ROLLE.tag).c} strokeWidth={2} />
        <text x={270} y={32} textAnchor="middle" style={{ fill: rolleStil(DEL_ROLLE.tag).tekst, fontSize: 14, fontWeight: 600 }}>Tag (22 bit)</text>
        <rect x={480} y={10} width={120} height={34} rx={6} fill={rolleStil(DEL_ROLLE.indeks).bg} stroke={rolleStil(DEL_ROLLE.indeks).c} strokeWidth={2} />
        <text x={540} y={32} textAnchor="middle" style={{ fill: rolleStil(DEL_ROLLE.indeks).tekst, fontSize: 14, fontWeight: 600 }}>Indeks (8 bit)</text>

        {/* Indeksen går til samme sett i alle fire veiene */}
        <path d="M540 44 V66 H140" stroke="var(--muted)" strokeWidth={2} fill="none" />
        {kol.map(c => <path key={`ind-${c}`} d={`M${c} 66 V92`} stroke="var(--muted)" strokeWidth={2} fill="none" markerEnd="url(#f10-pil)" />)}

        {/* Tag går ned til en sammenligning i hver vei */}
        <path d="M80 44 V206 H485" stroke={rolleStil(DEL_ROLLE.tag).c} strokeWidth={2} fill="none" />

        {/* Veiene: gyldig, tag og data, med settet som er valgt markert */}
        {veier.map(v => {
          const c = kol[v];
          return (
            <g key={v}>
              <rect x={c - 45} y={92} width={90} height={90} rx={8} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.5} />
              <text x={c} y={108} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>Vei {v}</text>
              <rect x={c - 42} y={118} width={84} height={22} rx={4} fill={rolleStil(DEL_ROLLE.indeks).bg} stroke={rolleStil(DEL_ROLLE.indeks).c} strokeWidth={1.5} />
              <text x={c} y={133} textAnchor="middle" style={{ fill: rolleStil(DEL_ROLLE.indeks).tekst, fontSize: 12, fontWeight: 600 }}>V · Tag · Data</text>
              <text x={c} y={164} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>valgt sett</text>
              {/* Sammenligning av tag */}
              <path d={`M${c} 182 V185`} stroke="var(--muted)" strokeWidth={1.5} fill="none" />
              <circle cx={c} cy={194} r={9} fill="var(--surface)" stroke={rolleStil(DEL_ROLLE.tag).c} strokeWidth={2} />
              <text x={c} y={198} textAnchor="middle" style={{ fill: rolleStil(DEL_ROLLE.tag).side, fontSize: 12, fontWeight: 600 }}>=</text>
              {/* Treff fra denne veien går til Hit, og data går til multiplekseren */}
              <path d={`M${c} 203 V236`} stroke="var(--muted)" strokeWidth={1.5} fill="none" />
              <path d={`M${c + 25} 182 V250`} stroke={rolleStil(DEL_ROLLE.offset).c} strokeWidth={1.6} fill="none" />
            </g>
          );
        })}
        <path d="M485 236 H60 V250" stroke="var(--muted)" strokeWidth={1.5} fill="none" />
        <rect x={30} y={250} width={60} height={26} rx={6} fill="var(--surface)" stroke="var(--fg)" strokeWidth={1.6} />
        <text x={60} y={268} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>Hit</text>
        <rect x={150} y={250} width={450} height={26} rx={13} fill="var(--surface)" stroke="var(--fg)" strokeWidth={1.6} />
        <text x={375} y={268} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>4-til-1 multiplekser</text>
        <path d="M375 276 V290" stroke="var(--fg)" strokeWidth={1.6} fill="none" />
        <text x={385} y={292} style={{ fill: "var(--fg)", fontSize: 12, fontWeight: 600 }}>Data</text>
        <text x={30} y={292} style={{ fill: "var(--muted)", fontSize: 11 }}>Treff hvis én vei har gyldig = 1 og lik tag</text>
      </svg>
    </div>
  );
}

// Skriveprinsipper med et konkret eksempel: adresse 0 har verdien 5 i minnet og i hurtigbufferen. Så skrives 7.
// Write-through skriver til minnet med en gang. Write-back setter dirty-bit, og minnet får verdien først ved utkasting.
export function FigurSkriving({ politikk }: { politikk: "tilbake" | "gjennom" }) {
  const gjennom = politikk === "gjennom";
  const prosessor = rolleStil(ROLLE_FOR.instruksjon);
  const cache = rolleStil(ROLLE_FOR.kilde);
  const minne = rolleStil(ROLLE_FOR.minne);
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox="0 0 720 176" width={720} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg"
        aria-label={gjennom ? "Write-through: skriving av 7 til adresse 0 går til både hurtigbufferen og minnet" : "Write-back: skriving av 7 til adresse 0 går bare til hurtigbufferen, og dirty-bit settes"}>
        <defs>
          <marker id="f10-skriv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
          </marker>
        </defs>
        <rect x={10} y={40} width={170} height={96} rx={10} fill={prosessor.bg} stroke={prosessor.c} strokeWidth={2} />
        <text x={95} y={68} textAnchor="middle" style={{ fill: prosessor.tekst, fontSize: 14, fontWeight: 600 }}>Prosessor</text>
        <text x={95} y={92} textAnchor="middle" style={{ fill: prosessor.tekst, fontSize: 13 }}>skriver 7</text>
        <text x={95} y={112} textAnchor="middle" style={{ fill: prosessor.tekst, fontSize: 12 }}>til adresse 0</text>

        <rect x={250} y={40} width={240} height={96} rx={10} fill={cache.bg} stroke={cache.c} strokeWidth={2} />
        <text x={370} y={64} textAnchor="middle" style={{ fill: cache.tekst, fontSize: 13, fontWeight: 600 }}>Hurtigbuffer, blokk 0</text>
        <text x={370} y={92} textAnchor="middle" style={{ fill: cache.tekst, fontSize: 18, fontWeight: 600 }}>5 → 7</text>
        <text x={370} y={118} textAnchor="middle" style={{ fill: cache.tekst, fontSize: 12 }}>
          {gjennom ? "V 1 · D 0 (samme som minnet)" : "V 1 · D 0 → 1 (endret)"}
        </text>

        <rect x={520} y={40} width={190} height={96} rx={10} fill={minne.bg} stroke={minne.c} strokeWidth={2} />
        <text x={615} y={64} textAnchor="middle" style={{ fill: minne.tekst, fontSize: 13, fontWeight: 600 }}>Minne, adresse 0</text>
        <text x={615} y={92} textAnchor="middle" style={{ fill: minne.tekst, fontSize: 18, fontWeight: 600 }}>{gjennom ? "5 → 7" : "5 (ikke oppdatert)"}</text>
        <text x={615} y={118} textAnchor="middle" style={{ fill: minne.tekst, fontSize: 12 }}>
          {gjennom ? "oppdateres med en gang" : "oppdateres ved utkasting"}
        </text>

        <path d="M180,88 H250" stroke="var(--muted)" strokeWidth={2.5} fill="none" markerEnd="url(#f10-skriv)" />
        {gjennom ? (
          <path d="M490,88 H520" stroke={rolleStil(ROLLE_FOR.valg).c} strokeWidth={3.5} fill="none" markerEnd="url(#f10-skriv)" />
        ) : (
          <path d="M490,88 H520" stroke="var(--muted)" strokeWidth={2} strokeDasharray="6 5" fill="none" markerEnd="url(#f10-skriv)" />
        )}
        <text x={505} y={30} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>{gjennom ? "samtidig" : "senere"}</text>
        <text x={360} y={164} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>
          {gjennom ? "Hver skriving går til minnet. Ingen dirty-bit trengs." : "Bare utkastede dirty blokker skrives til minnet."}
        </text>
      </svg>
    </div>
  );
}

// Integrasjon i samlebåndet: instruksjonshurtigbuffer i IF og datahurtigbuffer i MEM.
export function FigurIntegrasjon() {
  const w = 640;
  const steg = [
    { navn: "IF", sub: "instruksjon", r: ROLLE_FOR.instruksjon },
    { navn: "ID", sub: "dekodes", r: ROLLE_FOR.kilde },
    { navn: "EX", sub: "ALU", r: ROLLE_FOR.valg },
    { navn: "MEM", sub: "data", r: ROLLE_FOR.minne },
    { navn: "WB", sub: "skriver", r: ROLLE_FOR.mål },
  ];
  const bredde = 110;
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox={`0 0 ${w} 170`} width={w} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="Samlebånd med instruksjonshurtigbuffer i IF og datahurtigbuffer i MEM">
      {steg.map((s, k) => {
        const x = 10 + k * 125;
        const st = rolleStil(s.r);
        return (
          <g key={s.navn}>
            <rect x={x} y={40} width={bredde} height={56} rx={10} fill={st.bg} stroke={st.c} strokeWidth={2} />
            <text x={x + bredde / 2} y={62} textAnchor="middle" style={{ fill: st.tekst, fontSize: 15, fontWeight: 600 }}>{s.navn}</text>
            <text x={x + bredde / 2} y={82} textAnchor="middle" style={{ fill: st.tekst, fontSize: 12 }}>{s.sub}</text>
          </g>
        );
      })}
      <rect x={10} y={116} width={bredde} height={34} rx={8} fill={rolleStil(HENDELSE_ROLLE.treff).bg} stroke={rolleStil(HENDELSE_ROLLE.treff).c} strokeWidth={2} />
      <text x={10 + bredde / 2} y={138} textAnchor="middle" style={{ fill: rolleStil(HENDELSE_ROLLE.treff).tekst, fontSize: 12, fontWeight: 600 }}>Instruksjons-HB</text>
      <rect x={10 + 3 * 125} y={116} width={bredde} height={34} rx={8} fill={rolleStil(HENDELSE_ROLLE.treff).bg} stroke={rolleStil(HENDELSE_ROLLE.treff).c} strokeWidth={2} />
      <text x={10 + 3 * 125 + bredde / 2} y={138} textAnchor="middle" style={{ fill: rolleStil(HENDELSE_ROLLE.treff).tekst, fontSize: 12, fontWeight: 600 }}>Data-HB</text>
      <line x1={10 + bredde / 2} y1={96} x2={10 + bredde / 2} y2={116} stroke="var(--muted)" strokeWidth={2} />
      <line x1={10 + 3 * 125 + bredde / 2} y1={96} x2={10 + 3 * 125 + bredde / 2} y2={116} stroke="var(--muted)" strokeWidth={2} />
    </svg></div>
  );
}

// Matrisetilgangene i rekkefølge. Tallene viser når elementet leses eller skrives.
export function FigurMatrise({ seq, rader = 4 }: { seq: { adr: number; type: "L" | "S" }[]; rader?: number }) {
  const n = rader;
  const cellW = 60;
  const cellH = 48;
  const w = n * cellW + 40;
  const h = n * cellH + 40;
  const orden = new Map<number, number>();
  let k = 1;
  for (const t of seq) {
    if (t.type === "S" && t.adr < n * n) orden.set(t.adr, k);
    k++;
  }
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox={`0 0 ${w} ${h}`} width={w} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="Rekkefølgen matriseelementene skrives i">
      {Array.from({ length: n * n }, (_, a) => {
        const r = Math.floor(a / n);
        const c = a % n;
        const o = orden.get(a);
        return (
          <g key={a}>
            <rect x={20 + c * cellW} y={20 + r * cellH} width={cellW - 4} height={cellH - 4} rx={6} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.5} />
            <text x={20 + c * cellW + (cellW - 4) / 2} y={20 + r * cellH + (cellH - 4) / 2 + 5} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13 }}>
              {o ?? ""}
            </text>
          </g>
        );
      })}
    </svg></div>
  );
}
