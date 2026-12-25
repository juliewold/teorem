import { useState } from "react";
import { ROLLE_FOR, brikkeStil, rolleStil, segmenter, type FargeKart, type Segment } from "../shared/farger";
import { Klokkeoversikt, type KlokkeVisning } from "../shared/klokkesyklus";
import { kjør, skriverRegister, type Dyn, type Resultat, type Spor, type Start, type Statisk } from "./lec8-logikk";
import { FigurSamlebandsprosessor } from "./lec8-prosessor";
import { fargekart } from "./lec8-stil";
import type { Gruppe } from "./lec8-klokke";

// Samlebåndseksempler i forelesning 8. Hvert eksempel har samme oppbygning:
// 1. Programmet, med hele assemblykoden og startverdiene.
// 2. Klokkesyklusoversikten uten farer, der hver instruksjon starter én sykel etter den forrige.
// 3. Farene uten tiltak, med stiplede avhengighetspiler og røde feil.
// 4. Tiltaket (videresending, stans eller flush), med oransje videresendingspiler, stans og tømte instruksjoner.
// 5. Steg for steg: Forrige og Neste markerer én klokkesyklus i oversikten, og samlebåndsfiguren viser samme sykel.

// Programlisting: hele assemblyprogrammet, med startverdiene til registrene. Ikke utførte instruksjoner står også.
export function Programlisting({ program, start, merknad = {}, navn = {}, farger }: {
  program: Statisk[];
  start?: Start;
  merknad?: Record<string, string>;
  navn?: Record<number, string>;
  farger?: FargeKart;
}) {
  const regs = Object.entries(start?.regs ?? {});
  return (
    <div className="t4160-f8-program">
      <p className="t4160-f8-tekst-dempet">Programmet</p>
      <table className="t4160-tabell t4160-f8-programtabell">
        <thead>
          <tr><th>Adresse</th><th>Instruksjon</th><th>Merknad</th></tr>
        </thead>
        <tbody>
          {program.map(p => (
            <tr key={p.adresse}>
              <td>{p.adresse}</td>
              <td><code>{segmenter(p.tekst, farger).map((d, n) => <span key={n} style={d.farge ? { color: d.farge, fontWeight: 600 } : undefined}>{d.t}</span>)}</code></td>
              <td>{merknad[p.adresse] ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {regs.length > 0 && (
        <div className="t4160-f8-startregs" aria-label="Startverdier">
          {regs.map(([reg, verdi]) => (
            <span key={reg} className="t4160-chip" style={brikkeStil(ROLLE_FOR.verdi)}>
              <strong>{navn[Number(reg)] ?? `x${reg}`}</strong> = {verdi}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// Eksempelet: programmet, de statiske oversiktene, og til slutt den stegvise gjennomgangen.
export function Eksempel({ tittel, program, start, merknad, navn, grupper, steg }: {
  tittel: string;
  program: Statisk[];
  start?: Start;
  merknad?: Record<string, string>;
  navn?: Record<number, string>;
  grupper: Gruppe[];
  steg?: { tittel: string; spor: Spor; sim: Resultat; forklaringer: string[]; visning?: KlokkeVisning };
}) {
  // Fargekartet gjelder hele eksemplet, slik at samme register har samme farge i listingen, oversiktene og figuren.
  const farger = fargekart(kjør(program, start ?? {}), navn);
  return (
    <div className="t4160-eksempel">
      <Programlisting program={program} start={start} merknad={merknad} navn={navn} farger={farger} />
      {grupper.map(g => (
        <div key={g.tittel} className="t4160-f8-gruppe">
          <h4>{g.tittel}</h4>
          <div className="t4160-f8-tekst">{g.tekst}</div>
          <Klokkeoversikt rader={g.rader} sykler={g.sykler} visning={g.visning} tittel={`${tittel}: ${g.tittel}`} farger={farger} />
        </div>
      ))}
      {steg && (
        <div className="t4160-f8-gruppe">
          <h4>{steg.tittel}</h4>
          <Gjennomgang tittel={`${tittel}: ${steg.tittel}`} spor={steg.spor} sim={steg.sim} forklaringer={steg.forklaringer} navn={navn} visning={steg.visning} farger={farger} />
        </div>
      )}
    </div>
  );
}

// Forklaringen skrives med samme farger som figuren: registre og instruksjoner får fargen sin.
function Tekst({ tekst, farger }: { tekst: string; farger?: FargeKart }) {
  return <>{segmenter(tekst, farger).map((d: Segment, n: number) => <span key={n} style={d.farge ? { color: d.farge, fontWeight: 600 } : undefined}>{d.t}</span>)}</>;
}

// ---- Stegvis gjennomgang ----

// Registerverdiene etter sykel c. Skrivingen er synlig fra WB-sykelen.
function registerVerdier(spor: Spor, sim: Resultat, c: number, navn: Record<number, string>) {
  const kjente = new Set<number>();
  for (const d of spor.dyn) {
    if (d.rs1) kjente.add(d.rs1);
    if (d.rs2) kjente.add(d.rs2);
    if (skriverRegister(d) && d.rd) kjente.add(d.rd);
  }
  for (const r of Object.keys(spor.start.regs ?? {})) kjente.add(Number(r));
  return [...kjente].sort((a, b) => a - b).map(reg => {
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
  }).filter(r => r.verdi !== null); // Et register vises først når det har en verdi, så ukjente placeholder-registre ikke vises.
}

// Stegvis gjennomgang: klokkesyklusoversikten, samlebåndsprosessoren og registerfila står på samme sykel.
// Forrige og Neste flytter alle tre samtidig.
export function Gjennomgang({ tittel, spor, sim, forklaringer, navn = {}, visning = { videresending: true, feil: true }, farger }: {
  tittel: string;
  spor: Spor;
  sim: Resultat;
  forklaringer: string[];
  navn?: Record<number, string>;
  visning?: KlokkeVisning;
  farger?: FargeKart;
}) {
  const maks = sim.sykler;
  const [c, setC] = useState(1);
  const forrige = () => setC(x => Math.max(1, x - 1));
  const neste = () => setC(x => Math.min(maks, x + 1));
  const regs = registerVerdier(spor, sim, c, navn);

  return (
    <div className="t4160-f8-gjenn" role="group" aria-label={tittel}>
      <Klokkeoversikt rader={sim.rader} sykler={sim.sykler} visning={visning} aktiv={c} tittel={tittel} forklaring={false} farger={farger} />

      <div className="t4160-f8-gjenn-knapper">
        <button type="button" className="t4160-knapp" onClick={forrige} disabled={c === 1}>Forrige</button>
        <span className="t4160-f8-tekst-dempet">Sykel {c} av {maks}</span>
        <button type="button" className="t4160-knapp" onClick={neste} disabled={c === maks}>Neste</button>
        <button type="button" className="t4160-knapp" onClick={() => setC(1)} disabled={c === 1}>Nullstill</button>
      </div>

      <p className="t4160-f8-gjenn-forklaring"><strong>Sykel {c}:</strong> <Tekst tekst={forklaringer[c - 1] ?? ""} farger={farger} /></p>

      <Avhengigheter sim={sim} c={c} navn={navn} farger={farger} />

      <div className="t4160-f8-scroll">
        <FigurSamlebandsprosessor sim={sim} spor={spor} c={c} aria={`Samlebåndsprosessoren i sykel ${c}`} />
      </div>

      <div className="t4160-f8-gjenn-regs" aria-label="Registerfila etter denne sykelen">
        {regs.map(r => (
          <span key={r.reg} className="t4160-chip t4160-f8-reg" style={{ ...brikkeStil(ROLLE_FOR.verdi), borderColor: farger?.reg.get(r.reg), outline: r.endret ? `2px solid ${rolleStil(ROLLE_FOR.mål).c}` : undefined, outlineOffset: 2 }}>
            <strong style={farger?.reg.get(r.reg) ? { color: farger.reg.get(r.reg) } : undefined}>{r.navn}</strong> = {r.verdi ?? "ukjent"}
          </span>
        ))}
      </div>
    </div>
  );
}

// Hva som skjer med avhengighetene i denne sykelen: videresending fra EX/MEM eller MEM/WB, og stans.
// Brikkene har samme farge som registeret og instruksjonen i figuren og klokkesyklusoversikten.
function Avhengigheter({ sim, c, navn, farger }: { sim: Resultat; c: number; navn: Record<number, string>; farger?: FargeKart }) {
  const brikker: Array<{ tekst: string; farge?: string; reg?: number }> = [];
  for (const r of sim.rader) {
    if (r.feilVei || !r.trinn) continue;
    for (const kd of r.kilder) {
      if (r.trinn.EX !== c) continue;
      if (kd.fra !== "EX/MEM" && kd.fra !== "MEM/WB") continue;
      brikker.push({ tekst: `${navn[kd.reg] ?? `x${kd.reg}`} videresendes fra ${kd.fra} til ${r.navn}`, farge: farger?.reg.get(kd.reg), reg: kd.reg });
    }
    if (r.celler.some(k => k.c === c && k.s === "S")) {
      brikker.push({ tekst: `${r.navn} stanser i ID`, farge: rolleStil(ROLLE_FOR.tilstand).c });
    }
  }
  if (brikker.length === 0) return null;
  return (
    <div className="t4160-f8-avhengigheter" aria-label="Avhengigheter i denne sykelen">
      {brikker.map((b, n) => (
        <span key={n} className="t4160-chip t4160-f8-reg" style={{ ...brikkeStil(ROLLE_FOR.verdi), borderColor: b.farge, color: b.farge }}>
          <span className="t4160-f8-chiptekst"><Tekst tekst={b.tekst} farger={farger} /></span>
        </span>
      ))}
    </div>
  );
}
