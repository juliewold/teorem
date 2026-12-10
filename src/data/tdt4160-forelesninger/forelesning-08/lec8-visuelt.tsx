import type { CSSProperties } from "react";
import { ROLLE_FOR, brikkeStil, rolleStil } from "../shared/farger";
import { STEG_ROLLE } from "../forelesning-07/lec7-oppsett";
import { type Resultat, type Celle } from "./lec8-logikk";

// Figurer og tidsdiagram i forelesning 8. Fargene er de samme som i forelesning 7: IF, ID, EX, MEM og WB
// har faste farger. Stans (boble), feil vei og videresending har egne, nedtonede markeringer.

function cellStil(s: Celle["s"]): CSSProperties {
  switch (s) {
    case "I": return brikkeStil(STEG_ROLLE.IF);
    case "D": return brikkeStil(STEG_ROLLE.ID);
    case "E": return brikkeStil(STEG_ROLLE.EX);
    case "M": return brikkeStil(STEG_ROLLE.MEM);
    case "W": return brikkeStil(STEG_ROLLE.WB);
    case "S": return { border: "1px dashed var(--muted)", color: "var(--muted)", background: "transparent" };
    case "F": return { border: "1px dashed var(--f3-minne-side, #b91c1c)", color: "var(--f3-minne-side, #b91c1c)", background: "transparent", textDecoration: "line-through" };
  }
}

const CELLE_NAVN: Record<Celle["s"], string> = {
  I: "henting (IF)",
  D: "dekoding og registerlesing (ID)",
  S: "stans, boble i EX",
  E: "utførelse (EX)",
  M: "minne (MEM)",
  W: "skriving til register (WB)",
  F: "tømt (flush), ikke utført",
};

// Samlebåndsdiagram: en rad per instruksjon, en kolonne per sykel. Feil vei vises med tømt-markering.
export function Diagram({ sim, sykel, etikett }: { sim: Resultat; sykel?: number; etikett: string }) {
  const sykler = sim.sykler;
  return (
    <div className="t4160-f8-scroll">
    <div className="t4160-f7-diagram t4160-f8-diagram" style={{ gridTemplateColumns: `minmax(170px, max-content) repeat(${sykler}, minmax(34px, 1fr))` }} role="table" aria-label={etikett}>
      <div className="t4160-f7-celle t4160-f7-hode" role="columnheader">Instruksjon</div>
      {Array.from({ length: sykler }, (_, c) => (
        <div key={c} className={`t4160-f7-celle t4160-f7-hode${c + 1 === sykel ? " is-aktiv" : ""}`} role="columnheader">{c + 1}</div>
      ))}
      {sim.rader.map((rad, i) => (
        <div key={i} className="t4160-f7-rad-diagram" style={{ display: "contents" }}>
          <div className={`t4160-f7-celle t4160-f7-instr${rad.feilVei ? " t4160-f8-feilvei" : ""}`} role="rowheader">
            {rad.feilVei ? <span className="t4160-f8-tekst-dempet">{rad.navn}</span> : <code>{rad.navn}</code>} {rad.feilVei ? "" : rad.tekst}
          </div>
          {Array.from({ length: sykler }, (_, c) => {
            const cel = rad.celler.find(x => x.c === c + 1);
            return (
              <div key={c} className={`t4160-f7-celle${c + 1 === sykel ? " is-aktiv" : ""}`} role="cell">
                {cel && <span className="t4160-chip" style={cellStil(cel.s)} title={CELLE_NAVN[cel.s]}>{cel.s}</span>}
              </div>
            );
          })}
        </div>
      ))}
    </div>
    </div>
  );
}

export function Tegnforklaring() {
  return (
    <ul className="t4160-f8-forklaring" aria-label="Forklaring av tegnene i diagrammet">
      {(Object.keys(CELLE_NAVN) as Celle["s"][]).map(s => (
        <li key={s}><span className="t4160-chip" style={cellStil(s)}>{s}</span> {CELLE_NAVN[s]}</li>
      ))}
    </ul>
  );
}

// Videresending: ALU i EX kan få verdien fra EX/MEM eller MEM/WB i stedet for registerfila.
// Registrene mellom stegene står på skillelinjene, og forwarding-banene går fra registerutgangen til ALU i EX.
export function FigurVideresending() {
  const steg = [
    { navn: "IF", x: 20 }, { navn: "ID", x: 180 }, { navn: "EX", x: 340 }, { navn: "MEM", x: 500 }, { navn: "WB", x: 660 },
  ];
  const register = [
    { navn: "IF/ID", x: 160 }, { navn: "ID/EX", x: 320 }, { navn: "EX/MEM", x: 480 }, { navn: "MEM/WB", x: 640 },
  ];
  const alu = 370;
  return (
    <svg viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Videresending fra EX/MEM og MEM/WB til ALU-inngangene i EX" className="t4160-f8-svg">
      <defs>
        <marker id="f8-pil-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={`var(--f3-${ROLLE_FOR.kilde}-side)`} />
        </marker>
        <marker id="f8-pil-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={`var(--f3-${ROLLE_FOR.kilde2}-side)`} />
        </marker>
      </defs>
      {steg.map(s => (
        <g key={s.navn}>
          <rect x={s.x} y={50} width={120} height={60} rx={10} style={{ fill: `var(--f3-${STEG_ROLLE[s.navn as "IF"]}-bg)`, stroke: `var(--f3-${STEG_ROLLE[s.navn as "IF"]}-side)` }} strokeWidth={2} />
          <text x={s.x + 60} y={86} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fill: `var(--f3-${STEG_ROLLE[s.navn as "IF"]}-tekst)`, fontWeight: 700, fontSize: 18 }}>{s.navn}</text>
        </g>
      ))}
      {register.map(r => (
        <g key={r.navn}>
          <rect x={r.x - 6} y={44} width={12} height={72} fill="var(--muted)" opacity={0.7} />
          <text x={r.x} y={34} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 12 }}>{r.navn}</text>
        </g>
      ))}
      <text x={alu} y={112} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 11, fill: "var(--muted)" }}>ALU</text>

      <path d={`M480,116 V200 H${alu - 20} V112`} fill="none" stroke={`var(--f3-${ROLLE_FOR.kilde}-side)`} strokeWidth={3} markerEnd="url(#f8-pil-a)" />
      <path d={`M640,116 V240 H${alu + 20} V112`} fill="none" stroke={`var(--f3-${ROLLE_FOR.kilde2}-side)`} strokeWidth={3} strokeDasharray="7 5" markerEnd="url(#f8-pil-b)" />
      <text x={490} y={176} className="t4160-f8-svg-tekst" style={{ fontSize: 12, fill: `var(--f3-${ROLLE_FOR.kilde}-side)` }}>10: EX/MEM</text>
      <text x={650} y={196} className="t4160-f8-svg-tekst" style={{ fontSize: 12, fill: `var(--f3-${ROLLE_FOR.kilde2}-side)` }}>01: MEM/WB</text>

      <text x={alu} y={262} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 12, fill: "var(--muted)" }}>Registerfila gir 00 (ingen videresending)</text>
    </svg>
  );
}

// Avbrudd: en instruksjon i EX gir en unntak. Instruksjonene etter den tømmes, og PC blir satt til unntaksrutinen.
export function FigurAvbrudd() {
  const steg = [
    { navn: "IF", tekst: "I4 (nyere) tømmes", tom: true },
    { navn: "ID", tekst: "I3 (nyere) tømmes", tom: true },
    { navn: "EX", tekst: "I2 gir unntak", tom: false, unntak: true },
    { navn: "MEM", tekst: "I1 (eldre) fullføres", tom: false },
    { navn: "WB", tekst: "I0 (eldst) fullføres", tom: false },
  ];
  return (
    <div className="t4160-f8-avbrudd" role="img" aria-label="Unntak i EX: eldre instruksjoner fullføres, og nyere instruksjoner tømmes">
      <div className="t4160-f8-avbrudd-rad">
        {steg.map(s => (
          <div key={s.navn} className={`t4160-f8-avbrudd-steg${s.tom ? " is-tom" : ""}${s.unntak ? " is-unntak" : ""}`} style={s.tom ? undefined : brikkeStil(STEG_ROLLE[s.navn as "IF"])}>
            <strong>{s.navn}</strong>
            <span>{s.tekst}</span>
          </div>
        ))}
      </div>
      <p className="t4160-f8-tekst-dempet">
        Eldre instruksjoner fullføres og lagrer sine resultater. Nyere instruksjoner tømmes, slik at tilstanden ser ut som om de ikke er startet. SEPC lagrer adressen til I2, og SCAUSE forteller årsaken.
      </p>
    </div>
  );
}

// Brikke for den korte fargelisten i teksten.
export function RolleBrikke({ rolle, tekst }: { rolle: Parameters<typeof rolleStil>[0]; tekst: string }) {
  return <span className="t4160-chip" style={brikkeStil(rolle)}>{tekst}</span>;
}
