import { kodeDeler, kjorEnSteg, koding, rolleFarge, type Felt, type Maskin } from "./riscv";
import { brikkeStil, rolleStil } from "./lec3-farger";

export function KodeLinje({ linje }: { linje: string }) {
  return (
    <code className="t4160-kodelinje">
      {kodeDeler(linje).map((d, n) => d.rolle ? <span key={n} style={{ color: rolleFarge(d.rolle), fontWeight: 700 }}>{d.tekst}</span> : <span key={n}>{d.tekst}</span>)}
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
          <span className="t4160-chip" style={brikkeStil(l.rolle)}>{l.navn}</span>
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
            <div key={i} className="t4160-felt" style={{ flex: `${bredde} 0 ${bredde * 14}px`, background: f.farge, color: rolleStil(f.navn).tekst, border: `1px solid ${rolleStil(f.navn).c}` }}>
              <span className="t4160-felt-navn">{f.navn}</span>
              {!liten && <span className="t4160-felt-verdi">{f.verdi}</span>}
            </div>
          );
        })}
      </div>
    </div>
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
    <span className="t4160-kjede-boks" style={brikkeStil(rolle)}>{tekst}</span>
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
            <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: rolleFarge("pc") }} />
          </marker>
        </defs>
        {hopp && mal !== undefined && mal <= linjer.length && (
          <path d={`M 62 ${y(aktiv)} C 6 ${y(aktiv)}, 6 ${y(mal)}, 62 ${y(mal)}`} fill="none" style={{ stroke: rolleFarge("pc") }} strokeWidth={3} markerEnd="url(#pil-hopp)" />
        )}
        {!hopp && aktiv + 1 <= linjer.length && (
          <line x1={34} y1={y(aktiv) + 14} x2={34} y2={y(aktiv + 1) - 14} strokeWidth={2} strokeDasharray="4 4" style={{ stroke: "var(--muted)" }} />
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
              <td>{erSp ? <span className="t4160-chip" style={brikkeStil("rs1")}>sp</span> : null}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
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
