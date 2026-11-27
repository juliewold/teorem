// Migrert fra TDT4120-artifacten (42-lec11.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { SimFloyd, SimFwLink, SimFwNeg, SimFwPath, SimTransClosure } from "./lec11-sim";

// ---------- Forelesning 11: Korteste vei mellom alle par (ordinært eksamenspensum) ----------
// Pensum: CLRS kap. 23, Innledning og 23.2 (Floyd-Warshall, π-matrise og transitiv lukning).
// Læringsmål K1–K3: forgjengerstrukturen og PRINT-ALL-PAIRS-SHORTEST-PATH (K1), Floyd-Warshall (K2), Transitive-Closure (K3).

export const LECTURE11 = {
  no: "11", title: "Korteste vei mellom alle par (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Én node eller alle par", C: function T11t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Floyd-Warshall med tabellene d og π (K2). Transitiv lukning (K3).")}</div><div><b>Må forstå:</b> {rt("Hvordan forgjengerdelen gir en korteste vei for alle par (K1).")}</div></div>
            <div className="rule"><b>Vei og vekt:</b> {rt("en [[teal:sti]] er en rekke kanter etter hverandre. [[amber:Vekten]] er summen av kantvektene. En [[sky:rettet kant]] $(u, v)$ går fra $u$ til $v$, og har vekt [[orange:$w(u, v)$]].")}</div>
            <div className="rule"><b>Hva spør vi om?</b> {rt("i forelesning 10 fant vi korteste vei fra [[teal:én node]] $s$ til alle andre. Nå vil vi ha korteste vei fra [[blue:hver node $i$]] til [[orange:hver node $j$]]. Svaret er en tabell $D$ med $n^2$ tall, der [[amber:$d_{ij}$]] er avstanden fra $i$ til $j$.")}</div>
            <table className="tab">
              <thead><tr><th>Metode</th><th>Kjøretid</th><th>Når den passer</th></tr></thead>
              <tbody>
                <tr><td>Dijkstra fra hver node (vekter ≥ 0, binær haug)</td><td>{rt("$O(V \\cdot E \\lg V)$")}</td><td>få kanter, ikke-negative vekter</td></tr>
                <tr><td>Bellman-Ford fra hver node</td><td>{rt("$O(V^2 E)$")}</td><td>negative vekter, men ofte for tregt</td></tr>
                <tr><td><b>Floyd-Warshall</b></td><td><b>{rt("$\\Theta(V^3)$")}</b></td><td>tette grafer, og negative vekter uten negative sykler</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Huskeregel:</b> {rt("Dijkstra fra hver node er best når $E$ er lite. Når $E$ er nær $V^2$, er Floyd-Warshall like bra eller bedre, og enklere å skrive.")}</div>
            <h3>Graf, vektmatrise og avstandsmatrise</h3>
            <p>{rt("Grafen, vektmatrisen $W$ og avstandsmatrisen $D$ er tre måter å skrive det samme på. Klikk gjennom stegene for å se hvordan en kant havner i $W$, og hvordan en celle i $D$ tilsvarer en vei i grafen.")}</p>
            <SimFwLink />
          </div>
        );
      }
    },
    {
      id: 2, title: "Hva betyr i, j og k?", C: function T11t2() {
        return (
          <div>
            <div className="rule"><b>Indeksene:</b> {rt("[[blue:$i$]] er startnoden, og er [[blue:radnummeret]] i matrisen. [[orange:$j$]] er sluttnoden, og er [[orange:kolonnenummeret]]. [[fuchsia:$k$]] er den [[fuchsia:tillatte mellomnoden]]: vi får bruke noder $1$ til $k$ på veien.")}</div>
            <div className="rule"><b>Mellomnode:</b> {rt("en node på veien, altså ikke start eller mål selv. I veien $1 \\to 3 \\to 4$ er $3$ en mellomnode.")}</div>
            <div className="rule"><b>Definisjonen:</b> {rt("[[amber:$d^{(k)}_{ij}$]] er lengden av korteste vei fra [[blue:$i$]] til [[orange:$j$]] der bare nodene $1$ til [[fuchsia:$k$]] kan være mellomnoder. Med $k = n$ kan alle nodene være med, og vi har løst problemet.")}</div>
            <div className="rule"><b>Trekantulikheten:</b> {rt("hvis det finnes en snarvei via [[fuchsia:$k$]], er $\\delta(i, j) \\le \\delta(i, k) + \\delta(k, j)$. Hvis ulikheten ikke holder, har vi ikke funnet korteste vei fra [[blue:$i$]] til [[orange:$j$]] ennå. Relaks gjør det samme for én node: den tar snarveien.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("[[fuchsia:$k$]] er ikke start eller mål av veien [[blue:$i$]] → [[fuchsia:$k$]] → [[orange:$j$]]. Den er bare en node vi får gå gjennom.")}</div>
          </div>
        );
      }
    },
    {
      id: 3, title: "Floyd-Warshall", C: function T11t3() {
        return (
          <div>
            <div className="rule"><b>Startverdi:</b> {rt("$D^{(0)} = W$. Diagonalen er $0$, en kant gir sin vekt, og [[amber:$\\infty$]] betyr at det ikke finnes kant.")}</div>
            <div className="rule"><b>Rekurrensen:</b> {rt("$d^{(k)}_{ij} = \\min\\big(d^{(k-1)}_{ij},\\; d^{(k-1)}_{ik} + d^{(k-1)}_{kj}\\big)$. Enten bruker vi ikke [[fuchsia:$k$]], eller vi går [[blue:$i$]] → [[fuchsia:$k$]] → [[orange:$j$]]. Vi velger den korteste.")}</div>
            <p>{rt("I simuleringen vises hver celle. [[amber:Gul]] er cella vi regner ut, [[blue:blå]] er $d_{ik}$, og [[orange:oransje]] er $d_{kj}$. Ny, kortere verdi vises grønn.")}</p>
            <SimFloyd />
            <div className="rule"><b>Hvorfor virker det?</b> {rt("en korteste vei som bruker mellomnoder $1$ til $k$, bruker enten $k$ eller ikke. Hvis den bruker $k$, består den av en korteste vei fra [[blue:$i$]] til [[fuchsia:$k$]] og en fra [[fuchsia:$k$]] til [[orange:$j$]], og de bruker bare nodene $1$ til $k - 1$ som mellomnoder.")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("les alltid fra $D^{(k-1)}$ og skriv til $D^{(k)}$. Hvis vi bruker en halvferdig matrise, kan vi kombinere veier som ikke er lovlige ennå.")}</div>
            <ExamSection ids={["e24d-18"]} />
            <div className="rule"><b>Huskeregel:</b> {rt("tre nøstede løkker over $1$ til $n$ gir $\\Theta(n^3)$. Kjøretiden avhenger ikke av antall kanter.")}</div>
          </div>
        );
      }
    },
    {
      id: 4, title: "Forgjengermatrise og utskrift", C: function T11t4() {
        return (
          <div>
            <div className="rule"><b>Forgjengermatrisen</b> {rt("[[sky:$\\pi$]]: [[sky:$\\pi_{ij}$]] er forgjengeren til [[orange:$j$]] på korteste vei fra [[blue:$i$]]. Det vil si noden rett før $j$. $\\pi_{ij} = $ NIL betyr at $i = j$, eller at det ikke finnes vei.")}</div>
            <div className="rule"><b>Start:</b> {rt("$\\pi^{(0)}_{ij} = i$ hvis $i \\ne j$ og det finnes kant $(i, j)$. Ellers er $\\pi^{(0)}_{ij} = $ NIL.")}</div>
            <div className="rule"><b>Oppdatering:</b> {rt("hvis veien via [[fuchsia:$k$]] er kortere, setter vi [[sky:$\\pi^{(k)}_{ij} = \\pi^{(k-1)}_{kj}$]]. Det er forgjengeren til [[orange:$j$]] på veien fra [[fuchsia:$k$]]. Ellers beholder vi [[sky:$\\pi^{(k-1)}_{ij}$]].")}</div>
            <div className="warn"><b>Snubletråd:</b> {rt("bruk [[sky:$\\pi^{(k-1)}_{kj}$]], ikke [[sky:$\\pi^{(k-1)}_{ik}$]]. Vi vil vite hva som kommer rett før $j$, og det er forgjengeren fra $k$.")}</div>
            <SimFwPath />
            <div className="rule"><b>Utskrift:</b> {rt("PRINT-ALL-PAIRS-SHORTEST-PATH$(\\Pi, i, j)$ følger [[sky:$\\pi$]] bakover fra $j$ til $i$, og skriver stien i riktig rekkefølge. Stien har høyst $n$ noder, så det tar $O(n)$ per par.")}</div>
          </div>
        );
      }
    },
    {
      id: 5, title: "Transitiv lukning", C: function T11t5() {
        return (
          <div>
            <div className="rule"><b>Transitiv lukning:</b> {rt("[[amber:$t_{ij}$]] er $1$ hvis det finnes en vei fra [[blue:$i$]] til [[orange:$j$]], og $0$ ellers. Her betyr $1$ sann og $0$ usann. Diagonalen er $1$, fordi $i$ alltid kan nå seg selv.")}</div>
            <div className="rule"><b>Samme struktur:</b> {rt("bytt [[teal:min]] med $\\lor$ (eller: minst én er sann), og $+$ med $\\land$ (og: begge er sanne). Da blir $d^{(k)}_{ij}$ til $t^{(k)}_{ij}$.")}</div>
            <div className="rule"><b>Rekurrensen:</b> {rt("$t^{(k)}_{ij} = t^{(k-1)}_{ij} \\lor \\big(t^{(k-1)}_{ik} \\land t^{(k-1)}_{kj}\\big)$. Det finnes vei via $k$ hvis det finnes vei fra $i$ til $k$ og fra $k$ til $j$.")}</div>
            <SimTransClosure />
            <div className="rule"><b>Én tabell er nok:</b> {rt("vi kan oppdatere én matrise $T$ på plass. Delveier kan allerede bruke andre noder, men en vei med sykler finnes også uten sykler. Det gir ikke feil svar.")}</div>
            <div className="rule"><b>Kjøretid:</b> {rt("$\\Theta(n^3)$, akkurat som Floyd-Warshall. Svaret gir bare om veien finnes, ikke hvor lang den er.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("transitiv lukning er Floyd-Warshall der vi bare bryr oss om [[green:om]] det finnes en vei, og ikke hvor lang den er.")}</div>
            <ExamSection ids={["e24a-15"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Kjøretid, plass og begrensninger", C: function T11t6() {
        return (
          <div>
            <RuntimeDerivation title="FLOYD-WARSHALL" code={[["1", "n = W.rows"], ["2", "D(0) = W"], ["3", "for k = 1 to n"], ["4", "  let D(k) be a new n × n matrix"], ["5", "  for i = 1 to n"], ["6", "    for j = 1 to n"], ["7", "      d(k)ij = min(d(k−1)ij, d(k−1)ik + d(k−1)kj)"], ["8", "return D(n)"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green", "7": "amber", "8": "sky" }} rows={[{ line: "1", code: "n = W.rows", counts: ["$\\Theta(1)$"], why: "én gang" }, { line: "2", code: "D(0) = W", counts: ["$\\Theta(n^2)$"], why: "kopierer $n^2$ celler én gang" }, { line: "3", code: "for k = 1 to n", counts: ["$\\Theta(n)$"], why: "$n$ runder" }, { line: "4", code: "let D(k) be a new matrix", counts: ["$\\Theta(n^3)$"], why: "$n^2$ nye celler i hver av de $n$ rundene" }, { line: "5", code: "for i = 1 to n", counts: ["$\\Theta(n^2)$"], why: "$n$ rader i hver av de $n$ rundene" }, { line: "6", code: "for j = 1 to n", counts: ["$\\Theta(n^3)$"], why: "$n$ kolonner for hver av de $n^2$ radene" }, { line: "7", code: "d(k)ij = min(…)", counts: ["$\\Theta(n^3)$"], why: "konstant arbeid for hver av de $n^3$ cellene" }, { line: "8", code: "return D(n)", counts: ["$\\Theta(1)$"], why: "én gang" }]} sums={["[[blue:$\\Theta(1)$]] + [[purple:$\\Theta(n^2)$]] + [[teal:$\\Theta(n)$]] + [[orange:$\\Theta(n^3)$]] + [[pink:$\\Theta(n^2)$]] + [[green:$\\Theta(n^3)$]] + [[amber:$\\Theta(n^3)$]] + [[sky:$\\Theta(1)$]] = $\\Theta(n^3)$"]} result="$\\Theta(n^3)$. Tre nøstede løkker, der hver går over $n$ verdier." />
            <div className="rule"><b>Plass:</b> {rt("i CLRS-versjonen lager vi en ny matrise for hver $k$, så plassen er $\\Theta(n^3)$. Vi kan nøye oss med to matriser, $D^{(k)}$ og $D^{(k-1)}$, og gjenbruke dem. Da er plassen $\\Theta(n^2)$.")}</div>
            <h3>Negative vekter og negative sykler</h3>
            <p>{rt("Floyd-Warshall tåler negative kanter, så lenge det ikke finnes en negativ sykel. Diagonalen starter på $0$, og $d_{ii}$ kan aldri bli positiv. Men hvis $d_{ii} < 0$ etter algoritmen, finnes det en negativ sykel gjennom $i$.")}</p>
            <SimFwNeg />
            <div className="warn"><b>Når gir Floyd-Warshall feil svar?</b> {rt("hvis grafen har en negativ sykel. Da blir tallene stadig mindre, og de er ikke lenger korteste avstander. Uten negative sykler er svarene riktige.")}</div>
            <ExamSection ids={["e23d-12"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Eksamensrepetisjon", C: function T11t7() {
        return (
          <div>
            <h3>Begreper</h3>
            <table className="tab">
              <thead><tr><th>Begrep</th><th>Enkel forklaring</th></tr></thead>
              <tbody>
                <tr><td><b>{rt("[[blue:$i$]], [[orange:$j$]], [[fuchsia:$k$]]")}</b></td><td>{rt("start, mål og tillatt mellomnode. $k$ sier hvilke noder vi får bruke.")}</td></tr>
                <tr><td><b>{rt("$D$, $d_{ij}$")}</b></td><td>{rt("avstandsmatrisen. [[amber:$d_{ij}$]] er korteste avstand fra $i$ til $j$.")}</td></tr>
                <tr><td><b>{rt("[[sky:$\\pi$]]")}</b></td><td>{rt("forgjengeren til $j$ på korteste vei fra $i$. Den gir stien.")}</td></tr>
                <tr><td><b>{rt("$T$, $t_{ij}$")}</b></td><td>{rt("transitiv lukning: $1$ hvis det finnes en vei fra $i$ til $j$, ellers $0$.")}</td></tr>
                <tr><td><b>Negativ sykel</b></td><td>{rt("en sykel med negativ vekt. Da finnes ingen korteste vei gjennom den, og $d_{ii} < 0$.")}</td></tr>
              </tbody>
            </table>
            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Beste</th><th>Gjennomsnittlig</th><th>Verste</th></tr></thead>
              <tbody>
                <tr><td><b>Floyd-Warshall</b></td><td>{rt("$\\Theta(n^3)$")}</td><td>{rt("$\\Theta(n^3)$")}</td><td>{rt("$\\Theta(n^3)$")}</td></tr>
                <tr><td><b>Transitive-Closure</b></td><td>{rt("$\\Theta(n^3)$")}</td><td>{rt("$\\Theta(n^3)$")}</td><td>{rt("$\\Theta(n^3)$")}</td></tr>
                <tr><td><b>Dijkstra fra hver node</b> (binær haug)</td><td>{rt("$O(V \\cdot E \\lg V)$")}</td><td>{rt("$O(V \\cdot E \\lg V)$")}</td><td>{rt("$O(V \\cdot E \\lg V)$")}</td></tr>
                <tr><td><b>Bellman-Ford fra hver node</b></td><td>{rt("$O(V^2 E)$")}</td><td>{rt("$O(V^2 E)$")}</td><td>{rt("$O(V^2 E)$")}</td></tr>
              </tbody>
            </table>
            <h3>Fremgangsmåte</h3>
            <ul className="plain">
              <li><b>Floyd-Warshall:</b> {rt("sett $D = W$. For $k$, $i$, $j$: $d_{ij} = \\min(d_{ij}, d_{ik} + d_{kj})$, og oppdater $\\pi$ samtidig.")}</li>
              <li><b>Transitiv lukning:</b> {rt("sett $t_{ij} = 1$ på diagonalen og der det finnes kant. For $k$, $i$, $j$: $t_{ij} = t_{ij} \\lor (t_{ik} \\land t_{kj})$.")}</li>
              <li><b>Stien:</b> {rt("følg [[sky:$\\pi$]] bakover fra $j$ til $i$, og skriv ut i riktig rekkefølge.")}</li>
              <li><b>Negativ sykel:</b> {rt("sjekk diagonalen. Hvis $d_{ii} < 0$, finnes det en negativ sykel.")}</li>
            </ul>
            <h3>Eksamensfeller</h3>
            <ul className="plain">
              <li><b>Floyd med negativ sykel:</b> {rt("tallene er ikke korteste avstander. Sjekk diagonalen først.")}</li>
              <li><b>Dijkstra fra hver node:</b> {rt("feil når det finnes negative kanter. Bruk Floyd-Warshall eller Bellman-Ford.")}</li>
              <li><b>π-indeksen:</b> {rt("[[sky:$\\pi_{ij}$]] er forgjengeren til $j$, ikke til $i$. Oppdatering bruker $\\pi_{kj}$.")}</li>
              <li><b>Transitiv lukning:</b> {rt("gir bare ja eller nei. Hvis du skal telle lengde eller stier, må ⋁ og ⋀ erstattes.")}</li>
            </ul>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_11 = LECTURE11;

