// Se docs/fag/tdt4120-forelesninger.md.
import * as React from "react";
import { colorPseudo } from "./felles-komponenter";
import type { PseudoPalette } from "../../../../components/lesson/pseudocode";
import type { CodeLine, NextLine, LineNo } from "./felles-typer";

// ---------- Algoritmesimuleringer med original pseudokode (CLRS / pensum) ----------
// Hver simulering følger pseudokoden linje for linje. Den aktive linjen markeres,
// og de norske forklaringene står i egen kolonne ved siden av koden.

// Kodepanel: viser bare blokken som er aktiv nå (og hovedprosedyren). "Vis hele" åpner resten.
// Pseudokodepanelet er kompakt og rullbart: hele pseudokoden er med, og den aktive linjen rulles inn i synsfeltet.
// wrap: lange kodelinjer brytes i stedet for å klippes (opt-in, standard er uendret).
export function CodePanel({ lines, active, next, maxH = 380, dense = false, wrap = false, pal }: {
  lines: CodeLine[];
  active: LineNo[];
  next?: NextLine[];
  maxH?: number | string;
  dense?: boolean;
  wrap?: boolean;
  pal?: PseudoPalette;
}) {
  const boxRef = React.useRef<HTMLDivElement>(null);
  const actKey = active.map(String).join(",") + "|" + (next || []).map(x => String(x.n)).join(",");
  React.useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const el = box.querySelector<HTMLElement>("[data-active='1']");
    if (!el) return;
    box.scrollTop = Math.max(0, el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2);
  }, [actKey]);
  return (
    <div ref={boxRef} style={{ position: "relative", border: "1px solid var(--line)", borderRadius: 10, background: "var(--surface)", fontSize: 15, overflow: "auto", maxHeight: maxH, overflowX: "auto" }}>
      <div style={{ position: "sticky", top: 0, zIndex: 1, padding: "4px 10px", background: "var(--line)", fontWeight: 600 }}>Pseudokode</div>
      {lines.map((l, k) => {
        if (l.hdr) return <div key={k} style={{ padding: dense ? "2px 10px" : "4px 10px", fontWeight: 600, color: "var(--muted)", borderTop: "1px solid var(--line)" }}>{l.t}</div>;
        const on = active.some(a => String(a) === String(l.n));
        const nx = (next || []).find(x => String(x.n) === String(l.n));
        const nxBg = nx ? (nx.c === "ja" ? "#dcfce7" : "#fee2e2") : "transparent";
        const nxTag = nx ? (nx.tag || (nx.c === "ja" ? "sant → denne" : "usant → denne")) : "";
        return (
          <div key={k} data-active={on ? "1" : undefined} style={{ padding: "1px 10px", whiteSpace: wrap ? "pre-wrap" : "pre", fontFamily: "ui-monospace, Menlo, monospace", background: on ? "#fde68a" : nxBg, fontWeight: on || nx ? 600 : 400, color: on || nx ? "#1c1917" : "var(--fg)", lineHeight: dense ? 1.3 : 1.5, borderLeft: nx ? "4px solid " + (nx.c === "ja" ? "var(--green)" : "var(--red)") : "4px solid transparent" }}>
            <span style={{ display: "inline-block", width: 26, color: "var(--muted)" }}>{l.ln || ""}</span>{colorPseudo(l.t, pal)}
            {nx && <span style={{ display: "block", fontSize: 13, paddingLeft: 26, color: nx.c === "ja" ? "#14532d" : "#7f1d1d" }}>→ {nxTag}</span>}
          </div>
        );
      })}
    </div>
  );
}

// Algoritmebanken viser bare kode, simulering og kjøretid. Forklaringstekst skjules der.
export const SimBare = React.createContext(false);

// ---------- Binærsøk: BISECT (pensum, appendiks D) ----------
export const BS_A = [2, 5, 8, 12, 16, 23, 38];
export const BS_V = 38;
export const BS_CODE = [
  { hdr: true, t: "BISECT(A, p, r, v)" },
  { n: "1", ln: 1, t: "if p ≤ r", m: "Har vi fortsatt et segment å lete i? Hvis ikke, finnes ikke v." },
  { n: "2", ln: 2, t: "  q = ⌊(p + r)/2⌋", m: "Midtpunktet i segmentet A[p…r]." },
  { n: "3", ln: 3, t: "  if v == A[q]", m: "Er midtverdien lik v? Da er vi ferdige." },
  { n: "4", ln: 4, t: "    return q", m: "Fant v på plass q." },
  { n: "5", ln: 5, t: "  elseif v < A[q]", m: "v kan bare ligge til venstre for q." },
  { n: "6", ln: 6, t: "    return BISECT(A, p, q − 1, v)", m: "Fjern høyre halvdel og søk i venstre." },
  { n: "7", ln: 7, t: "  else return BISECT(A, q + 1, r, v)", m: "Fjern venstre halvdel og søk i høyre." },
  { n: "8", ln: 8, t: "return nil", m: "Tomt segment: v finnes ikke i A." }
];

// ---------- Merge-Sort: MERGE-SORT og MERGE (CLRS) ----------
export const MS_A = [38, 27, 43, 10];
// Pseudokoden er lik lysarkene: MERGE-SORT (s. 278–284) og MERGE med vaktposter (s. 191–198).
// Samme tekst og linjenummer brukes i algoritmebanken.
export const MS_CODE = [
  { hdr: true, t: "MERGE-SORT(A, p, r)" },
  { n: "1", ln: 1, t: "if p ≥ r", m: "Tomt segment eller ett element? Da er det allerede sortert." },
  { n: "2", ln: 2, t: "  return", m: "Grunntilfellet: ingenting å gjøre." },
  { n: "3", ln: 3, t: "q = ⌊(p + r)/2⌋", m: "Finn midten. Segmentet deles i A[p : q] og A[q + 1 : r]." },
  { n: "4", ln: 4, t: "MERGE-SORT(A, p, q)", m: "Sorter venstre halvdel. Et rekursivt kall, som deler den enda en gang." },
  { n: "5", ln: 5, t: "MERGE-SORT(A, q + 1, r)", m: "Sorter høyre halvdel. Også et rekursivt kall." },
  { n: "6", ln: 6, t: "MERGE(A, p, q, r)", m: "Begge halvdelene er sortert. Flett dem sammen." },
  { hdr: true, t: "MERGE(A, p, q, r)" },
  { n: "M1", ln: 1, t: "copy into L and R", m: "Kopier A[p : q] til L og A[q + 1 : r] til R. Sett ∞ sist i begge: vaktposten." },
  { n: "M2", ln: 2, t: "for k = p to r", m: "Fyll A[p : r] med ett element per runde." },
  { n: "M3", ln: 3, t: "  if L[i] ≤ R[j]", m: "Sammenlign de to minste elementene som ikke er brukt." },
  { n: "M4", ln: 4, t: "    A[k] = L[i]", m: "Venstre er minst (eller lik). Skriv det til A[k]." },
  { n: "M5", ln: 5, t: "    i = i + 1", m: "Neste element i L rykker frem." },
  { n: "M6", ln: 6, t: "  else A[k] = R[j]", m: "Ellers er høyre minst. Skriv det til A[k]." },
  { n: "M7", ln: 7, t: "    j = j + 1", m: "Neste element i R rykker frem." }
];

export const PART_CODE: CodeLine[] = [
  { hdr: true, t: "PARTITION(A, p, r)" },
  { n: "P1", ln: 1, t: "x = A[r]", m: "Pivot x er siste element i segmentet." },
  { n: "P2", ln: 2, t: "i = p − 1", m: "i er grensen: alt til og med plass i er ≤ x. Ingen elementer ennå." },
  { n: "P3", ln: 3, t: "for j = p to r − 1", m: "j går gjennom alle elementene unntatt pivot." },
  { n: "P4", ln: 4, t: "  if A[j] ≤ x", m: "Er A[j] mindre enn eller lik pivot?" },
  { n: "P5", ln: 5, t: "    i = i + 1", m: "Den lille delen blir ett element større." },
  { n: "P6", ln: 6, t: "    exchange A[i] with A[j]", m: "Byt A[i] og A[j]: A[j] er ≤ x og kommer inn i den lille delen." },
  { n: "P7", ln: 7, t: "exchange A[i + 1] with A[r]", m: "Sett pivot mellom den lille og den store delen." },
  { n: "P8", ln: 8, t: "return i + 1", m: "Returner pivots endelige plass." }
];
export const QS_CODE = [
  { hdr: true, t: "QUICKSORT(A, p, r)" },
  { n: "QS1", ln: 1, t: "if p < r", m: "Mer enn ett element? Ellers er det ferdig." },
  { n: "QS2", ln: 2, t: "  q = PARTITION(A, p, r)", m: "Plasser pivot på sin endelige plass q." },
  { n: "QS3", ln: 3, t: "  QUICKSORT(A, p, q − 1)", m: "Sorter venstre del (rekursivt)." },
  { n: "QS4", ln: 4, t: "  QUICKSORT(A, q + 1, r)", m: "Sorter høyre del (rekursivt)." },
  { hdr: true, t: "PARTITION(A, p, r)" },
  ...PART_CODE.slice(1)
];
export const RQ_CODE = [
  { hdr: true, t: "RANDOMIZED-QUICKSORT(A, p, r)" },
  { n: "R1", ln: 1, t: "if p < r", m: "Mer enn ett element? Ellers er det ferdig." },
  { n: "R2", ln: 2, t: "  q = RANDOMIZED-PARTITION(A, p, r)", m: "Partisjon med tilfeldig pivot." },
  { n: "R3", ln: 3, t: "  RANDOMIZED-QUICKSORT(A, p, q − 1)", m: "Sorter venstre del." },
  { n: "R4", ln: 4, t: "  RANDOMIZED-QUICKSORT(A, q + 1, r)", m: "Sorter høyre del." },
  { hdr: true, t: "RANDOMIZED-PARTITION(A, p, r)" },
  { n: "RP1", ln: 1, t: "i = Random(p, r)", m: "Velg en tilfeldig indeks i mellom p og r." },
  { n: "RP2", ln: 2, t: "exchange A[r] and A[i]", m: "Flytt det valgte elementet bakerst, der pivot skal være." },
  { n: "RP3", ln: 3, t: "return Partition(A, p, r)", m: "Nå er pivot bakerst. Vanlig PARTITION gjør resten." },
  { hdr: true, t: "PARTITION(A, p, r)" },
  ...PART_CODE.slice(1)
];

// CL2 ligger i felles-farger.ts (uten importer), så det kan brukes ved modul-oppstart.
export { CL2 } from "./felles-farger";
