// Variabelfarger for simuleringene. Egen fil, så moduler kan importere dem uten import-syklus via felles-komponenter.
export const VAR_CLS = { l: "v-L", largest: "v-m", y: "v-y", z: "v-z", root: "v-ptr", i: "v-i", j: "v-j", k: "v-k", n: "v-n", n1: "v-n", n2: "v-n", v: "v-n", m: "v-m", p: "v-p", q: "v-q", r: "v-r", A: "v-A", key: "v-key", x: "v-key", L: "v-L", R: "v-Rt", d: "v-d", C: "v-C", B: "v-B", w: "v-w" };
export const VARC = { i: "var(--v-i)", j: "var(--v-j)", k: "var(--v-k)", n: "var(--v-n)", m: "var(--v-m)", p: "var(--v-p)", q: "var(--v-q)", key: "var(--v-key)", r: "var(--v-r)", A: "var(--v-A)", L: "var(--v-L)", R: "var(--v-R)", y: "var(--v-y)", z: "var(--v-z)", d: "var(--v-d)", C: "var(--v-C)", B: "var(--v-B)", ptr: "var(--v-ptr)" };

// Hjelpefarger for simuleringer (brukes også ved modul-oppstart, derfor her uten importer).
export const CL2 = { val: "#334155", ptr: "#0284c7", k: "#b45309" };

// Fargene betyr det samme i alle algoritmene (flyttet hit fra felles-algoritmefigurer.tsx, forelesning 8).
export const CL = {
  blu: "#2563eb",  // deling: piler og bokser som ikke er flettet ennå (læreboka)
  grn: "#16a34a",  // fletting: piler opp til det flettede segmentet

  cur: "#f59e0b",  // aktivt område / området som sorteres
  ptr: "#a855f7",  // peker: i, q, head, midten
  cmp: "#0891b2",  // element vi sammenligner nå (turkis, ikke samme farge som variabelen i)
  mval: "#ca8a04", // m: største tallet så langt
  mov: "#ec4899",  // høyre side / flyttes / større enn
  piv: "#f97316",  // pivot / nøkkel (key) / x
  ok:  "#22c55e",  // ferdig, sortert, funnet
  out: "#14b8a6",  // skrevet nå, på vei til endelig plass
  idle:"#94a3b8",  // ikke aktiv
  bad: "#ef4444"   // fjernes / feil
};

// Blander en farge med hvitt. a er andelen av fargen (0 til 1).
export function mixWhite(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (s: number) => Math.round(((n >> s) & 255) * a + 255 * (1 - a));
  return `rgb(${ch(16)}, ${ch(8)}, ${ch(0)})`;
}
