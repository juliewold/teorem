import type { ReactNode } from "react";
import { BitRad } from "../forelesning-03/lec3-figurer";
import { brikkeStil, type Rolle } from "../forelesning-03/lec3-farger";
import { koding, type Felt } from "../forelesning-03/riscv";
import { KONTROLLORD, type Eksempel, type Kontrollord, type Spor } from "./datasti";
import { KOMP } from "./datasti-data";

// Introduksjonen over simuleringen. Den forteller hva som er oppgitt i eksemplet, hva instruksjonen betyr,
// og hva vi skal finne. Alle tallene kommer fra det valgte eksemplet og fra kjor(), så teksten følger valget.

const tall = (n: number): string => String(n | 0);
// Fortegn foran en konstant, slik at det står som i instruksjonen: x1 − 4 og x4 + 8.
const fortegn = (n: number): string => (n < 0 ? `− ${-n}` : `+ ${n}`);

const OPERASJON: Record<Spor["aluKontroll"]["operasjon"], string> = { add: "+", subtract: "−", AND: "AND", OR: "OR" };

const BETYDNING: Record<string, string> = {
  add: "Legger sammen to registre og skriver summen til et tredje register.",
  sub: "Trekker det andre registeret fra det første, og skriver differansen til et tredje register.",
  and: "Bitvis AND av to registre. Et bit blir 1 bare når begge bitene er 1.",
  or: "Bitvis OR av to registre. Et bit blir 1 når minst ett av bitene er 1.",
  lw: "Leser et ord fra minnet og legger det i et register. Adressen er et register pluss en konstant.",
  sw: "Skriver verdien i et register til minnet. Adressen regnes ut på samme måte.",
  beq: "Hopper hvis to registre er like. Ellers fortsetter programmet med neste instruksjon.",
};

// Navnene på komponentene, slik de står i figur 4.21 og 4.19.
const NAVN: Record<string, string> = {
  pc: "PC",
  add4: "Adderer (PC + 4)",
  imem: "Instruksjonsminne",
  ctrl: "Kontrollenheten",
  regs: "Registerfila",
  immgen: "Imm Gen",
  amux: "ALUSrc-mux",
  alu: "ALU",
  actrl: "ALU control",
  dmem: "Dataminne",
  mmux: "MemtoReg-mux",
  bradd: "Adderer (PC + imm)",
  pcmux: "PCSrc-mux",
  and: "AND-port",
};

// Brikke for en verdi. Oppgitte verdier har heltrukket kant, og verdier som regnes ut har stiplet kant.
function Brikke({ rolle, beregnet = false, children }: { rolle?: Rolle; beregnet?: boolean; children: ReactNode }) {
  const stil = rolle ? brikkeStil(rolle) : { background: "var(--surface)", color: "var(--fg)", border: "1px solid var(--line)" };
  return <span className="t4160-chip" style={beregnet ? { ...stil, borderStyle: "dashed", fontStyle: "italic" } : stil}>{children}</span>;
}

// Hvilken rolle et register har i instruksjonen, så fargen i introduksjonen er den samme som i datastien.
function registerRolle(nr: number, s: Spor): { rolle?: Rolle; merke: string } {
  const f = s.felt;
  const brukerRs2 = s.gruppe === "R" || s.gruppe === "sw" || s.gruppe === "beq";
  const skriverRd = s.gruppe === "R" || s.gruppe === "lw";
  if (nr === f.rs1) return { rolle: "rs1", merke: "rs1" };
  if (brukerRs2 && nr === f.rs2) return { rolle: "rs2", merke: "rs2" };
  if (skriverRd && nr === f.rd) return { rolle: "rd", merke: "rd, skrives over" };
  return { merke: "ikke brukt" };
}

// Instruksjonen skrevet med registernavn og konstanter, for eksempel x3 = x1 + x2.
function oversettelse(s: Spor): string {
  const f = s.felt;
  switch (s.gruppe) {
    case "R": return `x${f.rd} = x${f.rs1} ${OPERASJON[s.aluKontroll.operasjon]} x${f.rs2}`;
    case "lw": return `x${f.rd} = minne[x${f.rs1} ${fortegn(s.imm)}]`;
    case "sw": return `minne[x${f.rs1} ${fortegn(s.imm)}] = x${f.rs2}`;
    case "beq": return `hvis x${f.rs1} = x${f.rs2}: PC = PC ${fortegn(s.imm)}, ellers PC + 4`;
  }
}

export function DatastiIntro({ e, spor, komp }: { e: Eksempel; spor: Spor; komp: string[] }) {
  const f = spor.felt;
  const felt = koding(e.asm).felt as Felt[];
  const registre = Object.keys(e.registre).map(Number).sort((a, b) => a - b);
  const minne = Object.entries(e.minne).map(([adr, v]) => [Number(adr), v] as const).sort((a, b) => a[0] - b[0]);
  const signaler = Object.keys(KONTROLLORD[spor.gruppe]) as Array<keyof Kontrollord>;
  const harMinne = spor.gruppe === "lw" || spor.gruppe === "sw";

  return (
    <section className="t4160-datasti-intro" aria-label={`Introduksjon til eksemplet ${e.asm}`}>
      <div className="t4160-datasti-intro-spalter">
        <div className="t4160-datasti-intro-spalte">
          <h4>1 · Gitt</h4>
          <p className="t4160-datasti-intro-linje">
            <code>{e.asm}</code> <span className="t4160-datasti-intro-fra">0x{(spor.ord >>> 0).toString(16).toUpperCase().padStart(8, "0")}</span>
          </p>
          <p className="t4160-datasti-intro-linje">Registre før instruksjonen:</p>
          <div className="t4160-datasti-intro-verdier">
            {registre.map(nr => {
              const r = registerRolle(nr, spor);
              return <Brikke key={nr} rolle={r.rolle}>x{nr} = {tall(e.registre[nr])} <span className="t4160-datasti-intro-fra">({r.merke})</span></Brikke>;
            })}
          </div>
          <p className="t4160-datasti-intro-linje">PC = {spor.pc}</p>
          {harMinne ? (
            <>
              <p className="t4160-datasti-intro-linje">Minneord i eksemplet:</p>
              <div className="t4160-datasti-intro-verdier">
                {minne.map(([adr, v]) => <Brikke key={adr} rolle="minne">minne[{adr}] = {v}</Brikke>)}
              </div>
            </>
          ) : (
            <p className="t4160-datasti-intro-linje">Minnet brukes ikke av denne instruksjonen.</p>
          )}
          <p className="t4160-datasti-intro-linje t4160-datasti-intro-fra">Stiplet: regnes ut underveis</p>
          <div className="t4160-datasti-intro-verdier">
            <Brikke beregnet>imm</Brikke>
            <Brikke beregnet>ALU-resultat</Brikke>
            <Brikke beregnet>Zero</Brikke>
            <Brikke beregnet>neste PC</Brikke>
          </div>
        </div>

        <div className="t4160-datasti-intro-spalte">
          <h4>2 · Hva betyr instruksjonen?</h4>
          <p className="t4160-datasti-intro-linje">{BETYDNING[spor.navn]}</p>
          <p className="t4160-datasti-intro-linje">Feltene i instruksjonen:</p>
          <div className="t4160-datasti-intro-bit"><BitRad felt={felt} liten /></div>
          <p className="t4160-datasti-intro-linje">Skrevet med registernavn: <code>{oversettelse(spor)}</code></p>
        </div>

        <div className="t4160-datasti-intro-spalte">
          <h4>3 · Hva skal vi finne?</h4>
          <p className="t4160-datasti-intro-linje">Komponentene som brukes, i rekkefølge:</p>
          <div className="t4160-datasti-intro-verdier">
            {komp.map(id => <Brikke key={id} rolle={KOMP[id]?.rolle}>{NAVN[id] ?? id}</Brikke>)}
          </div>
          <p className="t4160-datasti-intro-linje">Kontrollsignalene for {spor.navn} (figur 4.22):</p>
          <div className="t4160-datasti-intro-verdier">
            {signaler.map(sig => {
              const v = spor.kontroll[sig];
              return <Brikke key={sig} rolle={v === 1 ? "opcode" : undefined}>{sig} = {String(v)}</Brikke>;
            })}
          </div>

          <p className="t4160-datasti-intro-linje">
            <strong>Ny registerverdi:</strong>{" "}
            {spor.registerSkrevet ? (
              <>x{spor.registerSkrevet.nr} blir {tall(spor.registerSkrevet.til)} (var {tall(spor.registerSkrevet.fra)}).{" "}
                <span className="t4160-datasti-intro-fra">
                  Fra {spor.gruppe === "lw"
                    ? `minnet: minne[${spor.minneAdresse}] = ${tall(spor.minneLest ?? 0)}`
                    : `ALUen: ${tall(spor.rs1Verdi)} ${OPERASJON[spor.aluKontroll.operasjon]} ${tall(spor.rs2Verdi)} = ${tall(spor.aluResultat)}`}
                </span>
              </>
            ) : (
              <>Ingen. RegWrite = 0, så ingen register endres.</>
            )}
          </p>

          <p className="t4160-datasti-intro-linje">
            <strong>Ny minneverdi:</strong>{" "}
            {spor.minneSkrevet ? (
              <>minne[{spor.minneSkrevet.adresse}] blir {spor.minneSkrevet.verdi}.{" "}
                <span className="t4160-datasti-intro-fra">Fra x{f.rs2} = {tall(spor.minneSkrevet.verdi)}</span>
              </>
            ) : (
              <>Ingen. MemWrite = 0, så minnet endres ikke.</>
            )}
          </p>

          <p className="t4160-datasti-intro-linje">
            <strong>Ny PC:</strong> {spor.nestePc}.{" "}
            <span className="t4160-datasti-intro-fra">
              {spor.pcKilde === 1
                ? `Hopp: PC + imm = ${spor.pc} ${fortegn(spor.imm)} = ${tall(spor.branchMaal)}, fordi Zero = 1 og PCSrc = 1.`
                : `Ingen hopp: PC + 4 = ${spor.pc} + 4 = ${tall(spor.pcPluss4)}, fordi PCSrc = 0.`}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
