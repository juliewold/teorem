// Migrert fra TDT4120-artifacten (28-lec4.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { CL } from "../shared/felles-algoritmefigurer";
import { ExamSection, RuntimeDerivation, TeX, rt } from "../shared/felles-komponenter";
import { Eks, MSol, Treg } from "../forelesning-03/lec3-splitt-og-hersk";
import { SimBucket, SimCounting, SimLowerBound, SimRadix, SimRandSelect } from "./lec4-simuleringer";
import { PseudoBlock } from "../forelesning-02a/lec2a";

// ---------- Forelesning 4: Rangering i lineær tid (ordinært eksamenspensum) ----------
// Pensum: kap. 8 (Sorting in linear time) og kap. 9 (Medians and order statistics), læringsmål D1–D7.
// Kilder: pensumheftet 2026, lysark forelesn04_kort, øving 4 med løsningsforslag (lf-04), eksamener 2024–2026.
// Select (median av medianer) er bare beskrevet: pensum sier at grundig forståelse ikke kreves.

// Et lite regnet eksempel på median av medianer, med alle mellomregninger synlige.
export function SelectFig() {
  // Eksempel med 15 tall: gruppering på 5, median i hver gruppe, median av medianene, og partisjonering rundt pivot.
  const A = [9, 1, 7, 3, 5, 12, 4, 8, 2, 10, 6, 14, 11, 13, 15];
  const groups = [A.slice(0, 5), A.slice(5, 10), A.slice(10, 15)];
  const sortN = g => [...g].sort((a, b) => a - b);
  const meds = groups.map(g => sortN(g)[2]);
  const pivot = sortN(meds)[1];
  const lo = A.filter(v => v < pivot), hi = A.filter(v => v > pivot);
  const sq = (v, k, c, w) => (
    <div key={k} style={{ width: 36, height: 36, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 8, border: `${w || 2}px solid ${c || CL.idle}`, background: "var(--surface)", color: "var(--fg)", fontWeight: 700, fontSize: 15 }}>{v}</div>
  );
  const row = (items, sel) => (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", margin: "6px 0" }}>{items.map((v, k) => sq(v, k, sel ? sel(v, k) : null, sel && sel(v, k) ? 3 : 2))}</div>
  );
  const stage = (num, title, body) => (
    <div style={{ marginTop: 12 }}>
      <div style={{ fontWeight: 800, fontSize: 14 }}><span style={{ color: CL.piv }}>{num}</span> {title}</div>
      {body}
    </div>
  );
  const frame = (children, key) => (
    <div key={key} style={{ border: `2px solid ${CL.grn}`, borderRadius: 12, padding: 8, margin: "6px 0", display: "inline-block", maxWidth: "100%" }}>{children}</div>
  );
  return (
    <section style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 15 }}>Eksempel: median av medianer på 15 tall</b>
      <div className="small muted" style={{ marginTop: 4 }}>A = ⟨9, 1, 7, 3, 5, 12, 4, 8, 2, 10, 6, 14, 11, 13, 15⟩. Grønn ramme = en gruppe på 5 tall. Oransje = median og pivot.</div>
      {stage("1", "Gruppering: del A i grupper på 5", <div>
        {groups.map((g, gi) => frame(row(g), gi))}
      </div>)}
      {stage("2", "Median i hver gruppe: midterste av de sorterte fem", <div>
        {groups.map((g, gi) => frame(row(sortN(g), v => v === meds[gi] ? CL.piv : null), "s" + gi))}
        <div className="small muted">Medianene er {meds.join(", ")}.</div>
      </div>)}
      {stage("3", "Median av medianene gir pivot", <div>
        {row(meds, v => v === pivot ? CL.piv : null)}
        <div className="small">Sortert: {sortN(meds).join(", ")}. Midten er {pivot}, så pivot = {pivot}.</div>
      </div>)}
      {stage("4", `Partisjonering rundt pivot ${pivot}`, <div>
        {row([...lo, pivot, ...hi], v => v === pivot ? CL.piv : null)}
        <div className="small muted">Mindre enn {pivot}: {lo.length} tall, til venstre. Større enn {pivot}: {hi.length} tall, til høyre.</div>
        <div className="small" style={{ marginTop: 4 }}>Pivot er det {lo.length + 1}-te minste. Er i = {lo.length + 1}, er svaret {pivot}. Er i mindre, går vi til venstre. Er i større, går vi til høyre.</div>
      </div>)}
    </section>
  );
}

// Stabil sortering med tre elementer. To elementer har samme nøkkel x = 3, og de står i ulik rekkefølge i de to utgavene.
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
  const a = { t: "(3, 4)", c: "#2563eb", bg: "#dbeafe" };
  const b = { t: "(3, 2)", c: "#ea580c", bg: "#ffedd5" };
  const c = { t: "(1, 5)", c: "#64748b", bg: "var(--surface)" };
  return (
    <section style={{ border: "1px solid var(--line)", borderRadius: 14, background: "var(--surface)", padding: 10, margin: "12px 0" }}>
      <b style={{ fontSize: 15 }}>Eksempel: stabil og ustabil sortering på x</b>
      {row("Input (sortert på x, bare x-verdien skal sorteres)", [a, b, c], "Begge (3, 4) og (3, 2) har x = 3. Blå står først, orange står etter.")}
      {row("Stabil sortering: like x-verdier beholder rekkefølgen", [c, a, b], "Blå står fortsatt før orange, akkurat som i input. Det er stabilt.")}
      {row("Ustabil sortering: like x-verdier kan bytte plass", [c, b, a], "Orange står nå før blå. Det er riktig sortert på x, men ikke stabilt.")}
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
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Kjøretiden til Counting-Sort, Radix-Sort og Bucket-Sort (D3–D5). Bruke Randomized-Select og Select til å finne de k minste elementene (D6–D7).")}</div><div><b>Må forstå:</b> {rt("Hvorfor sammenligningsbasert sortering er Ω(n lg n) (D1). Hva stabil sortering er, og hvorfor Radix-Sort trenger den (D2, D4).")}</div><div><b>Trenger ikke til eksamen:</b> {rt("Grundig forståelse av hvordan Select virker inni.")}</div></div>
            <div className="rule"><b>Ja/nei-spørsmål:</b> en sammenligning, for eksempel «er a ≤ b?». Svaret er ja eller nei.</div>
            <h3>Hvorfor kan vi ikke gjøre bedre?</h3>
            <div className="rule"><b>Kjipingen:</b> {rt("Tenk deg at en kjiping kjenner algoritmen din, og velger input som gir flest sammenligninger. Derfor må vi analysere verste tilfelle.")}</div>
            <ul className="plain">
              <li>Det finnes n! mulige rekkefølger av n tall. Med 3 tall er det 6.</li>
              <li>Ett spørsmål gir 2 svar. To spørsmål gir 4 svar. Tre spørsmål gir 8 svar.</li>
              <li>For å skille 6 rekkefølger trenger vi minst 3 spørsmål, fordi 2² = 4 er for lite og 2³ = 8 er nok.</li>
              <li>For n tall trenger vi minst lg n! spørsmål. Og lg n! er Θ(n lg n).</li>
            </ul>
            <h3>Beslutningstreet</h3>
            <div className="rule">{rt("Et beslutningstre viser alle mulige sekvenser av ja/nei-spørsmål. Hver indre node er én sammenligning, og hver løvnode er én ferdig rekkefølge. Høyden er antall sammenligninger i verste tilfelle. Treet må ha minst $n!$ løvnoder, så høyden er minst $\\lg n!$.")}</div>
            <SimLowerBound />
            <Eks tittel={"Utregning: nedre grense for verste tilfelle, Ω(n lg n)"}>
            <MSol steps={[
              { h: "Antall spørsmål", goal: "$T_w(n)$.", rows: [
                { lab: "Det må være minst n! ulike svar, og hvert ja/nei-spørsmål kan halvere antall mulige svar", m: "2^{T_w(n)} \\ge n!" },
                { lab: "Ta lg på begge sider", m: "T_w(n) \\ge \\lg n!" }
              ]},
              { h: "Stirlings approksimasjon", goal: "$\\lg n!$.", rows: [
                { lab: "Regel: $n! > \\left(\\frac{n}{e}\\right)^{n}$", m: "n! > \\left(\\frac{n}{e}\\right)^{n}" },
                { lab: "Ta lg på begge sider, og bruk $\\lg \\frac{n}{e} = \\lg n - \\lg e$", m: "\\lg n! > n\\lg\\frac{n}{e} = n\\lg n - n\\lg e" },
                { lab: "Leddet $n\\lg e$ er lineært, så det er mindre enn $n\\lg n$ for store $n$", m: "\\lg n! = \\Omega(n\\lg n)" }
              ]},
              { h: "Svar", goal: "$T_w(n)$.", rows: [
                { lab: "Sett sammen", m: "T_w(n) \\ge \\lg n! = \\Omega(n\\lg n)" }
              ], res: "$T_w(n) = \\Omega(n\\lg n)$." }
            ]} />
            </Eks>
            <div className="rule"><b>Viktig:</b> grensen gjelder verste tilfelle for alle sammenligningsbaserte algoritmer. Den gjelder også gjennomsnittlig tilfelle, Ω(n lg n). I beste tilfelle er grensen bare Ω(n), fordi vi må lese hele input.</div>
            <div className="rule"><b>Bryte grensen:</b> bare med ekstra antagelser om input. Vi kan anta at verdiene er heltall i et lite område (Counting-Sort, tema 4), eller at de er uniformt fordelt i [0, 1) (Bucket-Sort, tema 6).</div>
            <h3>Stabilitet</h3>
            <p><b>Stabil</b> betyr at like verdier beholder rekkefølgen de hadde før sorteringen. Det er bare relevant når elementene har mer informasjon enn nøkkelen, for eksempel (x, navn).</p>
            <StabilFig />
            <p className="small muted">Stabilitet er ikke en egenskap ved selve sorteringen av tall, men ved om like nøkler bevarer rekkefølgen. Radix-Sort trenger stabilitet i hvert siffer.</p>
            <ExamSection ids={["e24d-10"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Randomisert seleksjon", C: function T4t2() {
        return (
          <div>
            <div className="rule"><b>Median:</b> det midterste tallet når tallene er sortert. For 5 tall er medianen det tredje. Med partall bruker vi den nedre medianen, altså den til venstre av de to midterste.</div>
            <div className="rule"><b>Antagelse i analysen:</b> {rt("verdiene er distinkte, altså ingen like tall. Da er det tydelig hvilken plass hvert tall har.")}</div>
            <div className="rule"><b>Det i-te minste</b> er tallet som ville stått på plass i i hvis tabellen var sortert. Det 1. minste er det minste tallet, og det n-te minste er det største.</div>
            <div className="rule"><b>Forventet</b> betyr gjennomsnittet over de tilfeldige valgene algoritmen gjør, uansett input. Det er ikke et gjennomsnitt over input, slik som i average-case.</div>
            <h3>Hvordan finner vi det i-te minste?</h3>
            <ol className="plain">
              <li>{rt("Velg en tilfeldig pivot, og partisjoner rundt den, som i Quicksort. Pivot står nå på sin endelige plass $q$.")}</li>
              <li>{rt("Pivot er det $k$-te minste i området, der $k = q - p + 1$. Det er pivots rang.")}</li>
              <li>{rt("Er $i = k$, er pivot svaret. Er $i < k$, ligger svaret til venstre: søk i $A[p \\ldots q - 1]$ etter det $i$-te. Er $i > k$, ligger svaret til høyre: søk i $A[q + 1 \\ldots r]$ etter det $(i - k)$-te, fordi vi allerede har sett $k$ mindre elementer.")}</li>
            </ol>
            <div className="rule"><b>Hvorfor er det raskere enn å sortere?</b> {rt("Vi går bare inn i én side, ikke begge. Hver runde koster $\\Theta(n)$, og området halveres i forventning.")}</div>
            <SimRandSelect />
            <h3>Kjøretid</h3>
            <Eks tittel={"Utregning: forventet kjøretid for Randomized-Select, T(n) = T(n/2) + n"}>
            <MSol steps={[
              { h: "Utrulling: hvert nivå halverer området", goal: "$T(n)$.", rows: [
                { lab: "Første steg: $n$ for å dele, og videre med halvparten", m: "T(n) = n + T\\!\\left(\\frac{n}{2}\\right)" },
                { lab: "Neste steg: $\\frac{n}{2}$ for å dele, og videre med en fjerdedel", m: "T(n) = n + \\frac{n}{2} + T\\!\\left(\\frac{n}{4}\\right)" },
                { lab: "Etter $\\lg n$ steg er området 1, og $T(1) = 1$", m: "T(n) = n + \\frac{n}{2} + \\frac{n}{4} + \\cdots + 1" }
              ]},
              { h: "Summen", goal: "$T(n)$.", rows: [
                { lab: "Halvering gir en geometrisk rekke: $1 + \\frac{1}{2} + \\frac{1}{4} + \\cdots$", m: "T(n) = n\\left(1 + \\frac{1}{2} + \\frac{1}{4} + \\cdots\\right) < 2n" },
                { lab: "Eksakt, med $n = 2^k$: $n + \\frac{n}{2} + \\cdots + 1 = 2n - 1$", m: "T(n) = 2n - 1" }
              ], res: "$T(n) = 2n - 1 = \\Theta(n)$ i forventning." }
            ]} />
            <Treg rows={[
              { bokser: ["8"], kost: "kostnad $8$", label: "Nivå 1: alle 8 tall deles, og pivot er ett av dem" },
              { bokser: ["4"], kost: "kostnad $4$", label: "Nivå 2: området er halvert" },
              { bokser: ["2"], kost: "kostnad $2$", label: "Nivå 3" },
              { bokser: ["1"], kost: "kostnad $1$", label: "Nivå 4: ett tall, ferdig" }
            ]} total={"Sum: $8 + 4 + 2 + 1 = 15 = 2 \\cdot 8 - 1$"} />
            <MSol steps={[
              { h: "Rekurrensen i forventning", goal: "$T(n)$.", rows: [
                { lab: "Hver runde koster $n$, og i forventning går vi videre med omtrent halvparten", m: "T(n) = T\\!\\left(\\frac{n}{2}\\right) + n" }
              ]},
              { h: "Gjett en løsning og prøv med substitusjon", goal: "$T(n)$.", rows: [
                { lab: "Gjetning: $T(n) = 2n - 1$. Anta at den holder for mindre tall, og sett inn $\\frac{n}{2}$", m: "T\\!\\left(\\frac{n}{2}\\right) = 2\\cdot\\frac{n}{2} - 1 = n - 1" },
                { lab: "Sett inn i rekurrensen", m: "T(n) = (n - 1) + n = 2n - 1" }
              ]},
              { h: "Grunntilfellet og svar", goal: "$T(n)$.", rows: [
                { lab: "Grunntilfelle: $T(1) = 1 = 2\\cdot 1 - 1$", m: "T(1) = 2 \\cdot 1 - 1 = 1" }
              ], res: "$T(n) = 2n - 1 = \\Theta(n)$ i forventning." }
            ]} />
            </Eks>
            <p>Hver runde partisjonerer vi hele det området vi ser på, og det koster n. Deretter går vi bare inn i den ene siden. I forventning blir området omtrent halvert, så kostnadene blir n + n/2 + n/4 + … ≤ 2n. Det er Θ(n) i forventning.</p>
            <div className="warn"><b>Verste tilfelle:</b> hvis pivot alltid havner ytterst, blir området bare én mindre hver gang. Da er det n + (n − 1) + … = Θ(n²).</div>
            <ExamSection ids={["e22d-15", "e23d-8"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Select (median av medianer)", C: function T4t3() {
        return (
          <div>
            <ol className="plain">
              <li>Del tabellen i grupper på 5 elementer.</li>
              <li>Finn medianen i hver gruppe, og finn medianen av disse medianene. Den blir pivot.</li>
              <li>Partisjoner rundt denne pivoten. Den gir en fast andel av elementene på hver side.</li>
              <li>Gå inn i den siden som inneholder svaret, som i Randomized-Select.</li>
            </ol>
            <PseudoBlock title="Select(A, p, r, i)" lines={SELECT_LINES} />
            <div className="small muted">{rt("Partition-Around(A, p, r, x) er PARTITION med en gitt pivot x: x flyttes bakerst, og så partisjoneres som vanlig. CLRS utelater pseudokoden, fordi den ligner på PARTITION.")}</div>
            <div className="small muted">{rt("Læreboka bruker den øvre medianen av gruppemedianene her, ikke den nedre. Det er ikke viktig for resultatet, bare for hvilket tall som blir pivot.")}</div>
            <div className="rule"><b>De k største:</b> {rt("det $k$-te største er det $(n - k + 1)$-te minste. Da finner Select det, og de andre tallene ligger på riktig side.")}</div>
            <SelectFig />
            <div className="rule"><b>Hvorfor er pivoten god?</b> Halvparten av gruppemedianene er større enn x, og i hver av dem er minst 3 tall større enn x. Det gir minst 3n/10 tall større enn x. Tilsvarende er minst 3n/10 tall mindre enn x. Hver side har derfor høyst 7n/10 tall.</div>
            <p>Rekurrensen blir T(n) ≤ T(n/5) + T(7n/10) + O(n): T(n/5) for å finne medianen av medianene, T(7n/10) for den siden vi går videre i, og O(n) for å dele opp i grupper og partisjonere. Den gir O(n) i verste tilfelle.</p>
            <div className="rule"><b>Pensum (D7):</b> Select kan også brukes til å finne de k minste elementene i O(n). Finn det k-te minste, og partisjoner rundt det. Alle tall mindre enn det er de k minste.</div>
            <div className="warn"><b>Merk:</b> Pensum krever at du kjenner til Select, og at den finner det i-te minste i O(n), også i verste tilfelle. Du trenger ikke kunne beviset i detalj.</div>
          </div>
        );
      }
    },
    {
      id: 4, title: "Tellesortering (Counting-Sort)", C: function T4t4() {
        return (
          <div>
            <div className="rule"><b>Hvorfor kan den være raskere enn Ω(n lg n)?</b> {rt("Den sammenligner aldri to tall. Den bruker i stedet at verdiene er heltall i et kjent, lite område $0 \\ldots k$. Da kan den telle, i stedet for å sammenligne. Forutsetningen er det som gjør jobben.")}</div>
            <div className="rule"><b>Begreper:</b> A er input. B er output, der vi legger resultatet. C er en hjelpetabell som teller. k er den største verdien i A, så tallene ligger i området 0 til k.</div>
            <div className="rule"><b>Tre steg:</b> 1) Tell hvor mange som finnes av hver verdi. 2) Legg sammen tallene i C, slik at C[i] blir antall tall som er mindre enn eller lik i. Da vet vi hvor hver verdi skal ligge. 3) Gå baklengs gjennom A og plasser hvert tall i B.</div>
            <h3>Tabellene og variablene</h3>
            <table className="tab">
              <thead><tr><th>Navn</th><th>Betyr</th></tr></thead>
              <tbody>
                <tr><td>{rt("$A$")}</td><td>{rt("input: tallene vi skal sortere, med $n$ plasser.")}</td></tr>
                <tr><td>{rt("$k$")}</td><td>{rt("største mulige verdi. Verdiene i A er heltall fra 0 til $k$.")}</td></tr>
                <tr><td>{rt("$C$")}</td><td>{rt("telleren. $C[v]$ er først antall tall lik $v$, og etter steg 2 er $C[v]$ antall tall $\\le v$, altså siste plass for $v$ i $B$.")}</td></tr>
                <tr><td>{rt("$B$")}</td><td>{rt("output: den sorterte tabellen, fylt inn baklengs fra $A$.")}</td></tr>
                <tr><td>{rt("$i$, $j$")}</td><td>{rt("løkkevariabler. $i$ går over verdiene i $C$, og $j$ over posisjonene i $A$.")}</td></tr>
              </tbody>
            </table>
            <SimCounting />
            <h3>Kjøretid</h3>
            <Eks tittel={"Utregning: kjøretid for Counting-Sort, linje for linje"}>
            <RuntimeDerivation title="Counting-Sort" code={[["1", "new: B[1 : n], C[0 : k]"], ["2", "for i = 0 to k"], ["3", "  C[i] = 0"], ["4", "for j = 1 to n"], ["5", "  C[A[j]] = C[A[j]] + 1"], ["6", "for i = 1 to k"], ["7", "  C[i] = C[i] + C[i − 1]"], ["8", "for j = n downto 1"], ["9", "  B[C[A[j]]] = A[j]"], ["10", "  C[A[j]] = C[A[j]] − 1"]]} cols={["Antall ganger"]} lineColors={{ "3": "blue", "5": "purple", "7": "teal", "9": "orange", "10": "pink" }} rows={[{ line: "3", code: "C[i] = 0", counts: ["$k + 1$"], why: "én gang for hver verdi 0…k" }, { line: "5", code: "C[A[j]] = C[A[j]] + 1", counts: ["$n$"], why: "én gang per tall i A" }, { line: "7", code: "C[i] = C[i] + C[i − 1]", counts: ["$k$"], why: "én gang for hver verdi 1…k" }, { line: "9", code: "B[C[A[j]]] = A[j]", counts: ["$n$"], why: "én gang per tall i A" }, { line: "10", code: "C[A[j]] = C[A[j]] − 1", counts: ["$n$"], why: "én gang per tall i A" }]} sums={["[[blue:$(k + 1)$]] + [[purple:$n$]] + [[teal:$k$]] + [[orange:$n$]] + [[pink:$n$]] = [[green:$3n + 2k + 1$]] = [[green:$\\Theta(n + k)$]]"]} result="$\\Theta(n + k)$. Når $k$ er en konstant, er det $\\Theta(n)$. Når $k$ er mye større enn $n$, er det $\\Theta(k)$." />
            </Eks>
            <div className="rule"><b>Stabilitet:</b> vi går baklengs gjennom A i siste steg. Da havner den siste av to like verdier sist i B, og rekkefølgen bevares.</div>
            <ExamSection ids={["e25d-3"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Radikssortering (Radix-Sort)", C: function T4t5() {
        return (
          <div>
            <div className="rule"><b>Hvorfor kan den være raskere?</b> {rt("Den sorterer hvert siffer med en stabil sortering, og bruker ikke sammenligninger mellom hele tallene. Forutsetningen er at tallene kan skrives med $d$ siffer, der hvert siffer har $k$ mulige verdier.")}</div>
            <SimRadix />
            <div className="rule"><b>Siffer:</b> ett av sifrene i tallet, for eksempel enerne, tierne eller hundrene. Radix-Sort sorterer først på enerne, så tierne, og så hundrene. <b>d</b> er antall siffer i tallene, og <b>k</b> er antall mulige verdier for hvert siffer (for desimaltall er k = 10).</div>
            <h3>Hvorfor stabil?</h3>
            <p>Etter at vi har sortert på et siffer, er tallene sortert etter de sifrene vi har sett så langt. Når vi sorterer på neste siffer, må like verdier for det sifferet beholde rekkefølgen. Ellers blir resultatet fra forrige siffer ødelagt.</p>
            <div className="warn"><b>Feil:</b> å starte med det mest signifikante sifferet (“motsatt retning”), og å bruke en ustabil subrutine. Begge gir feil svar. Bruk f.eks. Counting-Sort som subrutine.</div>
            <h3>Kjøretid</h3>
            <Eks tittel={"Utregning: kjøretid for Radix-Sort, linje for linje"}>
            <RuntimeDerivation title="Radix-Sort" code={[["1", "for i = 1 to d"], ["2", "  sort A[1 : n] by digit i"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple" }} rows={[{ line: "1", code: "for i = 1 to d", counts: ["$d$"], why: "én runde per siffer" }, { line: "2", code: "sort A[1 : n] by digit i", counts: ["$d \\cdot \\Theta(n + k)$"], why: "hver sortering koster Θ(n + k), som Counting-Sort" }]} sums={["[[blue:$d$]] · [[purple:$\\Theta(n + k)$]] = [[green:$\\Theta(d(n + k))$]]"]} result="$\\Theta(d(n + k))$. Når $d$ og $k$ er konstanter, er det $\\Theta(n)$. * Stabil sortering er påkrevd." />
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
            <div className="rule"><b>Bøtte:</b> en liste der vi samler tall som ligger i samme del av intervallet. Hver bøtte sorteres til slutt.</div>
            <div className="rule"><b>Uniform fordeling:</b> tallene er like sannsynlige over hele intervallet, så hver bøtte får omtrent like mange tall.</div>
            <div className="rule"><b>Hvilken bøtte?</b> {rt("Et tall $x$ i $[0, 1)$ havner i bøtte nummer $\\lfloor n \\cdot x \\rfloor$. Med $n = 5$ og $x = 0{,}78$ blir $n \\cdot x = 5 \\cdot 0{,}78 = 3{,}9$, og $\\lfloor 3{,}9 \\rfloor = 3$. Altså havner tallet i bøtte nummer 3.")}</div>
            <SimBucket />
            <h3>Kjøretid</h3>
            <Eks tittel={"Utregning: kjøretid for Bucket-Sort, linje for linje"}>
            <RuntimeDerivation title="Bucket-Sort" code={[["1", "new: B[0 : n − 1]"], ["2", "for i = 0 to n − 1"], ["3", "  make B[i] an empty list"], ["4", "for i = 1 to n"], ["5", "  add A[i] to B[⌊n · A[i]⌋]"], ["6", "for i = 0 to n − 1"], ["7", "  sort list B[i]"], ["8", "concatenate B[0] … B[n − 1]"], ["9", "return the resulting list"]]} cols={["Forventet antall"]} lineColors={{ "3": "blue", "5": "purple", "7": "teal", "8": "orange" }} rows={[{ line: "3", code: "lag n tomme bøtter", counts: ["$n$"], why: "én bøtte per tall" }, { line: "5", code: "legg hvert A[i] i riktig bøtte", counts: ["$n$"], why: "én gang per tall" }, { line: "7", code: "sorter hver bøtte", counts: ["$\\Theta(n)$ totalt"], why: "hver bøtte har i forventning $O(1)$ tall, så $n$ bøtter gir $\\Theta(n)$" }, { line: "8", code: "les ut bøttene", counts: ["$n$"], why: "én gang per tall" }]} sums={["Forventet: [[blue:$n$]] + [[purple:$n$]] + [[teal:$\\Theta(n)$]] + [[orange:$n$]] = [[green:$\\Theta(n)$]]", "Verste tilfelle: alle tallene i én bøtte, og Insertion-Sort bruker $\\Theta(n^2)$."]} result="$\\Theta(n)$ i forventning, forutsatt jevn fordeling. Det er antagelsen om jevn fordeling som gir lineær tid." />
            </Eks>
            <div className="rule"><b>Forventet</b> her betyr gjennomsnitt over tilfeldige input (average-case), ikke tilfeldige valg i algoritmen.</div>
            <div className="rule"><b>Stabil:</b> Bucket-Sort er stabil når subrutinen er stabil, som Insertion-Sort.</div>
            <div className="rule"><b>Huskeregel:</b> Bucket-Sort er rask når fordelingen er jevn.</div>
            <ExamSection ids={["e24d-2"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Øving 4", C: function T4t8Oving() {
        return (
          <div>
            <div className="rule"><b>Hva øvingen handler om:</b> {rt("Oppgavene er fra øving 4 og hører til forelesning 4. Du øver på stabilitet, sorteringsgrensen med beslutningstrær, Counting-, Radix- og Bucket-Sort, og Select. Løsningene følger løsningsforslaget lf-04.")}</div>
            <div className="rule"><b>Slik jobber du:</b> {rt("Prøv først uten å se på svaret. Velg svaret, og les løsningen etterpå.")}</div>
            <div className="warn"><b>Utelatt fra denne siden:</b> {rt("Kodeoppgavene 11, 17 og 19 (Python). Oppgave 21–23 handler om maks-heap og CLRS-oppgaver uten løsning. Maks-heap hører til forelesning 5.")}</div>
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
            <h3>Begrepene</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>Beslutningstre</b><div className="small">{rt("Ja/nei-spørsmål som deler mulige rekkefølger. Høyden er minst $\\lg n!$.")}</div></Kort>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Stabil</b><div className="small">Like verdier beholder rekkefølgen fra input.</div></Kort>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>Sammenligning</b><div className="small">{rt("Ja/nei-spørsmål: er $a \\le b$? Sorteringsgrensen gjelder bare for disse.")}</div></Kort>
              <Kort c="#0d9488"><b style={{ color: "#0d9488" }}>Pivot</b><div className="small">Tallet vi deler rundt. Står på sin endelige plass.</div></Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>Bøtte</b><div className="small">{rt("Liste for en del av intervallet $[0, 1)$.")}</div></Kort>
              <Kort c="#db2777"><b style={{ color: "#db2777" }}>Siffer</b><div className="small">{rt("$d$ = antall siffer. $k$ = antall mulige verdier per siffer.")}</div></Kort>
              <Kort c="#16a34a"><b style={{ color: "#16a34a" }}>i-te minste</b><div className="small">Tallet som ville stått på plass nummer $i$ i en sortert tabell.</div></Kort>
            </div>

            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th><span style={{ color: "#16a34a" }}>Beste</span></th><th><span style={{ color: "#7c3aed" }}>Gjennomsnittlig</span></th><th><span style={{ color: "#dc2626" }}>Verste</span></th><th>Stabil</th></tr></thead>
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
            <div className="small muted">* Stabil bare hvis subrutinen er stabil.</div>

            <h3>Formler</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
              {T("2^{T_w(n)} \\ge n! \\;\\Rightarrow\\; T_w(n) \\ge \\lg n! = \\Omega(n\\lg n)")}
              {T("T(n) = T\\!\\left(\\tfrac{n}{2}\\right) + n \\;\\Rightarrow\\; T(n) = 2n - 1")}
              {T("T(n) \\le T\\!\\left(\\tfrac{n}{5}\\right) + T\\!\\left(\\tfrac{7n}{10}\\right) + O(n) \\;\\Rightarrow\\; O(n)")}
            </div>

            <h3>Fremgangsmåter</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 8 }}>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>Counting-Sort</b>
                <div className="small">{rt("1. Tell hver verdi i $C$.")}</div>
                <div className="small">{rt("2. Legg sammen: $C[i]$ = antall tall $\\le i$.")}</div>
                <div className="small">{rt("3. Gå baklengs gjennom $A$ og plasser i $B$.")}</div>
              </Kort>
              <Kort c="#db2777"><b style={{ color: "#db2777" }}>Radix-Sort</b>
                <div className="small">1. Start med minst signifikante siffer.</div>
                <div className="small">{rt("2. Stabil sortering på hvert siffer, $d$ ganger.")}</div>
              </Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>Bucket-Sort</b>
                <div className="small">{rt("1. Legg $x$ i bøtte $\\lfloor n \\cdot x \\rfloor$.")}</div>
                <div className="small">2. Sorter hver bøtte.</div>
                <div className="small">3. Les ut bøttene i rekkefølge.</div>
              </Kort>
              <Kort c="#0d9488"><b style={{ color: "#0d9488" }}>Select</b>
                <div className="small">1. Grupper på 5 og finn medianen i hver.</div>
                <div className="small">2. Medianen av medianene er pivot.</div>
                <div className="small">3. Partisjoner, og gå til siden med svaret.</div>
              </Kort>
            </div>

            <h3>Huskeregler og feller</h3>
            <div className="small" style={{ lineHeight: 1.9 }}>
              <div>{rt("$\\Omega(n\\lg n)$ gjelder sammenligningsbaserte sorteringer, ikke Counting-, Radix- og Bucket-Sort.")}</div>
              <div>{rt("Counting-Sort gir $\\Theta(k)$ når $k \\gg n$.")}</div>
              <div>Radix-Sort: minst signifikante siffer først, og subrutinen må være stabil.</div>
              <div>Quicksort er ikke stabil.</div>
              <div>{rt("Bucket-Sort gir $\\Theta(n)$ i forventning bare når input er uniformt fordelt.")}</div>
              <div>{rt("Randomized-Select har forventet $\\Theta(n)$, men verste tilfelle $\\Theta(n^2)$. Select har $\\Theta(n)$ i verste tilfelle.")}</div>
            </div>
          </div>
        );
      }
    }
  ]
};
export const LECTURE_ENTRY_4 = LECTURE4;

