import type { ReactNode } from "react";
import { ROLLE_FOR, rolleStil, type Rolle } from "../shared/farger";

// Figurer for «Forstå faget». Samme farger som resten av TDT4160 (shared/farger.ts), og samme rollefarger i alle figurene.
// Figurene har fast viewBox og skaleres med bredden. Tekst får fill og fontSize som inline stil,
// slik at den vinner over den delte SVG-regelen i tdt4160.css.

const INK = "var(--fg)";
const MUTED = "var(--muted)";
const LINE = "var(--line)";
const PANEL = "var(--surface)";
const MONO = "ui-monospace, monospace";

type Stil = { bg: string; tekst: string; c: string; side: string };

function stil(r: Rolle): Stil {
  const s = rolleStil(r);
  return { bg: s.bg, tekst: s.tekst, c: s.c, side: s.side };
}

// Ramme for alle figurene. Klassen gir figuren en minstebredde, slik at den scroller i sin egen boks på smale skjermer.
function Svg({ label, w, h, children }: { label: string; w: number; h: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="t4160-figur" style={{ display: "block", width: "100%", maxWidth: w, height: "auto" }}>
      <title>{label}</title>
      {children}
    </svg>
  );
}

function Tx({ x, y, size = 13, bold = false, fill = INK, anchor = "start", mono = false, children }: {
  x: number; y: number; size?: number; bold?: boolean; fill?: string; anchor?: "start" | "middle" | "end"; mono?: boolean; children: ReactNode;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} style={{ fill, fontSize: size, fontWeight: bold ? 700 : 500, fontFamily: mono ? MONO : undefined }}>
      {children}
    </text>
  );
}

// Rektangel med fyll og kant. Med `av` blir elementet nedtonet, og det brukes for deler som ikke er aktive i steget.
function Rekt({ x, y, w, h, s, r = 12, dash = false, av = true, children }: {
  x: number; y: number; w: number; h: number; s: Stil; r?: number; dash?: boolean; av?: boolean; children?: ReactNode;
}) {
  return (
    <g opacity={av ? 1 : 0.35}>
      <rect x={x} y={y} width={w} height={h} rx={r} style={{ fill: s.bg, stroke: s.c }} strokeWidth={2} strokeDasharray={dash ? "5 4" : undefined} />
      {children}
    </g>
  );
}

// Pil med egen spiss. Fargen er rollefargen for det som flyttes, og nedtonet når pilen ikke er aktiv.
function Pil({ x1, y1, x2, y2, farge = MUTED, opacity = 1 }: { x1: number; y1: number; x2: number; y2: number; farge?: string; opacity?: number }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lengde = Math.hypot(dx, dy) || 1;
  const ux = dx / lengde;
  const uy = dy / lengde;
  const bx = x2 - ux * 9;
  const by = y2 - uy * 9;
  const px = -uy * 5;
  const py = ux * 5;
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={bx} y2={by} style={{ stroke: farge }} strokeWidth={2.2} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`} style={{ fill: farge }} />
    </g>
  );
}

// ---------- 1. Datamaskinens deler: prosessoren med kontrollenhet, registre, ALU og PC, og minnet utenfor ----------

// Oversikt uten steg (steg er udefinert), eller ett av de fem stegene i «add t3, t1, t2».
// Kretsen er den samme i begge bruksmåter, slik at leseren kjenner delene igjen.
export function FigurDatamaskin({ steg }: { steg?: number }) {
  const oversikt = steg === undefined;
  const s = steg ?? -1;
  const hent = s === 0;
  const dekode = s === 1;
  const les = s === 2;
  const utfor = s === 3;
  const skriv = s === 4;

  const kontroll = stil(ROLLE_FOR.instruksjon);
  const reg = stil(ROLLE_FOR.verdi);
  const alu = stil(ROLLE_FOR.valg);
  const pc = stil(ROLLE_FOR.tilstand);
  const minne = stil(ROLLE_FOR.minne);

  // Aktive deler og piler i steget. I oversikten er alt aktivt.
  const ja = (aktiv: boolean) => (oversikt || aktiv ? 1 : 0.25);
  const kontrollPaa = oversikt || dekode;
  const regPaa = oversikt || les || skriv;
  const aluPaa = oversikt || utfor || skriv;
  const pcPaa = oversikt || hent || skriv;
  const minnePaa = oversikt || hent;

  const label = oversikt
    ? "Prosessoren har kontrollenhet, registre, ALU og programteller. Minnet ligger utenfor og lagrer program og data."
    : "Datastien i steget: programteller, minne, kontrollenhet, registre og ALU, med aktive deler fremhevet.";

  return (
    <Svg label={label} w={640} h={320}>
      <rect x={20} y={14} width={400} height={296} rx={16} style={{ fill: PANEL, stroke: LINE }} strokeWidth={2} />
      <Tx x={220} y={36} anchor="middle" bold size={14}>Prosessor (CPU)</Tx>

      {/* Kontrollenheten styrer alt */}
      <Rekt x={44} y={52} w={352} h={56} s={kontroll} av={kontrollPaa}>
        <Tx x={220} y={76} anchor="middle" bold size={14} fill={kontroll.tekst}>Kontrollenhet</Tx>
        <Tx x={220} y={96} anchor="middle" size={12} fill={kontroll.tekst}>
          {dekode ? "opcode 0110011 = add" : "styrer hva de andre delene gjør"}
        </Tx>
      </Rekt>

      {/* Registre */}
      <Rekt x={44} y={134} w={170} h={104} s={reg} av={regPaa}>
        <Tx x={129} y={156} anchor="middle" bold size={14} fill={reg.tekst}>Registre</Tx>
        {oversikt ? (
          <>
            <Tx x={129} y={182} anchor="middle" size={12} fill={reg.tekst}>små, raske lagre</Tx>
            <Tx x={129} y={200} anchor="middle" size={12} fill={reg.tekst}>for tallene nå</Tx>
          </>
        ) : (
          <>
            <Tx x={129} y={182} anchor="middle" size={13} mono bold fill={reg.tekst}>t1 = 5</Tx>
            <Tx x={129} y={200} anchor="middle" size={13} mono bold fill={reg.tekst}>t2 = 3</Tx>
            <Tx x={129} y={218} anchor="middle" size={13} mono bold fill={reg.tekst}>{`t3 = ${skriv ? 8 : 0}`}</Tx>
          </>
        )}
      </Rekt>

      {/* ALU */}
      <Rekt x={246} y={134} w={154} h={104} s={alu} av={aluPaa}>
        <Tx x={323} y={156} anchor="middle" bold size={14} fill={alu.tekst}>ALU</Tx>
        {oversikt ? (
          <Tx x={323} y={184} anchor="middle" size={12} fill={alu.tekst}>regner tall</Tx>
        ) : utfor || skriv ? (
          <Tx x={323} y={192} anchor="middle" size={18} bold mono fill={alu.tekst}>5 + 3 = 8</Tx>
        ) : (
          <Tx x={323} y={184} anchor="middle" size={12} fill={MUTED}>venter</Tx>
        )}
      </Rekt>

      {/* Programteller */}
      <Rekt x={44} y={262} w={170} h={40} s={pc} av={pcPaa}>
        {oversikt ? (
          <Tx x={129} y={287} anchor="middle" bold size={12} fill={pc.tekst}>PC: neste instruksjon</Tx>
        ) : (
          <Tx x={129} y={287} anchor="middle" bold size={13} mono fill={pc.tekst}>{skriv ? "PC = 0x00400014" : "PC = 0x00400010"}</Tx>
        )}
      </Rekt>

      {/* Minnet, utenfor prosessoren */}
      <Rekt x={470} y={52} w={150} h={250} s={minne} av={minnePaa}>
        <Tx x={545} y={84} anchor="middle" bold size={14} fill={minne.tekst}>Minne</Tx>
        {oversikt ? (
          <>
            <Tx x={545} y={118} anchor="middle" size={12} fill={minne.tekst}>program</Tx>
            <Tx x={545} y={136} anchor="middle" size={12} fill={minne.tekst}>og data</Tx>
          </>
        ) : (
          <>
            <Tx x={545} y={118} anchor="middle" size={12} fill={minne.tekst}>adresse</Tx>
            <Tx x={545} y={136} anchor="middle" size={12} mono bold fill={minne.tekst}>0x00400010</Tx>
            <Tx x={545} y={164} anchor="middle" size={12} fill={minne.tekst}>innhold</Tx>
            <Tx x={545} y={182} anchor="middle" size={12} mono bold fill={minne.tekst}>0x00730E33</Tx>
            <Tx x={545} y={200} anchor="middle" size={12} mono fill={minne.tekst}>add t3, t1, t2</Tx>
          </>
        )}
      </Rekt>

      {/* Piler: kontrollsignaler, dataflyt og adresser */}
      <Pil x1={129} y1={108} x2={129} y2={134} farge={kontroll.side} opacity={ja(dekode)} />
      <Pil x1={323} y1={108} x2={323} y2={134} farge={kontroll.side} opacity={ja(dekode)} />
      <Pil x1={214} y1={176} x2={246} y2={176} farge={reg.side} opacity={ja(les || utfor)} />
      <Pil x1={246} y1={200} x2={214} y2={200} farge={stil(ROLLE_FOR.mål).side} opacity={ja(skriv)} />
      <Pil x1={214} y1={282} x2={470} y2={282} farge={pc.side} opacity={ja(hent)} />
      <Tx x={342} y={272} anchor="middle" size={11} fill={oversikt ? MUTED : pc.side}>adresse</Tx>
      <Pil x1={470} y1={80} x2={398} y2={80} farge={kontroll.side} opacity={ja(hent)} />
    </Svg>
  );
}

// ---------- 2. Tråden: hva add betyr ----------

export function FigurAddBetydning() {
  const kilde = stil(ROLLE_FOR.kilde);
  const kilde2 = stil(ROLLE_FOR.kilde2);
  const mal = stil(ROLLE_FOR.mål);
  const valg = stil(ROLLE_FOR.valg);
  return (
    <Svg label="add legger sammen verdien i t1 og verdien i t2, og lagrer summen i t3. Med t1 = 5 og t2 = 3 blir t3 lik 8." w={640} h={150}>
      <Rekt x={10} y={30} w={150} h={80} s={kilde}>
        <Tx x={85} y={62} anchor="middle" bold size={16} fill={kilde.tekst}>t1</Tx>
        <Tx x={85} y={96} anchor="middle" bold size={24} mono fill={kilde.tekst}>5</Tx>
      </Rekt>
      <circle cx={200} cy={70} r={26} style={{ fill: valg.bg, stroke: valg.c }} strokeWidth={2} />
      <Tx x={200} y={79} anchor="middle" bold size={26} fill={valg.tekst}>+</Tx>
      <Tx x={200} y={120} anchor="middle" size={12} fill={MUTED}>ALU</Tx>
      <Rekt x={240} y={30} w={150} h={80} s={kilde2}>
        <Tx x={315} y={62} anchor="middle" bold size={16} fill={kilde2.tekst}>t2</Tx>
        <Tx x={315} y={96} anchor="middle" bold size={24} mono fill={kilde2.tekst}>3</Tx>
      </Rekt>
      <Pil x1={392} y1={70} x2={446} y2={70} farge={mal.side} />
      <Tx x={419} y={58} anchor="middle" size={12} fill={MUTED}>lagres</Tx>
      <Rekt x={450} y={30} w={170} h={80} s={mal}>
        <Tx x={535} y={62} anchor="middle" bold size={16} fill={mal.tekst}>t3</Tx>
        <Tx x={535} y={96} anchor="middle" bold size={24} mono fill={mal.tekst}>8</Tx>
      </Rekt>
      <Tx x={85} y={136} anchor="middle" size={12} fill={MUTED}>kilde</Tx>
      <Tx x={315} y={136} anchor="middle" size={12} fill={MUTED}>kilde</Tx>
      <Tx x={535} y={136} anchor="middle" size={12} fill={MUTED}>mål</Tx>
    </Svg>
  );
}

// ---------- 3. Samlebånd: samme arbeid uten og med overlapp ----------

// Fem steg per instruksjon, hvert steg 1 ns. Hver rolle har samme farge som i resten av faget.
const STEG_BOKSTAV = [
  { k: "H", rolle: ROLLE_FOR.tilstand },
  { k: "D", rolle: ROLLE_FOR.instruksjon },
  { k: "L", rolle: ROLLE_FOR.kilde },
  { k: "U", rolle: ROLLE_FOR.valg },
  { k: "S", rolle: ROLLE_FOR.mål },
] as const;

const X0 = 56;
const PITCH = 22;
const CELLE = 20;

function Celle({ x, y, s }: { x: number; y: number; s: number }) {
  const { k, rolle } = STEG_BOKSTAV[s];
  const st = stil(rolle);
  return (
    <g>
      <rect x={x} y={y} width={CELLE} height={CELLE} rx={4} style={{ fill: st.bg, stroke: st.c }} strokeWidth={1.5} />
      <Tx x={x + CELLE / 2} y={y + 14} anchor="middle" size={11} bold fill={st.tekst}>{k}</Tx>
    </g>
  );
}

export function FigurSamleband() {
  const rader = [0, 1, 2, 3, 4];
  return (
    <Svg label="Fem instruksjoner med fem steg hver tar 25 ns etter hverandre. Med samlebånd overlapper de, og alt er ferdig etter 9 ns." w={640} h={352}>
      <Tx x={10} y={24} bold size={13}>Uten samlebånd: 5 · 5 = 25 ns</Tx>
      {rader.map(i => (
        <g key={"a" + i}>
          <Tx x={10} y={40 + i * 26 + 14} bold size={12}>{`I${i + 1}`}</Tx>
          {STEG_BOKSTAV.map((_, s) => <Celle key={s} x={X0 + (i * 5 + s) * PITCH} y={40 + i * 26} s={s} />)}
        </g>
      ))}

      <Tx x={10} y={186} bold size={13}>Med samlebånd: 9 ns</Tx>
      {rader.map(i => (
        <g key={"b" + i}>
          <Tx x={10} y={200 + i * 26 + 14} bold size={12}>{`I${i + 1}`}</Tx>
          {STEG_BOKSTAV.map((_, s) => <Celle key={s} x={X0 + (i + s) * PITCH} y={200 + i * 26} s={s} />)}
        </g>
      ))}

      <Tx x={X0} y={342} size={12} fill={MUTED}>H hent · D dekode · L les registre · U utfør i ALU · S skriv resultatet</Tx>
    </Svg>
  );
}

// ---------- 4. Fra kode til maskinvare ----------

// Felt i en R-format-instruksjon, med bitbredde og rollefarge. Rekkefølgen er den samme som i maskinkoden.
const FELT = [
  { navn: "funct7", bits: "0000000", bredde: 7, rolle: ROLLE_FOR.valg, under: "" },
  { navn: "rs2", bits: "00111", bredde: 5, rolle: ROLLE_FOR.kilde2, under: "t2 = x7" },
  { navn: "rs1", bits: "00110", bredde: 5, rolle: ROLLE_FOR.kilde, under: "t1 = x6" },
  { navn: "funct3", bits: "000", bredde: 3, rolle: ROLLE_FOR.valg, under: "" },
  { navn: "rd", bits: "11100", bredde: 5, rolle: ROLLE_FOR.mål, under: "t3 = x28" },
  { navn: "opcode", bits: "0110011", bredde: 7, rolle: ROLLE_FOR.instruksjon, under: "add" },
] as const;

export function FigurKodeTilMaskin() {
  const instruksjon = stil(ROLLE_FOR.instruksjon);
  const kilde = stil(ROLLE_FOR.kilde);
  const kilde2 = stil(ROLLE_FOR.kilde2);
  const mal = stil(ROLLE_FOR.mål);
  const FELT_X0 = 150;
  const FELT_BREDDE = 470;
  const perBit = FELT_BREDDE / 32;
  // Startposisjonen for hvert felt er summen av bitbreddene foran det.
  const felt = FELT.map((f, i) => {
    const foran = FELT.slice(0, i).reduce((sum, forige) => sum + forige.bredde, 0);
    return { ...f, x: FELT_X0 + foran * perBit, w: f.bredde * perBit };
  });

  return (
    <Svg label="C-koden c = a + b; oversettes til add t3, t1, t2, og til 32 bit maskinkode. Hvert felt i maskinkoden har sin rolle." w={640} h={400}>
      {/* Høynivåkode */}
      <Tx x={16} y={44} bold size={13}>C-kode</Tx>
      <rect x={150} y={12} width={470} height={52} rx={10} style={{ fill: PANEL, stroke: LINE }} strokeWidth={2} />
      <Tx x={385} y={44} anchor="middle" size={18} mono bold>c = a + b;</Tx>
      <Pil x1={385} y1={64} x2={385} y2={90} />
      <Tx x={400} y={81} size={12} fill={MUTED}>kompilator</Tx>

      {/* Assembly */}
      <Tx x={16} y={122} bold size={13}>Assembly</Tx>
      <rect x={150} y={90} width={470} height={52} rx={10} style={{ fill: PANEL, stroke: LINE }} strokeWidth={2} />
      <text x={180} y={122} style={{ fontSize: 18, fontFamily: MONO, fill: INK }}>
        <tspan style={{ fill: instruksjon.side, fontWeight: 700 }}>add</tspan>
        <tspan style={{ fill: INK }}> </tspan>
        <tspan style={{ fill: mal.side, fontWeight: 700 }}>t3</tspan>
        <tspan style={{ fill: INK }}>, </tspan>
        <tspan style={{ fill: kilde.side, fontWeight: 700 }}>t1</tspan>
        <tspan style={{ fill: INK }}>, </tspan>
        <tspan style={{ fill: kilde2.side, fontWeight: 700 }}>t2</tspan>
      </text>
      <Pil x1={385} y1={142} x2={385} y2={168} />
      <Tx x={400} y={159} size={12} fill={MUTED}>assembler</Tx>

      {/* Maskinkode: 32 bit med fire til seks felt, hvert med rollefarge */}
      <Tx x={16} y={222} bold size={13}>Maskinkode</Tx>
      {felt.map(f => {
        const s = stil(f.rolle);
        return (
          <g key={f.navn}>
            <Tx x={f.x + f.w / 2} y={186} anchor="middle" size={11} bold fill={s.side}>{f.navn}</Tx>
            <rect x={f.x + 1} y={192} width={f.w - 2} height={44} rx={6} style={{ fill: s.bg, stroke: s.c }} strokeWidth={2} />
            <Tx x={f.x + f.w / 2} y={219} anchor="middle" size={13} mono bold fill={s.tekst}>{f.bits}</Tx>
            {f.under && <Tx x={f.x + f.w / 2} y={254} anchor="middle" size={11} fill={MUTED}>{f.under}</Tx>}
          </g>
        );
      })}
      <Tx x={385} y={290} anchor="middle" size={16} mono bold>0x00730E33</Tx>

      <Pil x1={385} y1={300} x2={385} y2={330} />
      <Tx x={400} y={320} size={12} fill={MUTED}>maskinvaren leser bitene</Tx>

      {/* Utførelse */}
      <Tx x={16} y={372} bold size={13}>Utførelse</Tx>
      <rect x={150} y={340} width={470} height={44} rx={10} style={{ fill: PANEL, stroke: LINE }} strokeWidth={2} />
      <Tx x={385} y={367} anchor="middle" size={13}>Kontrollenheten leser opcode, ALU-en legger sammen, og t3 får verdien</Tx>
    </Svg>
  );
}

// ---------- 5. De sju temaene og sammenhengen mellom dem ----------

const TEMAER = [
  { nr: 1, tittel: "Ytelse", linjer: ["Hvor lang tid", "tar det?"], x: 12, y: 16 },
  { nr: 2, tittel: "Instruksjoner", linjer: ["Hvilke instruksjoner", "skal den støtte?"], x: 171, y: 16 },
  { nr: 3, tittel: "Utførelse", linjer: ["Hvordan kjøres", "én instruksjon?"], x: 330, y: 16 },
  { nr: 4, tittel: "Flere steg", linjer: ["Hvordan dele opp", "utførelsen?"], x: 488, y: 16 },
  { nr: 5, tittel: "Samlebånd", linjer: ["Mange i gang", "samtidig?"], x: 488, y: 160 },
  { nr: 6, tittel: "Minne", linjer: ["Rask tilgang", "til data og kode"], x: 330, y: 160 },
  { nr: 7, tittel: "Flere kjerner", linjer: ["Kjerner og", "akseleratorer"], x: 171, y: 160 },
] as const;

const TEMA_B = 140;
const TEMA_H = 96;

export function FigurSjuTemaer() {
  const sentrum = (t: { x: number; y: number }) => ({ x: t.x + TEMA_B / 2, y: t.y + TEMA_H / 2 });
  return (
    <Svg label="Sju temaer i rekkefølge. Ytelse, instruksjoner, utførelse, flere steg, samlebånd, minne og flere kjerner. Hvert tema bygger på det forrige." w={640} h={272}>
      {TEMAER.map(t => (
        <g key={t.nr}>
          <rect x={t.x} y={t.y} width={TEMA_B} height={TEMA_H} rx={12} style={{ fill: PANEL, stroke: LINE }} strokeWidth={2} />
          <Tx x={t.x + 12} y={t.y + 24} bold size={13}>{`${t.nr} ${t.tittel}`}</Tx>
          <Tx x={t.x + 12} y={t.y + 50} size={12}>{t.linjer[0]}</Tx>
          <Tx x={t.x + 12} y={t.y + 68} size={12}>{t.linjer[1]}</Tx>
        </g>
      ))}
      <Pil x1={TEMAER[0].x + TEMA_B} y1={sentrum(TEMAER[0]).y} x2={TEMAER[1].x} y2={sentrum(TEMAER[1]).y} />
      <Pil x1={TEMAER[1].x + TEMA_B} y1={sentrum(TEMAER[1]).y} x2={TEMAER[2].x} y2={sentrum(TEMAER[2]).y} />
      <Pil x1={TEMAER[2].x + TEMA_B} y1={sentrum(TEMAER[2]).y} x2={TEMAER[3].x} y2={sentrum(TEMAER[3]).y} />
      <Pil x1={sentrum(TEMAER[3]).x} y1={TEMAER[3].y + TEMA_H} x2={sentrum(TEMAER[4]).x} y2={TEMAER[4].y} />
      <Pil x1={TEMAER[4].x} y1={sentrum(TEMAER[4]).y} x2={TEMAER[5].x + TEMA_B} y2={sentrum(TEMAER[5]).y} />
      <Pil x1={TEMAER[5].x} y1={sentrum(TEMAER[5]).y} x2={TEMAER[6].x + TEMA_B} y2={sentrum(TEMAER[6]).y} />
    </Svg>
  );
}
