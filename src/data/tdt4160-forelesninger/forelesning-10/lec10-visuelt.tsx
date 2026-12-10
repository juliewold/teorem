import { ROLLE_FOR, rolleStil, type Rolle } from "../shared/farger";
import { amat, beregn, splitt, type Format, type Linje } from "./lec10-logikk";
import { DEL_ROLLE, HENDELSE_ROLLE } from "./lec10-farger";

const rollefarge = (r: Rolle) => ({ fill: rolleStil(r).bg, stroke: rolleStil(r).c, text: rolleStil(r).tekst });

// Adressen med tag, indeks og offset i farger. Ved 32 bit grupperes bitene, slik at tekst ikke overlapper.
export function FigurAdresse({ f, adr, visBits = true }: { f: Format; adr?: number; visBits?: boolean }) {
  const b = beregn(f);
  if (!b.gyldig) return null;
  const deler = [
    { navn: "Tag", bits: b.tagBit, rolle: DEL_ROLLE.tag, fra: b.offsetBit + b.indeksBit, til: f.adressebit - 1 },
    { navn: "Indeks", bits: b.indeksBit, rolle: DEL_ROLLE.indeks, fra: b.offsetBit, til: b.offsetBit + b.indeksBit - 1 },
    { navn: "Offset", bits: b.offsetBit, rolle: DEL_ROLLE.offset, fra: 0, til: b.offsetBit - 1 },
  ].filter(d => d.bits > 0);
  const bredde = 640;
  const h = 96;
  let x = 10;
  const enhet = (bredde - 20) / f.adressebit;
  const boksbredde = (d: (typeof deler)[number]) => Math.max(d.bits * enhet, 60);
  const totalBredde = deler.reduce((s, d) => s + boksbredde(d), 0);
  const skala = (bredde - 20) / totalBredde;
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox={`0 0 ${bredde} ${h + 40}`} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label={`Adresseformat med ${f.adressebit} bit: ${deler.map(d => `${d.navn} ${d.bits} bit`).join(", ")}`}>
      {deler.map((d, k) => {
        const w = boksbredde(d) * skala;
        const r = rollefarge(d.rolle);
        const x0 = x;
        x += w;
        const verdi = adr !== undefined ? splitt(adr, f) : null;
        const tekst = verdi
          ? d.navn === "Tag" ? verdi.tag.toString(2).padStart(d.bits, "0")
          : d.navn === "Indeks" ? verdi.indeks.toString(2).padStart(d.bits, "0")
          : verdi.offset.toString(2).padStart(d.bits, "0")
          : null;
        return (
          <g key={k}>
            <rect x={x0 + 2} y={20} width={w - 4} height={44} rx={8} fill={r.fill} stroke={r.stroke} strokeWidth={2} />
            <text x={x0 + w / 2} y={40} textAnchor="middle" style={{ fill: r.text, fontSize: 15, fontWeight: 700 }}>{d.navn}</text>
            <text x={x0 + w / 2} y={58} textAnchor="middle" style={{ fill: r.text, fontSize: 12 }}>{d.bits} bit</text>
            {visBits && (
              <text x={x0 + w / 2} y={86} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>
                bit {d.til}–{d.fra}
              </text>
            )}
            {tekst && (
              <text x={x0 + w / 2} y={108} textAnchor="middle" style={{ fill: r.text, fontSize: 13, fontWeight: 600 }}>{tekst}</text>
            )}
          </g>
        );
      })}
    </svg></div>
  );
}

// Tall med så mange desimaler som trengs, opptil fire, uten etterfølgende nuller.
const kortDesimal = (n: number) => Number(n.toFixed(4)).toString().replace(".", ",");

// Minnetypene på logaritmisk skala. Verdiene er typiske tall for 2020 fra læreboken (tabell i kapittel 5.2).
const MINNETYPER = [
  { navn: "SRAM", lav: 0.5, hoy: 2.5, enhet: "ns", pris: "$500–$1000 per GiB", volatil: true },
  { navn: "DRAM", lav: 50, hoy: 70, enhet: "ns", pris: "$3–$6 per GiB", volatil: true },
  { navn: "Flash", lav: 5000, hoy: 50000, enhet: "ns", pris: "$0,06–$0,12 per GiB", volatil: false },
  { navn: "Magnetisk disk", lav: 5000000, hoy: 20000000, enhet: "ns", pris: "$0,01–$0,02 per GiB", volatil: false },
];

export function FigurMinnetyper() {
  const w = 640;
  const rad = 56;
  const venstre = 150;
  const hoyre = 620;
  const logLav = Math.log10(0.1);
  const logHoy = Math.log10(3e7);
  const x = (ns: number) => venstre + ((Math.log10(ns) - logLav) / (logHoy - logLav)) * (hoyre - venstre);
  const akse = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000];
  const etikett = (ns: number) => (ns >= 1e6 ? `${ns / 1e6} ms` : ns >= 1e3 ? `${ns / 1e3} µs` : `${ns} ns`);
  const h = 60 + MINNETYPER.length * rad + 50;
  const minne = rolleStil(ROLLE_FOR.minne);
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="Typisk aksesstid for SRAM, DRAM, flash og magnetisk disk, på logaritmisk skala">
      <text x={venstre} y={22} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 700 }}>Typisk aksesstid (logaritmisk skala)</text>
      {akse.map(a => (
        <g key={a}>
          <line x1={x(a)} y1={36} x2={x(a)} y2={h - 40} stroke="var(--line)" strokeDasharray="3 4" />
          <text x={x(a)} y={h - 22} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>{etikett(a)}</text>
        </g>
      ))}
      {MINNETYPER.map((m, k) => {
        const y = 50 + k * rad;
        return (
          <g key={m.navn}>
            <text x={venstre - 10} y={y + 18} textAnchor="end" style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>{m.navn}</text>
            <rect x={x(m.lav)} y={y + 4} width={Math.max(x(m.hoy) - x(m.lav), 6)} height={18} rx={4} fill={minne.bg} stroke={minne.c} strokeWidth={2} />
            <text x={x(m.hoy) + 6} y={y + 18} style={{ fill: "var(--muted)", fontSize: 12 }}>
              {m.volatil ? "volatil" : "ikke-volatil"}
            </text>
          </g>
        );
      })}
    </svg></div>
  );
}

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
      <svg viewBox={`0 0 ${w} 130`} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label={`Gjennomsnittlig aksesstid ${total.toFixed(2)} klokkesykler, delt i bidrag fra hvert nivå`}>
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
      <text x={x0} y={20} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 700 }}>Gjennomsnittlig aksesstid: {total.toFixed(2).replace(".", ",")} klokkesykler</text>
      <text x={x0} y={100} style={{ fill: "var(--muted)", fontSize: 12 }}>
        {trinn.map(t => `${t.navn}: ${kortDesimal(t.andel)} × ${t.latens}`).join("  ·  ")}
      </text>
    </svg></div>
  );
}

// Tegning av hurtigbufferens linjer. Brukes både i simulering og i utfyllingsbrettene.
export function Linjebrett({
  linjer, aktivSett, aktivVei, hendelse, visDirty,
}: {
  linjer: Linje[][];
  aktivSett?: number;
  aktivVei?: number | null;
  hendelse?: "treff" | "bom" | "innlasting" | null;
  visDirty?: boolean;
}) {
  const rader = linjer.length;
  const rad = 38;
  const kol = linjer[0]?.length ?? 1;
  const w = 600;
  const h = 56 + rader * rad + 12;
  const kolBredde = (w - 150) / kol;
  const hendelseRolle = hendelse === "treff" ? HENDELSE_ROLLE.treff : hendelse === "bom" ? HENDELSE_ROLLE.bom : hendelse === "innlasting" ? HENDELSE_ROLLE.innlasting : null;
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="Linjene i hurtigbufferen med gyldig-bit, tag og dirty-bit">
      <text x={10} y={22} style={{ fill: "var(--muted)", fontSize: 12 }}>Sett</text>
      {Array.from({ length: kol }, (_, v) => (
        <text key={v} x={150 + v * kolBredde + kolBredde / 2} y={22} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>
          {kol === 1 ? "Linje" : `Vei ${v}`}
        </text>
      ))}
      {linjer.map((rad2, s) =>
        rad2.map((l, v) => {
          const y = 36 + s * rad;
          const x = 150 + v * kolBredde + 4;
          const aktiv = aktivSett === s && (aktivVei === v || aktivVei === undefined);
          const r = aktiv && hendelseRolle ? hendelseRolle : null;
          const stil = r ? rolleStil(r) : { bg: "var(--surface)", c: "var(--line)", tekst: "var(--fg)" };
          return (
            <g key={`${s}-${v}`}>
              <rect x={x} y={y} width={kolBredde - 8} height={rad - 6} rx={6} fill={stil.bg} stroke={stil.c} strokeWidth={aktiv ? 3 : 1.5} />
              <text x={x + 8} y={y + 20} style={{ fill: stil.tekst, fontSize: 13 }}>
                {l.gyldig ? `gyldig · tag ${l.tag.toString(2)}` : "tom"}
                {visDirty && l.gyldig && l.dirty ? " · dirty" : ""}
              </text>
              <text x={10} y={y + 20} style={{ fill: "var(--fg)", fontSize: 13, fontWeight: aktiv ? 700 : 400 }}>{s}</text>
            </g>
          );
        }),
      )}
    </svg></div>
  );
}

// Assosiativitet: adressen velger sett, og alle veiene i settet sammenlignes samtidig.
export function FigurAssosiativ() {
  const veier = [0, 1, 2, 3];
  const w = 640;
  const kolX = (v: number) => 110 + v * 120;
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox={`0 0 ${w} 260`} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="Fire-veis settassosiativ cache: indeks velger et sett, og tag sammenlignes med alle fire veier">
      <defs>
        <marker id="f10-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
        </marker>
      </defs>
      <rect x={10} y={20} width={90} height={46} rx={8} fill={rolleStil(DEL_ROLLE.indeks).bg} stroke={rolleStil(DEL_ROLLE.indeks).c} strokeWidth={2} />
      <text x={55} y={40} textAnchor="middle" style={{ fill: rolleStil(DEL_ROLLE.indeks).tekst, fontSize: 14, fontWeight: 700 }}>Indeks</text>
      <text x={55} y={58} textAnchor="middle" style={{ fill: rolleStil(DEL_ROLLE.indeks).tekst, fontSize: 12 }}>velger sett</text>
      <rect x={10} y={150} width={90} height={46} rx={8} fill={rolleStil(DEL_ROLLE.tag).bg} stroke={rolleStil(DEL_ROLLE.tag).c} strokeWidth={2} />
      <text x={55} y={170} textAnchor="middle" style={{ fill: rolleStil(DEL_ROLLE.tag).tekst, fontSize: 14, fontWeight: 700 }}>Tag</text>
      <text x={55} y={188} textAnchor="middle" style={{ fill: rolleStil(DEL_ROLLE.tag).tekst, fontSize: 12 }}>sammenlignes</text>
      {veier.map(v => (
        <g key={v}>
          <rect x={kolX(v) - 40} y={20} width={80} height={46} rx={8} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.5} />
          <text x={kolX(v)} y={40} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 600 }}>Vei {v}</text>
          <text x={kolX(v)} y={58} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>gyldig · tag</text>
          <path d={`M${kolX(v)},66 V${128}`} stroke="var(--muted)" strokeWidth={2} fill="none" markerEnd="url(#f10-pil)" />
          <rect x={kolX(v) - 26} y={130} width={52} height={36} rx={18} fill={rolleStil(DEL_ROLLE.tag).bg} stroke={rolleStil(DEL_ROLLE.tag).c} strokeWidth={2} />
          <text x={kolX(v)} y={153} textAnchor="middle" style={{ fill: rolleStil(DEL_ROLLE.tag).tekst, fontSize: 13, fontWeight: 700 }}>=</text>
        </g>
      ))}
      <path d="M100,43 H130" stroke="var(--muted)" strokeWidth={2} fill="none" markerEnd="url(#f10-pil)" />
      <path d="M100,173 H130" stroke="var(--muted)" strokeWidth={2} fill="none" markerEnd="url(#f10-pil)" />
      <text x={w - 10} y={250} textAnchor="end" style={{ fill: "var(--muted)", fontSize: 12 }}>
        Treff hvis én av veiene har gyldig = 1 og lik tag.
      </text>
    </svg></div>
  );
}

// Skriveprinsipper: hva som skjer med cachen og minnet, for write-through og write-back.
export function FigurSkriving({ politikk }: { politikk: "tilbake" | "gjennom" }) {
  const w = 640;
  const h = 150;
  const boks = (x: number, y: number, t: string, sub: string, r: Rolle) => {
    const s = rolleStil(r);
    return (
      <g key={t}>
        <rect x={x} y={y} width={150} height={56} rx={10} fill={s.bg} stroke={s.c} strokeWidth={2} />
        <text x={x + 75} y={y + 24} textAnchor="middle" style={{ fill: s.tekst, fontSize: 14, fontWeight: 700 }}>{t}</text>
        <text x={x + 75} y={y + 43} textAnchor="middle" style={{ fill: s.tekst, fontSize: 12 }}>{sub}</text>
      </g>
    );
  };
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label={politikk === "gjennom" ? "Write-through: skrivingen går til cache og minne med en gang" : "Write-back: skrivingen går til cache, og minnet oppdateres når blokka kastes ut"}>
      <defs>
        <marker id="f10-skriv" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
        </marker>
      </defs>
      {boks(10, 46, "Prosessor", "skriver verdi", ROLLE_FOR.instruksjon)}
      {boks(245, 46, "Hurtigbuffer", politikk === "gjennom" ? "oppdaterer blokka" : "setter dirty = 1", ROLLE_FOR.kilde)}
      {boks(480, 46, "Minne", politikk === "gjennom" ? "oppdateres med en gang" : "oppdateres ved utkasting", ROLLE_FOR.minne)}
      <path d="M160,74 H245" stroke="var(--muted)" strokeWidth={2} fill="none" markerEnd="url(#f10-skriv)" />
      <path d={politikk === "gjennom" ? "M395,74 H480" : "M395,74 H480"} stroke={politikk === "gjennom" ? rolleStil(HENDELSE_ROLLE.bom).c : "var(--muted)"} strokeWidth={politikk === "gjennom" ? 3 : 1.5} strokeDasharray={politikk === "gjennom" ? undefined : "6 5"} fill="none" markerEnd="url(#f10-skriv)" />
      <text x={w / 2} y={h - 14} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>
        {politikk === "gjennom" ? "Hver skriving går til minnet. Ingen dirty bit trengs." : "Bare utkastede dirty blokker skrives til minnet."}
      </text>
    </svg></div>
  );
}

// Integrasjon i samlebåndet: instruksjonshurtigbuffer i IF og datahurtigbuffer i MEM.
export function FigurIntegrasjon() {
  const w = 640;
  const steg = [
    { navn: "IF", sub: "instruksjon", bu: "Instruksjons-\nhurtigbuffer", r: ROLLE_FOR.instruksjon },
    { navn: "ID", sub: "dekodes", bu: "", r: ROLLE_FOR.kilde },
    { navn: "EX", sub: "ALU", bu: "", r: ROLLE_FOR.valg },
    { navn: "MEM", sub: "data", bu: "Datahurtig-\nbuffer", r: ROLLE_FOR.minne },
    { navn: "WB", sub: "skriver", bu: "", r: ROLLE_FOR.mål },
  ];
  const bredde = 110;
  return (
    <div className="t4160-f10-figur-boks">
      <svg viewBox={`0 0 ${w} 170`} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="Samlebånd med instruksjonshurtigbuffer i IF og datahurtigbuffer i MEM">
      {steg.map((s, k) => {
        const x = 10 + k * 125;
        const st = rolleStil(s.r);
        return (
          <g key={s.navn}>
            <rect x={x} y={40} width={bredde} height={56} rx={10} fill={st.bg} stroke={st.c} strokeWidth={2} />
            <text x={x + bredde / 2} y={62} textAnchor="middle" style={{ fill: st.tekst, fontSize: 15, fontWeight: 700 }}>{s.navn}</text>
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
      <svg viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg" role="img" className="t4160-f10-svg" aria-label="Rekkefølgen matriseelementene skrives i">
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
