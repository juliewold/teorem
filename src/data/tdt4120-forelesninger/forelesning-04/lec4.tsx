// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { ExamSection, MstPseudo, RuntimeDerivation, TeX, rt } from "../shared/felles-komponenter";
import { Eks, MSol, Treg } from "../forelesning-03/lec3-splitt-og-hersk";

// ---------- Forelesning 4: Rangering i lineær tid (ordinært eksamenspensum) ----------
// Pensum: kap. 8 (Sorting in linear time) og kap. 9 (Medians and order statistics), læringsmål D1–D7.
// Kilder: pensumheftet 2026, lysark forelesn04_kort, øving 4 med løsningsforslag (lf-04), eksamener 2024–2026.
// Rekkefølge i hvert tema: problem, idé, simulering, hvorfor det virker, kjøretid, eksamen.
// Utregninger og bevis ligger i sammenleggbare bokser. Resultatet vises alltid.

import { SimBucket, SimCounting, SimRadix, SimRandSelect } from "./lec4-simuleringer";
import { SelectFig, LbTre } from "./lec4-figurer";

// Select i pseudokode, slik lysarkene viser den (s. 88–110), og Partition-Around (s. 86).
export const SELECT_LINES = [
  "while (r − p + 1) mod 5 ≠ 0",
  "  for j = p + 1 to r",
  "    if A[p] > A[j]",
  "      exchange A[p] with A[j]",
  "  if i == 1",
  "    return A[p]",
  "  p = p + 1",
  "  i = i − 1",
  "g = (r − p + 1)/5",
  "for j = p to p + g − 1",
  "  sort A[j + (0…4) · g] in place",
  "x = Select(A, p + 2g, p + 3g − 1, ⌈g/2⌉)",
  "q = Partition-Around(A, p, r, x)",
  "k = q − p + 1",
  "if i == k",
  "  return A[q]",
  "elseif i < k",
  "  return Select(A, p, q − 1, i)",
  "else return Select(A, q + 1, r, i − k)"
];

// Læringsmålet med krav: «Må kunne» betyr at studenten må forstå og forklare, «Kjenn til» at det holder å kjenne det.
function Maal({ kode, krav, children }) {
  const must = krav === "Må kunne";
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "baseline", margin: "0 0 8px" }}>
      <span style={{ fontWeight: 900, fontSize: 13, padding: "2px 9px", borderRadius: 999, whiteSpace: "nowrap", border: "2px solid " + (must ? "var(--accent)" : "var(--muted)"), color: must ? "var(--accent)" : "var(--muted)" }}>{kode} · {krav}</span>
      {children && <span style={{ fontSize: 15 }}>{rt(children)}</span>}
    </div>
  );
}

export function StabilFig() {
  const box = (t, k, c, bg) => (
    <div key={k} style={{ minWidth: 74, padding: "5px 8px", borderRadius: 8, border: `2px solid ${c}`, background: bg, textAlign: "center", fontWeight: 700 }}>{t}</div>
  );
  const row = (label, items, note) => (
    <div style={{ margin: "8px 0" }}>
      <div className="small muted">{label}</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "4px 0" }}>{items.map((it, k) => box(it.t, k, it.c, it.bg))}</div>
      {note && <div className="small">{note}</div>}
    </div>
  );
  // Blå (variabel i-fargen) og grå følger --v-i og --muted, og bakgrunnen er --surface. Det gir lesbar tekst i begge moduser.
  const a = { t: "(3, 4)", c: "var(--v-i)", bg: "var(--surface)" };
  const b = { t: "(3, 2)", c: "var(--fg)", bg: "var(--surface)" };
  const c = { t: "(1, 5)", c: "var(--muted)", bg: "var(--surface)" };
  return (
    <section style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 15 }}>Stabil sortering på x</b>
      {row("Input", [a, b, c], "(3, 4) og (3, 2) har samme x = 3. (3, 4) står først i input.")}
      {row("Stabil: like x beholder rekkefølgen", [c, a, b], "(3, 4) står fortsatt før (3, 2).")}
      {row("Ustabil: like x kan bytte plass", [c, b, a], "(3, 2) står nå før (3, 4). Riktig på x, men ikke stabil.")}
    </section>
  );
}

export const LECTURE4 = {
  no: "4", title: "Rangering i lineær tid (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Sorteringsgrensen", C: function T4t1() {
        return (
          <div>
            <Maal kode="D1" krav="Må kunne" />
            <Maal kode="D2" krav="Må kunne" />
            <div className="rule"><b>Problem:</b> {rt("Gitt $n$ tall, skriv dem ut i stigende rekkefølge. Vi kan bare sammenligne to tall om gangen.")}</div>
            <div className="rule"><b>Idé:</b> {rt("Hver ja/nei-sammenligning deler mulighetene i to. Det finnes $n!$ rekkefølger, så i verste tilfelle trengs $\\lg n!$ sammenligninger.")}</div>
            <LbTre />
            <div className="small muted">{rt("Eksempel ⟨4, 9, 2⟩: ja, nei, nei gir løvet 2, 4, 9.")}</div>
            <div className="rule"><b>Konklusjon:</b> {rt("$\\lg n! = \\Omega(n\\lg n)$, så verste tilfelle er $\\Omega(n\\lg n)$ for alle sammenligningssorteringer.")}</div>
            <Eks tittel={"Hvorfor lg n! ≥ (n/4) lg n"}>
              <div className="rule">{rt("Minst halvparten av faktorene i $n!$ er minst $n/2$. Derfor er $n! \\ge (n/2)^{n/2}$, altså $\\lg n! \\ge \\frac{n}{2}\\lg\\frac{n}{2}$. For $n \\ge 4$ er $\\lg\\frac{n}{2} \\ge \\frac{1}{2}\\lg n$, så $\\lg n! \\ge \\frac{n}{4}\\lg n$.")}</div>
              <table className="tab" style={{ maxWidth: 520 }}>
                <thead><tr><th>n</th><th>n!</th><th>lg n!</th><th>n lg n</th></tr></thead>
                <tbody>
                  {[3, 4, 5, 6].map(n => { const f = [1, 2, 6, 24, 120, 720][n - 1]; return <tr key={n}><td>{n}</td><td>{f}</td><td>{Math.log2(f).toFixed(2)}</td><td>{(n * Math.log2(n)).toFixed(2)}</td></tr>; })}
                </tbody>
              </table>
            </Eks>
            <StabilFig />
            <div className="small muted">{rt("Overføring: hvis vi kan reduksjonen fra sortering med overhead $o(n\\lg n)$, arver problemet den samme nedre grensen.")}</div>
            <ExamSection ids={["e24d-10"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Randomisert seleksjon", C: function T4t2() {
        return (
          <div>
            <Maal kode="D6" krav="Må kunne" />
            <div className="rule"><b>Problem:</b> {rt("Finn det $i$-te minste tallet i $A$, uten å sortere hele arrayet.")}</div>
            <div className="rule"><b>Idé:</b> {rt("Del rundt en tilfeldig pivot. Svaret er pivot, eller det ligger i én side. Den andre siden kastes.")}</div>
            <SimRandSelect />
            <Eks tittel={"Hvorfor forventet Θ(n)"}>
              <div className="rule"><b>{rt("Intuisjon:")}</b> {rt("Hvis pivot havner i midten, blir området høyst $\\frac{3}{4}$ så stort. Området krymper da raskt nok til at totalen blir lineær.")}</div>
              <Treg rows={[
                { bokser: ["8"], kost: "kostnad $8$", label: "Nivå 1: alle tallene deles" },
                { bokser: ["4"], kost: "kostnad $4$", label: "Nivå 2: området er halvert" },
                { bokser: ["2"], kost: "kostnad $2$", label: "Nivå 3" },
                { bokser: ["1"], kost: "kostnad $1$", label: "Nivå 4: ett tall, ferdig" }
              ]} total={"Sum: $8 + 4 + 2 + 1 = 15 = 2 \\cdot 8 - 1$"} />
              <MSol steps={[
                { h: "Forenklet modell: T(n) = T(n/2) + n", goal: "$T(n)$.", rows: [
                  { lab: "Første steg: $n$ for å dele, og videre med halvparten", m: "T(n) = n + T\\!\\left(\\frac{n}{2}\\right)" },
                  { lab: "Etter $\\lg n$ steg er området 1, og $T(1) = 1$", m: "T(n) = n + \\frac{n}{2} + \\frac{n}{4} + \\cdots + 1" },
                  { lab: "Eksakt, med $n = 2^k$", m: "T(n) = 2n - 1" }
                ], res: "$\\Theta(n)$ i denne idealiserte modellen." }
              ]} />
              <div className="rule"><b>{rt("Riktig analyse (pivot hvor som helst):")}</b> {rt("En pivot som etterlater høyst $\\frac{3}{4}$ av området, har sannsynlighet minst $\\frac{1}{2}$. Det tar derfor i snitt høyst to forsøk før området har krympet, og det samlede forventede arbeidet er $O(n + \\frac{3}{4}n + (\\frac{3}{4})^2 n + \\cdots) = O(n)$.")}</div>
            </Eks>
            <div className="warn"><b>Verste tilfelle Θ(n²):</b> {rt("Pivot er alltid minimum eller maksimum, så området krymper med bare ett tall per kall.")}</div>
            <ExamSection ids={["e22d-15", "e23d-8"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Select (median av medianer)", C: function T4t3() {
        return (
          <div>
            <Maal kode="D7" krav="Kjenn til">Virkemåten trenger du ikke kunne i detalj.</Maal>
            <div className="rule"><b>Idé:</b> {rt("Velg pivot som medianen av gruppemedianene. Da blir både partisjonen og rekursjonen store nok å kutte i, og det gir en deterministisk garanti.")}</div>
            <SelectFig />
            <Eks tittel={"Hvorfor O(n)"}>
              <div className="rule">{rt("Pivoten er større enn minst $\\frac{3n}{10}$ tall, og mindre enn minst $\\frac{3n}{10}$ tall. Neste kall har derfor høyst $\\frac{7n}{10}$ tall. Med gruppestørrelse 5 gir det $T(n) \\le T(\\frac{n}{5}) + T(\\frac{7n}{10}) + O(n)$, og løsningen er $O(n)$.")}</div>
            </Eks>
            <Eks tittel={"Pseudokode for Select (lysark s. 88–110)"}>
              <MstPseudo lines={SELECT_LINES} />
            </Eks>
            <ExamSection ids={["e20a-1"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Tellesortering (Counting-Sort)", C: function T4t4() {
        return (
          <div>
            <Maal kode="D3" krav="Må kunne" />
            <div className="rule"><b>Problem:</b> {rt("Sorter $n$ heltall i $0 \\ldots k$.")}</div>
            <div className="rule"><b>Idé:</b> {rt("Tell hvor mange av hver verdi som finnes. Tellingene forteller hvor hvert tall skal stå. Ingen sammenligninger, så grensen $\\Omega(n\\lg n)$ gjelder ikke.")}</div>
            <SimCounting />
            <div className="rule"><b>Krav:</b> {rt("verdiene må være heltall i et lite område $0 \\ldots k$. Et lite $k$ gir rask sortering.")}</div>
            <div className="warn"><b>Stabilitet:</b> {rt("løkken over $A$ må gå baklengs. Går den forover, blir sorteringen ustabil.")}</div>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(n + k)$ i alle tilfeller. Når $k = O(n)$, er det $\\Theta(n)$.")}</div>
            <Eks tittel={"Utregning: linje for linje"}>
              <RuntimeDerivation title="Counting-Sort" code={[["1", "new: B[1 : n], C[0 : k]"], ["2", "for i = 0 to k"], ["3", "  C[i] = 0"], ["4", "for j = 1 to n"], ["5", "  C[A[j]] = C[A[j]] + 1"], ["6", "for i = 1 to k"], ["7", "  C[i] = C[i] + C[i − 1]"], ["8", "for j = n downto 1"], ["9", "  B[C[A[j]]] = A[j]"], ["10", "  C[A[j]] = C[A[j]] − 1"]]} cols={["Antall ganger"]} lineColors={{ "3": "blue", "5": "purple", "7": "teal", "9": "orange", "10": "pink" }} rows={[{ line: "3", code: "C[i] = 0", counts: ["$k + 1$"], why: "én gang for hver verdi 0…k" }, { line: "5", code: "C[A[j]] = C[A[j]] + 1", counts: ["$n$"], why: "én gang per tall i A" }, { line: "7", code: "C[i] = C[i] + C[i − 1]", counts: ["$k$"], why: "én gang for hver verdi 1…k" }, { line: "9", code: "B[C[A[j]]] = A[j]", counts: ["$n$"], why: "én gang per tall i A" }, { line: "10", code: "C[A[j]] = C[A[j]] − 1", counts: ["$n$"], why: "én gang per tall i A" }]} sums={["[[blue:$(k + 1)$]] + [[purple:$n$]] + [[teal:$k$]] + [[orange:$n$]] + [[pink:$n$]] = [[green:$3n + 2k + 1$]] = [[green:$\\Theta(n + k)$]]"]} result="$\\Theta(n + k)$. Når $k$ er mye større enn $n$, er det $\\Theta(k)$." />
            </Eks>
            <ExamSection ids={["e25d-3", "e24a-3"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Radikssortering (Radix-Sort)", C: function T4t5() {
        return (
          <div>
            <Maal kode="D4" krav="Må kunne" />
            <div className="rule"><b>Problem:</b> {rt("Sorter $n$ tall med $d$ siffer. Et siffer er ett tall i tallet, og i 457 er 7 enerne.")}</div>
            <div className="rule"><b>Idé:</b> {rt("Sorter ett siffer om gangen, fra minst til mest signifikant. Hver runde må være stabil, så sorteringen etter de nederste sifrene bevares.")}</div>
            <SimRadix />
            <div className="warn"><b>Feil:</b> {rt("å starte med det mest signifikante sifferet, eller å bruke en ustabil subrutine, gir feil svar.")}</div>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(d(n + k))$ med stabil Counting-Sort som subrutine. Med konstant $d$ og $k$ er det $\\Theta(n)$.")}</div>
            <Eks tittel={"Utregning: linje for linje"}>
              <RuntimeDerivation title="Radix-Sort" code={[["1", "for i = 1 to d"], ["2", "  sort A[1 : n] by digit i"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple" }} rows={[{ line: "1", code: "for i = 1 to d", counts: ["$d$"], why: "én runde per siffer" }, { line: "2", code: "sort A[1 : n] by digit i", counts: ["$d \\cdot \\Theta(n + k)$"], why: "hver sortering koster Θ(n + k), som Counting-Sort" }]} sums={["[[blue:$d$]] · [[purple:$\\Theta(n + k)$]] = [[green:$\\Theta(d(n + k))$]]"]} result="$\\Theta(d(n + k))$." />
            </Eks>
            <ExamSection ids={["e26a-7"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Bøttesortering (Bucket-Sort)", C: function T4t6() {
        return (
          <div>
            <Maal kode="D5" krav="Må kunne" />
            <div className="rule"><b>Problem:</b> {rt("Sorter $n$ tall i $[0, 1)$, som er uniformt og uavhengig fordelt.")}</div>
            <div className="rule"><b>Idé:</b> {rt("Del intervallet i $n$ like bøtter. Hver bøtte har få tall, så de er raske å sortere. Les ut bøttene i rekkefølge.")}</div>
            <SimBucket />
            <div className="rule"><b>Stabil:</b> {rt("Bucket-Sort er stabil hvis tallene legges i bøttene i inputrekkefølge, og bøttene sorteres stabilt.")}</div>
            <div className="warn"><b>Verste tilfelle Θ(n²):</b> {rt("alle tallene havner i én bøtte, og Insertion-Sort bruker da $\\Theta(n^2)$.")}</div>
            <div className="rule"><b>Kjøretid:</b> {rt("forventet $\\Theta(n)$ for uniform, uavhengig input.")}</div>
            <Eks tittel={"Utregning: linje for linje"}>
              <RuntimeDerivation title="Bucket-Sort" code={[["1", "new: B[0 : n − 1]"], ["2", "for i = 0 to n − 1"], ["3", "  make B[i] an empty list"], ["4", "for i = 1 to n"], ["5", "  add A[i] to B[⌊n · A[i]⌋]"], ["6", "for i = 0 to n − 1"], ["7", "  sort list B[i]"], ["8", "concatenate B[0] … B[n − 1]"], ["9", "return the resulting list"]]} cols={["Forventet antall"]} lineColors={{ "3": "blue", "5": "purple", "7": "teal", "8": "orange" }} rows={[{ line: "3", code: "lag n tomme bøtter", counts: ["$n$"], why: "én bøtte per tall" }, { line: "5", code: "legg hvert A[i] i riktig bøtte", counts: ["$n$"], why: "én gang per tall" }, { line: "7", code: "sorter hver bøtte", counts: ["$O(n)$ totalt"], why: "forventet kvadrat av bøttestørrelsen er $2-1/n$" }, { line: "8", code: "les ut bøttene", counts: ["$n$"], why: "én gang per tall" }]} sums={["Forventet: [[blue:$n$]] + [[purple:$n$]] + [[teal:$O(n)$]] + [[orange:$n$]] = [[green:$\\Theta(n)$]]"]} result="$\\Theta(n)$ i forventning." />
            </Eks>
            <Eks tittel={"Hvorfor O(n) i forventning"}>
              <div className="rule">{rt("Hvert tall havner i bøtte $i$ med sannsynlighet $1/n$, uavhengig av de andre. La $n_i$ være antall tall i bøtte $i$. Da er $E[n_i] = 1$.")}</div>
              <div className="rule">{rt("Insertion-Sort på bøtte $i$ koster $O(1 + n_i^2)$. Siden $n_i$ er binomisk med varians $1 - \\frac{1}{n}$, er $E[n_i^2] = \\operatorname{Var}(n_i) + E[n_i]^2 = 2 - \\frac{1}{n}$. Summen over $n$ bøtter blir $O(n)$ (eksamen des. 2016, oppg. 8).")}</div>
            </Eks>
            <ExamSection ids={["e24d-2", "e16d-8"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Øving 4", C: function T4t7() {
        return (
          <div>
            <div className="rule">{rt("Løsningene følger lf-04. Utelatt: Python-oppgavene 11, 17 og 19, og oppgave 21–23 (maks-heap og CLRS uten løsning).")}</div>
            <ExamSection title="Øvingsoppgaver til forelesning 4" ids={["o4-2", "o4-3", "o4-4", "o4-5", "o4-6", "o4-7", "o4-8", "o4-9", "o4-10", "o4-12", "o4-13", "o4-14", "o4-15", "o4-16", "o4-18", "o4-20"]} />
          </div>
        );
      }
    },
    {
      id: 8, title: "Eksamensrepetisjon", C: function T4t8() {
        const T = s => <TeX s={s} />;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Algoritmer</h3>
            <div style={{ overflowX: "auto", maxWidth: "100%" }}>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Beste</th><th>Snitt / forventet</th><th>Verste</th><th>Stabil</th></tr></thead>
              <tbody>
                <tr><td><b>Sammenligning (nedre grense)</b></td><td>–</td><td>–</td><td>{T("\\Omega(n\\lg n)")}</td><td>–</td></tr>
                <tr><td><b>Counting-Sort</b></td><td>{T("\\Theta(n+k)")}</td><td>{T("\\Theta(n+k)")}</td><td>{T("\\Theta(n+k)")}</td><td>ja</td></tr>
                <tr><td><b>Radix-Sort</b></td><td>{T("\\Theta(d(n+k))")}</td><td>{T("\\Theta(d(n+k))")}</td><td>{T("\\Theta(d(n+k))")}</td><td>ja*</td></tr>
                <tr><td><b>Bucket-Sort</b></td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n^2)")}</td><td>ja*</td></tr>
                <tr><td><b>Quicksort</b></td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n^2)")}</td><td>nei</td></tr>
                <tr><td><b>Randomized-Select</b></td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n^2)")}</td><td>–</td></tr>
                <tr><td><b>Select</b></td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>{T("O(n)")}</td><td>–</td></tr>
              </tbody>
            </table>
            </div>
            <div className="small muted">* Stabil subrutine kreves. Bucket-Sort må også legge tallene inn i bøttene i inputrekkefølge. Snittet for Bucket-Sort gjelder uniform, uavhengig input. Snittet for Randomized-Select gjelder over pivotvalg med ulike nøkler. Quicksort-raden forutsetter ulike nøkler og tilfeldig rekkefølge.</div>

            <h3>Formler</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
              {T("2^{T_w(n)} \\ge n! \\;\\Rightarrow\\; T_w(n) \\ge \\lg n! = \\Omega(n\\lg n)")}
            </div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_4 = LECTURE4;
