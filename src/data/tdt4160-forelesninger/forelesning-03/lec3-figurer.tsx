import { koding, kjorEnSteg, rolleFarge, SPEC, type Felt, type Format, type Maskin } from "./riscv";

type Del = { tekst: string; rolle?: string };

// Assemblykode med farger: mnemonic har opcode-fargen, og hvert register og hver konstant har fargen for sin rolle.
export function KodeLinje({ linje }: { linje: string }) {
  const i = koding(linje).instruksjon;
  const m = i.mnemonic;
  const f = SPEC[m].format;
  const x = (n?: number) => `x${n ?? 0}`;
  const deler: Del[] = [{ tekst: m, rolle: "opcode" }];
  const legg = (tekst: string, rolle?: string) => deler.push({ tekst, rolle });
  if (f === "R") {
    legg(" "); legg(x(i.rd), "rd"); legg(", "); legg(x(i.rs1), "rs1"); legg(", "); legg(x(i.rs2), "rs2");
  } else if (m === "lw" || m === "lbu" || m === "jalr") {
    legg(" "); legg(x(i.rd), "rd"); legg(", "); legg(String(i.imm ?? 0), "imm"); legg("("); legg(x(i.rs1), "rs1"); legg(")");
  } else if (f === "I") {
    legg(" "); legg(x(i.rd), "rd"); legg(", "); legg(x(i.rs1), "rs1"); legg(", "); legg(String(i.imm ?? 0), "imm");
  } else if (f === "S") {
    legg(" "); legg(x(i.rs2), "rs2"); legg(", "); legg(String(i.imm ?? 0), "imm"); legg("("); legg(x(i.rs1), "rs1"); legg(")");
  } else if (f === "B") {
    legg(" "); legg(x(i.rs1), "rs1"); legg(", "); legg(x(i.rs2), "rs2"); legg(", "); legg(String(i.imm ?? 0), "imm");
  } else {
    legg(" "); legg(x(i.rd), "rd"); legg(", "); legg(String(i.imm ?? 0), "imm");
  }
  return (
    <code className="t4160-kodelinje">
      {deler.map((d, n) => d.rolle ? <span key={n} style={{ color: rolleFarge(d.rolle), fontWeight: 700 }}>{d.tekst}</span> : <span key={n}>{d.tekst}</span>)}
    </code>
  );
}



// Figurer for forelesning 3. Fargene følger fargeregelen i docs/tdt4160-pedagogisk-standard.md: samme rolle, samme farge.

const LEGENDE: Array<{ rolle: string; navn: string; hva: string }> = [
  { rolle: "opcode", navn: "opcode", hva: "hvilken instruksjon" },
  { rolle: "funct3", navn: "funct3", hva: "variant" },
  { rolle: "funct7", navn: "funct7", hva: "flere varianter" },
  { rolle: "rd", navn: "rd", hva: "resultat (skrives)" },
  { rolle: "rs1", navn: "rs1", hva: "første register (leses)" },
  { rolle: "rs2", navn: "rs2", hva: "andre register (leses)" },
  { rolle: "imm", navn: "imm", hva: "konstant eller offset" },
  { rolle: "pc", navn: "PC", hva: "adressen til instruksjonen" },
  { rolle: "minne", navn: "minne", hva: "adresse og lagret verdi" },
];

// Fargeforklaringen. Den vises øverst i forelesningen og ved de figurene som bruker fargene.
export function Legende() {
  return (
    <ul className="t4160-legende" aria-label="Fargeforklaring">
      {LEGENDE.map(l => (
        <li key={l.rolle}>
          <span className={`t4160-chip${l.rolle === "pc" ? " is-lys" : ""}`} style={{ background: rolleFarge(l.rolle) }}>{l.navn}</span>
          <span className="t4160-legende-tekst">{l.hva}</span>
        </li>
      ))}
    </ul>
  );
}

// Bitfeltene som en rad med bitnumre over. Bredden følger antall bit.
export function BitRad({ felt, liten = false }: { felt: Felt[]; liten?: boolean }) {
  return (
    <div className={`t4160-bitrad-visning${liten ? " is-liten" : ""}`} role="img" aria-label={"Bitfelt: " + felt.map(f => f.navn).join(", ")}>
      <div className="t4160-bitnr">
        {felt.map((f, i) => {
          const bredde = f.hoy - f.lav + 1;
          return (
            <span key={i} style={{ flex: `${bredde} 0 ${bredde * 14}px` }}>{f.hoy}{bredde > 1 ? "…" + f.lav : ""}</span>
          );
        })}
      </div>
      <div className="t4160-felt-rad">
        {felt.map((f, i) => {
          const bredde = f.hoy - f.lav + 1;
          return (
            <div key={i} className="t4160-felt" style={{ flex: `${bredde} 0 ${bredde * 14}px`, background: f.farge }}>
              <span className="t4160-felt-navn">{f.navn}</span>
              {!liten && <span className="t4160-felt-verdi">{f.verdi}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// De seks formatene, med et eksempel på hvert. Feltene som er like, står på samme sted der det er mulig.
const FORMAT_EKSEMPLER: Array<{ format: Format; linje: string; navn: string; merk: string }> = [
  { format: "R", linje: "add x9, x20, x21", navn: "R", merk: "to kilderegistre" },
  { format: "I", linje: "addi x5, x20, -10", navn: "I", merk: "konstant" },
  { format: "S", linje: "sw x30, -16(x14)", navn: "S", merk: "lagring" },
  { format: "B", linje: "beq x1, x2, +8", navn: "B", merk: "grenhopp" },
  { format: "U", linje: "lui x1, 0xababa", navn: "U", merk: "øvre 20 bit" },
  { format: "J", linje: "jal x1, 2048", navn: "J", merk: "hopp" },
];

export function FormatKart() {
  return (
    <div className="t4160-formatkart">
      {FORMAT_EKSEMPLER.map(e => {
        const k = koding(e.linje);
        return (
          <div key={e.format} className="t4160-formatrad">
            <div className="t4160-formatnavn"><strong>{e.navn}-format</strong><span>{e.merk}</span></div>
            <BitRad felt={k.felt} liten />
            <code className="t4160-kode-liten">{e.linje}</code>
          </div>
        );
      })}
    </div>
  );
}

// Referansekortet, oppgavetabellen og bitfeltene for samme instruksjon, med piler mellom dem.
const REF_FELT: Record<Format, string> = {
  R: "funct7 31–25 · rs2 24–20 · rs1 19–15 · funct3 14–12 · rd 11–7 · opcode 6–0",
  I: "imm 31–20 · rs1 19–15 · funct3 14–12 · rd 11–7 · opcode 6–0",
  S: "imm 31–25 · rs2 24–20 · rs1 19–15 · funct3 14–12 · imm 11–7 · opcode 6–0",
  B: "imm 31 · imm 30–25 · rs2 24–20 · rs1 19–15 · funct3 14–12 · imm 11–8 · imm 7 · opcode 6–0",
  U: "imm 31–12 · rd 11–7 · opcode 6–0",
  J: "imm 31 · imm 30–21 · imm 20 · imm 19–12 · rd 11–7 · opcode 6–0",
};

function tabellVerdi(mnemonic: string): string {
  const s = SPEC[mnemonic];
  const parts = [`opcode ${s.opcode.toString(2).padStart(7, "0")}`];
  if (s.funct3 !== undefined) parts.push(`funct3 ${s.funct3.toString(2).padStart(3, "0")}`);
  if (s.funct7 !== undefined) parts.push(`funct7 ${s.funct7.toString(2).padStart(7, "0")}`);
  return parts.join(" · ");
}

export function SammenhengFigur({ linje }: { linje: string }) {
  const k = koding(linje);
  return (
    <div className="t4160-sammenheng">
      <div className="t4160-sam-kol">
        <div className="t4160-sam-tittel">1. Referansekortet</div>
        <p className="t4160-sam-tekst">Gir formatet og hvor hvert felt ligger.</p>
        <code className="t4160-sam-boks">{REF_FELT[k.format]}</code>
      </div>
      <div className="t4160-sam-pil" aria-hidden="true">→</div>
      <div className="t4160-sam-kol">
        <div className="t4160-sam-tittel">2. Oppgavetabellen</div>
        <p className="t4160-sam-tekst">Gir verdiene for opcode, funct3 og funct7. Står ikke på kortet.</p>
        <code className="t4160-sam-boks">{tabellVerdi(k.instruksjon.mnemonic)}</code>
        {k.instruksjon.mnemonic === "sub" && <p className="t4160-merk">Tabellen i K25 og K26 har 0110000 for funct7. Standarden har 0100000.</p>}
      </div>
      <div className="t4160-sam-pil" aria-hidden="true">→</div>
      <div className="t4160-sam-kol">
        <div className="t4160-sam-tittel">3. Bitfeltene</div>
        <p className="t4160-sam-tekst">Verdiene settes inn der feltene ligger.</p>
        <BitRad felt={k.felt} />
      </div>
    </div>
  );
}

// Stakken for et funksjonskall (lysark 27). Stakken vokser mot lavere adresser. FP og SP peker på hver sin ende.
export function StakkFigur() {
  return (
    <svg viewBox="0 0 520 330" role="img" aria-label="Stakken for en funksjon: argumenter og returadresse øverst, lokale variabler nederst. FP peker øverst, SP nederst." className="t4160-svg">
      <text x={14} y={20} fontSize={13} className="t4160-svg-tekst">Høye adresser</text>
      <text x={14} y={318} fontSize={13} className="t4160-svg-tekst">Lave adresser (stakken vokser hit)</text>
      <rect x={150} y={36} width={200} height={44} rx={6} fill="#cfd8dc" />
      <text x={250} y={63} textAnchor="middle" fontSize={13} fill="#1b1b1b">Argumenter (om de er på stakken)</text>
      <rect x={150} y={84} width={200} height={40} rx={6} fill={rolleFarge("pc")} />
      <text x={250} y={109} textAnchor="middle" fontSize={13} fill="#1b1b1b">ra (returadresse)</text>
      <rect x={150} y={128} width={200} height={40} rx={6} fill={rolleFarge("rs2")} />
      <text x={250} y={153} textAnchor="middle" fontSize={13} fill="#fff">Lagrede registre (s0, …)</text>
      <rect x={150} y={172} width={200} height={56} rx={6} fill="#b0bec5" />
      <text x={250} y={205} textAnchor="middle" fontSize={13} fill="#1b1b1b">Lokale variabler</text>
      <line x1={372} y1={36} x2={372} y2={228} stroke="currentColor" strokeWidth={1.5} />
      <path d="M 372 36 L 360 36" stroke={rolleFarge("rs1")} strokeWidth={3} />
      <text x={382} y={41} fontSize={13} fill={rolleFarge("rs1")} fontWeight={700}>FP (fp = x8)</text>
      <path d="M 372 228 L 360 228" stroke={rolleFarge("rs1")} strokeWidth={3} />
      <text x={382} y={233} fontSize={13} fill={rolleFarge("rs1")} fontWeight={700}>SP (sp = x2)</text>
      <text x={14} y={262} fontSize={12} className="t4160-svg-tekst">Hver funksjon har sitt eget område mellom FP og SP.</text>
      <text x={14} y={280} fontSize={12} className="t4160-svg-tekst">Ved retur henter funksjonen tilbake det den lagret.</text>
    </svg>
  );
}

// Lasting og lagring som en kjede av fargede bokser. Piler viser hvor verdien kommer fra og hvor den går.
export function LastLagreKjede({ maskin, linje }: { maskin: Maskin; linje: string }) {
  const k = koding(linje);
  const i = k.instruksjon;
  const base = i.rs1 !== undefined ? maskin.regs[i.rs1] : 0;
  const imm = i.imm ?? 0;
  const adr = (base + imm) >>> 0;
  const boks = (tekst: string, rolle: string) => (
    <span className={`t4160-kjede-boks${rolle === "pc" ? " is-lys" : ""}`} style={{ background: rolleFarge(rolle) }}>{tekst}</span>
  );
  const pil = (rolle: string) => <span className="t4160-pil" style={{ ["--pil" as string]: rolleFarge(rolle) }} aria-hidden="true" />;

  if (i.mnemonic === "lw" || i.mnemonic === "lbu") {
    const m2 = kjorEnSteg(maskin, linje);
    const verdi = i.rd !== undefined ? m2.regs[i.rd] : 0;
    return (
      <div className="t4160-kjede" role="img" aria-label={`Last fra minne-adresse ${adr} til x${i.rd}`}>
        {boks(`x${i.rs1} = ${base}`, "rs1")}
        <span className="t4160-kjede-op">+</span>
        {boks(`${imm}`, "imm")}
        <span className="t4160-kjede-op">=</span>
        {boks(`adresse ${adr}`, "minne")}
        {pil("minne")}
        {boks(`minne[${adr}] = ${verdi}`, "minne")}
        {pil("rd")}
        {boks(`x${i.rd} = ${verdi}`, "rd")}
      </div>
    );
  }
  if (i.mnemonic === "sw" || i.mnemonic === "sb") {
    const verdi = i.rs2 !== undefined ? maskin.regs[i.rs2] : 0;
    return (
      <div className="t4160-kjede" role="img" aria-label={`Lagre x${i.rs2} til minne-adresse ${adr}`}>
        {boks(`x${i.rs1} = ${base}`, "rs1")}
        <span className="t4160-kjede-op">+</span>
        {boks(`${imm}`, "imm")}
        <span className="t4160-kjede-op">=</span>
        {boks(`adresse ${adr}`, "minne")}
        {pil("rs2")}
        {boks(`minne[${adr}] = ${verdi}`, "minne")}
        <span className="t4160-kjede-op">fra</span>
        {boks(`x${i.rs2} = ${verdi}`, "rs2")}
      </div>
    );
  }
  return null;
}

// Kontrollflyten som et kart over programmet. Den gule pilen viser hopp. Den stiplede linjen viser neste linje uten hopp.
export function KontrollflytKart({ linjer, pc, linje, maskin }: { linjer: string[]; pc: number; linje: string | undefined; maskin: Maskin }) {
  const rad = 40;
  const hoyde = (linjer.length + 1) * rad + 10;
  const naeste = linje !== undefined ? kjorEnSteg(maskin, linje).pc : undefined;
  const aktiv = pc / 4;
  const mal = naeste !== undefined ? naeste / 4 : undefined;
  const hopp = naeste !== undefined && naeste !== pc + 4;
  const y = (n: number) => n * rad + 20;
  return (
    <div className="t4160-kontroll">
      <svg className="t4160-kontroll-svg" width={70} height={hoyde} viewBox={`0 0 70 ${hoyde}`} aria-hidden="true">
        <defs>
          <marker id="pil-hopp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth={7} markerHeight={7} orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={rolleFarge("pc")} />
          </marker>
        </defs>
        {hopp && mal !== undefined && mal <= linjer.length && (
          <path d={`M 62 ${y(aktiv)} C 6 ${y(aktiv)}, 6 ${y(mal)}, 62 ${y(mal)}`} fill="none" stroke={rolleFarge("pc")} strokeWidth={3} markerEnd="url(#pil-hopp)" />
        )}
        {!hopp && aktiv + 1 <= linjer.length && (
          <line x1={34} y1={y(aktiv) + 14} x2={34} y2={y(aktiv + 1) - 14} stroke="#9e9e9e" strokeWidth={2} strokeDasharray="4 4" />
        )}
      </svg>
      <ol className="t4160-kontroll-liste">
        {linjer.map((l, n) => {
          const adresse = n * 4;
          const erAktiv = adresse === pc;
          return (
            <li key={n} className={`t4160-kontroll-rad${erAktiv ? " is-aktiv" : ""}`} style={{ height: rad - 6 }}>
              <span className="t4160-kontroll-pc">PC {adresse}</span>
              <KodeLinje linje={l} />
            </li>
          );
        })}
        <li className="t4160-kontroll-rad t4160-kontroll-slutt" style={{ height: rad - 6 }}>
          <span className="t4160-kontroll-pc">PC {linjer.length * 4}</span>
          <span>slutten av programmet</span>
        </li>
      </ol>
    </div>
  );
}

// Minnet som ord: adresse, verdi og hvilke ord som er skrevet. Ordet som sp peker på, er markert.
export function MinneOrd({ maskin }: { maskin: Maskin }) {
  const sp = maskin.regs[2] ?? 0;
  const ord = new Map<number, number>();
  for (const a of Object.keys(maskin.minne).map(Number)) {
    const start = a - (a % 4);
    if (!ord.has(start)) {
      let v = 0;
      for (let b = 3; b >= 0; b--) v = (v << 8) | (maskin.minne[start + b] ?? 0);
      ord.set(start, v >>> 0);
    }
  }
  const rader = [...ord.keys()].sort((a, b) => a - b);
  if (rader.length === 0) return <p className="t4160-merk">Minnet er tomt ennå.</p>;
  return (
    <table className="t4160-tabell t4160-minnetabell">
      <thead><tr><th>Adresse</th><th>Ord (desimal)</th><th>Ord (hex)</th><th></th></tr></thead>
      <tbody>
        {rader.map(a => {
          const v = ord.get(a) ?? 0;
          const erSp = a === sp;
          return (
            <tr key={a} className={erSp ? "is-sp" : undefined}>
              <td>{a}</td>
              <td>{v}</td>
              <td>0x{v.toString(16).toUpperCase().padStart(8, "0")}</td>
              <td>{erSp ? <span className="t4160-chip" style={{ background: rolleFarge("rs1") }}>sp</span> : null}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

// Minnekartet (lysark 24, figur 2.13). Adressene er vist i heksadesimalt. Statisk er bestemt ved kompilering, dynamisk under kjøring.
export function MinneKart() {
  const seg = (y: number, h: number, tekst: string, fill: string, tekstFarge = "#1b1b1b") => (
    <g>
      <rect x={160} y={y} width={190} height={h} fill={fill} stroke="#607d8b" strokeWidth={1.2} />
      <text x={255} y={y + h / 2 + 5} textAnchor="middle" fontSize={13} fill={tekstFarge}>{tekst}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 520 330" role="img" aria-label="Minnekartet i RISC-V: Stack øverst med sp, dynamiske data under, statiske data, tekst med pc, og reservert nederst." className="t4160-svg">
      {seg(20, 70, "Stack (vokser nedover)", "#b0bec5")}
      {seg(90, 60, "Dynamiske data (heap, vokser oppover)", "#cfd8dc")}
      {seg(150, 50, "Statiske data", "#eceff1")}
      {seg(200, 50, "Tekst (programmet)", "#cfd8dc")}
      {seg(250, 50, "Reservert", "#e0e0e0")}
      <text x={14} y={58} fontSize={12} fill="currentColor">SP →</text>
      <text x={60} y={58} fontSize={12} fill="currentColor" className="t4160-svg-tekst">0x0000 003F FFFF FFF0</text>
      <text x={14} y={226} fontSize={12} fill="currentColor">PC →</text>
      <text x={60} y={226} fontSize={12} fill="currentColor" className="t4160-svg-tekst">0x0000 0000 0040 0000</text>
      <text x={60} y={182} fontSize={12} fill="currentColor" className="t4160-svg-tekst">0x0000 0000 1000 0000</text>
      <text x={60} y={300} fontSize={12} fill="currentColor" className="t4160-svg-tekst">0</text>
      <path d="M 14 52 L 150 52" stroke={rolleFarge("rs1")} strokeWidth={2} fill="none" />
      <path d="M 14 222 L 150 222" stroke={rolleFarge("pc")} strokeWidth={2} fill="none" />
      <text x={255} y={324} textAnchor="middle" fontSize={12} fill="currentColor" className="t4160-svg-tekst">Statisk = bestemt når programmet kompileres. Dynamisk = bestemt mens programmet kjører.</text>
    </svg>
  );
}

// Oppstart av et program (lysark 46, figur 2.20). Verktøy har kontur uten farge, og filer har grå flate.
export function OppstartFigur() {
  const verktoy = (t: string) => <span className="t4160-steg-verktoy">{t}</span>;
  const fil = (t: string) => <span className="t4160-steg-fil">{t}</span>;
  return (
    <ol className="t4160-oppstart" aria-label="Fra kildekode til program i minnet">
      <li>{fil("C-program")}</li>
      <li>{verktoy("Kompilator")}</li>
      <li>{fil("Assembly")}</li>
      <li>{verktoy("Assembler")}</li>
      <li>{fil("Objektfil")}</li>
      <li>{verktoy("Linker")}</li>
      <li>{fil("Kjørbar fil")}</li>
      <li>{verktoy("Loader")}</li>
      <li>{fil("Minne")}</li>
    </ol>
  );
}
