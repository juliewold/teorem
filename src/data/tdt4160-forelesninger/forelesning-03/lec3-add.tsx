import { useState } from "react";
import { rolleStil } from "./lec3-farger";
import { SimIntro } from "../shared/simulering";

// «Hva gjør instruksjonen?» for add t3, t1, t2: kode, registre med verdier, piler inn i en operasjon,
// og resultatet i destinasjonsregisteret. Samme farger som i maskinkoden (se lec3-farger.ts).

const VERDIER = [
  { t1: 5, t2: 3 },
  { t1: 12, t2: 30 },
];

const STEG = ["Instruksjonen", "Kildene", "Operasjonen", "Målet"];
const TEKST = [
  "add betyr å legge sammen. t3 er målet, og t1 og t2 er kildene.",
  "Verdiene i t1 og t2 leses. Registrene endres ikke.",
  "Maskinen legger sammen de to verdiene.",
  "Summen skrives til t3. t1 og t2 er uendret.",
];

// Linjen står som i oppgaven (ABI-navn). Rollene er de samme som i kodingen.
const DELER: { tekst: string; rolle?: string }[] = [
  { tekst: "add", rolle: "opcode" }, { tekst: " " },
  { tekst: "t3", rolle: "rd" }, { tekst: ", " },
  { tekst: "t1", rolle: "rs1" }, { tekst: ", " },
  { tekst: "t2", rolle: "rs2" },
];
const LINJE = DELER.map(d => d.tekst).join("");
// Operasjonen er en sirkel i midten. Pilene går til kanten, ikke inn i sirkelen.
const CX = 530;
const CY = 112;
const R = 34;

function Kort({ x, y, rolle, navn, verdi, vis }: { x: number; y: number; rolle: string; navn: string; verdi: string; vis: boolean }) {
  const s = rolleStil(rolle);
  return (
    <g>
      <rect x={x} y={y} width={150} height={64} rx={14}
        style={vis ? { fill: s.bg, stroke: s.c, strokeWidth: 1.5 } : { fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 1.5, strokeDasharray: "5 4" }} />
      <text x={x + 14} y={y + 22} style={{ fill: vis ? s.tekst : "var(--muted)", fontSize: 13, fontWeight: 700 }}>{navn}</text>
      <text x={x + 14} y={y + 50} style={{ fill: vis ? s.tekst : "var(--muted)", fontSize: 22, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{verdi}</text>
    </g>
  );
}

export function AddLab() {
  const [steg, setSteg] = useState(0);
  const [verdiNr, setVerdiNr] = useState(0);
  const { t1, t2 } = VERDIER[verdiNr];
  const sum = t1 + t2;
  const tekstSteg = [
    TEKST[0],
    `Verdiene i t1 og t2 leses. t1 = ${t1} og t2 = ${t2}. Registrene endres ikke.`,
    `Maskinen regner ut ${t1} + ${t2} = ${sum}.`,
    `Summen ${sum} skrives til t3. t1 og t2 er uendret.`,
  ];

  // Verdiene i kildene vises fra start. Pilene og operasjonen kommer i de neste stegene.
  const kilder = true;
  const pilerSynlige = steg >= 1;
  const sumSynlig = steg >= 2;
  const resultat = steg >= 3;

  return (
    <section className="t4160-lab is-lett" aria-label="Hva gjør instruksjonen add">
      <SimIntro eksempel={"add t3, t1, t2: legg sammen to registre og skriv summen til et tredje."} gitt={"Verdiene i t1 og t2, valgt i simuleringen. Egne eksempler, ikke eksamensoppgave."} finn={"Summen i t3, og at t1 og t2 er uendret."} />
      <div className="t4160-lab-steg">
        <span className="t4160-lab-teller">Steg {steg + 1} av 4</span>
        <h4 className="t4160-lab-tittel">{STEG[steg]}</h4>
      </div>
      <p className="t4160-lab-tekst">{tekstSteg[steg]}</p>

      <div className="t4160-lab-figur">
        <svg viewBox="0 0 770 220" className="t4160-add-fig" role="img" aria-label={`Figur: ${LINJE}. t1 = ${t1}, t2 = ${t2}, t3 = ${resultat ? sum : "ukjent"}`}>
          <defs>
            {(["rs1", "rs2", "rd"] as const).map(r => (
              <marker key={r} id={`add-pil-${r}`} viewBox="0 0 10 10" refX={9} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: rolleStil(r).side }} />
              </marker>
            ))}
          </defs>

          {/* Kodevinduet */}
          <rect x={20} y={24} width={250} height={120} rx={14} style={{ fill: "var(--surface)", stroke: "var(--line)", strokeWidth: 1.5 }} />
          <text x={36} y={48} style={{ fill: "var(--muted)", fontSize: 12, fontWeight: 700 }}>assembly</text>
          <text x={36} y={102} fontFamily="ui-monospace, Menlo, monospace" style={{ fontSize: 20 }}>
            {DELER.map((d, n) => (
              <tspan key={n} style={d.rolle ? { fill: rolleStil(d.rolle).side, fontWeight: 800 } : { fill: "var(--fg)" }}>{d.tekst}</tspan>
            ))}
          </text>

          {/* Kildene, til venstre for operasjonen */}
          <Kort x={300} y={40} rolle="rs1" navn="t1 · kilde" verdi={String(t1)} vis={kilder} />
          <Kort x={300} y={150} rolle="rs2" navn="t2 · kilde" verdi={String(t2)} vis={kilder} />

          {/* Piler fra kildene inn i operasjonen */}
          {pilerSynlige && (
            <g>
              <path d={`M 450 72 C 480 72, 485 92, 497 96`} fill="none" style={{ stroke: rolleStil("rs1").side }} strokeWidth={2.5} markerEnd="url(#add-pil-rs1)" />
              <path d={`M 450 182 C 480 182, 485 132, 497 128`} fill="none" style={{ stroke: rolleStil("rs2").side }} strokeWidth={2.5} markerEnd="url(#add-pil-rs2)" />
            </g>
          )}

          {/* Operasjonen */}
          <circle cx={CX} cy={CY} r={R} style={{ fill: rolleStil("opcode").bg, stroke: rolleStil("opcode").c, strokeWidth: sumSynlig ? 3 : 2 }} />
          <text x={CX} y={CY + 10} textAnchor="middle" style={{ fill: rolleStil("opcode").tekst, fontSize: 30, fontWeight: 800 }}>+</text>
          {sumSynlig && (
            <text x={CX} y={CY - R - 14} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 16, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
              {`${t1} + ${t2} = ${sum}`}
            </text>
          )}

          {/* Pil fra operasjonen til målet */}
          {resultat && (
            <path d={`M ${CX + R} ${CY} C 575 ${CY}, 580 128, 606 128`} fill="none" style={{ stroke: rolleStil("rd").side }} strokeWidth={2.5} markerEnd="url(#add-pil-rd)" />
          )}

          {/* Målregisteret */}
          <Kort x={610} y={96} rolle="rd" navn="t3 · mål" verdi={resultat ? String(sum) : "?"} vis={resultat} />
        </svg>
      </div>

      <div className="t4160-lab-verdier" role="group" aria-label="Velg verdier i kildene">
        <span className="t4160-lab-ref-tittel">Verdier:</span>
        {VERDIER.map((v, n) => (
          <button key={n} type="button" aria-pressed={n === verdiNr} className={`t4160-eks${n === verdiNr ? " is-valgt" : ""}`} onClick={() => setVerdiNr(n)}>
            t1 = {v.t1}, t2 = {v.t2}
          </button>
        ))}
      </div>

      <div className="t4160-lab-kontroll">
        <button type="button" onClick={() => setSteg(s => Math.max(0, s - 1))} disabled={steg === 0}>Forrige</button>
        <button type="button" className="is-primær" onClick={() => setSteg(s => Math.min(3, s + 1))} disabled={steg === 3}>Neste</button>
        <button type="button" onClick={() => setSteg(0)} disabled={steg === 0}>Nullstill</button>
      </div>
    </section>
  );
}
