// Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: Fjernes når modulen er typesatt.
import { CL } from "../shared/felles-algoritmefigurer";
import { ExamSection, RuntimeDerivation, TeX, rt } from "../shared/felles-komponenter";
import { Eks, MSol, Treg } from "../forelesning-03/lec3-splitt-og-hersk";
import { PseudoBlock } from "../forelesning-02a/lec2a";

// ---------- Forelesning 4: Rangering i lineær tid (ordinært eksamenspensum) ----------
// Pensum: kap. 8 (Sorting in linear time) og kap. 9 (Medians and order statistics), læringsmål D1–D7.
// Kilder: pensumheftet 2026, lysark forelesn04_kort, øving 4 med løsningsforslag (lf-04), eksamener 2024–2026.
// Select (median av medianer) er bare beskrevet: pensum sier at grundig forståelse ikke kreves.

import { SimBucket, SimCounting, SimRadix, SimRandSelect } from "./lec4-simuleringer";
import { SelectFig, LbTre } from "./lec4-figurer";
import { CallHeader } from "./lec4-felles";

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
      <b style={{ fontSize: 15 }}>Eksempel: stabil og ustabil sortering på x</b>
      {row("Input: sorter etter x-verdien", [a, b, c], "Begge (3, 4) og (3, 2) har x = 3. Den blå står først, den andre står etter.")}
      {row("Stabil sortering: like x-verdier beholder rekkefølgen", [c, a, b], "Den blå står fortsatt før den andre, akkurat som i input. Det er stabilt.")}
      {row("Ustabil sortering: like x-verdier kan bytte plass", [c, b, a], "Den andre står nå før den blå. Det er riktig sortert på x, men ikke stabilt.")}
    </section>
  );
}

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

export const LECTURE4 = {
  no: "4", title: "Rangering i lineær tid (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Sorteringsgrensen", C: function T4t1() {
        return (
          <div>
            <div className="rule"><b>Problemet:</b> {rt("input er $n$ tall, output er de samme tallene i stigende rekkefølge. En sammenligningssortering finner rekkefølgen bare ved å sammenligne to tall om gangen.")}</div>
            <div className="rule"><b>Hva:</b> {rt("For enhver sammenligningssortering finnes det en input som krever minst $\\lg(n!)$ sammenligninger. Det gir $\\Omega(n\\lg n)$ i verste tilfelle. På en allerede sortert tabell kan Insertion-Sort bruke $\\Theta(n)$.")}</div>
            <div className="rule"><b>Hvorfor:</b> {rt("Med tre tall er det $3! = 3 \\cdot 2 \\cdot 1 = 6$ mulige rekkefølger, og algoritmen må kunne skille dem alle. Hver sammenligning har to utfall, ja eller nei. Med to sammenligninger får vi høyst $2^2 = 4$ utfall, for lite. Med tre får vi $2^3 = 8 \\ge 6$, så i verste tilfelle trengs tre.")}</div>
            <LbTre />
            <div className="small muted">{rt("Eksempel ⟨4, 9, 2⟩: ja, nei, nei. Løvet gir rekkefølgen 2, 4, 9.")}</div>
            <Eks tittel={"Utdyping: fra n! til Ω(n lg n)"}>
              <table className="tab" style={{ maxWidth: 520 }}>
                <thead><tr><th>n</th><th>n!</th><th>lg n!</th><th>n lg n</th></tr></thead>
                <tbody>
                  {[3, 4, 5, 6].map(n => { const f = [1, 2, 6, 24, 120, 720][n - 1]; return <tr key={n}><td>{n}</td><td>{f}</td><td>{Math.log2(f).toFixed(2)}</td><td>{(n * Math.log2(n)).toFixed(2)}</td></tr>; })}
                </tbody>
              </table>
              <div className="rule"><b>{rt("Hvorfor $\\Omega(n\\lg n)$:")}</b> {rt("Minst halvparten av faktorene i $n!$ er minst $n/2$. Derfor er $n! \\ge (n/2)^{n/2}$, altså $\\lg n! \\ge \\frac{n}{2}\\lg\\frac{n}{2}$. For $n \\ge 4$ er $\\lg\\frac{n}{2} = \\lg n - 1 \\ge \\frac{1}{2}\\lg n$, så $\\lg n! \\ge \\frac{n}{4}\\lg n$.")}</div>
            </Eks>
            <div className="rule"><b>Stabil:</b> like verdier beholder rekkefølgen de hadde før sorteringen. (D2)</div>
            <StabilFig />
            <div className="small muted">{rt("Overfør grensen ved å redusere fra sortering. Med overhead $o(n\\lg n)$ ville en løsning i $o(n\\lg n)$ på den reduserte instansen gitt sortering i $o(n\\lg n)$.")}</div>
            <ExamSection ids={["e24d-10"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Randomisert seleksjon", C: function T4t2() {
        return (
          <div>
            <div className="rule"><b>Hva:</b> {rt("Finn det $i$-te minste elementet uten å sortere hele arrayet.")}</div>
            <SimRandSelect />
            <div className="rule"><b>Hvorfor:</b> {rt("Vi går bare inn i én side av pivot, ikke begge, og det gjør algoritmen raskere enn å sortere. Hver runde koster lineær tid i størrelsen på deltabellen. «I forventning» betyr i gjennomsnitt over pivotvalgene, og med ulike nøkler og uniformt pivotvalg blir den samlede kostnaden $\\Theta(n)$.")}</div>
            <Treg rows={[
              { bokser: ["8"], kost: "kostnad $8$", label: "Nivå 1: alle 8 tall deles, og pivot er ett av dem" },
              { bokser: ["4"], kost: "kostnad $4$", label: "Nivå 2: området er halvert" },
              { bokser: ["2"], kost: "kostnad $2$", label: "Nivå 3" },
              { bokser: ["1"], kost: "kostnad $1$", label: "Nivå 4: ett tall, ferdig" }
            ]} total={"Sum: $8 + 4 + 2 + 1 = 15 = 2 \\cdot 8 - 1$"} />
            <Eks tittel={"Intuitiv forenkling: pivot havner i midten, T(n) = T(n/2) + n"}>
            <MSol steps={[
              { h: "Utrulling: hvert nivå halverer området", goal: "$T(n)$.", rows: [
                { lab: "Første steg: $n$ for å dele, og videre med halvparten", m: "T(n) = n + T\\!\\left(\\frac{n}{2}\\right)" },
                { lab: "Neste steg: $\\frac{n}{2}$ for å dele, og videre med en fjerdedel", m: "T(n) = n + \\frac{n}{2} + T\\!\\left(\\frac{n}{4}\\right)" },
                { lab: "Etter $\\lg n$ steg er området 1, og $T(1) = 1$", m: "T(n) = n + \\frac{n}{2} + \\frac{n}{4} + \\cdots + 1" }
              ]},
              { h: "Summen", goal: "$T(n)$.", rows: [
                { lab: "Halvering gir en geometrisk rekke: $1 + \\frac{1}{2} + \\frac{1}{4} + \\cdots$", m: "T(n) = n\\left(1 + \\frac{1}{2} + \\frac{1}{4} + \\cdots\\right) < 2n" },
                { lab: "Eksakt, med $n = 2^k$: $n + \\frac{n}{2} + \\cdots + 1 = 2n - 1$", m: "T(n) = 2n - 1" }
              ], res: "$T(n) = 2n - 1 = \\Theta(n)$ i modellen med halvering hver gang." }
            ]} />
            </Eks>
            <div className="rule"><b>Intuisjon:</b> {rt("hvis pivot havner i midterste halvdel (omtrent halvparten av gangene), blir området høyst $\\frac{3}{4}$ så stort. Området krymper altså raskt nok til at totalen blir lineær.")}</div>
            <Eks tittel={"Riktig forventningsanalyse: pivot kan havne hvor som helst"}>
              <div className="rule">{rt("Anta ulike nøkler. En pivot som etterlater høyst $3/4$ av området, har sannsynlighet minst $1/2$. Det tar i snitt høyst to forsøk før vi får en slik reduksjon, med mindre vi finner svaret før det.")}</div>
              <div className="rule">{rt("Mellom to slike reduksjoner koster hvert forsøk høyst lineær tid i størrelsen ved starten av perioden. Derfor er forventet totalarbeid $O(n+(3/4)n+(3/4)^2n+\\cdots)=O(n)$. Første partisjonering alene tar $\\Theta(n)$.")}</div>
            </Eks>
            <div className="warn"><b>Verste tilfelle:</b> {rt("ved søk etter maksimum og minimum som pivot hver gang krymper området med ett tall per kall. Da er det $\\Theta(n^2)$. Med bare like nøkler kan søk etter minimum ta denne tiden uansett pivotvalg.")}</div>
            <ExamSection ids={["e22d-15", "e23d-8"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Select (median av medianer)", C: function T4t3() {
        return (
          <div>
            <div className="rule"><b>Hva:</b> {rt("Finn det $i$-te minste i $\\mathcal{O}(n)$, også i verste tilfelle. $\\mathcal{O}(n)$ betyr lineær tid: tiden vokser omtrent like mye som antall tall $n$.")}</div>
            <div className="rule"><b>{rt("De $k$ minste:")}</b> {rt("finn det $k$-te minste med Select, og del rundt det med Partition-Around. Med ulike nøkler er pivoten og alt til venstre de $k$ minste. Med like nøkler kan du sammenligne par av nøkkel og opprinnelig indeks. Det gir ulike ranger og bevarer den lineære kjøretiden med konstante sammenligninger.")}</div>
            <CallHeader call="SELECT(A, 1, 15, 8)" rows={["Input A = 15 tall. i = 8 betyr at vi vil ha det 8. minste tallet.", "Gruppe: fem tall. Median: midttallet i en sortert gruppe. Medianen av medianene er pivot.", "Partisjon rundt pivot, og så fortsetter vi på én side, som i Randomized-Select."]} idea="En pivot som er median av medianene deler tallene grovt likt, også i verste tilfelle." returns="8, det 8. minste tallet" />
            <SelectFig />
            <Eks tittel={"Utdyping: pseudokode for Select (ikke nødvendig å kunne)"}>
              <PseudoBlock title="Select(A, p, r, i)" lines={SELECT_LINES} />
              <div className="small muted">{rt("Partition-Around(A, p, r, x) er PARTITION med en gitt pivot x: x flyttes bakerst, og så partisjoneres som vanlig. CLRS utelater pseudokoden, fordi den ligner på PARTITION.")}</div>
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
            <div className="rule"><b>Hva:</b> {rt("Teller hvor mange ganger hver verdi $0 \\ldots k$ finnes, og plasserer tallene direkte. Den sammenligner aldri to tall.")}</div>
            <div className="rule"><b>Hvorfor:</b> {rt("Ingen sammenligninger betyr at grensen $\\Omega(n\\lg n)$ ikke gjelder. Verdiene må være heltall i $0 \\ldots k$. Et lite $k$ gir rask sortering.")}</div>
            <SimCounting />
            <div className="rule"><b>Stabilitet:</b> vi går baklengs gjennom A i siste steg. Da havner den siste av to like verdier sist i B, og rekkefølgen bevares. Går løkken forover i stedet, blir sorteringen ustabil.</div>
            <Eks tittel={"Utregning: kjøretid for Counting-Sort, linje for linje"}>
            <RuntimeDerivation title="Counting-Sort" code={[["1", "new: B[1 : n], C[0 : k]"], ["2", "for i = 0 to k"], ["3", "  C[i] = 0"], ["4", "for j = 1 to n"], ["5", "  C[A[j]] = C[A[j]] + 1"], ["6", "for i = 1 to k"], ["7", "  C[i] = C[i] + C[i − 1]"], ["8", "for j = n downto 1"], ["9", "  B[C[A[j]]] = A[j]"], ["10", "  C[A[j]] = C[A[j]] − 1"]]} cols={["Antall ganger"]} lineColors={{ "3": "blue", "5": "purple", "7": "teal", "9": "orange", "10": "pink" }} rows={[{ line: "3", code: "C[i] = 0", counts: ["$k + 1$"], why: "én gang for hver verdi 0…k" }, { line: "5", code: "C[A[j]] = C[A[j]] + 1", counts: ["$n$"], why: "én gang per tall i A" }, { line: "7", code: "C[i] = C[i] + C[i − 1]", counts: ["$k$"], why: "én gang for hver verdi 1…k" }, { line: "9", code: "B[C[A[j]]] = A[j]", counts: ["$n$"], why: "én gang per tall i A" }, { line: "10", code: "C[A[j]] = C[A[j]] − 1", counts: ["$n$"], why: "én gang per tall i A" }]} sums={["[[blue:$(k + 1)$]] + [[purple:$n$]] + [[teal:$k$]] + [[orange:$n$]] + [[pink:$n$]] = [[green:$3n + 2k + 1$]] = [[green:$\\Theta(n + k)$]]"]} result="$\\Theta(n + k)$. Når $k = O(n)$, er det $\\Theta(n)$. Når $k$ er mye større enn $n$, er det $\\Theta(k)$." />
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
            <div className="rule"><b>Hva:</b> {rt("Sorterer hele tall ett siffer om gangen, fra minst til mest signifikante siffer. Et siffer er ett tall i tallet: i 457 er 7 enerne, 5 tierne og 4 hundrerne.")}</div>
            <div className="rule"><b>Hvorfor:</b> {rt("Hvert siffer sorteres med en stabil sortering, for eksempel Counting-Sort. Med $d$ siffer og Counting-Sort blir kjøretiden $\\Theta(d(n+k))$.")}</div>
            <SimRadix />
            <div className="rule"><b>{rt("Hvorfor den trenger en stabil subrutine:")}</b> {rt("etter runde $i$ er tallene sortert etter de $i$ siste sifrene. I runde $i + 1$ må tall med likt siffer beholde rekkefølgen fra forrige runde. Ellers mister vi sorteringen etter de nederste sifrene.")}</div>
            <Eks tittel={"Utregning: kjøretid for Radix-Sort, linje for linje"}>
            <RuntimeDerivation title="Radix-Sort" code={[["1", "for i = 1 to d"], ["2", "  sort A[1 : n] by digit i"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple" }} rows={[{ line: "1", code: "for i = 1 to d", counts: ["$d$"], why: "én runde per siffer" }, { line: "2", code: "sort A[1 : n] by digit i", counts: ["$d \\cdot \\Theta(n + k)$"], why: "hver sortering koster Θ(n + k), som Counting-Sort" }]} sums={["[[blue:$d$]] · [[purple:$\\Theta(n + k)$]] = [[green:$\\Theta(d(n + k))$]]"]} result="$\\Theta(d(n + k))$. Når $d$ og $k$ er konstanter, er det $\\Theta(n)$. * Stabil sortering er påkrevd." />
            </Eks>
            <div className="warn"><b>Feil:</b> å starte med det mest signifikante sifferet, eller å bruke en ustabil sortering, kan gi feil svar.</div>
            <ExamSection ids={["e26a-7"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Bøttesortering (Bucket-Sort)", C: function T4t6() {
        return (
          <div>
            <div className="rule"><b>Hva:</b> {rt("Sorterer tall i $[0, 1)$, som er alle tall fra og med 0 til, men ikke med, 1. Tallene fordeles i $n$ bøtter, og hver bøtte sorteres for seg.")}</div>
            <div className="rule"><b>Hvorfor:</b> {rt("En bøtte er en liste for ett område av intervallet. Med uavhengige, uniformt fordelte tall er forventet kjøretid $\\Theta(n)$.")}</div>
            <SimBucket />
            <div className="rule"><b>Stabil:</b> Bucket-Sort er stabil hvis vi legger tallene inn i hver bøtte i inputrekkefølge og sorterer bøttene stabilt.</div>
            <div className="rule"><b>Hvorfor den gir riktig rekkefølge:</b> {rt("bøttene har økende verdiområder. Et større tall havner derfor i samme eller en høyere bøtte, så når bøttene leses ut i rekkefølge, er resultatet sortert.")}</div>
            <Eks tittel={"Utregning: kjøretid for Bucket-Sort, linje for linje"}>
            <RuntimeDerivation title="Bucket-Sort" code={[["1", "new: B[0 : n − 1]"], ["2", "for i = 0 to n − 1"], ["3", "  make B[i] an empty list"], ["4", "for i = 1 to n"], ["5", "  add A[i] to B[⌊n · A[i]⌋]"], ["6", "for i = 0 to n − 1"], ["7", "  sort list B[i]"], ["8", "concatenate B[0] … B[n − 1]"], ["9", "return the resulting list"]]} cols={["Forventet antall"]} lineColors={{ "3": "blue", "5": "purple", "7": "teal", "8": "orange" }} rows={[{ line: "3", code: "lag n tomme bøtter", counts: ["$n$"], why: "én bøtte per tall" }, { line: "5", code: "legg hvert A[i] i riktig bøtte", counts: ["$n$"], why: "én gang per tall" }, { line: "7", code: "sorter hver bøtte", counts: ["$O(n)$ totalt"], why: "det forventede kvadratet av bøttestørrelsen er $2-1/n$" }, { line: "8", code: "les ut bøttene", counts: ["$n$"], why: "én gang per tall" }]} sums={["Forventet: [[blue:$n$]] + [[purple:$n$]] + [[teal:$O(n)$]] + [[orange:$n$]] = [[green:$\\Theta(n)$]]", "Verste tilfelle: alle tallene i én bøtte i omvendt rekkefølge, og Insertion-Sort bruker $\\Theta(n^2)$."]} result="$\\Theta(n)$ i forventning, for uavhengige, uniformt fordelte tall." />
            </Eks>
            <Eks tittel={"Riktig forventningsanalyse: hvorfor Θ(n) i forventning"}>
              <div className="rule">{rt("Hvert tall havner i bøtte $i$ med sannsynlighet $1/n$, uavhengig av de andre. La $n_i$ være antall tall i bøtte $i$. Da er $E[n_i] = 1$.")}</div>
              <div className="rule">{rt("Insertion-Sort på bøtte $i$ koster $O(1+n_i^2)$. Antall $n_i$ er binomisk med varians $1 - \\frac{1}{n}$, så $E[n_i^2] = \\operatorname{Var}(n_i) + E[n_i]^2 = 2 - \\frac{1}{n}$.")}</div>
              <div className="rule">{rt("Hvert kall koster $O(1)$ i forventning, så $n$ kall koster $O(n)$ (eksamen des. 2016, oppg. 8). Vi bruker også $\\Theta(n)$ på å fordele tallene og samle bøttene.")}</div>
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
      id: 8, title: "Eksamensrepetisjon", C: function T4t7() {
        const T = s => <TeX s={s} />;
        const Kort = ({ c, children }) => <div style={{ border: "2px solid " + c, borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Algoritmer</h3>
            <div style={{ overflowX: "auto", maxWidth: "100%" }}>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th><span style={{ color: "var(--green)" }}>Beste</span></th><th><span style={{ color: "var(--purple)" }}>Gjennomsnittlig</span></th><th><span style={{ color: "var(--red)" }}>Verste</span></th><th>Stabil</th></tr></thead>
              <tbody>
                <tr><td><b>Sammenligning (nedre grense)</b></td><td>{T("\\Omega(n)")}</td><td>{T("\\Omega(n\\lg n)")}</td><td>{T("\\Omega(n\\lg n)")}</td><td>–</td></tr>
                <tr><td><b>Counting-Sort</b></td><td>{T("\\Theta(n+k)")}</td><td>{T("\\Theta(n+k)")}</td><td>{T("\\Theta(n+k)")}</td><td>ja</td></tr>
                <tr><td><b>Radix-Sort</b></td><td>{T("\\Theta(d(n+k))")}</td><td>{T("\\Theta(d(n+k))")}</td><td>{T("\\Theta(d(n+k))")}</td><td>ja*</td></tr>
                <tr><td><b>Bucket-Sort</b></td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n^2)")}</td><td>ja*</td></tr>
                <tr><td><b>Quicksort</b></td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n^2)")}</td><td>nei</td></tr>
                <tr><td><b>Randomized-Select</b></td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n^2)")}</td><td>–</td></tr>
                <tr><td><b>Select</b></td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>–</td></tr>
              </tbody>
            </table>
            </div>
            <div className="small muted">* Stabil subrutine. Bucket-Sort må også bevare inputrekkefølgen ved fordeling. For Bucket-Sort er snittet over uavhengig, uniform input, og for Randomized-Select er forventningen over pivotvalg med ulike nøkler.</div>

            <h3>Formler</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
              {T("2^{T_w(n)} \\ge n! \\;\\Rightarrow\\; T_w(n) \\ge \\lg n! = \\Omega(n\\lg n)")}
              <span>Ved eksakt halvering {T("T(n) = T\\!\\left(\\tfrac{n}{2}\\right) + n \\;\\Rightarrow\\; T(n) = 2n - 1")}</span>
              <span>Select i verste tilfelle {T("O(n)")}</span>
            </div>

          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_4 = LECTURE4;

