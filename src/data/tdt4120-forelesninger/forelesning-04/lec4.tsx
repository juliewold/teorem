// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { ExamSection, MstPseudo, RuntimeDerivation, TeX, rt } from "../shared/felles-komponenter";
import { Eks, MSol, Treg } from "../forelesning-03/lec3-splitt-og-hersk";

// ---------- Forelesning 4: Rangering i lineær tid (ordinært eksamenspensum) ----------
// Pensum: kap. 8 (Sorting in linear time) og kap. 9 (Medians and order statistics), læringsmål D1–D7.
// Kilder: pensumheftet 2026, lysark forelesn04_kort, CLRS kap. 8–9, øving 4 med løsningsforslag (lf-04), eksamener 2024–2026.
//
// Oppbygging per tema, samme rekkefølge overalt:
//   1. Læringsmål med krav («Må kunne» eller «Kjenn til»).
//   2. Oversikt: det viktigste i tre punkter. Skumlesing stopper her.
//   3. Figur eller simulering, der algoritmen lærs steg for steg.
//   4. Egenskaper i én tabell: kjøretider og stabilitet.
//   5. Utregning og bevis i sammenleggbare bokser, og eksamen.
// Turkise bokser brukes ikke. Begreper defineres i teksten før de brukes.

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

// Læringsmålet med krav. «Må kunne» betyr at du må forklare det. «Kjenn til» betyr at du må vite at det finnes.
function Maal({ kode, krav }) {
  const must = krav === "Må kunne";
  return (
    <div style={{ margin: "0 0 10px" }}>
      <span style={{ fontWeight: 900, fontSize: 13, padding: "2px 9px", borderRadius: 999, whiteSpace: "nowrap", border: "2px solid " + (must ? "var(--accent)" : "var(--muted)"), color: must ? "var(--accent)" : "var(--muted)" }}>{kode} · {krav}</span>
    </div>
  );
}

// Oversikten: tre punkter med venstrestrek, uten bakgrunnsboks. Den er det første studenten skal lese.
function Oversikt({ children }) {
  return <div style={{ borderLeft: "4px solid var(--accent)", padding: "2px 0 2px 14px", margin: "14px 0", fontSize: 16, lineHeight: 1.55 }}>{children}</div>;
}

// Et begrep som defineres før det brukes.
function Begrep({ navn, children }) {
  return <p style={{ margin: "10px 0" }}><b>{navn}:</b> {rt(children)}</p>;
}

// Kjøretider og egenskaper i én tabell.
function Egenskaper({ head, rows }) {
  return (
    <div style={{ overflowX: "auto", maxWidth: "100%", margin: "12px 0" }}>
      <table className="tab" style={{ maxWidth: 620 }}>
        <thead><tr>{head.map((h, k) => <th key={k}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}>{j === 0 ? <b>{c}</b> : /^(ja\*?|nei|–)$/.test(c) ? c : <TeX s={c} />}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

// Stabil sortering vises én gang, i tema 1. Figuren viser at like verdier beholder rekkefølgen.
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
            <Oversikt>
              <div>{rt("Sammenligningssortering bruker bare ja/nei-sammenligninger mellom to tall.")}</div>
              <div>{rt("I verste tilfelle trengs minst $\\lg n!$ sammenligninger, og $\\lg n! = \\Omega(n\\lg n)$.")}</div>
              <div>{rt("Stabil sortering: like verdier beholder rekkefølgen fra input.")}</div>
            </Oversikt>

            <Begrep navn="Beslutningstre" children="Et tre der hver indre node er én sammenligning, og hvert løv er én mulig rekkefølge. Ja går til venstre, nei til høyre." />
            <LbTre />
            <div className="small muted" style={{ marginTop: 6 }}>{rt("Eksempel ⟨4, 9, 2⟩: ja, nei, nei. Løvet gir rekkefølgen 2, 4, 9.")}</div>

            <p style={{ marginTop: 14 }}><b>Hvorfor:</b> {rt("Det finnes $n!$ mulige rekkefølger, og hvert løv er én av dem. Treet har høyde $h$, så det har høyst $2^h$ løv. Derfor er $2^h \\ge n!$, altså $h \\ge \\lg n!$.")}</p>

            <Eks tittel={"Utregning: lg n! = Ω(n lg n)"}>
              <div>{rt("Minst halvparten av faktorene i $n!$ er minst $n/2$. Derfor er $n! \\ge (n/2)^{n/2}$, og $\\lg n! \\ge \\frac{n}{2}\\lg\\frac{n}{2}$. For $n \\ge 4$ er $\\lg\\frac{n}{2} \\ge \\frac{1}{2}\\lg n$, så $\\lg n! \\ge \\frac{n}{4}\\lg n$.")}</div>
              <table className="tab" style={{ maxWidth: 520 }}>
                <thead><tr><th>n</th><th>n!</th><th>lg n!</th><th>n lg n</th></tr></thead>
                <tbody>
                  {[3, 4, 5, 6].map(n => { const f = [1, 2, 6, 24, 120, 720][n - 1]; return <tr key={n}><td>{n}</td><td>{f}</td><td>{Math.log2(f).toFixed(2)}</td><td>{(n * Math.log2(n)).toFixed(2)}</td></tr>; })}
                </tbody>
              </table>
            </Eks>

            <Begrep navn="Stabil" children="like verdier beholder rekkefølgen de hadde i input." />
            <StabilFig />

            <p className="small muted">{rt("Overføring: en reduksjon fra sortering med overhead $o(n\\lg n)$ gir problemet samme nedre grense.")}</p>

            <Egenskaper head={["Problem", "Verste tilfelle"]} rows={[["Sammenligningssortering", "\\Omega(n\\lg n)"]]} />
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
            <Begrep navn="Pivot" children="elementet vi deler rundt. Alle mindre eller like tall står til venstre, og større tall til høyre." />
            <Oversikt>
              <div>{rt("Vi finner det $i$-te minste tallet uten å sortere alt.")}</div>
              <div>{rt("Del rundt en tilfeldig pivot. Pivot har plassen $q$, og alle mindre eller like tall står til venstre. Svaret er pivot, eller det ligger i ett av sidene. Den andre siden kastes.")}</div>
              <div>{rt("Forventet tid $\\Theta(n)$. Verste tilfelle $\\Theta(n^2)$.")}</div>
            </Oversikt>

            <SimRandSelect />

            <Egenskaper head={["Algoritme", "Beste", "Forventet", "Verste"]} rows={[["Randomized-Select", "\\Theta(n)", "\\Theta(n)", "\\Theta(n^2)"]]} />

            <Eks tittel={"Hvorfor forventet Θ(n)"}>
              <p style={{ margin: "6px 0" }}>{rt("En pivot i midten halverer området. Hver runde koster lineær tid i størrelsen på området, så kostnaden halveres for hver runde:")}</p>
              <Treg rows={[
                { bokser: ["8"], kost: "kostnad $8$", label: "Nivå 1: alle tallene deles" },
                { bokser: ["4"], kost: "kostnad $4$", label: "Nivå 2: området er halvert" },
                { bokser: ["2"], kost: "kostnad $2$", label: "Nivå 3" },
                { bokser: ["1"], kost: "kostnad $1$", label: "Nivå 4: ett tall, ferdig" }
              ]} total={"Sum: $8 + 4 + 2 + 1 = 15 = 2 \\cdot 8 - 1$"} />
              <p style={{ margin: "6px 0" }}>{rt("Pivot er ikke alltid i midten. En pivot som etterlater høyst $\\frac{3}{4}$ av området, har sannsynlighet minst $\\frac{1}{2}$. Det tar derfor i snitt høyst to forsøk før området har krympet, og det samlede forventede arbeidet er $O(n + \\frac{3}{4}n + (\\frac{3}{4})^2 n + \\cdots) = O(n)$.")}</p>
            </Eks>

            <p className="small muted">{rt("Verste tilfelle: pivot er alltid minst eller størst, og området krymper med ett tall per kall.")}</p>
            <ExamSection ids={["e22d-15", "e23d-8"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Select (median av medianer)", C: function T4t3() {
        return (
          <div>
            <Maal kode="D7" krav="Kjenn til" />
            <Oversikt>
              <div>{rt("Select finner det $i$-te minste elementet i $O(n)$ også i verste tilfelle.")}</div>
              <div>{rt("Pivot velges som medianen av gruppemedianene (grupper på fem). Da er pivot en god deling, og området krymper nok.")}</div>
              <div>{rt("Virkemåten trenger du ikke kunne i detalj. Det holder å vite at det finnes, og at det gir $O(n)$.")}</div>
            </Oversikt>

            <SelectFig />

            <Egenskaper head={["Algoritme", "Beste", "Forventet", "Verste"]} rows={[["Select", "O(n)", "O(n)", "O(n)"]]} />

            <Eks tittel={"Hvorfor O(n)"}>
              <div>{rt("Pivoten er større enn minst $\\frac{3n}{10}$ tall, og mindre enn minst $\\frac{3n}{10}$ tall. Neste kall har derfor høyst $\\frac{7n}{10}$ tall. Med gruppestørrelse 5 gir det $T(n) \\le T(\\frac{n}{5}) + T(\\frac{7n}{10}) + O(n)$, og løsningen er $O(n)$.")}</div>
            </Eks>
            <Eks tittel={"Pseudokode for Select"}>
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
            <Oversikt>
              <div>{rt("Counting-Sort sammenligner aldri tall. Den teller hvor mange ganger hver verdi i $0 \\ldots k$ finnes, og plasserer tallene direkte.")}</div>
              <div>{rt("Krav: verdiene er heltall i et lite område $0 \\ldots k$.")}</div>
              <div>{rt("Stabil: løkken over $A$ i siste steg går baklengs.")}</div>
            </Oversikt>

            <SimCounting />

            <Egenskaper head={["Algoritme", "Beste", "Forventet", "Verste", "Stabil"]} rows={[["Counting-Sort", "\\Theta(n+k)", "\\Theta(n+k)", "\\Theta(n+k)", "ja"]]} />
            <p className="small muted">{rt("Når $k = O(n)$, er det $\\Theta(n)$. Når $k$ er mye større enn $n$, dominerer $k$.")}</p>

            <Eks tittel={"Utregning: linje for linje"}>
              <RuntimeDerivation title="Counting-Sort" code={[["1", "new: B[1 : n], C[0 : k]"], ["2", "for i = 0 to k"], ["3", "  C[i] = 0"], ["4", "for j = 1 to n"], ["5", "  C[A[j]] = C[A[j]] + 1"], ["6", "for i = 1 to k"], ["7", "  C[i] = C[i] + C[i − 1]"], ["8", "for j = n downto 1"], ["9", "  B[C[A[j]]] = A[j]"], ["10", "  C[A[j]] = C[A[j]] − 1"]]} cols={["Antall ganger"]} lineColors={{ "3": "blue", "5": "purple", "7": "teal", "9": "orange", "10": "pink" }} rows={[{ line: "3", code: "C[i] = 0", counts: ["$k + 1$"], why: "én gang for hver verdi 0…k" }, { line: "5", code: "C[A[j]] = C[A[j]] + 1", counts: ["$n$"], why: "én gang per tall i A" }, { line: "7", code: "C[i] = C[i] + C[i − 1]", counts: ["$k$"], why: "én gang for hver verdi 1…k" }, { line: "9", code: "B[C[A[j]]] = A[j]", counts: ["$n$"], why: "én gang per tall i A" }, { line: "10", code: "C[A[j]] = C[A[j]] − 1", counts: ["$n$"], why: "én gang per tall i A" }]} sums={["[[blue:$(k + 1)$]] + [[purple:$n$]] + [[teal:$k$]] + [[orange:$n$]] + [[pink:$n$]] = [[green:$3n + 2k + 1$]] = [[green:$\\Theta(n + k)$]]"]} result="$\\Theta(n + k)$." />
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
            <Begrep navn="Siffer" children="ett tall i tallet. I 457 er 7 enerne, 5 tierne og 4 hundrerne." />
            <Oversikt>
              <div>{rt("Sorter ett siffer om gangen, fra minst til mest signifikant.")}</div>
              <div>{rt("Hver runde må være stabil. Da bevares sorteringen etter de nederste sifrene.")}</div>
            </Oversikt>

            <SimRadix />

            <Egenskaper head={["Algoritme", "Beste", "Forventet", "Verste", "Stabil"]} rows={[["Radix-Sort", "\\Theta(d(n+k))", "\\Theta(d(n+k))", "\\Theta(d(n+k))", "ja*"]]} />
            <p className="small muted">{rt("* Subrutinen må være stabil. Med $d$ siffer og Counting-Sort er tiden $\\Theta(d(n+k))$, altså $\\Theta(n)$ når $d$ og $k$ er konstanter. Å starte med det mest signifikante sifferet gir feil svar.")}</p>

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
            <Begrep navn="Uniform" children="alle verdier i $[0, 1)$ er like sannsynlige, og tallene er uavhengige av hverandre." />
            <Oversikt>
              <div>{rt("Fordel tallene i $n$ bøtter etter verdi. Sorter hver bøtte, og les ut bøttene i rekkefølge.")}</div>
              <div>{rt("Med uniform, uavhengig input er forventet tid $\\Theta(n)$. Verste tilfelle er $\\Theta(n^2)$, når alle havner i én bøtte.")}</div>
              <div>{rt("Stabil, hvis tallene legges i bøttene i inputrekkefølge og bøttene sorteres stabilt.")}</div>
            </Oversikt>

            <SimBucket />

            <Egenskaper head={["Algoritme", "Beste", "Forventet", "Verste", "Stabil"]} rows={[["Bucket-Sort", "\\Theta(n)", "\\Theta(n)", "\\Theta(n^2)", "ja*"]]} />
            <p className="small muted">{rt("* Med stabil subrutine i bøttene.")}</p>

            <Eks tittel={"Utregning: linje for linje"}>
              <RuntimeDerivation title="Bucket-Sort" code={[["1", "new: B[0 : n − 1]"], ["2", "for i = 0 to n − 1"], ["3", "  make B[i] an empty list"], ["4", "for i = 1 to n"], ["5", "  add A[i] to B[⌊n · A[i]⌋]"], ["6", "for i = 0 to n − 1"], ["7", "  sort list B[i]"], ["8", "concatenate B[0] … B[n − 1]"], ["9", "return the resulting list"]]} cols={["Forventet antall"]} lineColors={{ "3": "blue", "5": "purple", "7": "teal", "8": "orange" }} rows={[{ line: "3", code: "lag n tomme bøtter", counts: ["$n$"], why: "én bøtte per tall" }, { line: "5", code: "legg hvert A[i] i riktig bøtte", counts: ["$n$"], why: "én gang per tall" }, { line: "7", code: "sorter hver bøtte", counts: ["$O(n)$ totalt"], why: "forventet kvadrat av bøttestørrelsen er $2-1/n$" }, { line: "8", code: "les ut bøttene", counts: ["$n$"], why: "én gang per tall" }]} sums={["Forventet: [[blue:$n$]] + [[purple:$n$]] + [[teal:$O(n)$]] + [[orange:$n$]] = [[green:$\\Theta(n)$]]"]} result="$\\Theta(n)$ i forventning." />
            </Eks>
            <Eks tittel={"Hvorfor O(n) i forventning"}>
              <div>{rt("Hvert tall havner i bøtte $i$ med sannsynlighet $1/n$. La $n_i$ være antall tall i bøtte $i$. Da er $E[n_i] = 1$.")}</div>
              <div>{rt("Insertion-Sort på bøtte $i$ koster $O(1 + n_i^2)$. Siden $n_i$ er binomisk med varians $1 - \\frac{1}{n}$, er $E[n_i^2] = \\operatorname{Var}(n_i) + E[n_i]^2 = 2 - \\frac{1}{n}$. Summen over $n$ bøtter blir $O(n)$ (eksamen des. 2016, oppg. 8).")}</div>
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
            <p>{rt("Løsningene følger lf-04. Utelatt: Python-oppgavene 11, 17 og 19, og oppgave 21–23 (maks-heap og CLRS uten løsning).")}</p>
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
                <tr><td><b>Select</b></td><td>{T("O(n)")}</td><td>{T("O(n)")}</td><td>{T("O(n)")}</td><td>–</td></tr>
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
