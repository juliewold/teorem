// @ts-nocheck
// Forelesning 5: Rotfestede trestrukturer (ordinært eksamenspensum). Standarden: docs/tdt4120-pedagogisk-standard.md.
// Pensum: Innledningene til del III og V, kap. 6 (Heapsort), kap. 10.3 (rotfestede trær), kap. 12 (binære søketrær).
// Læringsmål E1–E6 (pensumheftet s. 7), med Z1–Z10 som gjelder alle forelesninger.
//
// Oppbygging per tema: ett problem i én setning, så figur eller begrep, så simulering med kall og pseudokode,
// så kjøretid i tabell. Bevis og utregninger står i sammenleggbare bokser.
import { ExamSection, RuntimeDerivation, TeX, rt } from "../shared/felles-komponenter";
import { SimBSTInsert, SimBSTSearch, SimBuildHeap, SimHeapsort, SimHeight, SimMaxHeapify, SimPriorityQueue } from "./lec5-simuleringer";
import { SimInorder, SimTreeSucc } from "./lec5-gjennomgang-sim";
import { TreeConcepts, BinaryCompare, PointerRepresentation, FirstChildNextSibling, BstProperty } from "./lec5-trebegreper";
import { Eks, MSol } from "../forelesning-03/lec3-splitt-og-hersk";

// Problemet temaet løser, i én setning.
function Problem({ children }) {
  return <p style={{ margin: "6px 0 10px", fontSize: 15, lineHeight: 1.5 }}><b>Problem:</b> {rt(children)}</p>;
}

// Et begrep som defineres der det trengs. Kort.
function Begrep({ navn, children }) {
  return <p style={{ margin: "8px 0", lineHeight: 1.5 }}><b>{navn}:</b> {rt(children)}</p>;
}

// Kallet før simuleringen: kall, input, endringer og retur i én kompakt boks.
function Kall({ kall, input, endrer, retur }) {
  const celle = (etikett, innhold) => (
    <div style={{ padding: "6px 10px", minWidth: 0 }}>
      <div style={{ fontSize: 11, fontWeight: 800, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.4 }}>{etikett}</div>
      <div style={{ fontSize: 14, lineHeight: 1.45 }}>{rt(innhold)}</div>
    </div>
  );
  return (
    <div style={{ border: "1px solid var(--line)", borderRadius: 10, margin: "10px 0", background: "var(--surface)", overflow: "hidden" }}>
      <div style={{ padding: "6px 10px", borderBottom: "1px solid var(--line)", fontWeight: 800, fontSize: 15 }}>{rt(kall)}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))" }}>
        {celle("Input", input)}
        {celle("Endrer", endrer)}
        {celle("Returnerer", retur)}
      </div>
    </div>
  );
}

// Tabell for kjøretider og egenskaper. Første kolonne er fet. Cellene kan ha $...$.
function Tabell({ head, rows }) {
  return (
    <div style={{ overflowX: "auto", maxWidth: "100%", margin: "10px 0" }}>
      <table className="tab" style={{ maxWidth: 720 }}>
        <thead><tr>{head.map((h, k) => <th key={k}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}>{j === 0 ? <b>{rt(c)}</b> : rt(c)}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

export const LECTURE5 = {
  no: "5", title: "Rotfestede trestrukturer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Trær", C: function T5t1() {
        return (
          <div>
            <Problem>hvordan beskriver vi data som har en hierarkisk form, og hvordan lagrer vi slike trær i minnet?</Problem>
            <TreeConcepts />

            <h3>Binærtre og komplett binærtre</h3>
            <BinaryCompare />
            <Begrep navn="Høyde i et komplett tre" children="med $n$ noder er høyden $\lfloor \lg n \rfloor$, altså $\Theta(\lg n)$. Heapen i tema 3 bruker dette." />

            <h3>Lagring med pekere (E3)</h3>
            <PointerRepresentation />
            <Begrep navn="Peker" children="adressen til en annen node. NIL betyr at pekeren ikke peker på noe." />

            <h3>Første barn og neste søsken (E3)</h3>
            <FirstChildNextSibling />
            <p style={{ margin: "6px 0", fontSize: 14, lineHeight: 1.5 }}>E3 krever pekere til første barn og neste søsken. Med dem kan en node ha et vilkårlig antall barn, og hver node trenger likevel bare to pekere. Læreboka (CLRS 10.3) kaller dem <i>left-child</i> og <i>right-sibling</i>.</p>
          </div>
        );
      }
    },
    {
      id: 2, title: "Binære søketrær", C: function T5t2() {
        return (
          <div>
            <Problem>finne en nøkkel uten å lese alle nøklene, og holde nøklene i orden slik at vi vet hvor vi skal lete.</Problem>
            <BstProperty />
            <Begrep navn="Binær-søketre-egenskapen" children="for hver node $x$: nøklene i venstre deltre er høyst $x$.key, og nøklene i høyre deltre er minst $x$.key. Gjelder for alle deltrær." />

            <h3>Søk</h3>
            <Tabell
              head={["Sammenligning ved node x", "Gjør"]}
              rows={[
                ["$k = x$.key", "funnet. Returner $x$"],
                ["$k < x$.key", "gå til venstre barn"],
                ["$k > x$.key", "gå til høyre barn"],
                ["$x = $ NIL", "finnes ikke. Returner NIL"]
              ]}
            />
            <Kall
              kall="ITERATIVE-TREE-SEARCH(x, k)"
              input="roten $x$ og nøkkelen $k$. Vi leter etter 4 (finnes) og 6 (finnes ikke)"
              endrer="ingenting"
              retur="en peker til noden med nøkkel $k$, eller NIL"
            />
            <SimBSTSearch />

            <h3>Innsetting</h3>
            <p style={{ margin: "4px 0", fontSize: 14 }}>Følg søkeveien til vi kommer til et NIL, og sett den nye noden der. Den blir et blad.</p>
            <Kall
              kall="TREE-INSERT(T, z)"
              input="treet $T$ og den nye noden $z$. Vi setter inn ⟨5, 3, 8, 1, 4⟩ i den rekkefølgen"
              endrer="$T$. Bare $z$ legges til, ingen andre noder flytter seg"
              retur="ingenting"
            />
            <SimBSTInsert />

            <h3>Inorder-Tree-Walk</h3>
            <p style={{ margin: "4px 0", fontSize: 14 }}>Besøk venstre deltre, deretter noden, og til slutt høyre deltre. Da kommer nøklene ut sortert.</p>
            <Kall
              kall="INORDER-TREE-WALK(x)"
              input="roten $x$. Treet er 4, 2, 1, 3, 6, 5, 7 i figuren"
              endrer="ingenting"
              retur="ingenting. Nøklene skrives ut"
            />
            <SimInorder />

            <h3>Minimum, maksimum og etterfølger</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 10, margin: "6px 0" }}>
              <div style={{ border: "1px solid var(--line)", borderRadius: 10, padding: "8px 10px", background: "var(--surface)", fontSize: 14, lineHeight: 1.45 }}><b>Tree-Minimum</b><br />Gå til venstre så lenge det finnes et venstre barn. Tree-Maximum går til høyre.</div>
              <div style={{ border: "1px solid var(--line)", borderRadius: 10, padding: "8px 10px", background: "var(--surface)", fontSize: 14, lineHeight: 1.45 }}><b>Tree-Successor</b><br />{rt(`Har $x$ et høyre deltre, er svaret minimum der. Ellers går vi opp til vi kommer fra et venstre barn. Tree-Predecessor er speilbildet.`)}</div>
            </div>
            <SimTreeSucc />

            <h3>Sletting (E4, ikke i dybden)</h3>
            <p style={{ margin: "4px 0", fontSize: 14 }}>{rt(`Tree-Delete har tre tilfeller, etter hvor mange barn noden $z$ har. Pensum krever ikke grundig forståelse av Transplant og Tree-Delete, så vi viser bare idéen.`)}</p>
            <Tabell
              head={["Tilfelle", "Gjør", "Kjøretid"]}
              rows={[
                ["Ingen barn", "fjern $z$, og sett NIL inn i forelderen", "$O(h)$"],
                ["Ett barn", "barnet tar plassen til $z$", "$O(h)$"],
                ["To barn", "finn etterfølgeren $y$ (minimum i høyre deltre). $y$ tar plassen til $z$, og får $z$ sine deltrær", "$O(h)$"]
              ]}
            />
            <p style={{ margin: "4px 0", fontSize: 14 }}>{rt(`Transplant$(T, u, v)$ setter deltreet $v$ i stedet for deltreet $u$ under forelderen til $u$. Det er byggesteinen i sletting.`)}</p>

            <h3>Høyde og forventet kjøretid (E5, E6)</h3>
            <p style={{ margin: "4px 0", fontSize: 14 }}>{rt(`Alle operasjonene over er $O(h)$. Høyden avhenger av rekkefølgen nøklene settes inn i. Figuren har de samme fem nøklene, satt inn på to måter.`)}</p>
            <SimHeight />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 10, margin: "6px 0" }}>
              <div style={{ border: "1px solid var(--line)", borderRadius: 10, padding: "8px 10px", background: "var(--surface)", fontSize: 14, lineHeight: 1.45 }}><b>E5, forventet høyde:</b> {rt(`ved innsetting i tilfeldig rekkefølge er forventet høyde $\\Theta(\\lg n)$. Søk tar da forventet $O(\\lg n)$.`)}</div>
              <div style={{ border: "1px solid var(--line)", borderRadius: 10, padding: "8px 10px", background: "var(--surface)", fontSize: 14, lineHeight: 1.45 }}><b>E6, garantert høyde:</b> {rt(`det finnes søketrær med høyde $\\Theta(\\lg n)$ garantert, for eksempel AVL- og rød-svarte trær. Vi kjenner bare resultatet.`)}</div>
            </div>

            <h3>Kjøretider samlet</h3>
            <Tabell
              head={["Operasjon", "Kjøretid", "Merknad"]}
              rows={[
                ["Tree-Search og Iterative-Tree-Search", "$O(h)$", "Forventet $O(\\lg n)$ i et tilfeldig tre (E5)"],
                ["Tree-Minimum og Tree-Maximum", "$O(h)$", "Følger venstre eller høyre barn"],
                ["Tree-Successor og Tree-Predecessor", "$O(h)$", "Kan gå opp til roten"],
                ["Tree-Insert", "$O(h)$", "Legger til et blad"],
                ["Tree-Delete", "$O(h)$", "Se tabellen over"],
                ["Inorder-Tree-Walk", "$\\Theta(n)$", "Besøker hver node én gang"]
              ]}
            />
            <Eks tittel={"Utregning: ITERATIVE-TREE-SEARCH er O(h), linje for linje"}>
              <RuntimeDerivation title="ITERATIVE-TREE-SEARCH(x, k)" code={[["1", "while x ≠ NIL and k ≠ x.key"], ["2", "  if k < x.key"], ["3", "    x = x.left"], ["4", "  else x = x.right"], ["5", "return x"]]} cols={["Antall ganger (verste tilfelle)"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "teal", "5": "orange" }} rows={[{ line: "1", code: "while x ≠ NIL and k ≠ x.key", counts: ["$h + 2$"], why: "én test per nivå i søkeveien, pluss én test som stopper" }, { line: "2", code: "if k < x.key", counts: ["$h + 1$"], why: "én gang per nivå" }, { line: "3", code: "x = x.left", counts: ["høyst $h + 1$"], why: "bare når søket går til venstre" }, { line: "4", code: "else x = x.right", counts: ["høyst $h + 1$"], why: "bare når søket går til høyre. For hvert nivå kjøres én av linjene 3 og 4" }, { line: "5", code: "return x", counts: ["1"], why: "kjøres én gang" }]} sums={["[[blue:$(h + 2)$]] + [[purple:$(h + 1)$]] + [[teal:$(h + 1)$]] (linje 3 og 4 til sammen) + [[orange:$1$]] = [[green:$O(h)$]]"]} result="$O(h)$. Hvert steg går ett nivå ned, og søket kan ikke gå dypere enn høyden." />
            </Eks>
            <Eks tittel={"Bevis: Inorder-Tree-Walk er Θ(n)"}>
              <p style={{ margin: "6px 0", fontSize: 14, lineHeight: 1.5 }}>{rt(`La $T(n)$ være tiden for å kjøre INORDER-TREE-WALK på et tre med $n$ noder. Hvis $n = 0$, er tiden en konstant $c$. Ellers finnes et $k$, slik at venstre deltre har $k$ noder og høyre deltre har $n - k - 1$ noder. Den lokale arbeidstiden er en konstant $d$, så $T(n) = T(k) + T(n - k - 1) + d$.`)}</p>
              <p style={{ margin: "6px 0", fontSize: 14, lineHeight: 1.5 }}>{rt(`Med substitusjon ser vi at $T(n) = (c + d)n + c$ fungerer. Det gir $T(n) = \\Theta(n)$.`)}</p>
            </Eks>
            <ExamSection ids={["e22d-8", "e24d-4", "e25a-4"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Hauger", C: function T5t3() {
        return (
          <div>
            <Problem>finne og fjerne det største elementet raskt, uten å sortere alt og uten å bruke pekere.</Problem>
            <Begrep navn="Maks-heap" children="et komplett binærtre der hver forelder er minst like stor som sine barn. Bare forelder og barn sammenlignes, ikke søsken." />
            <p style={{ margin: "4px 0 10px", fontSize: 14, lineHeight: 1.5 }}>En heap er ikke et søketre. I <b>⟨9, 4, 7⟩</b> er 7 høyre barn av 9, og det er riktig for en heap. I et søketre må høyre barn være større enn roten, så det ville vært feil.</p>

            <h3>Lagring i en tabell</h3>
            <p style={{ margin: "4px 0", fontSize: 14 }}>{rt(`Fordi treet er komplett, kan vi lagre det i en tabell uten pekere. Roten står på plass 1. Forelderen til plass $i$ er $\\lfloor i/2 \\rfloor$, og barna står på $2i$ og $2i + 1$.`)}</p>
            <Tabell
              head={["Funksjon", "Gir", "Kjøretid", "Eksempel: plass 5"]}
              rows={[
                ["PARENT(i)", "$\\lfloor i/2 \\rfloor$", "$\\Theta(1)$", "forelder: plass 2"],
                ["LEFT(i)", "$2i$", "$\\Theta(1)$", "venstre barn: plass 10"],
                ["RIGHT(i)", "$2i + 1$", "$\\Theta(1)$", "høyre barn: plass 11"]
              ]}
            />

            <h3>MAX-HEAPIFY: reparer én forelder</h3>
            <p style={{ margin: "4px 0", fontSize: 14 }}>{rt(`Delene under $i$ er heaper, men $A[i]$ er mindre enn ett av barna. MAX-HEAPIFY bytter $A[i]$ med det største barnet, og fortsetter nedover til elementet er større enn barna eller er et løv.`)}</p>
            <Kall
              kall="MAX-HEAPIFY(A, i)"
              input="tabellen $A$ og plassen $i$. Delene under $i$ må allerede være heaper"
              endrer="$A$. Verdien i plass $i$ flyttes nedover til riktig plass"
              retur="ingenting"
            />
            <SimMaxHeapify />
            <Eks tittel={"Utregning: MAX-HEAPIFY er O(lg n), linje for linje"}>
              <MSol steps={[
                { h: "Antall nivåer", goal: "$h$.", rows: [
                  { lab: "Ett kall kan flytte elementet ett nivå ned. Heapen har høyde $h$", m: "h = \\lfloor \\lg n \\rfloor" }
                ]},
                { h: "Arbeid per nivå", goal: "$T(\\text{ett kall})$.", rows: [
                  { lab: "Sammenlign elementet med to barn, og bytt én gang hvis det trengs", m: "T_{\\text{nivå}} = \\Theta(1)" }
                ]},
                { h: "Sum", goal: "$T(n)$.", rows: [
                  { lab: "Det blir høyst ett kall per nivå, så vi besøker høyst $h + 1$ nivåer", m: "T(n) = O(h + 1) = O(\\lg n)" }
                ], res: "MAX-HEAPIFY er $O(\\lg n)$ i verste tilfelle." }
              ]} />
            </Eks>
            <ExamSection ids={["e23d-1e", "e26a-15"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Build-Max-Heap og prioritetskø", C: function T5t4() {
        return (
          <div>
            <Problem>gjøre en vilkårlig tabell om til en heap, og bruke heapen som prioritetskø.</Problem>
            <h3>BUILD-MAX-HEAP</h3>
            <p style={{ margin: "4px 0", fontSize: 14 }}>Vi kaller MAX-HEAPIFY på hver forelder, fra den siste til roten. Løvene er allerede heaper med ett element.</p>
            <Kall
              kall="BUILD-MAX-HEAP(A, n)"
              input="tabellen $A$ med $n$ tall. Her er ⟨4, 1, 3, 14, 7⟩, med $n = 5$"
              endrer="$A$, som blir en maks-heap. Verdiene flyttes, men ingen nye legges til"
              retur="ingenting"
            />
            <SimBuildHeap />
            <p style={{ margin: "6px 0", fontSize: 14, lineHeight: 1.5 }}><b>Snublestein:</b> {rt(`å sette inn $n$ elementer én for én med MAX-HEAP-INSERT koster $O(n \\lg n)$. BUILD-MAX-HEAP koster $\\Theta(n)$.`)}</p>
            <Eks tittel={"Utregning: BUILD-MAX-HEAP er Θ(n)"}>
              <p style={{ margin: "6px 0", fontSize: 14, lineHeight: 1.5 }}>En node har <b>høyde</b> $h$ hvis den lengste veien ned til et løv har $h$ kanter. Et løv har høyde 0. Vi trenger to fakta: en $n$-noders heap har høyde $\lfloor \lg n \rfloor$, og antall noder av høyde $h$ er høyst $\lceil n / 2^&#123;h+1&#125; \rceil$.</p>
              <p style={{ margin: "6px 0", fontSize: 14 }}>{rt(`MAX-HEAPIFY på en node av høyde $h$ bruker $O(h)$. Summen over alle nodene blir da`)}</p>
              <TeX s={"T(n) = \\sum_{h=0}^{\\lfloor \\lg n \\rfloor} \\left\\lceil \\frac{n}{2^{h+1}} \\right\\rceil O(h) = O\\!\\left(n \\sum_{h=0}^{\\infty} \\frac{h}{2^{h}}\\right) = O(n)"} />
              <p style={{ margin: "6px 0", fontSize: 14, lineHeight: 1.5 }}>{rt(`Her bruker vi at $\\lceil x \\rceil \\le 2x$ når $x \\ge 1/2$, og at $\\sum_{h \\ge 0} h/2^h = 2$. Hver forelder må behandles, så $T(n) = \\Omega(n)$, og derfor er BUILD-MAX-HEAP $\\Theta(n)$.`)}</p>
            </Eks>

            <h3>Prioritetskø</h3>
            <Begrep navn="Prioritetskø" children="en mengde elementer med nøkler, der vi kan sette inn et element, og hente ut det med størst nøkkel. En maks-heap er en prioritetskø." />
            <Kall
              kall="MAX-HEAP-INSERT(A, x) og MAX-HEAP-EXTRACT-MAX(A)"
              input="heapen $A = ⟨9, 4, 7, 2, 1⟩$ med kapasitet 6. Vi setter inn 8, og henter så ut det største"
              endrer="$A$. Insert legger $x$ nederst og lar det stige opp. Extract-Max flytter siste element til roten og reparerer"
              retur="Insert: ingenting. Extract-Max: det største elementet"
            />
            <SimPriorityQueue />
            <Tabell
              head={["Operasjon", "Kjøretid", "Merknad"]}
              rows={[
                ["BUILD-MAX-HEAP", "$\\Theta(n)$", "Ikke det samme som $n$ innsettinger"],
                ["MAX-HEAP-MAXIMUM", "$\\Theta(1)$", "Leser $A[1]$"],
                ["MAX-HEAP-EXTRACT-MAX", "$O(\\lg n)$", "Kjører MAX-HEAPIFY fra roten"],
                ["MAX-HEAP-INCREASE-KEY", "$O(\\lg n)$", "Elementet stiger høyst $\\lfloor \\lg n \\rfloor$ nivåer"],
                ["MAX-HEAP-INSERT", "$O(\\lg n)$", "Legger til nederst og kaller INCREASE-KEY"]
              ]}
            />
            <Begrep navn="Min-heap (E1)" children="speilvendt: forelderen er minst like liten som barna, og minimum står på toppen. Build-Min-Heap bruker samme løkke, og Min-Heap-Extract-Min kjører Min-Heapify fra roten." />
            <ExamSection title="Eksamensoppgaver: heap som prioritetskø" ids={["e22d-11", "e24d-5", "e25d-1"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Heapsort", C: function T5t5() {
        return (
          <div>
            <Problem>sortere en tabell ved hjelp av en maks-heap.</Problem>
            <p style={{ margin: "4px 0", fontSize: 14 }}>Bygg en maks-heap. Flytt det største elementet, som står på toppen, bakerst. Gjenta med det som er igjen.</p>
            <Kall
              kall="HEAPSORT(A, n)"
              input="tabellen $A$ med $n$ tall. Her er ⟨4, 1, 3, 14, 7⟩, med $n = 5$"
              endrer="$A$, som er sortert stigende"
              retur="ingenting"
            />
            <SimHeapsort />
            <Eks tittel={"Korrekthet og kjøretid"}>
              <p style={{ margin: "6px 0", fontSize: 14, lineHeight: 1.5 }}><b>Invariant:</b> før hver runde er $A[1 : i]$ en maks-heap med de $i$ minste elementene, og $A[i + 1 : n]$ er de $n - i$ største, sortert. Når heapen har ett element, er hele tabellen sortert.</p>
              <p style={{ margin: "6px 0", fontSize: 14, lineHeight: 1.5 }}><b>Kjøretid:</b> BUILD-MAX-HEAP er $\Theta(n)$. Hver av de $n - 1$ rundene bruker MAX-HEAPIFY, som er $O(\lg n)$. Det gir $O(n \lg n)$. Verste tilfelle er $\Theta(n \lg n)$, med nedre grense fra sorteringsgrensen (CLRS 6.4-4).</p>
            </Eks>
            <Tabell
              head={["Egenskap", "Heapsort"]}
              rows={[
                ["Verste tilfelle", "$\\Theta(n \\lg n)$"],
                ["Med like nøkler", "$\\Theta(n)$, fordi MAX-HEAPIFY aldri bytter. Endrer ikke verste tilfelle"],
                ["In-place", "ja. Ingen hjelpetabell"],
                ["Stabil", "nei. Bytter kan endre rekkefølgen av like nøkler"]
              ]}
            />
            <ExamSection ids={["e23a-13"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Øving 5", C: function T5t6Oving() {
        return (
          <div>
            <p style={{ margin: "4px 0", fontSize: 14 }}>Prøv først uten å se på svaret. Velg svaret, og les løsningen etterpå.</p>
            <p style={{ margin: "4px 0 10px", fontSize: 13, color: "var(--muted)" }}>Ikke med her: oppgave 4, 5 og 18 (Python), 16 og 20 (sorteringsgrensen, forelesning 4), 17 (dynamisk programmering), 23 (øving 3) og 24–27.</p>
            <ExamSection title="Øvingsoppgaver til forelesning 5" ids={["o5-2", "o5-3", "o5-6", "o5-7", "o5-8", "o5-9", "o5-10", "o5-11", "o5-12", "o5-13", "o5-14", "o5-15", "o5-19", "o5-21", "o5-22", "o4-21"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Eksamensrepetisjon", C: function T5t7() {
        const T = s => <TeX s={s} />;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <h3>Algoritmer</h3>
            <div style={{ overflowX: "auto" }}><table className="tab" style={{ minWidth: 520 }}>
              <thead><tr><th>Algoritme</th><th>Beste</th><th>Gjennomsnittlig</th><th>Verste</th></tr></thead>
              <tbody>
                <tr><td><b>MAX-HEAPIFY</b></td><td>{T("\\Theta(1)")}</td><td>—</td><td>{T("\\Theta(\\lg n)")}</td></tr>
                <tr><td><b>BUILD-MAX-HEAP</b></td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td></tr>
                <tr><td><b>HEAPSORT</b></td><td>{T("\\Theta(n)^*")}</td><td>{T("\\Theta(n\\lg n)")}</td><td>{T("\\Theta(n\\lg n)")}</td></tr>
                <tr><td><b>MAX-HEAP-INSERT og EXTRACT-MAX</b></td><td>{T("\\Theta(1)")}</td><td>—</td><td>{T("\\Theta(\\lg n)")}</td></tr>
                <tr><td><b>TREE-SEARCH (BST)</b></td><td>{T("\\Theta(1)")}</td><td>{T("\\Theta(\\lg n)")}</td><td>{T("\\Theta(n)")}</td></tr>
                <tr><td><b>Inorder-Tree-Walk</b></td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td><td>{T("\\Theta(n)")}</td></tr>
              </tbody>
            </table></div>
            <p className="small">{rt("Snittet for BST-søk forutsetter både uniformt tilfeldig innsetting av ulike nøkler og en uniformt valgt lagret nøkkel. Snittet for Heapsort gjelder uniforme permutasjoner av ulike nøkler. *Beste tilfelle for Heapsort tillater like nøkler. Innsetting i haugen forutsetter ledig kapasitet. Tree-Insert følger også én sti, med $O(h)$ tid i et tre med høyde $h$.")}</p>
            <h3>Formler</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
              {T("\\text{forelder}(i) = \\lfloor i/2 \\rfloor,\\quad \\text{venstre} = 2i,\\quad \\text{høyre} = 2i + 1")}
              {T("h = \\lfloor \\lg n \\rfloor \\text{ (heap)}")}
            </div>
            <h3>Feller</h3>
            <div className="small" style={{ lineHeight: 1.9 }}>
              <div>En heap er ikke et binært søketre. I en heap kan begge barna være mindre enn roten.</div>
              <div>{rt("BUILD-MAX-HEAP er $\\Theta(n)$, ikke $\\Theta(n \\lg n)$.")}</div>
              <div>{rt("Sortert innsetting i et binært søketre gir høyde $n - 1$, så et søk kan ta $\\Theta(n)$.")}</div>
              <div>* For Heapsort gjelder bestegrensen når like nøkler er tillatt. Snittet gjelder uniforme permutasjoner av ulike nøkler.</div>
            </div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_5 = LECTURE5;
