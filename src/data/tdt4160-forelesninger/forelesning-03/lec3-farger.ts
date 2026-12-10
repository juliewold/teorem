// Fargene for forelesning 3, på samme måte som TDT4120 (lec12-farger.tsx): hver rolle har
// en lys bakgrunn (pastell), en mørk tekst som er lesbar på den, og en sterkere farge for piler,
// kanter og aktive elementer. Mørk modus har dempede bakgrunner og lys tekst.
// Samme rolle har samme farge overalt i figurene, kodevinduene og beregningene.

export type Rolle = "rs1" | "rs2" | "rd" | "imm" | "opcode" | "funct3" | "funct7" | "pc" | "minne";

export type RolleFarge = {
  bg: string;      // lys pastellbakgrunn (lys modus)
  tekst: string;   // mørk, lesbar tekst på bakgrunnen (lys modus)
  c: string;       // sterk farge for piler, kanter og aktive elementer (lys modus)
  mBg: string;     // dempet bakgrunn (mørk modus)
  mTekst: string;  // lys tekst (mørk modus)
  mC: string;      // lysere farge for piler og kanter (mørk modus)
};

export const F3_FARGER: Record<Rolle, RolleFarge> = {
  rs1:    { bg: "#DCFCE7", tekst: "#14532d", c: "#1e7a43", mBg: "#163a25", mTekst: "#bbf7d0", mC: "#7ee69b" },
  rs2:    { bg: "#FCE7F3", tekst: "#831843", c: "#a3134b", mBg: "#3d1430", mTekst: "#fbcfe8", mC: "#f9a8d4" },
  rd:     { bg: "#CCFBF1", tekst: "#134e4a", c: "#0b6e70", mBg: "#123c3a", mTekst: "#99f6e4", mC: "#5eead4" },
  imm:    { bg: "#DBEAFE", tekst: "#1e3a8a", c: "#1565c0", mBg: "#1a2f57", mTekst: "#bfdbfe", mC: "#93c5fd" },
  opcode: { bg: "#EDE9FE", tekst: "#4c1d95", c: "#5b4bd5", mBg: "#2b2155", mTekst: "#ddd6fe", mC: "#c4b5fd" },
  funct3: { bg: "#FFEDD5", tekst: "#7c2d12", c: "#b35a00", mBg: "#43260f", mTekst: "#fed7aa", mC: "#fdba74" },
  funct7: { bg: "#EFDFD4", tekst: "#5c3a21", c: "#6d4c41", mBg: "#33241b", mTekst: "#e7d1c1", mC: "#c9a48a" },
  pc:     { bg: "#FEF3C7", tekst: "#713f12", c: "#a16207", mBg: "#3d3211", mTekst: "#fde68a", mC: "#fcd34d" },
  minne:  { bg: "#E2E8F0", tekst: "#1e293b", c: "#455a64", mBg: "#1f2a37", mTekst: "#e2e8f0", mC: "#94a3b8" },
};

// Skriver fargene som CSS-variabler: --f3-<rolle>-bg, -tekst og -c. Mørk modus bruker data-theme="dark".
// Figurene bruker variablene, slik at de bytter tema uten å tegnes på nytt.
export function skrivF3Farger(): void {
  if (typeof document === "undefined") return;
  let st = document.getElementById("f3-farger");
  if (!st) {
    st = document.createElement("style");
    st.id = "f3-farger";
    document.head.appendChild(st);
  }
  const lys = Object.entries(F3_FARGER).map(([r, f]) => `--f3-${r}-bg: ${f.bg}; --f3-${r}-tekst: ${f.tekst}; --f3-${r}-c: ${f.c};`).join(" ");
  const mork = Object.entries(F3_FARGER).map(([r, f]) => `--f3-${r}-bg: ${f.mBg}; --f3-${r}-tekst: ${f.mTekst}; --f3-${r}-c: ${f.mC};`).join(" ");
  st.textContent = `:root, :root:not([data-theme="dark"]) { ${lys} }\n[data-theme="dark"] { ${mork} }`;
}
skrivF3Farger();

// Stilen for en rolle i SVG og HTML. Verdiene er CSS-variabler, så de følger temaet.
export function rolleStil(r: Rolle | string) {
  const k = r as Rolle;
  if (!F3_FARGER[k]) return { bg: "var(--surface)", tekst: "var(--fg)", c: "var(--muted)" };
  return { bg: `var(--f3-${k}-bg)`, tekst: `var(--f3-${k}-tekst)`, c: `var(--f3-${k}-c)` };
}
