// Migrert fra TDT4120-artifacten (30-lec6.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { SimDpCompare, SimRodCallTree } from "./lec6-dp-simuleringer";
import { SimKnapsackUnbV2, SimKnapsackV2, SimLCSV2, SimRodCutV2 } from "./lec6-kompakte-dp";
import { Eks, MSol } from "../forelesning-03/lec3-splitt-og-hersk";

// ---------- Forelesning 6: Dynamisk programmering (ordinært eksamenspensum) ----------
// Pensum: Innledningen til del IV, kap. 14 (1, 3, 4) og appendiks E (0-1 ryggsekk).
// Læringsmål F1–F9. Kilder: pensumheftet 2026, lysark forelesn06, øving 6 med løsningsforslag (lf-06),
// eksamener 2022 des. – 2026 aug. (2022 aug. og 2014–2021 finnes ikke i tilgjengelige filer).
// LCS-pseudokoden er fra CLRS 14.4 (ikke i pensum), og stavkapping med s er CLRS 14.1.

export const LECTURE6 = {
  no: "6", title: "Dynamisk programmering (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Mer om dekomponering", C: function T6t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Sette opp DP-rekurrensen og fylle tabellen både med memoisering og bottom-up (F2–F4). Rekonstruere løsningen fra lagrede valg (F5). Stavkapping, LCS og binært ryggsekk (F8–F9).")}</div><div><b>Må forstå:</b> {rt("Delinstansgrafen (F1), optimal delstruktur og overlappende delinstanser (F6–F7).")}</div><div><b>Trenger ikke til eksamen:</b> {rt("Mynter og ubegrenset ryggsekk. Disse er ikke pensum, men står som eksempler.")}</div></div>
            <div className="rule"><b>Dynamisk programmering:</b> vi løser hvert delproblem én gang, lagrer svaret i en tabell, og bruker det igjen når vi trenger det.</div>
            <div className="rule"><b>Delinstans:</b> en mindre versjon av samme problem, for eksempel stavkapping på en kortere stav.</div>
            <div className="rule"><b>Delinstansgrafen:</b> {rt("en node for hver delinstans, og en kant fra en delinstans til de mindre delinstansene den bruker. Den viser i hvilken rekkefølge vi må løse dem.")}</div>
            <ul className="plain">
              <li><b>Optimal delstruktur:</b> den beste løsningen for hele problemet består av de beste løsningene for delinstansene.</li>
              <li><b>Overlappende delinstanser:</b> den samme delinstansen dukker opp flere ganger i rekursjonen.</li>
            </ul>
            <div className="rule"><b>Huskeregel:</b> hvis delinstansene overlapper, lagrer vi svaret, slik at vi ikke regner det ut to ganger.</div>
            <div className="warn"><b>Snubletråd:</b> lengste enkle vei ser ut som korteste vei, men har ikke optimal delstruktur. Den beste veien gjennom en node kan bruke noder som den andre delen ikke kan bruke, så delløsningene kan ikke settes sammen. Sjekk alltid om delløsningene kan settes sammen.</div>
            <div className="rule"><b>Eksempel: lengste vei kan ikke settes sammen av lengste delveier.</b> {rt("Lengste enkle vei fra 1 til 4 er $1 \\to 3 \\to 2 \\to 4$ eller $1 \\to 2 \\to 3 \\to 4$, med 3 kanter. Med node 2 i midten får vi:")}</div>
            <svg viewBox="0 0 320 150" width="100%" style={{ maxWidth: 360, display: "block", margin: "8px auto" }}>
              <defs><marker id="arLp" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="var(--fg)" /></marker></defs>
              <g stroke="var(--fg)" strokeWidth="2" fill="none" markerEnd="url(#arLp)">
                <line x1="50" y1="40" x2="130" y2="40" />
                <line x1="50" y1="60" x2="130" y2="120" />
                <path d="M 150 30 Q 160 75 150 112" />
                <path d="M 140 112 Q 150 75 140 30" />
                <line x1="170" y1="40" x2="250" y2="40" />
                <line x1="170" y1="120" x2="250" y2="60" />
              </g>
              <g fontSize="16" fontWeight="800" textAnchor="middle" fill="var(--fg)">
                <circle cx="40" cy="40" r="16" fill="var(--surface)" stroke="var(--blue)" strokeWidth="2" /><text x="40" y="46">1</text>
                <circle cx="140" cy="40" r="16" fill="var(--surface)" stroke="var(--purple)" strokeWidth="2" /><text x="140" y="46">2</text>
                <circle cx="140" cy="120" r="16" fill="var(--surface)" stroke="var(--teal)" strokeWidth="2" /><text x="140" y="126">3</text>
                <circle cx="260" cy="50" r="16" fill="var(--surface)" stroke="var(--green)" strokeWidth="2" /><text x="260" y="56">4</text>
              </g>
            </svg>
            <div className="small">{rt("Lengste vei $1 \\to 2$ er $1 \\to 3 \\to 2$, med 2 kanter. Lengste vei $2 \\to 4$ er $2 \\to 3 \\to 4$, med 2 kanter. Setter vi dem sammen, får vi $1 \\to 3 \\to 2 \\to 3 \\to 4$, der node 3 er med to ganger. Det er ikke en enkel sti, så delløsningene passer ikke sammen.")}</div>
            <h3>Gjenkjenn problemet</h3>
            <ol className="plain">
              <li>Kan vi dele instansen i mindre instanser av samme type?</li>
              <li>Kan vi skrive svaret for hele instansen som en rekurrens i svarene til delinstansene?</li>
              <li>Dukker de samme delinstansene opp flere ganger? Hvis ikke, er splitt og hersk nok.</li>
            </ol>
            <ExamSection ids={["e22d-3"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Dyn. prog.: Hva er det?", C: function T6t2() {
        return (
          <div>
            <div className="rule"><b>Rekursjon:</b> en funksjon som kaller seg selv på en mindre instans, til den når et grunntilfelle.</div>
            <SimRodCallTree />
            <ul className="plain">
              <li><b>Rekursjon:</b> løser delinstansene på nytt hver gang. Det gir mange unødvendige kall.</li>
              <li><b>Memoisering (top-down):</b> som rekursjon, men vi lagrer svaret første gang vi regner det ut, og slår opp senere.</li>
              <li><b>Bottom-up:</b> vi fyller en tabell fra de minste delinstansene til den største. Ingen rekursjon.</li>
            </ul>
            <SimDpCompare />
            <div className="rule"><b>Huskeregel:</b> memoisering løser bare de delinstansene som trengs. Bottom-up løser alle, i fast rekkefølge, og slipper kostnaden ved kall.</div>
            <h3>Slik lager du en DP-løsning</h3>
            <ol className="plain">
              <li><b>Definer delinstansen med få parametre.</b> {rt("For stavkapping er det $n$. For LCS og ryggsekk er det $(i, j)$.")}</li>
              <li><b>Finn beslutningen.</b> {rt("Hva gjør vi med siste element, første bit eller første gjenstand? Hvert valg gir en delinstans.")}</li>
              <li><b>Skriv rekurrensen og grunntilfellet.</b> {rt("Sjekk at hver delinstans er mindre enn instansen, så rekursjonen stopper.")}</li>
              <li><b>Velg rekkefølgen.</b> {rt("Fyll tabellen slik at hver celle bare bruker celler som er ferdige.")}</li>
              <li><b>Regn ut kjøretiden.</b> {rt("Antall celler ganger arbeidet per celle.")}</li>
            </ol>
            <ExamSection ids={["e23a-15", "e23a-16"]} />
            <h3>Eksempel: færrest mynter</h3>
            <p>{rt("Ikke til eksamen: mynter 1, 2 og 5. Vi vil betale beløpet $j$ med færrest mulig mynter. Kall svaret $M[j]$. Vi går gjennom de fem stegene:")}</p>
            <ol className="plain">
              <li>{rt("Delinstansen er et beløp $j$. Vi løser $M[j]$ for hvert $j$ fra 0 og oppover.")}</li>
              <li>{rt("Beslutningen er hvilken mynt $c$ vi legger til sist. Da gjenstår beløpet $j - c$, og det er delinstansen $M[j - c]$.")}</li>
              <li>{rt("Rekurrensen: $M[0] = 0$ og $M[j] = \\min_{c \\le j} \\big(M[j - c] + 1\\big)$. Hver delinstans er mindre enn $j$, så rekursjonen stopper.")}</li>
              <li>{rt("Rekkefølgen: fyll tabellen fra $j = 1$. Da er $M[j - c]$ alltid ferdig når vi trenger den.")}</li>
              <li>{rt("Kjøretid: $n$ beløp ganger $m$ mynter gir $\\Theta(nm)$.")}</li>
            </ol>
            <table className="tab">
              <thead><tr><th>j</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr></thead>
              <tbody>
                <tr><td>M[j]</td><td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>1</td><td>2</td><td>2</td></tr>
              </tbody>
            </table>
            <div className="rule">{rt("Svaret er $M[7] = 2$, med mynten 5 og mynten 2. Vi sjekker: $M[6] + 1 = 3$, $M[5] + 1 = 2$ og $M[2] + 1 = 2$, så minimum er 2.")}</div>
            <div className="rule"><b>Huskeregel:</b> klarer du ikke å skrive rekurrensen med bare delinstansene, er det ikke dynamisk programmering ennå. Start med å finne beslutningen.</div>
            <ExamSection ids={["e23a-19", "e25d-19", "e25a-12", "e26a-18"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Eksempel: Stavkapping", C: function T6t3() {
        return (
          <div>
            <div className="rule">{rt("$p_i$ er prisen for en bit av lengde $i$. $r_n$ er beste pris for en stav av lengde $n$, med $r_0 = 0$.")}</div>
            <div className="rule"><b>Rekurrensen:</b> {rt("$r_n = \\max_{1 \\le i \\le n} \\big(p_i + r_{n-i}\\big)$. Vi prøver alle lengder $i$ for første bit, legger til prisen $p_i$, og legger til beste pris for resten $r_{n-i}$. Ta det største.")}</div>
            <SimRodCutV2 />
            <h3>Hent ut kuttingen</h3>
            <p>{rt("Tabellen $s$ lagrer lengden av første bit for hver $j$. Vi starter med $n$, skriver ut $s[n]$, trekker den fra $n$ og gjentar, til alt er kuttet. For $n = 8$ gir det bitene 2 og 6, med verdi $5 + 17 = 22$.")}</p>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="bottom-up stavkapping" code={[["1", "r[0] = 0"], ["2", "for j = 1 to n"], ["3", "  q = −∞"], ["4", "  for i = 1 to j"], ["5", "    q = max(q, p[i] + r[j − i])"], ["6", "  r[j] = q"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green" }} rows={[{ line: "1", code: "r[0] = 0", counts: ["1"], why: "står før løkkene" }, { line: "2", code: "for j = 1 to n", counts: ["$n$"], why: "én runde per lengde $j$" }, { line: "3", code: "q = −∞", counts: ["$n$"], why: "én gang per $j$" }, { line: "4", code: "for i = 1 to j", counts: ["$\\frac{n(n + 1)}{2}$"], why: "$j$ runder for hver $j$, altså $1 + 2 + \\dots + n$" }, { line: "5", code: "q = max(q, …)", counts: ["$\\frac{n(n + 1)}{2}$"], why: "én gang per runde i den indre løkken" }, { line: "6", code: "r[j] = q", counts: ["$n$"], why: "én gang per $j$" }]} sums={["[[blue:$1$]] + [[purple:$n$]] + [[teal:$n$]] + [[orange:$\\frac{n(n + 1)}{2}$]] + [[pink:$\\frac{n(n + 1)}{2}$]] + [[green:$n$]] = [[teal:$n^2 + 4n + 1 = \\Theta(n^2)$]]"]} result="$\Theta(n^2)$. Det er to nøstede løkker, og den indre løkken går $j$ ganger for hver $j$." />
            <ExamSection ids={["e26a-10"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Eksempel: LCS", C: function T6t4() {
        return (
          <div>
            <div className="rule"><b>Delsekvens:</b> {rt("tegn fra teksten i samme rekkefølge, men ikke nødvendigvis etter hverandre. $ABD$ er en delsekvens av $ABCBDAB$.")}</div>
            <div className="rule"><b>Prefiks:</b> {rt("$X_i$ er de $i$ første tegnene i $X$, og $Y_j$ er de $j$ første tegnene i $Y$.")}</div>
            <div className="rule">{rt("$c[i, j]$ er lengden av den lengste felles delsekvensen til $X_i$ og $Y_j$.")}</div>
            <h3>Rekurrensen</h3>
            <p>{rt("Se på de siste tegnene $x_i$ og $y_j$. Er de like, tar vi dem med, og får ett tegn mer enn for prefiksene før. Er de ulike, kan ikke begge være med, så vi tar det beste av å droppe $x_i$ eller $y_j$.")}</p>
            <ul className="plain">
              <li>{rt("$c[i, j] = 0$ hvis $i = 0$ eller $j = 0$.")}</li>
              <li>{rt("$c[i, j] = c[i-1, j-1] + 1$ hvis $x_i = y_j$.")}</li>
              <li>{rt("$c[i, j] = \\max\\big(c[i-1, j],\\; c[i, j-1]\\big)$ ellers.")}</li>
            </ul>
            <SimLCSV2 />
            <h3>Lite eksempel: X = AB og Y = BA</h3>
            <ul className="plain">
              <li>{rt("$c[1, 1]$: $x_1 = A$ og $y_1 = B$ er ulike. Vi tar det beste av $c[0, 1] = 0$ og $c[1, 0] = 0$, altså $0$.")}</li>
              <li>{rt("$c[1, 2]$: $x_1 = A$ og $y_2 = A$ er like. Da er $c[1, 2] = c[0, 1] + 1 = 1$.")}</li>
              <li>{rt("$c[2, 1]$: $x_2 = B$ og $y_1 = B$ er like. Da er $c[2, 1] = c[1, 0] + 1 = 1$.")}</li>
              <li>{rt("$c[2, 2]$: $x_2 = B$ og $y_2 = A$ er ulike. Vi tar $\\max(c[1, 2], c[2, 1]) = \\max(1, 1) = 1$.")}</li>
            </ul>
            <div className="rule">{rt("Svaret er $c[2, 2] = 1$. Den lengste felles delsekvensen er ett tegn, enten A eller B.")}</div>
            <h3>Hent ut løsningen</h3>
            <p>Pilene i b peker tilbake dit verdien kom fra: ↖ betyr at tegnet er med, mens ↑ og ← betyr at vi droppet ett tegn. Vi starter nederst til høyre og følger pilene.</p>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="LCS-LENGTH" code={[["1", "for i = 1 to m"], ["2", "  for j = 1 to n"], ["3", "    beregn c[i, j] etter rekurrensen"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal" }} rows={[{ line: "1", code: "for i = 1 to m", counts: ["$m$"], why: "én runde per tegn i $X$" }, { line: "2", code: "for j = 1 to n", counts: ["$m \\cdot n$"], why: "den indre løkken kjøres $n$ ganger i hver av de $m$ rundene" }, { line: "3", code: "beregn c[i, j]", counts: ["$m \\cdot n$"], why: "konstant arbeid per celle" }]} sums={["[[blue:$m$]] + [[purple:$mn$]] + [[teal:$mn$]] = [[green:$\\Theta(mn)$]]"]} result="$\Theta(mn)$. Tabellen har $(m + 1)(n + 1)$ celler, og hver celle tar konstant tid. Å hente ut løsningen tar $O(m + n)$ tid." />
            <ExamSection ids={["e25d-5"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Eksempel: Ryggsekk", C: function T6t5() {
        return (
          <div>
            <div className="rule"><b>0-1:</b> hver gjenstand kan tas én gang, eller ikke i det hele tatt.</div>
            <div className="rule">{rt("Gjenstand $i$ har vekt $w_i$ og verdi $v_i$. Kapasiteten er $W$.")}</div>
            <div className="rule">{rt("$K[i, j]$ er den største verdien vi kan få med de $i$ første gjenstandene og kapasitet $j$.")}</div>
            <h3>Rekurrensen</h3>
            <p>{rt("Se på den siste gjenstanden $i$. Får den ikke plass, er svaret det samme som uten den. Får den plass, velger vi det beste av å ta den med (og fylle resten) eller la den ligge.")}</p>
            <ul className="plain">
              <li>{rt("$K[i, j] = K[i-1, j]$ hvis $j < w_i$.")}</li>
              <li>{rt("$K[i, j] = \\max\\big(K[i-1, j],\\; K[i-1, j - w_i] + v_i\\big)$ ellers. Med $K[0, j] = 0$.")}</li>
            </ul>
            <SimKnapsackV2 />
            <h3>Lite eksempel: to gjenstander og W = 4</h3>
            <p>{rt("Gjenstand 1 har vekt $w_1 = 2$ og verdi $v_1 = 3$. Gjenstand 2 har vekt $w_2 = 3$ og verdi $v_2 = 4$. Kapasiteten er $W = 4$. Hver celle $K[i, j]$ svarer til de første $i$ gjenstandene og kapasitet $j$.")}</p>
            <table className="tab">
              <thead><tr><th>i</th><th>j = 0</th><th>j = 1</th><th>j = 2</th><th>j = 3</th><th>j = 4</th></tr></thead>
              <tbody>
                <tr><td>0 (ingen)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
                <tr><td>1</td><td>0</td><td>0</td><td>3</td><td>3</td><td>3</td></tr>
                <tr><td>2</td><td>0</td><td>0</td><td>3</td><td>4</td><td>4</td></tr>
              </tbody>
            </table>
            <ul className="plain">
              <li>{rt("$K[1, 2] = \\max(K[0, 2], K[0, 0] + 3) = \\max(0, 3) = 3$. Gjenstand 1 får plass, fordi $2 \\le 2$.")}</li>
              <li>{rt("$K[2, 3] = \\max(K[1, 3], K[1, 0] + 4) = \\max(3, 4) = 4$. Gjenstand 2 får plass, og det er bedre enn å la den ligge.")}</li>
              <li>{rt("$K[2, 4] = \\max(K[1, 4], K[1, 1] + 4) = \\max(3, 4) = 4$.")}</li>
            </ul>
            <div className="rule">{rt("Svaret er $K[2, 4] = 4$: vi tar gjenstand 2 alene. Gjenstand 1 og 2 sammen har vekt $5$, og det er for mye.")}</div>
            <h3>Hent ut gjenstandene</h3>
            <p>{rt("Gjenstand $i$ er med hvis $K[i, j] \\neq K[i-1, j]$. Da tar vi den, og går videre med kapasiteten $j - w_i$. Ellers går vi rett opp. Vi starter nederst til høyre.")}</p>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="0-1 ryggsekk" code={[["1", "for j = 0 to W: K[0, j] = 0"], ["2", "for i = 1 to n"], ["3", "  for j = 0 to W"], ["4", "    beregn K[i, j]"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange" }} rows={[{ line: "1", code: "for j = 0 to W", counts: ["$W + 1$"], why: "én gang per kapasitet" }, { line: "2", code: "for i = 1 to n", counts: ["$n$"], why: "én runde per gjenstand" }, { line: "3", code: "for j = 0 to W", counts: ["$n(W + 1)$"], why: "$W + 1$ celler i hver av de $n$ radene" }, { line: "4", code: "beregn K[i, j]", counts: ["$n(W + 1)$"], why: "konstant arbeid per celle" }]} sums={["[[blue:$(W + 1)$]] + [[purple:$n$]] + [[teal:$n(W + 1)$]] + [[orange:$n(W + 1)$]] = [[green:$\\Theta(nW)$]]"]} result="$\Theta(nW)$. Det er polynomisk i $n$ og $W$, men $W$ tar bare $\lg W$ bits å skrive ned. Når $W$ er stort, er det ikke polynomisk i input-størrelsen. Derfor kalles det pseudopolynomisk." />
            <div className="warn"><b>Viktig:</b> problemet er NP-hardt (appendiks E). Algoritmen over er bare rask når W er lite.</div>
            <h3>Ubegrenset ryggsekk (Knapsack′)</h3>
            <div className="rule"><b>Ubegrenset:</b> {rt("hver gjenstand kan tas flere ganger. Den eneste endringen er at vi kan bruke rad $i$ også for neste plass: $K[i, j - w_i]$ i stedet for $K[i-1, j - w_i]$.")}</div>
            <div className="rule">{rt("$K[i, j] = \\max\\big(K[i-1, j],\\; K[i, j - w_i] + v_i\\big)$ hvis $j \\ge w_i$. Ellers $K[i, j] = K[i-1, j]$.")}</div>
            <Eks tittel={"Ikke til eksamen: ubegrenset ryggsekk, samme gjenstander, W = 4"}>
            <MSol steps={[
              { h: "Gjenstandene", goal: "$w_1 = 2, v_1 = 3$ og $w_2 = 3, v_2 = 4$.", rows: [
                { lab: "Rad $i = 1$ bruker bare gjenstand 1", m: "K[1, j] = \\max(K[0, j],\\; K[1, j-2] + 3)" }
              ]},
              { h: "Rad 1", goal: "Vi fyller $K[1, j]$ for $j = 2, 3, 4$.", rows: [
                { lab: "$j = 2$: gjenstand 1 får plass", m: "K[1, 2] = \\max(0,\\; K[1, 0] + 3) = \\max(0, 3) = 3" },
                { lab: "$j = 3$: gjenstand 1 får plass, rest 1", m: "K[1, 3] = \\max(0,\\; K[1, 1] + 3) = \\max(0, 3) = 3" },
                { lab: "$j = 4$: gjenstand 1 igjen, fra $K[1, 2]$", m: "K[1, 4] = \\max(0,\\; K[1, 2] + 3) = \\max(0, 6) = 6" }
              ]},
              { h: "Rad 2", goal: "Gjenstand 2 har vekt 3, og kan tas flere ganger.", rows: [
                { lab: "$j = 3$", m: "K[2, 3] = \\max(K[1, 3],\\; K[2, 0] + 4) = \\max(3, 4) = 4" },
                { lab: "$j = 4$", m: "K[2, 4] = \\max(K[1, 4],\\; K[2, 1] + 4) = \\max(6, 4) = 6" }
              ], res: "Svaret er $K[2, 4] = 6$: gjenstand 1 to ganger, med vekt 4 og verdi 6. I 0-1-varianten ble svaret 4." }
            ]} />
            </Eks>
            <SimKnapsackUnbV2 />
            <div className="rule"><b>Kode:</b> {rt("Forskjellen i pseudokoden er én linje: $y = K[i, j - w_i] + v_i$ i stedet for $y = K[i-1, j - w_i] + v_i$.")}</div>
            <ExamSection ids={["e22d-19", "e23d-9"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Eksamensrepetisjon", C: function T6t6() {
        const Kort = ({ c, children }) => <div style={{ border: "2px solid " + c, borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Begrepene</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Delinstans</b><div className="small">{rt("En mindre versjon av samme problem.")}</div></Kort>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>Optimal delstruktur</b><div className="small">{rt("Den beste løsningen består av de beste løsningene for delinstansene.")}</div></Kort>
              <Kort c="#db2777"><b style={{ color: "#db2777" }}>Overlappende delinstanser</b><div className="small">{rt("Samme delinstans dukker opp flere ganger i rekursjonen.")}</div></Kort>
              <Kort c="#0d9488"><b style={{ color: "#0d9488" }}>Memoisering</b><div className="small">{rt("Rekursjon som lagrer svar, og løser bare det som trengs.")}</div></Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>Bottom-up</b><div className="small">{rt("Fyll tabellen fra de minste delinstansene. Ingen rekursjon.")}</div></Kort>
              <Kort c="#16a34a"><b style={{ color: "#16a34a" }}>Delsekvens</b><div className="small">{rt("Tegn i samme rekkefølge, ikke nødvendigvis etter hverandre.")}</div></Kort>
            </div>

            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Problem</th><th><span style={{ color: "#16a34a" }}>Beste</span></th><th><span style={{ color: "#7c3aed" }}>Gjennomsnittlig</span></th><th><span style={{ color: "#dc2626" }}>Verste</span></th></tr></thead>
              <tbody>
                <tr><td><b>Stavkapping</b></td><td>{rt("$\\Theta(n^2)$")}</td><td>{rt("$\\Theta(n^2)$")}</td><td>{rt("$\\Theta(n^2)$")}</td></tr>
                <tr><td><b>Mynter</b></td><td>{rt("$\\Theta(nm)$")}</td><td>{rt("$\\Theta(nm)$")}</td><td>{rt("$\\Theta(nm)$")}</td></tr>
                <tr><td><b>LCS</b></td><td>{rt("$\\Theta(mn)$")}</td><td>{rt("$\\Theta(mn)$")}</td><td>{rt("$\\Theta(mn)$")}</td></tr>
                <tr><td><b>0-1 ryggsekk</b></td><td>{rt("$\\Theta(nW)$")}</td><td>{rt("$\\Theta(nW)$")}</td><td>{rt("$\\Theta(nW)$")}</td></tr>
                <tr><td><b>Ubegrenset ryggsekk</b></td><td>{rt("$\\Theta(nW)$")}</td><td>{rt("$\\Theta(nW)$")}</td><td>{rt("$\\Theta(nW)$")}</td></tr>
              </tbody>
            </table>
            <div className="small muted">Tabellene har fast størrelse, så alle tilfeller tar like lang tid.</div>

            <h3>Formler</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
              {rt("$r_n = \\max_{1 \\le i \\le n}(p_i + r_{n-i})$")}
              {rt("$c[i,j] = c[i-1,j-1] + 1$ hvis $x_i = y_j$")}
              {rt("$K[i,j] = \\max(K[i-1,j],\; K[i-1,j-w_i] + v_i)$")}
              {rt("$M[j] = \\min_{c \\le j}(M[j-c] + 1)$")}
            </div>

            <h3>Fremgangsmåter</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 8 }}>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Dynamisk programmering</b>
                <div className="small">1. Definer delinstansen.</div>
                <div className="small">2. Finn beslutningen.</div>
                <div className="small">3. Skriv rekurrensen og grunntilfellet.</div>
                <div className="small">4. Velg rekkefølgen. Hver celle må bruke ferdige celler.</div>
                <div className="small">5. Regn ut kjøretiden: antall celler ganger arbeid per celle.</div>
              </Kort>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>Hent ut løsningen</b>
                <div className="small">{rt("Stavkapping: start med $n$, og trekk fra $s[n]$ til alt er kuttet.")}</div>
                <div className="small">{rt("LCS: start nederst til høyre, og følg pilene.")}</div>
                <div className="small">{rt("Ryggsekk: $i$ er med hvis $K[i,j] \\neq K[i-1,j]$, og da går vi videre med $j - w_i$.")}</div>
              </Kort>
            </div>

            <h3>Huskeregler og feller</h3>
            <div className="small" style={{ lineHeight: 1.9 }}>
              <div>Lengste enkle vei har ikke optimal delstruktur, så denne DP-oppskriften gjelder ikke for den.</div>
              <div>{rt("0-1 ryggsekk er $\\Theta(nW)$. Det er pseudopolynomisk, ikke polynomisk, og problemet er NP-hardt.")}</div>
              <div>LCS handler om delsekvenser, ikke delstrenger. Tegnene trenger ikke ligge etter hverandre.</div>
              <div>Splitt og hersk har ingen overlappende delinstanser, så memoisering gir ingen gevinst.</div>
              <div>{rt("Klarer du ikke å skrive rekurrensen med bare delinstansene, mangler du beslutningen.")}</div>
            </div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_6 = LECTURE6;

