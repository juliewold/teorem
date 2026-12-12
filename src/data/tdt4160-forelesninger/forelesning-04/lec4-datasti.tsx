import { useState } from "react";
import { KodeLinje, BitRad } from "../forelesning-03/lec3-figurer";
import { koding, type Felt } from "../forelesning-03/riscv";
import { brikkeStil, type Rolle } from "../forelesning-03/lec3-farger";
import { DatastiTegning, VisningsValg, type Etikett, type KompTekst, type Visning, type VerdiTekst } from "./datasti-tegning";
import { DatastiEnkel } from "./datasti-enkel";
import { DatastiIntro } from "./datasti-intro";
import { EKSEMPLER, KONTROLLORD, STEG, STEG_TITTEL, kjor, nyTilstand, type AluOp, type Kontrollord, type Signal, type Spor, type Steg } from "./datasti";

// Datastien i enkeltsykelprosessoren (figur 4.21 i læreboken). Én instruksjon om gangen, med de sju stegene i STEG.
// Aktive komponenter og ledninger har rollefargen sin. Inaktive deler er nedtonet. Verdiene vises på figuren og i panelet under.

// Verdiene i modellen er 32-bit uten fortegn. I figuren vises de med fortegn, så 10 − 20 gir −10.
const tall = (n: number): string => String(n | 0);

// Hvilke ledninger som er aktive i et steg, og de tilhørende verdiene. Verdiene vises ved ledningen.
type VerdiVei = { vei: string; x: number; y: number; anchor: "start" | "end" | "middle"; rolle: Rolle; tekst: (s: Spor) => string | undefined; enkel: { x: number; y: number; anchor: "start" | "end" | "middle" } };
const VERDI_VEI: VerdiVei[] = [
  { vei: "rd1", x: 826, y: 694, anchor: "start", rolle: "rs1", tekst: s => tall(s.rs1Verdi), enkel: { x: 1030, y: 532, anchor: "start" } },
  { vei: "rd2", x: 826, y: 772, anchor: "start", rolle: "rs2", tekst: s => tall(s.rs2Verdi), enkel: { x: 1030, y: 652, anchor: "start" } },
  { vei: "zero", x: 1066, y: 640, anchor: "start", rolle: "pc", tekst: s => `Zero ${s.zero ? 1 : 0}`, enkel: { x: 1370, y: 580, anchor: "start" } },
  { vei: "aluRes", x: 1046, y: 762, anchor: "start", rolle: "rd", tekst: s => tall(s.aluResultat), enkel: { x: 1368, y: 640, anchor: "start" } },
  { vei: "immAmux", x: 745, y: 1012, anchor: "middle", rolle: "imm", tekst: s => (s.kontroll.ALUSrc === 1 ? `imm = ${s.imm}` : undefined), enkel: { x: 1100, y: 800, anchor: "middle" } },
  { vei: "dmemLes", x: 1160, y: 800, anchor: "middle", rolle: "minne", tekst: s => (s.minneLest !== undefined ? String(s.minneLest) : undefined), enkel: { x: 1652, y: 638, anchor: "middle" } },
];

// Hvilke komponenter og ledninger som er aktive i hvert steg, for en gitt instruksjon.
// Kontrollsignalene vises som aktive når de er 1 (ALUOp alltid, fordi den alltid settes).
function leserRs2(gruppe: Spor["gruppe"]): boolean {
  return gruppe === "R" || gruppe === "sw" || gruppe === "beq";
}

function aktive(steg: Steg, s: Spor): { komp: Set<string>; veier: Set<string> } {
  const k = s.kontroll;
  const komp = new Set<string>();
  const veier = new Set<string>();
  const add = (kom: string[], vei: string[]) => { kom.forEach(x => komp.add(x)); vei.forEach(x => veier.add(x)); };
  switch (steg) {
    case "hent":
      add(["pc", "imem", "add4"], ["pcImem", "pcAdd4", "imemOut"]);
      break;
    case "kontroll":
      add(["ctrl"], ["trunkTop", "opk", "ctrlALUOp"]);
      if (k.RegWrite === 1) veier.add("dRegWrite");
      if (k.ALUSrc === 1) veier.add("dAluSrc");
      if (k.MemtoReg === 1) veier.add("dMemToReg");
      if (k.MemRead === 1) veier.add("dMemRead");
      if (k.MemWrite === 1) veier.add("dMemWrite");
      if (k.Branch === 1) veier.add("branch");
      break;
    case "les":
      add(["regs"], ["rs1", "rd1"]);
      if (leserRs2(s.gruppe)) add([], ["rs2", "rd2"]);
      if (s.gruppe !== "R") add(["immgen"], ["trunkBot", "immIn"]);
      break;
    case "alu":
      add(["alu", "actrl", "amux"], ["aluKode", "funct", "ctrlALUOp", "aluB"]);
      if (k.ALUSrc === 1) add(["immgen"], ["immGenOut", "immAmux"]);
      else add([], ["rd2"]);
      if (s.gruppe === "beq") {
        add(["bradd", "and"], ["pcBr", "immBr", "zero", "branch"]);
      }
      break;
    case "minne":
      if (k.MemRead === 1 || k.MemWrite === 1) {
        add(["dmem"], ["aluRes"]);
      }
      if (k.MemRead === 1) veier.add("dmemLes");
      if (k.MemWrite === 1) veier.add("rd2Dmem");
      break;
    case "skriv":
      if (k.RegWrite === 1) {
        add(["regs", "mmux"], ["rd", "mmuxUt"]);
        if (k.MemtoReg === 1) { add(["dmem"], ["dmemLes"]); }
        else veier.add("aluResUp");
      }
      break;
    case "pc":
      add(["pcmux", "pc"], ["pcFb"]);
      if (s.pcKilde === 1) {
        add(["bradd", "and"], ["brMux1", "pcSel", "zero", "branch", "pcBr", "immBr"]);
      } else {
        add([], ["add4Mux0"]);
      }
      break;
  }
  return { komp, veier };
}

// Verdien som vises i panelet for hvert steg. Verdiene følger samme stegrekkefølge som i datastien.
function stegVerdier(steg: Steg, s: Spor): Array<{ tekst: string; rolle?: Rolle }> {
  const hex = (n: number) => "0x" + (n >>> 0).toString(16).toUpperCase().padStart(8, "0");
  switch (steg) {
    case "hent":
      return [{ tekst: `Instruksjon ${hex(s.ord)}`, rolle: "minne" }, { tekst: `PC + 4 = ${s.pcPluss4}`, rolle: "pc" }];
    case "kontroll":
      return [
        { tekst: `opcode ${s.felt.opcode.toString(2).padStart(7, "0")} → ${s.gruppe === "R" ? "R-format" : s.gruppe}`, rolle: "opcode" },
        { tekst: `ALUOp ${s.kontroll.ALUOp}`, rolle: "opcode" },
        { tekst: `ALU control ${s.aluKontroll.kode} (${s.aluKontroll.operasjon})`, rolle: "funct3" },
      ];
    case "les":
      return [
        { tekst: `Read data 1 (x${s.felt.rs1}) = ${tall(s.rs1Verdi)}`, rolle: "rs1" },
        ...(leserRs2(s.gruppe) ? [{ tekst: `Read data 2 (x${s.felt.rs2}) = ${tall(s.rs2Verdi)}`, rolle: "rs2" as Rolle }] : []),
      ];
    case "alu":
      return [
        { tekst: `ALUSrc = ${s.kontroll.ALUSrc}: ${s.kontroll.ALUSrc === 1 ? `imm = ${s.imm}` : `x${s.felt.rs2} = ${tall(s.rs2Verdi)}`}`, rolle: s.kontroll.ALUSrc === 1 ? "imm" : "rs2" },
        { tekst: `ALU-resultat = ${tall(s.aluResultat)}`, rolle: "rd" },
        { tekst: `Zero = ${s.zero ? 1 : 0}`, rolle: "pc" },
      ];
    case "minne":
      if (s.minneLest !== undefined) return [{ tekst: `Lest fra ${s.minneAdresse}: ${s.minneLest}`, rolle: "minne" }];
      if (s.minneSkrevet) return [{ tekst: `Skrevet til ${s.minneSkrevet.adresse}: ${s.minneSkrevet.verdi}`, rolle: "minne" }];
      return [{ tekst: "Ikke brukt for denne instruksjonen", rolle: undefined }];
    case "skriv":
      if (s.registerSkrevet) return [{ tekst: `x${s.registerSkrevet.nr} = ${tall(s.registerSkrevet.til)} (var ${tall(s.registerSkrevet.fra)})`, rolle: "rd" }];
      return [{ tekst: `RegWrite = ${s.kontroll.RegWrite}. Ingen register skrives.`, rolle: undefined }];
    case "pc":
      return [
        { tekst: `PCSrc = ${s.pcKilde}`, rolle: "pc" },
        { tekst: `Neste PC = ${s.nestePc}`, rolle: "pc" },
      ];
  }
}

// Forklaringen i ett steg. Den forklarer hvorfor verdiene blir som de blir.
function stegForklaring(steg: Steg, s: Spor, visning: Visning): string {
  const k = s.kontroll;
  switch (steg) {
    case "hent":
      return "PC gir adressen. Instruksjonsminnet gir ordet, og PC + 4 regnes ut samtidig.";
    case "kontroll":
      return visning === "uten"
        ? "Signalene settes ut fra opcode, og vises ved komponentene de styrer. ALU control får funct3, funct7 og ALUOp."
        : "Opcode går til kontrollenheten, som setter signalene i figur 4.22. ALU control får funct3, funct7 og ALUOp.";
    case "les":
      return "rs1 og rs2 peker ut to registre. Verdiene kommer ut på Read data 1 og Read data 2, og rd brukes senere til skrivingen.";
    case "alu":
      if (s.gruppe === "beq") return "ALUen trekker rs2 fra rs1. Zero blir 1 når de er like. Den nedre adderen regner ut PC + imm, selv om hoppet kanskje ikke tas.";
      if (k.ALUSrc === 1) return `ALUSrc = 1 velger imm, slik at ALUen regner ${s.gruppe === "lw" ? "adressen" : "adressen"} ut fra rs1 og konstanten.`;
      return "ALUSrc = 0 velger rs2. ALU control gir operasjonen fra funct3 og funct7.";
    case "minne":
      if (s.gruppe === "lw") return "MemRead = 1. Dataminnet gir ordet på adressen som ALUen regnet ut.";
      if (s.gruppe === "sw") return "MemWrite = 1. Verdien i rs2 skrives til adressen som ALUen regnet ut.";
      return "MemRead og MemWrite er 0, så dataminnet er ikke i bruk.";
    case "skriv":
      if (k.RegWrite === 0) return "RegWrite = 0, så registerfila skrives ikke. MemtoReg er X, og verdien brukes ikke.";
      return k.MemtoReg === 1 ? "MemtoReg = 1 velger verdien fra dataminnet." : "MemtoReg = 0 velger ALU-resultatet. Skrivingen skjer til rd.";
    case "pc":
      if (s.gruppe === "beq") return s.pcKilde === 1 ? "PCSrc = Branch og Zero = 1. Neste PC er PC + imm." : "PCSrc = 0, fordi Zero er 0. Neste PC er PC + 4.";
      return "Instruksjonen endrer ikke PC, så neste PC er PC + 4.";
  }
}

// Datastien for ett steg. Tegningen er felles med forelesning 6, og her settes aktive deler, verdier og signaler.
export function DatastiSVG({ spor, steg, visning = "med" }: { spor: Spor; steg: Steg; visning?: Visning }) {
  const { komp, veier } = aktive(steg, spor);
  const k = spor.kontroll;
  // En komponent viser verdien sin først i steget der den blir brukt, så figuren ikke røper svaret tidlig.
  const na = (s: Steg) => STEG.indexOf(steg) >= STEG.indexOf(s);
  // Plasseringen av verdiene følger tegningen, så de står i riktig felt i begge visningene.
  const p = visning === "uten"
    ? { pc: [183, 650], pluss4: [405, 292], rs1: [903, 444], minne: [1520, 704] }
    : { pc: [273, 720], pluss4: [412, 254], rs1: [745, 648], minne: [1146, 738] };
  const kompTekst: KompTekst[] = [
    { x: p.pc[0], y: p.pc[1], linjer: [String(spor.pc)], storrelse: 16 },
    ...(na("hent") ? [{ x: p.pluss4[0], y: p.pluss4[1], linjer: [String(spor.pcPluss4)], storrelse: 14 }] : []),
    ...(na("les") ? [{ x: p.rs1[0], y: p.rs1[1], linjer: [`x${spor.felt.rs1} = ${tall(spor.rs1Verdi)}`], storrelse: 14 }] : []),
    ...(na("minne") && (k.MemRead === 1 || k.MemWrite === 1) ? [{ x: p.minne[0], y: p.minne[1], linjer: [spor.minneAdresse !== undefined ? `adr ${spor.minneAdresse}` : ""], storrelse: 14 }] : []),
  ];
  // PCSrc står som etikett ved PC-multiplekseren i figur 4.19. I figur 4.21 står den på multiplekseren uten verdi.
  const signaler: Etikett[] = [
    ...(visning === "uten" ? [{ navn: "PCSrc", x: 0, y: 0, v: spor.pcKilde, vei: "pcSel" }] : []),
    { navn: "Branch", x: 698, y: 464, v: k.Branch, vei: "branch" },
    { navn: "MemRead", x: 698, y: 489, v: k.MemRead, vei: "dMemRead" },
    { navn: "MemtoReg", x: 698, y: 512, v: k.MemtoReg, vei: "dMemToReg" },
    { navn: "ALUOp", x: 698, y: 546, v: String(k.ALUOp), vei: "ctrlALUOp" },
    { navn: "MemWrite", x: 698, y: 576, v: k.MemWrite, vei: "dMemWrite" },
    { navn: "ALUSrc", x: 698, y: 597, v: k.ALUSrc, vei: "dAluSrc" },
    { navn: "RegWrite", x: 698, y: 622, v: k.RegWrite, vei: "dRegWrite" },
  ];
  const verdier: VerdiTekst[] = VERDI_VEI.flatMap(v => {
    const t = veier.has(v.vei) ? v.tekst(spor) : undefined;
    const pos = visning === "uten" ? v.enkel : v;
    return t === undefined ? [] : [{ x: pos.x, y: pos.y, anchor: pos.anchor, rolle: v.rolle, tekst: t }];
  });
  const aria = `Datastien for ${spor.navn}, steg: ${STEG_TITTEL[steg]}${visning === "uten" ? ", uten kontrollenheten" : ""}`;
  if (visning === "uten") {
    return <DatastiEnkel komp={komp} veier={veier} aria={aria} kompTekst={kompTekst} signaler={signaler} verdier={verdier} />;
  }
  return (
    <DatastiTegning
      komp={komp}
      veier={veier}
      aria={aria}
      kompTekst={kompTekst}
      signaler={signaler}
      verdier={verdier}
    />
  );
}

// Hvilke kontrollsignaler som styrer hvert steg. Bare disse vises i steg-kortet, så kortet blir kort.
// ALUOp og ALUSrc står i verdi-listen for steget, så de vises ikke her også.
const SIGNALER_I_STEG: Record<Steg, Array<keyof Kontrollord>> = {
  hent: [],
  kontroll: ["RegWrite", "MemtoReg", "MemRead", "MemWrite", "Branch"],
  les: [],
  alu: [],
  minne: ["MemRead", "MemWrite"],
  skriv: ["RegWrite", "MemtoReg"],
  pc: ["Branch"],
};

// Korte navn for stegindikatoren. Den lange tittelen står i steg-kortet.
const KORT_TITTEL: Record<Steg, string> = { hent: "Hent", kontroll: "Kontroll", les: "Les", alu: "ALU", minne: "Minne", skriv: "Skriv", pc: "PC" };

// Ett kontrollsignal. Aktivt signal får rollefargen, og X får stiplet kant.
function Signalchip({ navn, v }: { navn: keyof Kontrollord; v: Signal | AluOp }) {
  const stil = v === 1
    ? brikkeStil("opcode")
    : v === "X"
      ? { background: "transparent", color: "var(--muted)", border: "1px dashed var(--muted)", fontStyle: "italic" as const }
      : { background: "var(--surface)", color: "var(--muted)", border: "1px solid var(--line)" };
  return <span className="t4160-chip" style={stil}>{navn} = {String(v)}</span>;
}

// Den interaktive datastien. Venstre side har figuren og knappene, som står fast. Høyre side har forklaringen av det aktive steget.
export function DatastiLab() {
  const [valg, setValg] = useState(0);
  const [steg, setSteg] = useState(0);
  // Figur 4.21 med kontrollenheten er standard. Figur 4.19 uten kontrollenheten er figuren i K26-eksamen.
  const [visning, setVisning] = useState<Visning>("med");
  const e = EKSEMPLER[valg];
  const kode = koding(e.asm);

  // Tilstanden etter hvert steg er alltid den samme, så vi kjører hele instruksjonen og viser stegene.
  const t0 = nyTilstand(e.pc, e.registre, e.minne);
  const spor = kjor(e.ord, t0);
  const aktivSteg = STEG[steg];
  // Komponentene som brukes i noen steg for denne instruksjonen, i den rekkefølgen de kommer i datastien.
  const komponenter = [...new Set(STEG.flatMap(st => [...aktive(st, spor).komp]))];

  const velg = (n: number) => { setValg(n); setSteg(0); };

  return (
    <div className="t4160-sim t4160-datasti">
      <DatastiIntro e={e} spor={spor} komp={komponenter} />
      <div className="t4160-datasti-hoved">
        <div className="t4160-datasti-venstre">
          {/* Knappene står på samme plass i hvert steg. */}
          <div className="t4160-datasti-kontroll" role="group" aria-label="Styr simuleringen">
            <button type="button" className="t4160-knapp" onClick={() => setSteg(s => Math.max(0, s - 1))} disabled={steg === 0}>← Forrige steg</button>
            <button type="button" className="t4160-knapp is-primær" onClick={() => setSteg(s => Math.min(STEG.length - 1, s + 1))} disabled={steg === STEG.length - 1}>Neste steg →</button>
            <button type="button" className="t4160-knapp" onClick={() => setSteg(0)}>Start på nytt</button>
            <span className="t4160-datasti-steg-nr" aria-live="polite">Steg {steg + 1} av {STEG.length}</span>
          </div>

          <ol className="t4160-datasti-trinn" aria-label="Hvor i instruksjonen vi er">
            {STEG.map((s, n) => (
              <li key={s}>
                <button
                  type="button"
                  className={`t4160-datasti-trinn-knapp${n === steg ? " is-aktiv" : n < steg ? " is-ferdig" : ""}`}
                  aria-current={n === steg ? "step" : undefined}
                  onClick={() => setSteg(n)}
                >
                  <span className="t4160-datasti-trinn-nr">{n + 1}</span>{KORT_TITTEL[s]}
                </button>
              </li>
            ))}
          </ol>

          <div className="t4160-datasti-figur">
            <div className="t4160-datasti-forklaring" aria-label="Forklaring av figuren">
              <span><strong className="t4160-kontroll-1">1</strong> signalet er aktivt</span>
              <span><span className="t4160-kontroll-0">0</span> signalet er inaktivt</span>
              <span><em className="t4160-kontroll-x">X</em> don’t care: verdien brukes ikke</span>
              <span><span className="t4160-veiforklaring-inaktiv">grå linje</span> ledningen er ikke i bruk i steget</span>
            </div>
            <VisningsValg visning={visning} onEndre={setVisning} />
            <DatastiSVG spor={spor} steg={aktivSteg} visning={visning} />
          </div>
        </div>

        <div className="t4160-datasti-hoyre">
          <div className="t4160-datasti-velg" role="group" aria-label="Velg instruksjon">
            {EKSEMPLER.map((x, n) => (
              <button key={n} type="button" className={`t4160-knapp${n === valg ? " is-aktiv" : ""}`} onClick={() => velg(n)} aria-pressed={n === valg}>
                <code>{x.asm}</code>{x.etikett ? <span className="t4160-knapp-etikett"> ({x.etikett})</span> : null}
              </button>
            ))}
          </div>

          <section className="t4160-datasti-kort t4160-datasti-steg" aria-label={`Steg ${steg + 1}: ${STEG_TITTEL[aktivSteg]}`}>
            <strong>Steg {steg + 1}: {STEG_TITTEL[aktivSteg]}</strong>
            <p>{stegForklaring(aktivSteg, spor, visning)}</p>
            <div className="t4160-datasti-verdier">
              {stegVerdier(aktivSteg, spor).map((v, n) => (
                <span key={n} className="t4160-chip" style={v.rolle ? brikkeStil(v.rolle) : undefined}>{v.tekst}</span>
              ))}
            </div>
            {SIGNALER_I_STEG[aktivSteg].length > 0 && (
              <div className="t4160-datasti-signaler" aria-label="Kontrollsignaler i dette steget">
                {SIGNALER_I_STEG[aktivSteg].map(sig => <Signalchip key={sig} navn={sig} v={spor.kontroll[sig]} />)}
              </div>
            )}
            {e.kommentar && <p className="t4160-merk">{e.kommentar} Neste PC: <span className="t4160-chip" style={brikkeStil("pc")}>{spor.nestePc}</span></p>}
          </section>

          <details className="t4160-utvid t4160-datasti-seksjon">
            <summary>Instruksjonen og instruksjonsformatet</summary>
            <div className="t4160-utvid-innhold">
              <KodeLinje linje={e.asm} />
              <div className="t4160-datasti-kode">
                <code>{"0x" + (e.ord >>> 0).toString(16).toUpperCase().padStart(8, "0")}</code>
              </div>
              <BitRad felt={kode.felt as Felt[]} />
            </div>
          </details>

          <details className="t4160-utvid t4160-datasti-seksjon">
            <summary>Hele kontrollordet for instruksjonen (figur 4.22)</summary>
            <div className="t4160-utvid-innhold">
              <div className="t4160-datasti-signaler">
                {(Object.keys(KONTROLLORD[spor.gruppe]) as Array<keyof Kontrollord>).map(sig => (
                  <Signalchip key={sig} navn={sig} v={KONTROLLORD[spor.gruppe][sig]} />
                ))}
              </div>
            </div>
          </details>

          <details className="t4160-utvid t4160-datasti-seksjon">
            <summary>Mellomregninger så langt ({steg + 1} av {STEG.length} steg)</summary>
            <div className="t4160-utvid-innhold">
              <ol className="t4160-datasti-liste">
                {STEG.slice(0, steg + 1).map(s => (
                  <li key={s}>
                    <span className="t4160-steg-nr">{STEG.indexOf(s) + 1}</span>
                    <span>{STEG_TITTEL[s]}: </span>
                    {stegVerdier(s, spor).map((v, n) => (
                      <span key={n} className="t4160-chip" style={v.rolle ? brikkeStil(v.rolle) : undefined}>{v.tekst}</span>
                    ))}
                  </li>
                ))}
              </ol>
            </div>
          </details>

          <details className="t4160-utvid">
            <summary>Hvorfor er det ikke sju klokkesykluser?</summary>
            <div className="t4160-utvid-innhold">
              <p className="t4160-merk">Alle stegene skjer i samme klokkesyklus. Stegene viser bare rekkefølgen signalene påvirker hverandre i, og klokkesyklusen må være lang nok til den tyngste veien.</p>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
