// Figurer for TDT4160-flashcards. Hver grunnfigur kan vises med en variant, for eksempel
// "quiz-alu" der komponenten skjules og markeres med «?», eller "sti-lw" der en datasti er uthevet.
// Varianten er en del av figure_key: "t4160-enkeltsykel:quiz-alu". Fargene er Algdat-rollene fra shared/farger,
// slik at figurene følger lys og mørk modus som resten av flashcards.
import type { CSSProperties, ReactNode } from "react";

import { Svg } from "../../../data/curriculum/lessons/figureKit";
import "../../../data/tdt4160-forelesninger/shared/farger";
import type { Rolle } from "../../../data/tdt4160-forelesninger/shared/farger";

type Stil = { fill: string; stroke: string; text: string };

const stil = (rolle: Rolle): Stil => ({
  fill: `var(--f3-${rolle}-bg)`,
  stroke: `var(--f3-${rolle}-c)`,
  text: `var(--f3-${rolle}-tekst)`,
});

const NOYTRAL: Stil = {
  fill: "var(--app-surface, #ffffff)",
  stroke: "var(--app-border, #d8cfe4)",
  text: "var(--app-text, #29252f)",
};

const AKSENT = "var(--app-accent, #7c3aed)";
const DEMPET = "var(--app-muted, #8a8394)";

function Rute({ x, y, w, h, s = NOYTRAL, ramme = false, children }: {
  x: number; y: number; w: number; h: number; s?: Stil; ramme?: boolean; children?: ReactNode;
}) {
  return (
    <g style={{ "--tekst": s.text } as CSSProperties}>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={s.fill} stroke={ramme ? AKSENT : s.stroke} strokeWidth={ramme ? 3 : 1.5} />
      {children}
    </g>
  );
}

function Tekst({ x, y, children, anker = "middle", størrelse = 13, fet = false, farge }: {
  x: number; y: number; children: ReactNode; anker?: "start" | "middle" | "end"; størrelse?: number; fet?: boolean; farge?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anker} className="lf-text" fontSize={størrelse} fontWeight={fet ? 700 : 400} style={{ fill: farge ?? "var(--tekst, var(--app-text, #29252f))" }}>
      {children}
    </text>
  );
}

function Linje({ d, aktiv = false }: { d: string; aktiv?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={aktiv ? AKSENT : DEMPET}
      strokeWidth={aktiv ? 3 : 1.6}
      markerEnd="url(#lf-arrow)"
    />
  );
}

// ---------------------------------------------------------------------------
// Enkeltsykelprosessor: forenklet datasti med kontrollenheten utelatt (den er bare en boks).
// ---------------------------------------------------------------------------

const DATASTI_NAVN: Record<string, string> = {
  pc: "PC",
  pcadd: "+4",
  imem: "Instruksjonsminne",
  regfil: "Registerfil",
  signext: "Signforlengelse",
  alu: "ALU",
  dmem: "Datminne",
  ctrl: "Kontrollenhet",
  mux_alu: "M",
  mux_wb: "M",
};

// Hvilke ledninger som hører til en vei gjennom datastien. Ledningene er definert i DATASTI_LEDNINGER.
const STIER: Record<string, string[]> = {
  lw: ["c_pc_imem", "c_imem_regfil", "c_imem_signext", "c_signext_mux", "c_regfil_alu", "c_mux_alu", "c_alu_dmem", "c_dmem_wb", "c_wb"],
  add: ["c_pc_imem", "c_imem_regfil", "c_regfil_alu", "c_regfil_mux", "c_mux_alu", "c_alu_bypass", "c_wb"],
};

const DATASTI_LEDNINGER: Record<string, string> = {
  c_pc_pcadd: "M42 160 V82 H100",
  c_pc_imem: "M74 188 H100",
  c_imem_regfil: "M230 188 H270",
  c_imem_signext: "M165 216 V352 H270",
  c_signext_mux: "M390 352 H415 V226",
  c_regfil_alu: "M370 165 H460",
  c_regfil_mux: "M370 200 H400",
  c_mux_alu: "M430 203 H460",
  c_alu_dmem: "M540 188 H580",
  c_dmem_wb: "M680 188 H700",
  c_alu_bypass: "M500 150 V118 H715 V150",
  c_wb: "M730 188 H748 V96 H320 V150",
};

export function Enkeltsykel({ variant }: { variant?: string }) {
  const quiz = variant?.startsWith("quiz-") ? variant.slice(5) : undefined;
  const sti = variant?.startsWith("sti-") ? STIER[variant.slice(4)] ?? [] : [];
  const navn = (id: string) => (quiz === id ? "?" : DATASTI_NAVN[id]);
  const aktiv = (id: string) => sti.includes(id);

  return (
    <Svg label="Forenklet datasti for enkeltsykelprosessoren" width={760} height={400}>
      {Object.entries(DATASTI_LEDNINGER).map(([id, d]) => <Linje key={id} d={d} aktiv={aktiv(id)} />)}
      <Rute x={10} y={160} w={64} h={56} s={stil("pc")} ramme={quiz === "pc"}><Tekst x={42} y={194} fet>{navn("pc")}</Tekst></Rute>
      <Rute x={100} y={60} w={70} h={44} s={stil("pc")} ramme={quiz === "pcadd"}><Tekst x={135} y={87} fet>{navn("pcadd")}</Tekst></Rute>
      <Rute x={100} y={160} w={130} h={56} s={stil("opcode")} ramme={quiz === "imem"}><Tekst x={165} y={193} størrelse={12} fet>{navn("imem")}</Tekst></Rute>
      <Rute x={270} y={150} w={100} h={76} s={stil("rs1")} ramme={quiz === "regfil"}><Tekst x={320} y={193} fet>{navn("regfil")}</Tekst></Rute>
      <Rute x={270} y={330} w={120} h={44} s={stil("imm")} ramme={quiz === "signext"}><Tekst x={330} y={357} størrelse={12} fet>{navn("signext")}</Tekst></Rute>
      <Rute x={400} y={180} w={30} h={46} s={stil("funct3")} ramme={quiz === "mux_alu"}><Tekst x={415} y={208} fet>{quiz === "mux_alu" ? "?" : "M"}</Tekst></Rute>
      <Rute x={460} y={150} w={80} h={76} s={stil("rd")} ramme={quiz === "alu"}><Tekst x={500} y={193} fet>{navn("alu")}</Tekst></Rute>
      <Rute x={580} y={150} w={100} h={76} s={stil("minne")} ramme={quiz === "dmem"}><Tekst x={630} y={193} fet>{navn("dmem")}</Tekst></Rute>
      <Rute x={700} y={150} w={30} h={76} s={stil("funct3")} ramme={quiz === "mux_wb"}><Tekst x={715} y={193} fet>{quiz === "mux_wb" ? "?" : "M"}</Tekst></Rute>
      <Rute x={270} y={20} w={200} h={44} s={stil("funct7")} ramme={quiz === "ctrl"}><Tekst x={370} y={47} fet>{navn("ctrl")}</Tekst></Rute>
      <Tekst x={380} y={390} størrelse={12}>
        {quiz ? "M = multiplekser. Blokken med ? er markert." : "M = multiplekser. Kontrollenheten styrer alle blokkene (ikke tegnet)."}
      </Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// Samlebåndsprosessor med fem steg: tidsdiagram (rader er instruksjoner, kolonner er klokkesykluser).
// ---------------------------------------------------------------------------

type Celle = { c: number; s?: string; type?: "stall" | "flush"; rolle?: Rolle };

const STEG_ROLLE: Record<string, Rolle> = { IF: "pc", ID: "opcode", EX: "rd", MEM: "minne", WB: "rs1" };

function celleFarge(celle: Celle) {
  if (celle.type === "stall" || celle.type === "flush") return celle.type === "flush" ? stil("funct3") : NOYTRAL;
  return stil(STEG_ROLLE[celle.s ?? "IF"]);
}

const SAMLEBAND_VARIANTER: Record<string, { rader: { navn: string; celler: Celle[] }[]; forklaring: string; pil?: { fra: [number, number]; til: [number, number] } }> = {
  stall: {
    rader: [
      { navn: "lw x3, 0(x1)", celler: [{ c: 1, s: "IF" }, { c: 2, s: "ID" }, { c: 3, s: "EX" }, { c: 4, s: "MEM" }, { c: 5, s: "WB" }] },
      { navn: "add x4, x3, x5", celler: [{ c: 2, s: "IF" }, { c: 3, s: "ID" }, { c: 4, type: "stall" }, { c: 5, s: "EX" }, { c: 6, s: "MEM" }, { c: 7, s: "WB" }] },
    ],
    forklaring: "Verdien fra lw er klar først etter MEM i syklus 4. add trenger den i EX, så add må vente ett steg (stall).",
  },
  forward: {
    rader: [
      { navn: "add x3, x1, x2", celler: [{ c: 1, s: "IF" }, { c: 2, s: "ID" }, { c: 3, s: "EX" }, { c: 4, s: "MEM" }, { c: 5, s: "WB" }] },
      { navn: "sub x5, x3, x4", celler: [{ c: 2, s: "IF" }, { c: 3, s: "ID" }, { c: 4, s: "EX" }, { c: 5, s: "MEM" }, { c: 6, s: "WB" }] },
    ],
    forklaring: "Resultatet fra add er klart på slutten av EX i syklus 3. Forwarding sender det direkte til EX for sub i syklus 4, så ingen stall trengs.",
    pil: { fra: [3, 0], til: [4, 1] },
  },
  flush: {
    rader: [
      { navn: "beq x1, x2, mål", celler: [{ c: 1, s: "IF" }, { c: 2, s: "ID" }, { c: 3, s: "EX" }, { c: 4, s: "MEM" }, { c: 5, s: "WB" }] },
      { navn: "neste (feil vei)", celler: [{ c: 2, type: "flush" }, { c: 3, type: "flush" }] },
      { navn: "målinstruksjon", celler: [{ c: 4, s: "IF" }, { c: 5, s: "ID" }, { c: 6, s: "EX" }, { c: 7, s: "MEM" }] },
    ],
    forklaring: "Når forgreningen er tatt, er instruksjonene som er hentet etter beq på feil vei. De tømmes (flush), og prosessoren henter målet.",
  },
};

export function Samleband({ variant }: { variant?: string }) {
  const v = SAMLEBAND_VARIANTER[variant ?? "stall"] ?? SAMLEBAND_VARIANTER.stall;
  const x0 = 200;
  const cw = 70;
  const rh = 40;
  const y0 = 40;
  const bredde = 720;
  const radGap = 24; // luft mellom radene, så forwarding-pilen får plass
  const hoyde = 60 + v.rader.length * (rh + radGap) + 40;
  const pilFra = v.pil ? { x: x0 + (v.pil.fra[0] - 1) * cw + cw / 2, y: y0 + v.pil.fra[1] * (rh + radGap) + rh } : null;
  const pilTil = v.pil ? { x: x0 + (v.pil.til[0] - 1) * cw + cw / 2, y: y0 + v.pil.til[1] * (rh + radGap) } : null;
  return (
    <Svg label="Samlebåndsdiagram med fem steg (IF, ID, EX, MEM, WB) over syklusene" width={bredde} height={hoyde}>
      {[1, 2, 3, 4, 5, 6, 7].map((c) => <Tekst key={c} x={x0 + (c - 1) * cw + cw / 2} y={24} størrelse={12} fet>{`Syklus ${c}`}</Tekst>)}
      {v.rader.map((rad, ri) => (
        <g key={rad.navn}>
          <Tekst x={12} y={y0 + ri * (rh + radGap) + rh / 2 + 5} anker="start" størrelse={12} fet>{rad.navn}</Tekst>
          {rad.celler.map((celle) => {
            const x = x0 + (celle.c - 1) * cw + 3;
            const y = y0 + ri * (rh + radGap);
            const s = celleFarge(celle);
            const tekst = celle.type === "stall" ? "stall" : celle.type === "flush" ? "flush" : celle.s;
            return (
              <Rute key={celle.c} x={x} y={y} w={cw - 6} h={rh} s={s}>
                <Tekst x={x + (cw - 6) / 2} y={y + rh / 2 + 5} størrelse={12} fet={celle.type !== "stall"}>{tekst}</Tekst>
              </Rute>
            );
          })}
        </g>
      ))}
      {pilFra && pilTil && <Linje d={`M${pilFra.x} ${pilFra.y} V${pilFra.y + radGap / 2} H${pilTil.x} V${pilTil.y}`} aktiv />}
      {pilFra && pilTil && <Tekst x={pilTil.x + 8} y={pilFra.y + radGap / 2 - 4} anker="start" størrelse={12} fet farge={AKSENT}>forwarding</Tekst>}
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// Logiske kretser: halvadder, fulladder og 2:1-multiplekser.
// ---------------------------------------------------------------------------

export function Logikk({ variant }: { variant?: string }) {
  const quiz = variant?.endsWith("-quiz");
  const base = variant?.replace("-quiz", "") ?? "halvadder";

  if (base === "fulladder") {
    return (
      <Svg label="Fulladder bygget av to halvadderer og en OR-port" width={640} height={260}>
        <Tekst x={40} y={14} anker="start" størrelse={12} fet>c_inn</Tekst>
        <Linje d="M40 20 H300 V90" />
        <Tekst x={40} y={62} anker="start" størrelse={12} fet>a</Tekst>
        <Linje d="M40 70 H130" />
        <Tekst x={40} y={112} anker="start" størrelse={12} fet>b</Tekst>
        <Linje d="M40 110 H130" />
        <Rute x={130} y={40} w={120} h={60} s={stil("rd")}><Tekst x={190} y={66} fet>Halvadder 1</Tekst><Tekst x={190} y={86} størrelse={11}>a, b</Tekst></Rute>
        <Linje d="M250 70 H300" />
        <Rute x={300} y={40} w={120} h={60} s={stil("rd")}><Tekst x={360} y={66} fet>Halvadder 2</Tekst><Tekst x={360} y={86} størrelse={11}>sum, c_inn</Tekst></Rute>
        <Linje d="M420 70 H520" />
        <Tekst x={530} y={74} anker="start" fet>S</Tekst>
        <Linje d="M190 100 V150 H460" />
        <Linje d="M360 100 V170 H460" />
        <Rute x={460} y={130} w={80} h={60} s={stil("funct3")}><Tekst x={500} y={166} fet>OR</Tekst></Rute>
        <Linje d="M540 160 H590" />
        <Tekst x={600} y={164} anker="start" fet>C_ut</Tekst>
        <Tekst x={40} y={240} anker="start" størrelse={12}>To halvadderer og en OR-port. Mente fra begge halvadderne går inn i OR-porten.</Tekst>
      </Svg>
    );
  }

  if (base === "mux") {
    return (
      <Svg label="2:1-multiplekser med velgesignal S lik 1" width={640} height={240}>
        <Linje d="M60 80 H220" />
        <Linje d="M60 160 H220" aktiv />
        <Tekst x={40} y={74} anker="start" størrelse={12}>I0 = 0</Tekst>
        <Tekst x={40} y={154} anker="start" størrelse={12} fet farge={AKSENT}>I1 = 1</Tekst>
        <Rute x={220} y={60} w={80} h={120} s={stil("funct3")} ramme={quiz}>
          <Tekst x={260} y={124} fet>{quiz ? "?" : "MUX"}</Tekst>
        </Rute>
        <Linje d="M300 120 H345" aktiv />
        <Tekst x={352} y={124} anker="start" fet>Y = 1</Tekst>
        <Linje d="M260 210 V180" />
        <Tekst x={260} y={228} størrelse={12} fet>S = 1</Tekst>
      </Svg>
    );
  }

  // Halvadder: A og B er 1. Summen S = A xor B er 0, og mente C = A og B er 1.
  return (
    <Svg label="Halvadder med A = 1 og B = 1, gir S = 0 og mente C = 1" width={640} height={240}>
      <Linje d="M60 70 H250" aktiv />
      <Linje d="M200 70 V166 H250" />
      <Linje d="M60 170 H250" aktiv />
      <Linje d="M220 170 V84 H250" />
      <Rute x={250} y={50} w={110} h={44} s={stil("rd")} ramme={quiz}><Tekst x={305} y={77} fet>{quiz ? "?" : "XOR"}</Tekst></Rute>
      <Rute x={250} y={150} w={110} h={44} s={stil("rd")}><Tekst x={305} y={177} fet>AND</Tekst></Rute>
      <Linje d="M360 72 H440" />
      <Linje d="M360 172 H440" />
      <Rute x={440} y={50} w={150} h={44} s={NOYTRAL}><Tekst x={515} y={77} fet>S = 0</Tekst></Rute>
      <Rute x={440} y={150} w={150} h={44} s={NOYTRAL}><Tekst x={515} y={177} fet>C = 1</Tekst></Rute>
      <Tekst x={20} y={62} anker="start" størrelse={12} fet>A = 1</Tekst>
      <Tekst x={20} y={192} anker="start" størrelse={12} fet>B = 1</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// Adresseoppdeling: cache (tag, indeks, blokkforskyvning) og virtuelt minne (VPN, sideforskyvning).
// ---------------------------------------------------------------------------

function Felt({ x, w, y, h, label, s, ramme = false, bits, sub }: {
  x: number; w: number; y: number; h: number; label: string; s: Stil; ramme?: boolean; bits?: string; sub?: string;
}) {
  return (
    <g>
      <Rute x={x} y={y} w={w} h={h} s={s} ramme={ramme}>
        <Tekst x={x + w / 2} y={sub ? y + h / 2 : y + h / 2 + 5} fet>{label}</Tekst>
        {sub && <Tekst x={x + w / 2} y={y + h / 2 + 16} størrelse={11}>{sub}</Tekst>}
      </Rute>
      {bits && <Tekst x={x + w / 2} y={y - 8} størrelse={11}>{bits}</Tekst>}
    </g>
  );
}

export function Adresse({ variant }: { variant?: string }) {
  const quiz = variant === "cache-quiz";
  if (variant === "virtuell") {
    const bredde = 560;
    const vpn = (20 / 32) * bredde;
    return (
      <Svg label="Virtuell adresse med VPN og sideforskyvning, oversatt til fysisk adresse med PPN" width={640} height={230}>
        <Felt x={40} y={40} w={vpn} h={44} label="VPN (20 bit)" s={stil("minne")} bits="31–12" />
        <Felt x={40 + vpn} y={40} w={bredde - vpn} h={44} label="Sideforskyvning (12 bit)" s={stil("funct7")} bits="11–0" />
        <Linje d="M300 92 V120" />
        <Rute x={200} y={120} w={200} h={40} s={stil("pc")}><Tekst x={300} y={145} fet>TLB og sidetabell</Tekst></Rute>
        <Linje d="M300 160 V182" />
        <Felt x={40} y={190} w={vpn} h={34} label="PPN (20 bit)" s={stil("minne")} />
        <Felt x={40 + vpn} y={190} w={bredde - vpn} h={34} label="Sideforskyvning" s={stil("funct7")} />
      </Svg>
    );
  }
  // Cache: 8 KB direkte avbildet, 32-byte blokker. Indeks 8 bit, blokkforskyvning 5 bit, tag 19 bit.
  const bredde = 560;
  const tag = (19 / 32) * bredde;
  const indeks = (8 / 32) * bredde;
  return (
    <Svg label="Adresseoppdeling for en 8 KB direkte avbildet cache med 32-byte blokker" width={640} height={170}>
      <Felt x={40} y={60} w={tag} h={50} label="Tag" sub="19 bit" s={stil("minne")} bits="31–13" />
      <Felt x={40 + tag} y={60} w={indeks} h={50} label={quiz ? "?" : "Indeks"} sub="8 bit" s={stil("rs1")} ramme={quiz} bits="12–5" />
      <Felt x={40 + tag + indeks} y={60} w={bredde - tag - indeks} h={50} label="Offset" sub="5 bit" s={stil("funct7")} bits="4–0" />
      <Tekst x={320} y={150} størrelse={12}>{quiz ? "Hvilke bit velges blokkens plass i cachen med?" : "Adressen er 32 bit. Indeksen velger rad, og offset velger byte i blokken."}</Tekst>
    </Svg>
  );
}

// ---------------------------------------------------------------------------
// RISC-V-instruksjonsformater. Varianten "quiz-S" viser bare S-formatet uten navn.
// ---------------------------------------------------------------------------

const FORMATER: Record<string, { felt: [string, number][]; navn: string }> = {
  R: { navn: "R-format", felt: [["funct7", 7], ["rs2", 5], ["rs1", 5], ["funct3", 3], ["rd", 5], ["opcode", 7]] },
  I: { navn: "I-format", felt: [["imm[11:0]", 12], ["rs1", 5], ["funct3", 3], ["rd", 5], ["opcode", 7]] },
  S: { navn: "S-format", felt: [["imm[11:5]", 7], ["rs2", 5], ["rs1", 5], ["funct3", 3], ["imm[4:0]", 5], ["opcode", 7]] },
  B: { navn: "B-format", felt: [["imm[12|10:5]", 7], ["rs2", 5], ["rs1", 5], ["funct3", 3], ["imm[4:1|11]", 5], ["opcode", 7]] },
  U: { navn: "U-format", felt: [["imm[31:12]", 20], ["rd", 5], ["opcode", 7]] },
  J: { navn: "J-format", felt: [["imm[20|10:1|11|19:12]", 20], ["rd", 5], ["opcode", 7]] },
};

const RISCV_ROLLE: Record<string, Rolle> = { "imm": "imm", "rs1": "rs1", "rs2": "rs2", "rd": "rd", "funct3": "funct3", "funct7": "funct7", "opcode": "opcode" };

function rolleFor(label: string): Rolle {
  if (label.startsWith("imm")) return "imm";
  return RISCV_ROLLE[label] ?? "minne";
}

export function Riscv({ variant }: { variant?: string }) {
  const quiz = variant?.startsWith("quiz-") ? variant.slice(5) : undefined;
  const formater = quiz ? [quiz] : Object.keys(FORMATER);
  const skala = 17;
  const hoyde = 70 + formater.length * 56;
  return (
    <Svg label="RISC-V-instruksjonsformater med bitfelt fra bit 31 til bit 0" width={640} height={hoyde}>
      {formater.map((key, rad) => {
        const format = FORMATER[key];
        let x = 40;
        const y = 40 + rad * 56;
        return (
          <g key={key}>
            {format.felt.map(([label, bits]) => {
              const w = bits * skala;
              const elem = (
                <Rute key={label} x={x} y={y} w={w - 2} h={40} s={stil(rolleFor(label))}>
                  <Tekst x={x + (w - 2) / 2} y={y + 25} størrelse={label.length > 9 ? 10 : 12} fet>{label}</Tekst>
                </Rute>
              );
              x += w;
              return elem;
            })}
            <Tekst x={40} y={y - 6} anker="start" størrelse={11}>{quiz ? "Hvilket format er dette?" : format.navn}</Tekst>
          </g>
        );
      })}
      <Tekst x={40} y={hoyde - 8} anker="start" størrelse={11}>{quiz ? "Bit 31 er lengst til venstre. Et felt med ett navn er ett bitfelt." : "Bit 31 er lengst til venstre. Alle formatene er 32 bit."}</Tekst>
    </Svg>
  );
}
