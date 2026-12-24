import { INAKTIV_STIL, PASTELL_TEKST, ROLLE_FOR, brikkeStil, rolleStil } from "../shared/farger";
import {
  KONTROLLORD, REGISTER, SIGNAL_STEG, STEG, STEGNAVN, STEG_LATENS_PS, signalerIRegister,
  type Instr, type Register, type Signal, type Steg, type Type,
} from "./lec7-logikk";
import { STEG_ROLLE, mnemonic, stegTilInstruksjon } from "./lec7-oppsett";

// Tegningene i forelesning 7. Hvert steg har fast farge, og den samme fargen brukes i diagrammet, datastien,
// kontrollordet og eksamenskortene. Fargene følger rollen i stoffet, slik standarden for TDT4160 krever.

// Stegbrikke i samme farge som steget. Brukes i tabeller og forklaringer.
export function StegBrikke({ steg }: { steg: Steg }) {
  return (
    <span className="t4160-chip t4160-f7-steg" style={brikkeStil(STEG_ROLLE[steg])} aria-label={STEGNAVN[steg]}>
      {steg}
    </span>
  );
}

// ---- Figur 1: fem steg og fire samlebåndsregistre ----

const RAD_1 = { y: 26, h: 78 };
const STEG_TEKST: Record<Steg, [string, string]> = {
  IF: ["Hent", "instruksjon"],
  ID: ["Dekod og", "les registre"],
  EX: ["Utfør", "i ALU"],
  MEM: ["Les og", "skriv minne"],
  WB: ["Skriv til", "register"],
};

export function FigurStegRekke() {
  const bredde = 116;
  const x0 = 10;
  const gap = 34;
  return (
    <svg viewBox="0 0 720 150" role="img" aria-label="Fem steg i rekke, med et samlebåndsregister mellom hvert steg" className="t4160-f6-svg">
      {STEG.map((steg, n) => {
        const x = x0 + n * (bredde + gap);
        const s = rolleStil(STEG_ROLLE[steg]);
        return (
          <g key={steg}>
            <rect x={x} y={RAD_1.y} width={bredde} height={RAD_1.h} rx={10} style={{ fill: s.bg, stroke: s.c, strokeWidth: 2 }} />
            <text x={x + bredde / 2} y={RAD_1.y + 26} textAnchor="middle" style={{ fill: s.tekst, fontSize: 17, fontWeight: 600 }}>{steg}</text>
            <text x={x + bredde / 2} y={RAD_1.y + 46} textAnchor="middle" style={{ fill: s.tekst, fontSize: 12 }}>{STEG_TEKST[steg][0]}</text>
            <text x={x + bredde / 2} y={RAD_1.y + 62} textAnchor="middle" style={{ fill: s.tekst, fontSize: 12 }}>{STEG_TEKST[steg][1]}</text>
            {n < STEG.length - 1 && (
              <g>
                <rect x={x + bredde + 12} y={RAD_1.y - 6} width={10} height={RAD_1.h + 12} rx={2} style={{ fill: "var(--surface)", stroke: "var(--muted)", strokeWidth: 1.5 }} />
                <text x={x + bredde + 17} y={RAD_1.y - 12} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12, fontWeight: 600 }}>
                  {REGISTER[n]}
                </text>
              </g>
            )}
          </g>
        );
      })}
      <text x={360} y={142} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 13 }}>
        Samlebåndsregistrene holder verdiene mellom stegene, så flere instruksjoner kan være i ulike steg samtidig.
      </text>
    </svg>
  );
}

// ---- Figur 2: enkeltsyklus mot samlebånd, med tid i ps ----

const SKALA = 0.25; // px per ps: 800 ps blir 200 px

export function FigurTidSammenligning() {
  const latens = Object.values(STEG_LATENS_PS).reduce((s, n) => s + n, 0); // 800 ps for lw
  const instr = ["lw", "add", "beq"];
  const klokke = Math.max(...Object.values(STEG_LATENS_PS));
  const xStart = 70;
  return (
    <svg viewBox="0 0 720 200" role="img" aria-label="Tidslinje for tre instruksjoner i enkeltsyklus og i samlebånd" className="t4160-f6-svg">
      <text x={8} y={24} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>Enkeltsyklus</text>
      {instr.map((navn, n) => {
        const x = xStart + n * latens * SKALA;
        return (
          <g key={`e${n}`}>
            <rect x={x} y={34} width={latens * SKALA - 4} height={34} rx={6} style={{ fill: rolleStil(ROLLE_FOR.tilstand).bg, stroke: rolleStil(ROLLE_FOR.tilstand).c, strokeWidth: 1.5 }} />
            <text x={x + (latens * SKALA) / 2 - 2} y={56} textAnchor="middle" style={{ fill: PASTELL_TEKST, fontSize: 13, fontWeight: 600 }}>{navn}</text>
          </g>
        );
      })}
      <text x={8} y={108} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>Samlebånd</text>
      {instr.map((navn, n) =>
        STEG.map((steg, s) => {
          const x = xStart + (n + s) * klokke * SKALA;
          const st = rolleStil(STEG_ROLLE[steg]);
          return (
            <g key={`s${n}-${s}`}>
              <rect x={x} y={118 + n * 24} width={klokke * SKALA - 3} height={20} rx={4} style={{ fill: st.bg, stroke: st.c, strokeWidth: 1 }} />
              {s === 0 && <text x={x - 6} y={133 + n * 24} textAnchor="end" style={{ fill: "var(--fg)", fontSize: 12 }}>{navn}</text>}
              <text x={x + (klokke * SKALA) / 2 - 1} y={132 + n * 24} textAnchor="middle" style={{ fill: st.tekst, fontSize: 11, fontWeight: 600 }}>{steg}</text>
            </g>
          );
        }),
      )}
    </svg>
  );
}

// ---- Figur 3: kontrollordet gjennom samlebåndsregistrene ----

// Verdien til et signal som en chip. Et signal som er 1 har rollefarge, 0 er nedtonet, og «X» er stiplet.
function SignalBrikke({ navn, verdi }: { navn: Signal; verdi: string | number }) {
  const stil = verdi === 1 || verdi === "10" || verdi === "01" || verdi === "00" ? brikkeStil(ROLLE_FOR.verdi) : verdi === 0 ? INAKTIV_STIL : { border: "1px dashed var(--muted)", color: "var(--muted)", background: "transparent" };
  return (
    <span className="t4160-f7-signal" style={stil} aria-label={`${navn} = ${verdi}`}>
      <span className="t4160-f7-signal-navn">{navn}</span>
      <strong>{String(verdi)}</strong>
    </span>
  );
}

const REG_STEG: Record<Register, Steg> = { "IF/ID": "ID", "ID/EX": "EX", "EX/MEM": "MEM", "MEM/WB": "WB" };

export function FigurKontrollord({ type, valgt }: { type: Type; valgt?: Register }) {
  return (
    <div className="t4160-f7-kontroll" role="group" aria-label={`Kontrollordet for ${type}`}>
      {REGISTER.filter(r => r !== "IF/ID").map(reg => {
        const aktiv = valgt === reg;
        return (
          <div key={reg} className={`t4160-f7-register${aktiv ? " is-aktiv" : ""}`}>
            <div className="t4160-f7-register-hode">
              <span className="t4160-f7-register-navn">{reg}</span>
              <StegBrikke steg={REG_STEG[reg]} />
            </div>
            <div className="t4160-f7-signaler">
              {signalerIRegister(reg).map(s => (
                <SignalBrikke key={s} navn={s} verdi={KONTROLLORD[type][s]} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Steget der et signal brukes, for å vise at kontrollordet blir brukt opp underveis.
export function SignalSteg({ signal }: { signal: Signal }) {
  const steg = STEG.find(s => SIGNAL_STEG[s].includes(signal));
  return steg ? <span className="t4160-f7-signal-steg"><StegBrikke steg={steg} /></span> : null;
}

// ---- Figur 4: de tre farene ----

export function FigurFarer() {
  return (
    <svg viewBox="0 0 720 250" role="img" aria-label="Strukturfare, datafare og kontrollfare, hver med en enkel tegning" className="t4160-f6-svg">
      {/* Strukturfare: to instruksjoner vil bruke det samme minnet i samme sykel. */}
      <text x={10} y={22} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>Strukturfare</text>
      <rect x={60} y={80} width={110} height={56} rx={8} style={{ fill: rolleStil(ROLLE_FOR.minne).bg, stroke: rolleStil(ROLLE_FOR.minne).c, strokeWidth: 2 }} />
      <text x={115} y={113} textAnchor="middle" style={{ fill: rolleStil(ROLLE_FOR.minne).tekst, fontSize: 13, fontWeight: 600 }}>Minne</text>
      <line x1={20} y1={58} x2={110} y2={80} style={{ stroke: rolleStil(STEG_ROLLE.IF).c, strokeWidth: 2.5 }} />
      <line x1={210} y1={58} x2={150} y2={80} style={{ stroke: rolleStil(STEG_ROLLE.MEM).c, strokeWidth: 2.5 }} />
      <text x={12} y={50} style={{ fill: rolleStil(STEG_ROLLE.IF).side, fontSize: 12, fontWeight: 600 }}>IF vil hente</text>
      <text x={196} y={50} textAnchor="end" style={{ fill: rolleStil(STEG_ROLLE.MEM).side, fontSize: 12, fontWeight: 600 }}>MEM vil lese</text>
      <text x={115} y={160} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>Ett minne, to behov</text>

      {/* Datafare: verdien er ikke skrevet før den leses. */}
      <text x={250} y={22} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>Datafare</text>
      {[1, 2, 3, 4, 5].map(sykel => (
        <g key={sykel}>
          <text x={260 + (sykel - 1) * 34} y={36} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 11 }}>{sykel}</text>
          <rect x={248 + (sykel - 1) * 34} y={42} width={30} height={22} rx={4} style={{ fill: "var(--surface)", stroke: "var(--line)" }} />
        </g>
      ))}
      <rect x={248 + 1 * 34} y={42} width={30} height={22} rx={4} style={{ fill: rolleStil(STEG_ROLLE.ID).bg, stroke: rolleStil(STEG_ROLLE.ID).c, strokeWidth: 2 }} />
      <text x={248 + 1 * 34 + 15} y={57} textAnchor="middle" style={{ fill: rolleStil(STEG_ROLLE.ID).tekst, fontSize: 11, fontWeight: 600 }}>ID</text>
      <rect x={248 + 4 * 34} y={42} width={30} height={22} rx={4} style={{ fill: rolleStil(STEG_ROLLE.WB).bg, stroke: rolleStil(STEG_ROLLE.WB).c, strokeWidth: 2 }} />
      <text x={248 + 4 * 34 + 15} y={57} textAnchor="middle" style={{ fill: rolleStil(STEG_ROLLE.WB).tekst, fontSize: 11, fontWeight: 600 }}>WB</text>
      <text x={250} y={96} style={{ fill: "var(--muted)", fontSize: 12 }}>Sykel 2 leser x3.</text>
      <text x={250} y={112} style={{ fill: "var(--muted)", fontSize: 12 }}>x3 skrives først i sykel 5.</text>
      <text x={250} y={128} style={{ fill: "var(--muted)", fontSize: 12 }}>Verdien er ikke klar, så det er</text>
      <text x={250} y={144} style={{ fill: "var(--muted)", fontSize: 12 }}>en datafare. Løses i F8.</text>

      {/* Kontrollfare: vi vet ikke hvilken instruksjon som kommer etter hoppet. */}
      <text x={500} y={22} style={{ fill: "var(--fg)", fontSize: 14, fontWeight: 600 }}>Kontrollfare</text>
      <rect x={500} y={40} width={80} height={30} rx={6} style={{ fill: rolleStil(ROLLE_FOR.valg).bg, stroke: rolleStil(ROLLE_FOR.valg).c }} />
      <text x={540} y={60} textAnchor="middle" style={{ fill: rolleStil(ROLLE_FOR.valg).tekst, fontSize: 12, fontWeight: 600 }}>beq</text>
      <path d="M580 55 H610" style={{ stroke: "var(--muted)", strokeWidth: 2 }} />
      <rect x={612} y={40} width={80} height={30} rx={6} style={{ fill: "var(--surface)", stroke: "var(--muted)", strokeDasharray: "4 3" }} />
      <text x={652} y={60} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 14, fontWeight: 600 }}>?</text>
      <text x={500} y={96} style={{ fill: "var(--muted)", fontSize: 12 }}>Hoppet avgjøres sent.</text>
      <text x={500} y={112} style={{ fill: "var(--muted)", fontSize: 12 }}>Instruksjonene etter beq</text>
      <text x={500} y={128} style={{ fill: "var(--muted)", fontSize: 12 }}>kan være feil.</text>
      <text x={500} y={144} style={{ fill: "var(--muted)", fontSize: 12 }}>Løses i F8 (stans og prediksjon).</text>
    </svg>
  );
}

// ---- Figur 5: datastien i samlebåndet, med instruksjonene i riktig steg ----

// Boksene i datastien, med posisjon og størrelse i SVG-en. Hver boks hører til et steg.
const BOKSER: { id: string; x: number; y: number; w: number; h: number; tekst: string[]; steg: Steg }[] = [
  { id: "pc", x: 20, y: 150, w: 50, h: 40, tekst: ["PC"], steg: "IF" },
  { id: "plus4", x: 95, y: 40, w: 60, h: 36, tekst: ["+4"], steg: "IF" },
  { id: "imem", x: 100, y: 150, w: 100, h: 110, tekst: ["Instruksjons-", "minne"], steg: "IF" },
  { id: "kontroll", x: 270, y: 14, w: 110, h: 28, tekst: ["Kontroll"], steg: "ID" },
  { id: "reg", x: 270, y: 110, w: 110, h: 130, tekst: ["Registre", "les rs1, rs2", "skriv rd"], steg: "ID" },
  { id: "imm", x: 320, y: 255, w: 50, h: 30, tekst: ["Imm"], steg: "ID" },
  { id: "alumux", x: 440, y: 160, w: 22, h: 40, tekst: ["M"], steg: "EX" },
  { id: "alu", x: 480, y: 120, w: 80, h: 110, tekst: ["ALU"], steg: "EX" },
  { id: "dmem", x: 620, y: 120, w: 100, h: 110, tekst: ["Data-", "minne"], steg: "MEM" },
  { id: "wbmux", x: 790, y: 150, w: 22, h: 60, tekst: ["M"], steg: "WB" },
];

// Samlebåndsregistrene. Hvert register holder instruksjonen som er i steget etter registeret.
const REGISTERBOKSER: { navn: Register; x: number; steg: Steg }[] = [
  { navn: "IF/ID", x: 235, steg: "ID" },
  { navn: "ID/EX", x: 410, steg: "EX" },
  { navn: "EX/MEM", x: 590, steg: "MEM" },
  { navn: "MEM/WB", x: 750, steg: "WB" },
];

// Ledningene, med steget de hører til. En ledning får steggfargen når steget er aktivt.
const LEDNINGER: { d: string; steg: Steg }[] = [
  { d: "M70 175 H100", steg: "IF" },
  { d: "M45 150 V58 H95", steg: "IF" },
  { d: "M200 205 H235", steg: "IF" },
  { d: "M247 60 H259 V42 H270", steg: "ID" },
  { d: "M247 130 H270", steg: "ID" },
  { d: "M247 268 H270", steg: "ID" },
  { d: "M380 170 H410", steg: "ID" },
  { d: "M422 172 H440", steg: "EX" },
  { d: "M462 180 H480", steg: "EX" },
  { d: "M560 175 H590", steg: "EX" },
  { d: "M602 175 H620", steg: "MEM" },
  { d: "M720 175 H750", steg: "MEM" },
  { d: "M762 180 H790", steg: "WB" },
  { d: "M801 210 V318 H285 V240", steg: "WB" },
];

export function FigurDatastiEnkel({ program, sykel }: { program: Instr[]; sykel: number }) {
  const pa = stegTilInstruksjon(program, sykel);
  const aktivt = (s: Steg) => pa[s] !== undefined;
  const farge = (s: Steg) => rolleStil(STEG_ROLLE[s]);
  const tittel = (s: Steg) => (pa[s] !== undefined ? mnemonic(program[pa[s]!]) : "");
  return (
    <div className="t4160-f7-scroll">
      <svg viewBox="0 0 900 345" role="img" aria-label={`Datastien i samlebåndet ved sykel ${sykel}`} className="t4160-f6-svg t4160-f7-datasti">
        {LEDNINGER.map((l, n) => {
          const on = aktivt(l.steg);
          return (
            <path
              key={n}
              d={l.d}
              fill="none"
              strokeWidth={on ? 3 : 1.5}
              style={{ stroke: on ? farge(l.steg).c : "var(--muted)", opacity: on ? 1 : 0.55 }}
            />
          );
        })}
        {BOKSER.map(b => {
          const on = aktivt(b.steg);
          const s = farge(b.steg);
          return (
            <g key={b.id}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={6} style={{ fill: on ? s.bg : "var(--surface)", stroke: on ? s.c : "var(--line)", strokeWidth: on ? 2 : 1 }} />
              {b.tekst.map((linje, n) => (
                <text key={n} x={b.x + b.w / 2} y={b.y + b.h / 2 + (n - (b.tekst.length - 1) / 2) * 17 + 5} textAnchor="middle" style={{ fill: on ? s.tekst : "var(--muted)", fontSize: 14, fontWeight: 600 }}>{linje}</text>
              ))}
            </g>
          );
        })}
        {REGISTERBOKSER.map(r => {
          const on = aktivt(r.steg);
          const s = farge(r.steg);
          return (
            <g key={r.navn}>
              <rect x={r.x} y={60} width={12} height={240} rx={2} style={{ fill: on ? s.bg : "var(--surface)", stroke: on ? s.c : "var(--muted)", strokeWidth: on ? 2 : 1 }} />
              <text x={r.x + 6} y={50} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 13, fontWeight: 600 }}>{r.navn}</text>
              {tittel(r.steg) && (
                <text x={r.x + 6} y={34} textAnchor="middle" style={{ fill: on ? s.side : "var(--muted)", fontSize: 13, fontWeight: 600 }}>{tittel(r.steg)}</text>
              )}
            </g>
          );
        })}
        {STEG.map(steg => (
          <text key={steg} x={({ IF: 150, ID: 325, EX: 520, MEM: 670, WB: 800 } as Record<Steg, number>)[steg]} y={338} textAnchor="middle" style={{ fill: aktivt(steg) ? farge(steg).side : "var(--muted)", fontSize: 15, fontWeight: 600 }}>
            {steg}
          </text>
        ))}
      </svg>
    </div>
  );
}

