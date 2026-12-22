// @ts-nocheck
// Forelesning 12: Maksimal flyt. Pensum: CLRS kap. 24 (hele kapitlet), pensumheftet 2026 og lysark forelesn12_kort.pdf.
// Læringsmålene L1–L13 står i oversikten (oversikt.tsx). Figurene er bygget av lec12-algoritmer.ts.
import { rt } from "../shared/felles-komponenter";
import { ExamSection } from "../../../subjects/tdt4120/exams/felles-eksamen";
import { SimFlowBasics, SimResidual, SimFF, FFMethodCode, SimEdmondsKarp, SimMinCut, SimBipMatch } from "./lec12-sim";
import { SimIntro12, Derivation12 } from "./lec12-felles";

import { rtc12 } from "./lec12-farger";

export const LECTURE12 = {
  no: "12", title: "Maksimal flyt (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Flytnett og flyt", C: function T12t1() {
        return (
          <div>
            <SimIntro12
              problem="hvor mye kan sendes fra kilden s til sluket t, når hver kant har en kapasitet?"
              input="et flytnett: en rettet graf med kapasitet c(u, v) på hver kant, og en kilde s og et sluk t."
              resultat="en flyt f med størst mulig verdi |f|."
            />
            <div className="rule">{rtc12("Kapasiteten $c(u, v)$ er et tak: mest som kan gå gjennom kanten. Flyten $f(u, v)$ er det som faktisk går. Notasjonen [[f12:flyt]]/[[c12:kapasitet]] på en kant, for eksempel 2/5.")}</div>
            <ol>
              <li>{rtc12("[[c12:Kapasitet]]: $0 \\le f(u, v) \\le c(u, v)$.")}</li>
              <li>{rtc12("[[f12:Flytbevaring]]: i alle noder unntatt $s$ og $t$ er det like mye inn som ut.")}</li>
              <li>{rtc12("[[f12:Flytverdi]]: $|f|$ er det som går ut av $s$, minus det som går inn i $s$.")}</li>
            </ol>
            <SimFlowBasics />
            <h3>To spesialtilfeller</h3>
            <ul className="plain">
              <li><b>Antiparallelle kanter</b> {rtc12("($u \\to v$ og $v \\to u$): sett inn en ny node $v'$ på den ene kanten, med samme kapasitet på de to nye kantene.")}</li>
              <li><b>Flere kilder eller sluk:</b> {rtc12("legg til en superkilde med kant til hver kilde, og et supersluk med kant fra hvert sluk. Uten grense på kilden eller sluket bruker du $\\infty$.")}</li>
            </ul>
            <ExamSection ids={["e24a-12", "e23a-14"]} title="Eksamensoppgaver: flytnett og antiparallelle kanter" />
          </div>
        );
      }
    },
    {
      id: 2, title: "Restnett og bakoverkanter", C: function T12t2() {
        return (
          <div>
            <div className="rule"><b>Restnettet</b> {rtc12("svarer på to spørsmål for hver kant: hvor mye kan vi sende mer framover, og hvor mye kan vi angre? Angre er en [[back12:bakoverkant]], og den finnes bare fordi det allerede går flyt den andre veien.")}</div>
            <div className="rule">{rtc12("[[cf12:Framover]]: $c_f(u, v) = c(u, v) - f(u, v)$. Ledig kapasitet.")}</div>
            <div className="rule">{rtc12("[[back12:Bakover]]: $c_f(v, u) = f(u, v)$, når det går flyt fra $u$ til $v$. Flyten vi kan oppheve.")}</div>
            <SimResidual />
            <div className="rule"><b>Forøkende sti:</b> {rtc12("en sti fra $s$ til $t$ i restnettet. Flaskehalsen er den minste restkapasiteten på stien, og så mye kan flyten øke.")}</div>
            <div className="rule"><b>Regnestykke:</b> {rtc12("på stien $s \\to a \\to t$ er restkapasitetene $5$, $3$ og $4$. Flaskehalsen er $\\min(5, 3, 4) = 3$. Etter å ha sendt $3$ langs stien: framover synker med $3$ på hver kant, og bakover øker med $3$ på hver kant vi kan oppheve.")}</div>
            <ExamSection ids={["e22d-13", "e25d-8", "e19a-11", "e19n-13", "e24d-7"]} title="Eksamensoppgaver: restnett og restkapasitet" />
          </div>
        );
      }
    },
    {
      id: 3, title: "Ford-Fulkerson", C: function T12t3() {
        return (
          <div>
            <SimIntro12
              problem="finn en flyt med størst mulig verdi, ved å øke flyten langs forøkende stier."
              input="et flytnett G med kilde s og sluk t."
              resultat="en maks-flyt f."
            />
            <div className="rule"><b>Ford-Fulkerson-metoden:</b> {rtc12("så lenge det finnes en forøkende sti i restnettet, send flaskehalsen langs den. Når ingen sti finnes, er flyten maksimal. Metoden sier ikke hvilken sti vi skal velge, og valget avgjør antall runder.")}</div>
            <FFMethodCode />
            <h3>Ford-Fulkerson i detalj</h3>
            <p>{rtc12("Simuleringen bruker den offisielle pseudokoden fra lysarkene (lysark 164–175). Hver runde sender flaskehalsen, og oppdaterer flyten framover og bakover.")}</p>
            <SimFF />
            <div className="warn"><b>Snubletråd:</b> {rtc12("stivalget avgjør hvor mange runder vi bruker. I nettverk A under gir de fire stiene bare 1 enhet per runde, mens Edmonds-Karp finner samme flyt på to runder.")}</div>
            <h3>Heltallsteoremet</h3>
            <div className="rule"><b>Heltallsteoremet (L12):</b> {rtc12("hvis alle kapasitetene er heltall, finnes det en maks-flyt der alle flytverdiene er heltall. Ford-Fulkerson med heltallskapasiteter gir en heltallig flyt, fordi hver flaskehals er et heltall.")}</div>
            <ExamSection ids={["e22d-12", "e26a-11", "e16d-15", "e21d-8"]} title="Eksamensoppgaver: heltallsteoremet" />
          </div>
        );
      }
    },
    {
      id: 4, title: "Edmonds-Karp", C: function T12t4() {
        return (
          <div>
            <div className="rule"><b>Edmonds-Karp (L9):</b> {rtc12("Ford-Fulkerson der stien velges med [[sky:BFS]], fra forelesning 8. BFS gir stien med færrest kanter i restnettet.")}</div>
            <div className="rule"><b>Forskjellen fra Ford-Fulkerson:</b> {rtc12("bare valget av sti. Lysarkene har ingen egen pseudokode for Edmonds-Karp. Simuleringen under bruker metodepseudokoden, og BFS velger stien på linje 2.")}</div>
            <table className="tab">
              <thead><tr><th>Samme nettverk A</th><th>Ford-Fulkerson (uheldige stier)</th><th>Edmonds-Karp (BFS)</th></tr></thead>
              <tbody>
                <tr><td>Antall runder</td><td>{rtc12("4")}</td><td>{rtc12("2")}</td></tr>
                <tr><td>Stier</td><td>{rtc12("$s a b t$, $s b a t$, $s a t$, $s b t$")}</td><td>{rtc12("$s a t$, $s b t$")}</td></tr>
                <tr><td>Flaskehals per runde</td><td>{rtc12("1, 1, 1, 1")}</td><td>{rtc12("2, 2")}</td></tr>
                <tr><td>Maks-flyt</td><td>{rtc12("4")}</td><td>{rtc12("4")}</td></tr>
              </tbody>
            </table>
            <p>{rtc12("Med de uheldige stiene bruker Ford-Fulkerson en bakoverkant i runde 2. Edmonds-Karp finner ikke den stien, fordi BFS finner de korteste stiene først.")}</p>
            <h3>Et større eksempel: CLRS 24.1</h3>
            <p>{rtc12("Nettverket er CLRS figur 24.1. Edmonds-Karp finner tre forøkende stier, og maks-flyten er $23$.")}</p>
            <SimEdmondsKarp />
            <ExamSection ids={["e22d-17", "e23d-6", "e25d-17"]} title="Eksamensoppgaver: Edmonds-Karp" />
          </div>
        );
      }
    },
    {
      id: 5, title: "Snitt og minimalt snitt", C: function T12t5() {
        return (
          <div>
            <div className="rule"><b>Snitt (L6):</b> {rtc12("$(S, T)$ deler nodene i to mengder, med [[s12:$s$]] i $S$ og [[t12:$t$]] i $T$. Kapasiteten $c(S, T)$ er summen av kapasitetene på kantene fra $S$ til $T$.")}</div>
            <div className="rule"><b>Maks-flyt/min-snitt-teoremet (L7):</b> {rtc12("maks-flyten er lik den minste kapasiteten av alle snitt.")}</div>
            <SimMinCut />
            <h3>Hvorfor er det sant?</h3>
            <ul className="plain">
              <li>{rtc12("Flytbevaring gjør at flyten over snittet er lik $|f|$. Den er høyst $c(S, T)$, så maks-flyt $\\leq$ min-snitt.")}</li>
              <li>{rtc12("Når Ford-Fulkerson stopper, er nodene som kan nås fra [[s12:$s$]] i restnettet en mengde $S$. Alle kanter fra $S$ til $T$ er fulle, og ingen flyt går fra $T$ til $S$. Da er flyten lik kapasiteten.")}</li>
              <li>{rtc12("Ford-Fulkerson finner dermed også et minimalt snitt (L10): nodene som kan nås fra $s$ i det siste restnettet.")}</li>
            </ul>
            <div className="warn"><b>Snubletråd:</b> {rtc12("kapasiteten teller bare kanter fra $S$ til $T$. Kanter fra $T$ til $S$ teller ikke med i kapasiteten, men der må flyten være null for at snittet skal være minimalt.")}</div>
            <ExamSection ids={["e22d-20", "e17d-5b", "e17a-9"]} title="Eksamensoppgaver: snitt" />
          </div>
        );
      }
    },
    {
      id: 6, title: "Bipartitt matching og reduksjoner", C: function T12t6() {
        return (
          <div>
            <div className="rule"><b>Bipartitt graf:</b> {rtc12("nodene deles i to grupper, $L$ og $R$, og alle kanter går fra $L$ til $R$. En [[sky:matching]] er kanter der hver node er med høyst én gang, og en maksimum matching har flest mulig kanter.")}</div>
            <h3>Reduksjon til maks-flyt (L11, L13)</h3>
            <ol className="plain">
              <li>{rtc12("Legg til en kilde [[s12:$s$]] med kant til hver node i $L$, og et sluk [[t12:$t$]] med kant fra hver node i $R$.")}</li>
              <li>{rtc12("Gi alle kanter kapasitet $1$. Da kan hver node bare brukes én gang.")}</li>
              <li>{rtc12("Løs maks-flyt. Maks-flyten er antall par.")}</li>
              <li>{rtc12("Kantene mellom $L$ og $R$ med flyt $1$ er matchingen. Heltallsteoremet gir at flyten er $0$ eller $1$ på hver kant.")}</li>
            </ol>
            <SimBipMatch />
            <div className="warn"><b>Snubletråd:</b> {rtc12("antall par er maks-flyten, ikke summen av kapasitetene. Alle kantene har kapasitet 1, så summen av kapasitetene er ikke svaret.")}</div>
            <h3>Flere reduksjoner</h3>
            <p className="small muted">{rtc12("Samme metode brukes i andre problemer. Spør først: hva er kilden og sluket, hva er kapasitetene, og hva tilsvarer flyten?")}</p>
            <div className="rule"><b>Ferieplan (eksempel):</b> {rtc12("hver ferie skal ha én lege, og hver lege kan jobbe $c$ dager i alt og høyst én dag per ferie. Kilden gir 1 til hver ferie, og kant med kapasitet 1 går fra ferien til hver lege som kan jobbe den. Legen har kant til sluket med kapasitet $c$.")}</div>
            <div className="rule"><b>Bildesegmentering (eksempel):</b> {rtc12("hver piksel er en node. Kanten fra [[s12:$s$]] er forgrunnsaktighet, kanten til [[t12:$t$]] er bakgrunnsaktighet, og kanter mellom naboer har høy kapasitet når pikslene ligner hverandre. Et minimalt snitt skiller forgrunn fra bakgrunn.")}</div>
            <ExamSection ids={["e23a-17", "e17d-5c", "e18a-18"]} title="Eksamensoppgaver: reduksjoner" />
          </div>
        );
      }
    },
    {
      id: 7, title: "Kjøretid, korrekthet og forskjeller", C: function T12t7() {
        return (
          <div>
            <Derivation12 title="EDMONDS-KARP" code={[["1–2", "f = 0 på alle kanter"], ["3", "while BFS finner sti p i G_f"], ["4", "c_f(p) = min over p"], ["5–8", "for each edge in p: øk eller reduser f"]]} cols={["Antall ganger", "Kostnad per gang", "Total kostnad"]} lineColors={{ "1–2": "blue", "3": "purple", "4": "teal", "5–8": "orange" }} rows={[
                { line: "1–2", code: "f = 0", counts: ["$|E|$", "$O(1)$", "$O(E)$"], why: "én gang per kant" },
                { line: "3", code: "while BFS finner sti", counts: ["$O(VE)$", "$O(V + E)$", "$O(VE) \\cdot O(V + E)$"], why: "høyst $O(VE)$ forøkende stier, og hver BFS koster $O(V + E)$" },
                { line: "4", code: "c_f(p) = min", counts: ["$O(VE)$", "$O(E)$", "$O(VE) \\cdot O(E)$"], why: "én gang per sti, og stien har høyst $|E|$ kanter" },
                { line: "5–8", code: "øk eller reduser f", counts: ["$O(VE)$", "$O(E)$", "$O(VE) \\cdot O(E)$"], why: "én gang per sti, og stien har høyst $|E|$ kanter" }
              ]}
              sums={[
                "Steg 1. Forenkle $V + E$. Bare nodene som kan nås fra $s$ og som kan nå $t$ er med. Hver av dem, unntatt $s$, har minst én kant inn, så $V - 1 \\le E$. Da er $V + E \\le 2E + 1$, og $O(V + E) = O(E)$. Summen blir:",
                "[[blue:$O(E)$]] + [[purple:$O(VE) \\cdot O(E)$]] + [[teal:$O(VE) \\cdot O(E)$]] + [[orange:$O(VE) \\cdot O(E)$]]",
                "Steg 2. Hvert av de tre store leddene er $O(VE) \\cdot O(E) = O(VE^2)$:",
                "[[blue:$O(E)$]] + [[purple:$O(VE^2)$]] + [[teal:$O(VE^2)$]] + [[orange:$O(VE^2)$]]",
                "Steg 3. Siden $V, E \\ge 1$ er $E \\le VE^2$, så det blå leddet $O(E)$ fjernes. Tre ledd av $O(VE^2)$ er fortsatt $O(VE^2)$:",
                "[[purple:$O(VE^2)$]] + [[teal:$O(VE^2)$]] + [[orange:$O(VE^2)$]] = $O(VE^2)$"
              ]}
              result="$O(VE^2)$. Hver BFS bruker nabolister for restnettet." />
            <p>{rtc12("Hvorfor bare $O(VE)$ runder? Avstandene i restnettet kan ikke synke. Hver runde metter minst én restkant, og for å mette den samme kanten på nytt må en senere sti gå i motsatt retning. Da har avstanden til kantens start økt med minst 2. Derfor kan hver kant være flaskehals høyst $|V|/2$ ganger, og det gir $O(VE)$ runder.")}</p>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Kjøretid</th><th>Merknad</th></tr></thead>
              <tbody>
                <tr><td><b>Ford-Fulkerson</b> (vilkårlig sti)</td><td>{rtc12("$O(E \\cdot \\lvert f^* \\rvert)$")}</td><td>{rtc12("heltall, positiv maks-flyt og $V=O(E)$ med nabolister")}</td></tr>
                <tr><td><b>Edmonds-Karp</b> (BFS)</td><td>{rtc12("$O(VE^2)$")}</td><td>{rtc12("med nabolister og $V=O(E)$, uavhengig av kapasitetene")}</td></tr>
                <tr><td><b>Bipartitt matching</b> med flyt</td><td>{rtc12("$O(VE)$")}</td><td>{rtc12("flytverdien er høyst $V$. Bruk nabolister og se bort fra isolerte noder ved bygging av flytnettet, slik at det får $O(E)$ kanter")}</td></tr>
              </tbody>
            </table>
            <h3>Korrekthet</h3>
            <ul className="plain">
              <li>{rtc12("Når stien ikke finnes lenger, er flyten maksimal. Det følger av maks-flyt/min-snitt-teoremet.")}</li>
              <li>{rtc12("Med heltallskapasiteter øker hver runde flyten med et heltall, og flyten blir heltallig (L12).")}</li>
              <li>{rtc12("Med rasjonale kapasiteter terminerer Ford-Fulkerson også. Gang alle kapasitetene med en fellesnevner for å få heltall.")}</li>
            </ul>
            <div className="warn"><b>Ford-Fulkerson kan gå evig:</b> {rtc12("med irrasjonale kapasiteter kan metoden fortsette uten å bli ferdig. Edmonds-Karp har ikke dette problemet, siden antall runder er $O(VE)$ uansett kapasiteter.")}</div>
            <div className="rule"><b>Forskjeller:</b> {rtc12("Ford-Fulkerson er en metode der stien kan velges fritt. Edmonds-Karp er en konkret valgregel (BFS), og den gir en garantert kjøretid.")}</div>
            <ExamSection ids={["e20n-8"]} title="Eksamensoppgaver: kjøretid" />
          </div>
        );
      }
    },
    {
      id: 8, title: "Øving 12", C: function T12t8() {
        return (
          <div>
            <p>{rtc12("Flervalgsoppgavene fra øving 12 er her, med figurene gjenskapt med samme tall. Oppgave 16, 19 og 20 er trening uten automatisk retting, og de har kort her. Oppgave 1 (refleksjon), 17 (programmering) og 21 (ekstraoppgaver) er ikke med.")}</p>
            <ExamSection ids={["o12-2", "o12-3", "o12-4", "o12-5", "o12-6", "o12-7", "o12-8", "o12-9", "o12-10", "o12-11", "o12-12", "o12-13", "o12-14", "o12-15", "o12-16", "o12-18", "o12-19", "o12-20"]} title="Øving 12: flervalgsoppgavene" />
          </div>
        );
      }
    },
    {
      id: 9, title: "Eksamensrepetisjon", numbered: false, beskrivelse: "Begreper, kjøretider, vanlige feil og eksamenskort.", C: function T12t9() {
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h3>Begrepene</h3>
            <table className="tab">
              <thead><tr><th>Begrep</th><th>Hva det betyr</th></tr></thead>
              <tbody>
                <tr><td><b>{rtc12("[[s12:$s$]], [[t12:$t$]]")}</b></td><td>{rtc12("kilden der flyten starter, og sluket der den ender.")}</td></tr>
                <tr><td><b>{rtc12("[[c12:$c(u, v)$]], [[f12:$f(u, v)$]]")}</b></td><td>{rtc12("kapasitet og flyt på kanten. Alltid $0 \\leq f \\leq c$.")}</td></tr>
                <tr><td><b>{rtc12("$c_f(u, v)$, $G_f$")}</b></td><td>{rtc12("restkapasitet og restnett. Framover er $c - f$, bakover er $f$.")}</td></tr>
                <tr><td><b>Forøkende sti</b></td><td>{rtc12("sti fra $s$ til $t$ i restnettet. Flaskehalsen er den minste restkapasiteten.")}</td></tr>
                <tr><td><b>{rtc12("Snitt $(S, T)$")}</b></td><td>{rtc12("deling med $s$ i $S$ og $t$ i $T$. Kapasiteten er kanter fra $S$ til $T$.")}</td></tr>
                <tr><td><b>Matching</b></td><td>{rtc12("kanter der hver node er med høyst én gang.")}</td></tr>
              </tbody>
            </table>
            <h3>Algoritmer og kjøretid</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Kjøretid</th><th>Nøkkelidé</th></tr></thead>
              <tbody>
                <tr><td><b>Ford-Fulkerson</b></td><td>{rtc12("$O(E \\cdot \\lvert f^* \\rvert)$")}</td><td>{rtc12("send flaskehalsen langs en vilkårlig forøkende sti")}</td></tr>
                <tr><td><b>Edmonds-Karp</b></td><td>{rtc12("$O(VE^2)$")}</td><td>{rtc12("BFS gir $O(VE)$ runder à $O(E)$ når $V=O(E)$")}</td></tr>
                <tr><td><b>Bipartitt matching</b> (flyt)</td><td>{rtc12("$O(VE)$")}</td><td>{rtc12("høyst $V$ runder, alle kapasiteter 1")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Vanlige feil:</b></div>
            <ul className="plain">
              <li>{rtc12("Forøkende stier finnes i restnettet, ikke i flytnettet. Bakoverkanter er med.")}</li>
              <li>{rtc12("$|f|$ er utgående minus inngående flyt ved $s$.")}</li>
              <li>{rtc12("Kapasiteten til et snitt teller bare kanter fra $S$ til $T$.")}</li>
              <li>{rtc12("Antall par i matching er maks-flyten, ikke summen av kapasitetene.")}</li>
              <li>{rtc12("Ford-Fulkerson er polynomisk i verdien $|f^*|$, men eksponentiell i antall bits som trengs for å skrive den. Det gjør den pseudopolynomisk, ikke NP-hard.")}</li>
            </ul>
            <div className="rule"><b>Huskeregel:</b> {rtc12("finn en forøkende sti i restnettet, send flaskehalsen, og gjenta. Når ingen sti finnes, er flyten maksimal, og nodene som kan nås fra $s$ gir det minimale snittet.")}</div>
            <h3>Eksamenskort</h3>
            <p className="small muted">Kortene er de samme som i temaene, og progresjonen deles.</p>
            <ExamSection ids={["e16d-15", "e17a-9", "e17d-5b", "e17d-5c", "e18a-18", "e19a-11", "e19n-13", "e20n-8", "e21d-8", "e22d-12", "e22d-13", "e22d-17", "e22d-20", "e23a-14", "e23a-17", "e23d-6", "e24a-12", "e24d-7", "e25d-8", "e25d-17", "e26a-11"]} title="Eksamenskort: forelesning 12" />
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_12 = LECTURE12;
