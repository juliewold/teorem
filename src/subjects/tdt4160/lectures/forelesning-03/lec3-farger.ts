// Fargene i TDT4160 følger TDT4120 (Algdat): SHADES i bibliotek/maksimal-flyt/farger.ts, og designvariablene i forelesninger.css.
// Hver rolle har én fargefamilie:
//   bg    pastellbakgrunn på brikker og noder. Den samme i lys og mørk modus, som i Algdat.
//   tekst mørk tekst på pastellbakgrunnen. Algdats farge der den tåler 4,5:1, ellers en mørkere nyanse.
//   c     sterk farge for kanter på pastell. Samme i begge moduser.
//   side  tekst og piler direkte på siden. Lys modus bruker c, mørk modus bruker Algdats lysere variant.
// Verdiene er hentet fra Algdat: SHADES for familiene f, cf, t, s, o, Q og c, og --blue og --amber fra forelesninger.css.

export type Rolle = "rs1" | "rs2" | "rd" | "imm" | "opcode" | "funct3" | "funct7" | "pc" | "minne";

export type RolleFarge = {
  bg: string;    // pastellbakgrunn, lik i begge moduser
  tekst: string; // tekst på pastellbakgrunnen
  c: string;     // kant på pastell
  side: string;  // tekst og piler på siden, lys modus
  mSide: string; // tekst og piler på siden, mørk modus
};

// Algdat-familien for hver rolle i TDT4160.
export const F3_FARGER: Record<Rolle, RolleFarge> = {
  opcode: { bg: "#ede9fe", tekst: "#5b21b6", c: "#7c3aed", side: "#7c3aed", mSide: "#c4b5fd" }, // fiolett, Algdat f
  rs1:    { bg: "#dcfce7", tekst: "#15803d", c: "#15803d", side: "#15803d", mSide: "#86efac" }, // grønn, Algdat cf
  rs2:    { bg: "#fce7f3", tekst: "#be185d", c: "#be185d", side: "#be185d", mSide: "#f9a8d4" }, // rosa, Algdat t
  rd:     { bg: "#ccfbf1", tekst: "#0f766e", c: "#0f766e", side: "#0f766e", mSide: "#5eead4" }, // turkis, Algdat s
  imm:    { bg: "#e4edff", tekst: "#1e40af", c: "#2563eb", side: "#2563eb", mSide: "#7fb0ff" }, // blå, Algdat --blue
  funct3: { bg: "#ffedd5", tekst: "#c2410c", c: "#c2410c", side: "#c2410c", mSide: "#fb923c" }, // oransje, Algdat o
  funct7: { bg: "#f5ebe0", tekst: "#92400e", c: "#92400e", side: "#92400e", mSide: "#d6a06a" }, // brun, Algdat Q
  pc:     { bg: "#fff1c7", tekst: "#92400e", c: "#b45309", side: "#b45309", mSide: "#ffd27a" }, // amber, Algdat --amber
  minne:  { bg: "#e2e8f0", tekst: "#334155", c: "#526277", side: "#526277", mSide: "#cbd5e1" }, // skifer, Algdat c
};

// CSS-variablene settes én gang. Mørk modus bytter bare --f3-<rolle>-side, så alle figurer følger temaet.
export function skrivF3Farger(): void {
  if (typeof document === "undefined") return;
  let st = document.getElementById("f3-farger");
  if (!st) {
    st = document.createElement("style");
    st.id = "f3-farger";
    document.head.appendChild(st);
  }
  const felles = Object.entries(F3_FARGER).map(([r, f]) => `--f3-${r}-bg: ${f.bg}; --f3-${r}-tekst: ${f.tekst}; --f3-${r}-c: ${f.c};`).join(" ");
  const lys = Object.entries(F3_FARGER).map(([r, f]) => `--f3-${r}-side: ${f.side};`).join(" ");
  const mork = Object.entries(F3_FARGER).map(([r, f]) => `--f3-${r}-side: ${f.mSide};`).join(" ");
  st.textContent = `:root, :root:not([data-theme="dark"]) { ${felles} ${lys} }\n[data-theme="dark"] { ${felles} ${mork} }`;
}
skrivF3Farger();

// Stilen for en rolle. Verdiene er CSS-variabler, så de følger temaet.
export function rolleStil(r: Rolle | string) {
  const k = r as Rolle;
  if (!F3_FARGER[k]) return { bg: "var(--surface)", tekst: "var(--fg)", c: "var(--muted)", side: "var(--muted)" };
  return { bg: `var(--f3-${k}-bg)`, tekst: `var(--f3-${k}-tekst)`, c: `var(--f3-${k}-c)`, side: `var(--f3-${k}-side)` };
}

// Nøytral tekst på pastell. Bakgrunnen er lys i begge moduser, så teksten er mørk i begge.
export const PASTELL_TEKST = "var(--explanation-text)";
export const PASTELL_DEMPET = "var(--f3-minne-c)";

// Brikke med pastellbakgrunn, mørk tekst og kant i rollefargen. Brukes i HTML.
export function brikkeStil(r: Rolle | string) {
  const s = rolleStil(r);
  return { background: s.bg, color: s.tekst, border: `1px solid ${s.c}` };
}
