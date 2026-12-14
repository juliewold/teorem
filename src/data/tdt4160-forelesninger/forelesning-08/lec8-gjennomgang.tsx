import { useState } from "react";
import { ROLLE_FOR, brikkeStil, rolleStil } from "../shared/farger";
import { STEG_ROLLE } from "../forelesning-07/lec7-oppsett";
import { FEIL_FARGE } from "./lec8-stil";
import { skriverRegister, type Dyn, type Resultat, type Rad, type Spor } from "./lec8-logikk";

// Steg for steg gjennom ett eksempel, sykel for sykel. Forrige og Neste går ett steg om gangen.
// Hver sykel viser hvilken instruksjon som er i hvert steg, hvilke registre som er skrevet, og hvor verdiene kommer fra.
// Farger: instruksjon er fiolett, registeret som leses er grønt, registeret som skrives er blågrønt, verdier er blå,
// videresending er oransje, og stans og tømte instruksjoner er amber og grå.

type Stadium = "IF" | "ID" | "EX" | "MEM" | "WB";
const STADIER: Stadium[] = ["IF", "ID", "EX", "MEM", "WB"];

// Venstre kant til hvert steg, bredde og midtpunkt for hvert pipeline-register mellom stegene.
const X: Record<Stadium, number> = { IF: 38, ID: 174, EX: 310, MEM: 446, WB: 582 };
const BREDDE = 100;
const TOPP = 74;
const HOYDE = 96;
const REGISTER_X: Record<string, number> = { "IF/ID": 156, "ID/EX": 292, "EX/MEM": 428, "MEM/WB": 564 };

// Celle i diagrammet til stadium. Stans (S) står i ID, og tømt (F) står i IF eller ID.
function stadiumFor(r: Rad, c: number): { steg: Stadium; status: "normal" | "stans" | "tømt" } | null {
  const celle = r.celler.find(x => x.c === c);
  if (!celle) return null;
  if (celle.s === "F") {
    const forrige = r.celler.find(x => x.c === c - 1);
    return { steg: forrige?.s === "I" ? "ID" : "IF", status: "tømt" };
  }
  const steg: Record<string, Stadium> = { I: "IF", D: "ID", S: "ID", E: "EX", M: "MEM", W: "WB" };
  return { steg: steg[celle.s], status: celle.s === "S" ? "stans" : "normal" };
}

// Verdien i registeret etter sykel c. Skrivingen skjer i WB, og første halvdel av sykelen.
function registerVerdier(spor: Spor, sim: Resultat, c: number, navn: Record<number, string>) {
  const kjente = new Set<number>();
  for (const d of spor.dyn) {
    if (d.rs1) kjente.add(d.rs1);
    if (d.rs2) kjente.add(d.rs2);
    if (skriverRegister(d) && d.rd) kjente.add(d.rd);
  }
  for (const r of Object.keys(spor.start.regs ?? {})) kjente.add(Number(r));
  const ut = [...kjente].sort((a, b) => a - b).map(reg => {
    let verdi: number | null = spor.start.regs?.[reg] ?? null;
    let endret = false;
    for (const r of sim.rader) {
      if (r.k === null || !r.trinn) continue;
      const d: Dyn = spor.dyn[r.k];
      if (!skriverRegister(d) || d.rd !== reg || r.trinn.WB > c || d.res === null) continue;
      verdi = d.res;
      if (r.trinn.WB === c) endret = true;
    }
    return { reg, navn: navn[reg] ?? `x${reg}`, verdi, endret };
  });
  return ut;
}

// Pilene for videresending: kilden er EX/MEM eller MEM/WB, og målet er inngangen til ALU i EX.
function videresendinger(sim: Resultat, c: number) {
  const ut: Array<{ fra: "EX/MEM" | "MEM/WB"; reg: number }> = [];
  for (const r of sim.rader) {
    if (!r.trinn || r.trinn.EX !== c) continue;
    for (const k of r.kilder) {
      if (k.fra === "EX/MEM" || k.fra === "MEM/WB") ut.push({ fra: k.fra, reg: k.reg });
    }
  }
  return ut;
}

export function Gjennomgang({ spor, sim, forklaringer, navn = {}, tittel }: {
  spor: Spor;
  sim: Resultat;
  forklaringer: string[];
  navn?: Record<number, string>;
  tittel: string;
}) {
  const maks = sim.sykler;
  const [c, setC] = useState(1);
  const forrige = () => setC(x => Math.max(1, x - 1));
  const neste = () => setC(x => Math.min(maks, x + 1));

  const plasser: Record<Stadium, Array<{ r: Rad; status: "normal" | "stans" | "tømt" }>> = { IF: [], ID: [], EX: [], MEM: [], WB: [] };
  for (const r of sim.rader) {
    const s = stadiumFor(r, c);
    if (s) plasser[s.steg].push({ r, status: s.status });
  }
  const piler = videresendinger(sim, c);
  const regs = registerVerdier(spor, sim, c, navn);
  const pilStil = rolleStil(ROLLE_FOR.valg);
  const stansStil = rolleStil(ROLLE_FOR.tilstand);
  const bokStil = { fill: "var(--surface)", stroke: "var(--muted)", strokeWidth: 1.2 } as const;

  return (
    <div className="t4160-f8-gjenn" role="group" aria-label={tittel}>
      <div className="t4160-f8-gjenn-hode">
        <span className="t4160-f8-tekst-dempet">Sykel {c} av {maks}</span>
      </div>

      <svg viewBox="0 0 720 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={`Samlebåndet i sykel ${c}`} className="t4160-f8-svg t4160-f8-svg-bred">
        <defs>
          <marker id="f8-gjenn-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: pilStil.c }} />
          </marker>
        </defs>

        {STADIER.map(s => (
          <g key={s}>
            <text x={X[s] + BREDDE / 2} y={TOPP - 10} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 13, fontWeight: 800, fill: rolleStil(STEG_ROLLE[s]).tekst }}>{s}</text>
            <rect x={X[s]} y={TOPP} width={BREDDE} height={HOYDE} rx={10} style={bokStil} />
            {plasser[s].map(p => {
              const rs = rolleStil(STEG_ROLLE[s]);
              const stil = p.status === "tømt"
                ? { fill: "transparent", stroke: "var(--muted)" }
                : p.status === "stans" ? { fill: stansStil.bg, stroke: stansStil.c } : { fill: rs.bg, stroke: rs.c };
              const y = TOPP;
              // I ID vises bare lesing som er feil. I EX vises hvor videresendt verdi kommer fra.
              const kilder = p.r.kilder.filter(k => (s === "ID" ? k.feil : (s === "EX" && (k.fra === "EX/MEM" || k.fra === "MEM/WB"))));
              const kildeTekst = p.status === "normal"
                ? kilder.slice(0, 2).map(k => (k.feil ? `${navn[k.reg] ?? "x" + k.reg} = ${k.verdi} (feil)` : `${navn[k.reg] ?? "x" + k.reg} fra ${k.fra}`))
                : [];
              return (
                <g key={p.r.navn + s}>
                  <rect x={X[s] + 6} y={y + 18} width={BREDDE - 12} height={HOYDE - 26} rx={8}
                    style={{ ...stil, strokeWidth: 2, strokeDasharray: p.status === "tømt" || p.status === "stans" ? "4 3" : undefined }} />
                  <text x={X[s] + BREDDE / 2} y={y + 36} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 12, fontWeight: 800, fill: rs.tekst }}>{p.status === "tømt" ? "Feil vei" : p.r.navn}</text>
                  {p.status !== "tømt" && <text x={X[s] + BREDDE / 2} y={y + 50} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 9, fill: rs.tekst }}>{p.r.tekst}</text>}
                  <text x={X[s] + BREDDE / 2} y={y + 64} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 9, fontWeight: 700, fill: p.status === "stans" ? stansStil.tekst : p.status === "tømt" ? FEIL_FARGE : rs.tekst }}>
                    {p.status === "stans" ? "stans" : p.status === "tømt" ? "tømt" : kildeTekst[0] ?? ""}
                  </text>
                  {kildeTekst[1] && <text x={X[s] + BREDDE / 2} y={y + 76} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 9, fill: rs.tekst }}>{kildeTekst[1]}</text>}
                </g>
              );
            })}
          </g>
        ))}

        {Object.entries(REGISTER_X).map(([navnReg, x]) => (
          <g key={navnReg}>
            <rect x={x - 5} y={TOPP} width={10} height={HOYDE} rx={2} style={{ fill: "var(--muted)", opacity: 0.35 }} />
            <text x={x} y={TOPP + HOYDE + 14} textAnchor="middle" className="t4160-f8-svg-tekst" style={{ fontSize: 10, fill: "var(--muted)" }}>{navnReg}</text>
          </g>
        ))}

        {piler.map((p, i) => {
          const fraX = p.fra === "EX/MEM" ? REGISTER_X["EX/MEM"] : REGISTER_X["MEM/WB"];
          const tilX = p.fra === "EX/MEM" ? 372 : 330;
          const kurveY = p.fra === "EX/MEM" ? 22 : -26;
          return (
            <path key={i} d={`M ${fraX} ${TOPP - 2} Q ${(fraX + tilX) / 2} ${kurveY} ${tilX} ${TOPP - 2}`}
              fill="none" strokeWidth={2.4} style={{ stroke: pilStil.c }} markerEnd="url(#f8-gjenn-pil)" />
          );
        })}
      </svg>

      <div className="t4160-f8-gjenn-regs" aria-label="Registerfila etter denne sykelen">
        {regs.map(r => (
          <span key={r.reg} className="t4160-chip t4160-f8-reg" style={{ ...brikkeStil(ROLLE_FOR.verdi), outline: r.endret ? `2px solid ${rolleStil(ROLLE_FOR.mål).c}` : undefined, outlineOffset: 2 }}>
            <strong>{r.navn}</strong> = {r.verdi ?? "ukjent"}
          </span>
        ))}
      </div>

      <p className="t4160-f8-gjenn-forklaring"><strong>Sykel {c}:</strong> {forklaringer[c - 1] ?? ""}</p>

      <div className="t4160-f8-gjenn-knapper">
        <button type="button" className="t4160-knapp" onClick={forrige} disabled={c === 1}>Forrige</button>
        <button type="button" className="t4160-knapp" onClick={neste} disabled={c === maks}>Neste</button>
        <button type="button" className="t4160-knapp" onClick={() => setC(1)} disabled={c === 1}>Nullstill</button>
      </div>
    </div>
  );
}

// Fargene som brukes i alle eksemplene, med ord i stedet for farge alene.
export function Fargeforklaring() {
  const rader: Array<{ rolle: Parameters<typeof brikkeStil>[0]; tekst: string }> = [
    { rolle: ROLLE_FOR.instruksjon, tekst: "instruksjon" },
    { rolle: ROLLE_FOR.kilde, tekst: "register som leses" },
    { rolle: ROLLE_FOR.mål, tekst: "register som skrives" },
    { rolle: ROLLE_FOR.verdi, tekst: "verdi" },
    { rolle: ROLLE_FOR.valg, tekst: "videresending" },
    { rolle: ROLLE_FOR.tilstand, tekst: "stans" },
  ];
  return (
    <ul className="t4160-f8-forklaring t4160-f8-fargeforklaring" aria-label="Fargeforklaring">
      {rader.map(r => (
        <li key={r.tekst}><span className="t4160-chip" style={brikkeStil(r.rolle)}>{r.tekst}</span></li>
      ))}
    </ul>
  );
}
