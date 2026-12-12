import type { ReactNode } from "react";
import { brikkeStil, rolleStil, type Rolle } from "../forelesning-03/lec3-farger";
import { koding, type Felt } from "../forelesning-03/riscv";
import { STEG, STEG_TITTEL, type Eksempel, type Spor, type Steg } from "./datasti";

// Introduksjonen over simuleringen. Den forklarer eksemplet for en student uten forkunnskaper: hva instruksjonen gjør,
// hva som er valgt i eksemplet, hva som regnes ut, og hva vi skal finne. Tallene kommer fra samme kjøring som simuleringen,
// så teksten følger valget av instruksjon. Resultatene vises ikke her; de kommer i steg-kortene.

const tall = (n: number): string => String(n | 0);
// Fortegn foran en konstant, slik at det står som i instruksjonen: x1 − 4 og x4 + 8.
const fortegn = (n: number): string => (n < 0 ? `− ${-n}` : `+ ${n}`);

const OPERASJON: Record<Spor["aluKontroll"]["operasjon"], string> = { add: "+", subtract: "−", AND: "AND", OR: "OR" };

// Hva instruksjonen gjør, og hvorfor en datamaskin trenger den.
const BETYDNING: Record<string, { hva: string; hvorfor: string }> = {
  add: { hva: "Legger sammen to registre og skriver summen til et tredje.", hvorfor: "Datamaskinen må kunne regne med tall." },
  sub: { hva: "Trekker det andre registeret fra det første, og skriver differansen til et tredje.", hvorfor: "Datamaskinen må kunne trekke tall fra hverandre." },
  and: { hva: "Bitvis AND av to registre. Et bit blir 1 bare når begge bitene er 1.", hvorfor: "AND brukes til å sjekke eller nullstille bestemte bit." },
  or: { hva: "Bitvis OR av to registre. Et bit blir 1 når minst ett av bitene er 1.", hvorfor: "OR brukes til å sette bestemte bit til 1." },
  lw: { hva: "Henter ett ord fra minnet og legger det i et register. Adressen er et register pluss en konstant.", hvorfor: "Data som er for mange til å ligge i registrene, ligger i minnet." },
  sw: { hva: "Skriver verdien i et register til minnet. Adressen regnes ut på samme måte som for lw.", hvorfor: "Resultater må lagres i minnet, så de kan brukes senere." },
  beq: { hva: "Hopper til en annen instruksjon hvis to registre er like. Ellers fortsetter programmet med neste instruksjon.", hvorfor: "Et program må kunne velge mellom to veier, for eksempel i en if-setning eller i en løkke." },
};

// Forklaringen av hvert felt i instruksjonsformatet. Feltene har samme plass i alle instruksjoner.
const FELT_FORKLARING: Record<string, string> = {
  opcode: "hvilken type instruksjon det er (R, lw, sw eller beq)",
  rd: "registeret som får en ny verdi",
  funct3: "velger operasjonen innenfor typen",
  funct7: "velger operasjonen for R-type",
  rs1: "det første registeret som leses",
  rs2: "det andre registeret som leses",
  imm: "konstanten som er skrevet inn i instruksjonen",
};

// Ordlisten. Den står først, slik at begrepene er kjent før eksemplet bruker dem.
const ORD: Array<{ ord: string; forklaring: string }> = [
  { ord: "Register", forklaring: "Et lite minne inne i prosessoren, som er veldig raskt. Instruksjonene peker ut registre med tall, for eksempel x1." },
  { ord: "PC", forklaring: "Programteller. Adressen til instruksjonen som kjøres nå." },
  { ord: "rs1 og rs2", forklaring: "Kilderegistrene: registrene instruksjonen leser verdier fra." },
  { ord: "rd", forklaring: "Destinasjonsregisteret: registeret som får en ny verdi." },
  { ord: "imm", forklaring: "Konstanten som er skrevet direkte inn i instruksjonen." },
  { ord: "ALU", forklaring: "Regneenheten. Den utfører add, sub, AND og OR." },
  { ord: "Zero", forklaring: "Et signal fra ALUen. Det er 1 når resultatet er 0, og 0 ellers." },
  { ord: "Kontrollsignal", forklaring: "Et signal som slår komponenter av eller på, eller velger vei. 1 betyr ja, 0 betyr nei, og X betyr at verdien ikke brukes." },
  { ord: "Bit", forklaring: "Ett binært siffer, 0 eller 1. En instruksjon er 32 bit." },
  { ord: "Minne", forklaring: "Et stort lager for ord, utenfor prosessoren. Hvert ord har en adresse." },
];

// Brikke for en verdi. Verdier som er valgt i eksemplet har heltrukket kant, og verdier som regnes ut har stiplet kant.
function Brikke({ rolle, beregnet = false, children }: { rolle?: Rolle; beregnet?: boolean; children: ReactNode }) {
  const stil = rolle ? brikkeStil(rolle) : { background: "var(--surface)", color: "var(--fg)", border: "1px solid var(--line)" };
  return <span className="t4160-chip" style={beregnet ? { ...stil, borderStyle: "dashed", fontStyle: "italic" } : stil}>{children}</span>;
}

// Hvilken rolle et register har i instruksjonen, så fargen er den samme som i datastien.
function registerRolle(nr: number, s: Spor): { rolle?: Rolle; merke: string } {
  const f = s.felt;
  const brukerRs2 = s.gruppe === "R" || s.gruppe === "sw" || s.gruppe === "beq";
  const skriverRd = s.gruppe === "R" || s.gruppe === "lw";
  if (nr === f.rs1) return { rolle: "rs1", merke: "rs1" };
  if (brukerRs2 && nr === f.rs2) return { rolle: "rs2", merke: "rs2" };
  if (skriverRd && nr === f.rd) return { rolle: "rd", merke: "rd, får ny verdi" };
  return { merke: "ikke brukt" };
}

// Instruksjonen skrevet med registernavn og konstanter, for eksempel x3 = x1 + x2.
function oversettelse(s: Spor): string {
  const f = s.felt;
  switch (s.gruppe) {
    case "R": return `x${f.rd} = x${f.rs1} ${OPERASJON[s.aluKontroll.operasjon]} x${f.rs2}`;
    case "lw": return `x${f.rd} = minne[x${f.rs1} ${fortegn(s.imm)}]`;
    case "sw": return `minne[x${f.rs1} ${fortegn(s.imm)}] = x${f.rs2}`;
    case "beq": return `hvis x${f.rs1} = x${f.rs2}: hopp til PC ${fortegn(s.imm)}, ellers PC + 4`;
  }
}

// Bitfeltene som en rad med proporsjonal bredde, slik at hele instruksjonen får plass uten scrolling.
function Bitrad({ felt }: { felt: Felt[] }) {
  return (
    <div className="t4160-datasti-intro-bits" role="img" aria-label={"Bitfelt: " + felt.map(f => f.navn).join(", ")}>
      {felt.map((f, i) => {
        const bredde = f.hoy - f.lav + 1;
        const st = rolleStil(f.navn);
        return (
          <div key={i} className="t4160-datasti-intro-bitfelt" style={{ flex: `${bredde} 1 0`, background: f.farge, color: st.tekst, border: `1px solid ${st.c}` }}>
            <span className="t4160-datasti-intro-bitnr">{f.hoy === f.lav ? f.hoy : `${f.hoy}…${f.lav}`}</span>
            <strong>{f.navn}</strong>
          </div>
        );
      })}
    </div>
  );
}

// Figuren for beq: PC + 4 er neste instruksjon når hoppet ikke tas, og PC + imm er målet når det tas.
function BeqFigur({ pc, imm, tatt }: { pc: number; imm: number; tatt: boolean }) {
  const pcStil = rolleStil("pc");
  const immStil = rolleStil("imm");
  const aktiv = (on: boolean) => ({ opacity: on ? 1 : 0.35, strokeWidth: on ? 2.4 : 1.4 });
  return (
    <svg viewBox="0 0 360 132" role="img" aria-label={`PC er ${pc}. Når hoppet ikke tas, er neste PC PC + 4 = ${pc + 4}. Når hoppet tas, er neste PC PC + imm = ${pc + imm}. Her ${tatt ? "tas" : "tas ikke"} hoppet.`} className="t4160-datasti-intro-beqfigur">
      <rect x={4} y={46} width={96} height={40} rx={6} fill={pcStil.bg} stroke={pcStil.c} strokeWidth={2} />
      <text x={52} y={71} textAnchor="middle" style={{ fill: pcStil.tekst, fontSize: 14, fontWeight: 700 }}>PC = {pc}</text>

      <path d="M100 58 H 170 V 26 H 196" fill="none" stroke="var(--muted)" style={aktiv(!tatt)} markerEnd="url(#pil-beq)" />
      <rect x={200} y={6} width={150} height={40} rx={6} fill="var(--surface)" stroke="var(--muted)" strokeWidth={aktiv(!tatt).strokeWidth} opacity={aktiv(!tatt).opacity} />
      <text x={275} y={24} textAnchor="middle" style={{ fill: "var(--fg)", fontSize: 13, fontWeight: 700 }}>PC + 4 = {pc + 4}</text>
      <text x={275} y={40} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>hoppet tas ikke</text>

      <path d="M100 72 H 170 V 102 H 196" fill="none" stroke={immStil.c} style={aktiv(tatt)} markerEnd="url(#pil-beq)" />
      <rect x={200} y={82} width={150} height={40} rx={6} fill={immStil.bg} stroke={immStil.c} strokeWidth={aktiv(tatt).strokeWidth} opacity={aktiv(tatt).opacity} />
      <text x={275} y={100} textAnchor="middle" style={{ fill: immStil.tekst, fontSize: 13, fontWeight: 700 }}>PC + imm = {pc + imm}</text>
      <text x={275} y={116} textAnchor="middle" style={{ fill: immStil.tekst, fontSize: 12 }}>hoppet tas, imm = {imm}</text>

      <defs>
        <marker id="pil-beq" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--muted)" />
        </marker>
      </defs>
    </svg>
  );
}

export function DatastiIntro({ e, spor, onGaTil }: { e: Eksempel; spor: Spor; onGaTil: (steg: Steg) => void }) {
  const f = spor.felt;
  const felt = koding(e.asm).felt as Felt[];
  const registre = Object.keys(e.registre).map(Number).sort((a, b) => a - b);
  const minne = Object.entries(e.minne).map(([adr, v]) => [Number(adr), v] as const).sort((a, b) => a[0] - b[0]);
  const harMinne = spor.gruppe === "lw" || spor.gruppe === "sw";
  const hex = "0x" + (spor.ord >>> 0).toString(16).toUpperCase().padStart(8, "0");
  // Felt som vises i forklaringen, uten dobbeltrekk for beq der imm er delt opp.
  const unikeFelt = [...new Map(felt.map(x => [x.navn, x])).values()];
  const like = spor.rs1Verdi === spor.rs2Verdi;

  return (
    <section className="t4160-datasti-intro" aria-label={`Introduksjon til eksemplet ${e.asm}`}>
      <div className="t4160-datasti-intro-ordliste">
        <h4>Ord du trenger for eksemplet</h4>
        <dl>
          {ORD.map(o => (
            <div key={o.ord} className="t4160-datasti-intro-ord">
              <dt>{o.ord}</dt>
              <dd>{o.forklaring}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="t4160-datasti-intro-spalter">
        <div className="t4160-datasti-intro-venstre">
        <div className="t4160-datasti-intro-spalte">
          <h4>1 · Gitt</h4>
          <p className="t4160-datasti-intro-linje">
            Instruksjonen er <code>{e.asm}</code>. Som maskinkode er den <span className="t4160-datasti-intro-fra">{hex}</span>, og det er dette prosessoren leser.
          </p>
          <p className="t4160-datasti-intro-linje">
            <strong>Valgt i eksemplet</strong> (heltrukket kant):
          </p>
          <div className="t4160-datasti-intro-verdier">
            {registre.map(nr => {
              const r = registerRolle(nr, spor);
              return <Brikke key={nr} rolle={r.rolle}>x{nr} = {tall(e.registre[nr])} <span className="t4160-datasti-intro-fra">({r.merke})</span></Brikke>;
            })}
            <Brikke rolle="pc">PC = {spor.pc}</Brikke>
            {harMinne
              ? minne.map(([adr, v]) => <Brikke key={adr} rolle="minne">minne[{adr}] = {v}</Brikke>)
              : <span className="t4160-datasti-intro-fra">Minnet brukes ikke av denne instruksjonen.</span>}
          </div>
          <p className="t4160-datasti-intro-linje">
            <strong>Regnes ut underveis</strong> (stiplet kant):
          </p>
          <div className="t4160-datasti-intro-verdier">
            <Brikke beregnet>imm</Brikke>
            <Brikke beregnet>ALU-resultat</Brikke>
            <Brikke beregnet>Zero</Brikke>
            <Brikke beregnet>neste PC</Brikke>
          </div>
        </div>

        <div className="t4160-datasti-intro-spalte">
          <h4>2 · Hva betyr instruksjonen?</h4>
          <p className="t4160-datasti-intro-linje">{BETYDNING[spor.navn].hva}</p>
          <p className="t4160-datasti-intro-linje"><strong>Hvorfor:</strong> {BETYDNING[spor.navn].hvorfor}</p>
          <p className="t4160-datasti-intro-linje">
            Med registernavn skrives den slik: <code>{oversettelse(spor)}</code>
          </p>

          <p className="t4160-datasti-intro-linje">
            Assembly er teksten du skriver. Assembleren oversetter den til 32 bit, som er maskinkoden. Hver instruksjon har samme format, så prosessoren vet alltid hvor hvert felt står.
          </p>
          <Bitrad felt={felt} />
          <ul className="t4160-datasti-intro-feltliste">
            {unikeFelt.map(x => {
              if (x.navn === "imm") return <li key={x.navn}><Brikke rolle="imm">imm = {tall(spor.imm)}</Brikke> {FELT_FORKLARING.imm}</li>;
              if (x.navn === "opcode") return <li key={x.navn}><Brikke rolle="opcode">opcode = {x.verdi}</Brikke> {FELT_FORKLARING.opcode}</li>;
              const nr = (f as unknown as Record<string, number>)[x.navn];
              const visning = x.navn === "rs1" || x.navn === "rs2" || x.navn === "rd" ? `x${nr}` : `${x.verdi} = ${nr}`;
              return <li key={x.navn}><Brikke rolle={x.navn as Rolle}>{x.navn} = {visning}</Brikke> {FELT_FORKLARING[x.navn]}</li>;
            })}
          </ul>

          {spor.gruppe === "beq" && (
            <>
              <p className="t4160-datasti-intro-linje">
                <strong>{like ? "Hoppet tas." : "Hoppet tas ikke."}</strong>{" "}
                {like
                  ? `x${f.rs1} og x${f.rs2} er like (${tall(spor.rs1Verdi)} = ${tall(spor.rs2Verdi)}). Derfor blir Zero 1, og neste PC blir PC + imm.`
                  : `x${f.rs1} og x${f.rs2} er ikke like (${tall(spor.rs1Verdi)} ≠ ${tall(spor.rs2Verdi)}). Derfor blir Zero 0, og neste PC blir PC + 4.`}
              </p>
              <p className="t4160-datasti-intro-linje t4160-datasti-intro-fra">
                ALUen trekker x{f.rs2} fra x{f.rs1}. Blir resultatet 0, er tallene like, og Zero = 1.
              </p>
              <BeqFigur pc={spor.pc} imm={spor.imm} tatt={like} />
            </>
          )}
        </div>

        </div>

        <div className="t4160-datasti-intro-spalte t4160-datasti-intro-sporsmal">
          <h4>3 · Hva skal vi finne?</h4>
          <p className="t4160-datasti-intro-linje">Dette må vi finne ut, steg for steg. Svarene vises i steg-kortet når du kommer til steget.</p>
          <ol className="t4160-datasti-intro-liste">
            {([
              ["kontroll", "Hvilke kontrollsignaler styrer instruksjonen?"],
              ["les", "Hvilke verdier leses fra registrene?"],
              ["alu", "Hva regner ALUen ut, og blir Zero 1 eller 0?"],
              ["minne", "Skal dataminnet leses eller skrives?"],
              ["skriv", "Hvilket register får en ny verdi, og hvilken?"],
              ["pc", "Hva blir neste PC?"],
            ] as Array<[Steg, string]>).map(([steg, tekst]) => (
              <li key={steg}>
                <span>{tekst}</span>{" "}
                <button type="button" className="t4160-knapp" onClick={() => onGaTil(steg)}>
                  Steg {STEG.indexOf(steg) + 1}: {STEG_TITTEL[steg]} →
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
