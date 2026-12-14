import { useId, type ReactElement } from "react";
import { ROLLE_FOR, brikkeStil, rolleStil } from "./farger";

// Klokkesyklusoversikten: instruksjonene står nedover, klokkesyklusene står bortover, og hver celle viser steget.
// Den er standard for alle samlebåndseksempler i TDT4160, både i forelesningene og i eksamensbanken.
// Komponenten tegner bare det den får inn. Rader kommer fra en simulering eller fra en ideell tidfesting.

export type KlokkeSteg = "I" | "D" | "S" | "E" | "M" | "W" | "F";
export type KlokkeCelle = { c: number; s: KlokkeSteg };
export type KlokkeKilde = { reg: number; fra: string; produsent: number | null; feil: boolean };
export type KlokkeRad = {
  navn: string;
  tekst: string;
  k: number | null;
  celler: KlokkeCelle[];
  kilder?: KlokkeKilde[];
  feilVei?: boolean;
};

// Hva som skal tegnes i tillegg til cellene.
export type KlokkeVisning = {
  // Oransje pil fra der verdien ligger (EX/MEM eller MEM/WB) til EX i den som bruker den.
  videresending?: boolean;
  // Stiplet pil fra der registeret skrives (WB) til der det leses (ID), for alle avhengigheter.
  avhengighet?: boolean;
  // Rød markering på lesinger som får feil verdi.
  feil?: boolean;
};

const STEG_TEKST: Record<KlokkeSteg, string> = { I: "IF", D: "ID", E: "EX", M: "MEM", W: "WB", S: "stans", F: "tømt" };
const ROLLE_FOR_STEG: Record<KlokkeSteg, string> = {
  I: ROLLE_FOR.instruksjon,
  D: ROLLE_FOR.kilde,
  E: ROLLE_FOR.valg,
  M: ROLLE_FOR.minne,
  W: ROLLE_FOR.mål,
  S: ROLLE_FOR.tilstand,
  F: ROLLE_FOR.tilstand,
};
const FEIL = "#b91c1c";

const LABEL_B = 214;
const KOL_B = 44;
const HODE_H = 26;
const RAD_H = 34;
const CELLE_H = 26;

export function Klokkeoversikt({ rader, sykler, visning = {}, aktiv, tittel, forklaring = true }: {
  rader: KlokkeRad[];
  sykler: number;
  visning?: KlokkeVisning;
  // Klokkesyklusen som er markert i en stegvis gjennomgang.
  aktiv?: number;
  tittel: string;
  forklaring?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const bredde = LABEL_B + sykler * KOL_B + 8;
  const hoyde = HODE_H + rader.length * RAD_H + 6;
  const x = (c: number) => LABEL_B + (c - 1) * KOL_B;
  const cx = (c: number) => x(c) + KOL_B / 2;
  const cy = (i: number) => HODE_H + i * RAD_H + RAD_H / 2;

  const rad = (k: number | null) => (k === null ? -1 : rader.findIndex(r => r.k === k));

  // Videresendingspiler: fra EX/MEM eller MEM/WB i samme sykel som EX i den som bruker verdien.
  const piler: ReactElement[] = [];
  if (visning.videresending) {
    rader.forEach((r, i) => {
      if (r.feilVei || !r.kilder) return;
      const ex = r.celler.find(k => k.s === "E");
      if (!ex) return;
      for (const kd of r.kilder) {
        if (kd.produsent === null || kd.feil) continue;
        const j = rad(kd.produsent);
        if (j < 0) continue;
        const kilde = rader[j].celler.find(k => k.c === ex.c && (k.s === "M" || k.s === "W"));
        if (!kilde) continue;
        const x1 = x(ex.c) + KOL_B - 6;
        const y1 = cy(j);
        const y2 = cy(i);
        const dy = (y2 - y1) / 3;
        piler.push(
          <path key={`v${i}-${kd.reg}-${j}-${piler.length}`} d={`M ${x1} ${y1} C ${x1 + 16} ${y1 + dy}, ${x1 + 16} ${y2 - dy}, ${x1} ${y2}`}
            fill="none" stroke={rolleStil(ROLLE_FOR.valg).c} strokeWidth={2.2} markerEnd={`url(#${id}-o)`} />,
        );
      }
    });
  }

  // Avhengighetspiler: fra der registeret skrives (WB) til lesingen i ID.
  if (visning.avhengighet) {
    rader.forEach((r, i) => {
      if (r.feilVei || !r.kilder) return;
      const de = r.celler.find(k => k.s === "D");
      if (!de) return;
      for (const kd of r.kilder) {
        if (kd.produsent === null) continue;
        const j = rad(kd.produsent);
        if (j < 0) continue;
        const wj = rader[j].celler.find(k => k.s === "W");
        if (!wj) continue;
        const x1 = cx(wj.c);
        const y1 = cy(j) + CELLE_H / 2;
        const x2 = cx(de.c);
        const y2 = cy(i) - CELLE_H / 2;
        const farge = kd.feil ? FEIL : rolleStil(ROLLE_FOR.kilde2).c;
        piler.push(
          <path key={`a${i}-${kd.reg}-${j}-${piler.length}`} d={`M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`}
            fill="none" stroke={farge} strokeWidth={1.8} strokeDasharray="5 4" markerEnd={`url(#${id}-${kd.feil ? "f" : "a"})`} />,
        );
      }
    });
  }

  return (
    <figure className="t4160-kl" aria-label={tittel}>
      <div className="t4160-kl-scroll">
        <svg width={bredde} height={hoyde} viewBox={`0 0 ${bredde} ${hoyde}`} role="img" aria-label={tittel} className="t4160-kl-svg">
          <defs>
            <marker id={`${id}-o`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill={rolleStil(ROLLE_FOR.valg).c} />
            </marker>
            <marker id={`${id}-a`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill={rolleStil(ROLLE_FOR.kilde2).c} />
            </marker>
            <marker id={`${id}-f`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill={FEIL} />
            </marker>
          </defs>

          {aktiv !== undefined && (
            <rect x={x(aktiv)} y={0} width={KOL_B} height={hoyde} rx={6} fill={rolleStil(ROLLE_FOR.tilstand).bg} opacity={0.85} />
          )}

          {Array.from({ length: sykler }, (_, i) => i + 1).map(c => (
            <text key={`h${c}`} x={cx(c)} y={HODE_H - 9} textAnchor="middle" fontSize={12} fontWeight={aktiv === c ? 800 : 600} fill="var(--muted)">{c}</text>
          ))}
          <text x={6} y={HODE_H - 9} fontSize={11} fill="var(--muted)">Instruksjon / sykel</text>

          {rader.map((r, i) => (
            <g key={`r${i}`}>
              <text x={6} y={cy(i) + 4} fontSize={12} fill={r.feilVei ? "var(--muted)" : "var(--fg)"} fontStyle={r.feilVei ? "italic" : "normal"}>
                {r.feilVei ? <tspan>Feil vei (tømt)</tspan> : (
                  <>
                    <tspan fontWeight={800}>{r.navn}</tspan>
                    <tspan dx={6} fontFamily="ui-monospace, monospace">{r.tekst}</tspan>
                  </>
                )}
              </text>
              {r.celler.map(k => {
                const rs = rolleStil(ROLLE_FOR_STEG[k.s]);
                const feilLesing = visning.feil && k.s === "D" && !!r.kilder?.some(kd => kd.feil);
                const tomt = k.s === "F";
                const stil = tomt ? { fill: "transparent", stroke: FEIL } : { fill: rs.bg, stroke: rs.c };
                return (
                  <g key={`c${i}-${k.c}`}>
                    <rect x={x(k.c) + 3} y={cy(i) - CELLE_H / 2} width={KOL_B - 6} height={CELLE_H} rx={6}
                      style={{ fill: stil.fill, stroke: feilLesing ? FEIL : stil.stroke, strokeWidth: feilLesing ? 2.5 : 1.6, strokeDasharray: tomt || k.s === "S" ? "4 3" : undefined }} />
                    <text x={cx(k.c)} y={cy(i) + 4} textAnchor="middle" fontSize={k.s === "M" || k.s === "S" || k.s === "F" ? 9 : 10} fontWeight={700}
                      fill={tomt ? FEIL : feilLesing ? FEIL : rs.tekst}>
                      {feilLesing ? "ID!" : STEG_TEKST[k.s]}
                    </text>
                  </g>
                );
              })}
            </g>
          ))}

          {piler}
        </svg>
      </div>
      {forklaring && (
        <figcaption className="t4160-kl-forklaring">
          <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.instruksjon)}>IF: hentes</span>
          <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.kilde)}>ID: leses</span>
          <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.valg)}>EX: regnes ut</span>
          <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.minne)}>MEM: minne</span>
          <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.mål)}>WB: skrives</span>
          <span className="t4160-chip" style={brikkeStil(ROLLE_FOR.tilstand)}>stans</span>
          <span className="t4160-chip" style={{ color: FEIL, border: `1px dashed ${FEIL}` }}>tømt (flush)</span>
          <span className="t4160-chip" style={{ color: FEIL, border: `1px solid ${FEIL}` }}>feil verdi</span>
          {visning.videresending && <span className="t4160-chip">oransje pil: videresending</span>}
          {visning.avhengighet && <span className="t4160-chip">stiplet pil: avhengighet</span>}
        </figcaption>
      )}
    </figure>
  );
}

