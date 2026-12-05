// @ts-nocheck
// Forelesning 12: Maksimal flyt. Pensum: CLRS kap. 24 (hele kapitlet), pensumheftet 2026 og lysark forelesn12_kort.pdf.
// Læringsmålene L1–L13 står i oversikten (oversikt.tsx). Figurene er bygget av lec12-algoritmer.ts.
import { ExamSection, rt } from "../shared/felles-komponenter";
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
            <div className="rule">{rtc12("Ett rør fra $u$ til $v$ har en kapasitet $c(u, v)$: det er den største flyten som kan gå gjennom. Notasjonen [[f12:$f$]]/[[c12:$c$]] på en kant betyr flyt og kapasitet, for eksempel 2/5.")}</div>
            <h3>Tre regler for flyten</h3>
            <ol>
              <li>{rtc12("[[c12:Kapasitet]]: $0 \\le f(u, v) \\le c(u, v)$. Ingen kant tar mer enn kapasiteten.")}</li>
              <li>{rtc12("[[f12:Flytbevaring]]: i alle noder unntatt $s$ og $t$ er det like mye inn som ut.")}</li>
              <li>{rtc12("[[f12:Flytverdi]]: $|f|$ er netto ut fra $s$: $\\sum_v f(s,v)-\\sum_v f(v,s)$.")}</li>
            </ol>
            <SimFlowBasics />
            <div className="rule"><b>Huskeregel:</b> {rtc12("kapasitet er et tak per kant. Flytbevaring betyr at ingenting forsvinner i de mellomliggende nodene.")}</div>
            <h3>To spesialtilfeller</h3>
            <ul className="plain">
              <li><b>Antiparallelle kanter</b> {rtc12("($u \\to v$ og $v \\to u$): sett inn en ny node $v'$ på den ene kanten, med samme kapasitet på de to nye kantene.")}</li>
              <li><b>Flere kilder eller sluk:</b> {rtc12("legg en kant fra superkilden til hver opprinnelige kilde, og fra hvert opprinnelige sluk til supersluket. Bruk den eventuelle grensen for hvor mye kilden kan levere eller sluket kan ta imot. Uten en slik grense kan du bruke $\\infty$.")}</li>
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
            <div className="rule"><b>Hvorfor trengs restnettet?</b> {rtc12("Vi kan øke flyten der det er ledig kapasitet. Men noen ganger må vi omdirigere flyt som allerede er sendt. Restnettet viser begge deler, med samme nodeplassering som flytnettet.")}</div>
            <div className="rule">{rtc12("[[cf12:Framover]]: $c_f(u, v) = c(u, v) - f(u, v)$. Det som er igjen av kapasiteten.")}</div>
            <div className="rule">{rtc12("[[back12:Bakover]]: $c_f(v, u) = f(u, v)$, når det går flyt fra $u$ til $v$. Det er flyten vi kan oppheve.")}</div>
            <div className="warn"><b>Viktig:</b> {rtc12("en bakoverkant ([[back12:rød, stiplet]]) finnes bare fordi det allerede går flyt i den motsatte retningen. Den er ikke en ny kant i nettverket.")}</div>
            <SimResidual />
            <div className="rule"><b>Forøkende sti:</b> {rtc12("en sti fra $s$ til $t$ i restnettet. Flaskehalsen er den minste restkapasiteten på stien. Så mye kan vi øke flyten med.")}</div>
            <div className="rule"><b>Huskeregel:</b> {rtc12("ny flyt legges til framover og trekkes fra bakover. Alle tall må holde seg innenfor kapasiteten og ha flytbevaring.")}</div>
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
            <div className="rule"><b>Ford-Fulkerson-metoden:</b> {rtc12("så lenge det finnes en forøkende sti i restnettet, send flyt langs den. Når det ikke finnes flere, er flyten maksimal.")}</div>
            <div className="rule"><b>Valget av sti er ikke bestemt.</b> {rtc12("Metoden sier bare «finn en sti». Hvilken sti vi tar, kan avgjøre hvor mange runder vi trenger.")}</div>
            <FFMethodCode />
            <h3>Ford-Fulkerson i detalj</h3>
            <p>{rtc12("Pseudokoden under er fra lysarkene. Den øker flyten på framoverkanter, og opphever flyt på bakoverkanter.")}</p>
            <SimFF />
            <div className="warn"><b>Snubletråd:</b> {rtc12("med store kapasiteter kan en uheldig sti bare gi en liten økning hver runde. CLRS har et eksempel med kapasiteter på $10^6$, der stiene kan velges slik at det tar $2 \\cdot 10^6$ runder.")}</div>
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
            <div className="rule"><b>Edmonds-Karp (L9):</b> {rtc12("Ford-Fulkerson der stien finnes med [[sky:BFS]], fra forelesning 8. BFS gir stien med færrest kanter i restnettet.")}</div>
            <div className="rule"><b>Hva er forskjellen fra Ford-Fulkerson?</b> {rtc12("Bare hvordan stien velges. Ford-Fulkerson kan velge en hvilken som helst forøkende sti. Edmonds-Karp velger den med færrest kanter. Lysarkene har ingen egen pseudokode for Edmonds-Karp.")}</div>
            <table className="tab">
              <thead><tr><th>Samme nettverk A</th><th>Ford-Fulkerson (uheldige stier)</th><th>Edmonds-Karp (BFS)</th></tr></thead>
              <tbody>
                <tr><td>Antall runder</td><td>{rtc12("4")}</td><td>{rtc12("2")}</td></tr>
                <tr><td>Stier</td><td>{rtc12("$s a b t$, $s b a t$, $s a t$, $s b t$")}</td><td>{rtc12("$s a t$, $s b t$")}</td></tr>
                <tr><td>Flaskehals per runde</td><td>{rtc12("1, 1, 1, 1")}</td><td>{rtc12("2, 2")}</td></tr>
                <tr><td>Maks-flyt</td><td>{rtc12("4")}</td><td>{rtc12("4")}</td></tr>
              </tbody>
            </table>
            <p>{rtc12("Den andre runden i Ford-Fulkerson bruker en bakoverkant. Edmonds-Karp finner ikke den stien, fordi BFS finner de korteste stiene først.")}</p>
            <h3>Et større eksempel: CLRS 24.1</h3>
            <p>{rtc12("Nettverket under er fra CLRS figur 24.1. Edmonds-Karp finner tre forøkende stier, og maks-flyten er $23$.")}</p>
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
            <div className="rule"><b>Snitt (L6)</b> {rtc12("$(S, T)$ deler nodene i to mengder, der [[s12:$s$]] er i $S$ og [[t12:$t$]] er i $T$.")}</div>
            <div className="rule"><b>Kapasiteten til snittet</b> {rtc12("$c(S, T)$ er summen av kapasitetene på kantene fra $S$ til $T$. Kanter fra $T$ til $S$ teller ikke.")}</div>
            <div className="rule"><b>Maks-flyt/min-snitt-teoremet (L7):</b> {rtc12("maks-flyten er lik den minste kapasiteten av alle snitt.")}</div>
            <SimMinCut />
            <h3>Hvorfor er det sant?</h3>
            <ul className="plain">
              <li>{rtc12("Flytbevaring kansellerer bidrag fra noder i $S$ utenom kilden og fra interne kanter. Da får vi $|f|=f(S,T)=\\sum_{u\\in S,v\\in T} f(u,v)-\\sum_{u\\in S,v\\in T} f(v,u)\\le c(S,T)$. Derfor er maks-flyt $\\leq$ min-snitt.")}</li>
              <li>{rtc12("Når Ford-Fulkerson stopper, er nodene som kan nås fra [[s12:$s$]] i restnettet en mengde $S$. Alle kanter fra $S$ til $T$ er fulle, og ingen kant fra $T$ til $S$ har flyt. Flyten er da lik kapasiteten.")}</li>
              <li>{rtc12("Ford-Fulkerson finner dermed også et minimalt snitt (L10): det er nodene som kan nås fra $s$ i det siste restnettet.")}</li>
            </ul>
            <div className="warn"><b>Snubletråd:</b> {rtc12("kapasiteten teller bare kanter fra $S$ til $T$. En kant fra $T$ til $S$ teller ikke med i kapasiteten, men flyt der må være null for at snittet skal være minimalt.")}</div>
            <ExamSection ids={["e22d-20", "e17d-5b", "e17a-9"]} title="Eksamensoppgaver: snitt" />
          </div>
        );
      }
    },
    {
      id: 6, title: "Bipartitt matching og reduksjoner", C: function T12t6() {
        return (
          <div>
            <div className="rule"><b>Bipartitt graf:</b> {rtc12("nodene kan deles i to grupper, $L$ og $R$, slik at alle kanter går fra $L$ til $R$.")}</div>
            <div className="rule"><b>Matching:</b> {rtc12("et sett kanter der hver node er med høyst én gang. En [[sky:maksimum matching]] har flest mulig kanter. En maksimal matching kan ikke utvides ved å legge til én kant, men kan likevel være mindre.")}</div>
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
            <div className="rule"><b>Ferieplan på legekontor:</b> {rtc12("hver lege kan jobbe $c$ feriedager i alt, og høyst én dag per ferie. En node per lege og ferie gir kapasitet 1 inn og ut. Feriedagene får kant til sluket med kapasitet 1.")}</div>
            <div className="rule"><b>Bildesegmentering:</b> {rtc12("hver piksel er en node. Kanten fra [[s12:$s$]] er forgrunnsaktighet, kanten til [[t12:$t$]] er bakgrunnsaktighet, og kanter mellom naboer har kapasitet når pikslene er like. Et minimalt snitt skiller forgrunn fra bakgrunn.")}</div>
            <div className="rule"><b>Veisperring:</b> {rtc12("veinettet settes opp som en flytgraf, der kapasiteten er antall sperringer. Et minimalt snitt gir den billigste omringingen.")}</div>
            <ExamSection ids={["e23a-17", "e24d-19", "e17d-5c", "e18a-18"]} title="Eksamensoppgaver: reduksjoner" />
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
            <p>{rtc12("Hvorfor bare $O(VE)$ runder? BFS-avstandene kan ikke synke: nye restkanter går bakover langs den valgte korteste stien. Hver runde metter en restkant. For å mette samme kant på nytt må en senere sti bruke den motsatte retningen. Da er avstanden til kantens start økt med minst 2. Hver av de høyst $2E$ retningene kan derfor mettes $O(V)$ ganger.")}</p>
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
              <li>{rtc12("Med heltallskapasiteter er antall vellykkede forøkelser høyst $|f^*|$, og flyten blir heltallig (L12).")}</li>
            </ul>
            <p>{rtc12("Med rasjonale kapasiteter terminerer Ford-Fulkerson også. Gang alle kapasitetene med en fellesnevner for å få heltall. De samme stivalgene gir da de samme forøkelsene, skalert med fellesnevneren.")}</p>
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
            <p>{rtc12("Her er flervalgsoppgavene fra øving 12, med figurene fra øvingen gjenskapt med samme tall. Oppgave 1 og 21 er refleksjon og ekstraoppgaver, og oppgave 17 er programmering. Oppgave 16 er et bevis du kan trene på. Oppgave 19 og 20 er reduksjoner til maks-flyt, og de står i løsningsforslaget, men de er ikke laget som kort ennå.")}</p>
            <ExamSection ids={["o12-2", "o12-3", "o12-4", "o12-5", "o12-6", "o12-7", "o12-8", "o12-9", "o12-10", "o12-11", "o12-12", "o12-13", "o12-14", "o12-15", "o12-16", "o12-18", "o12-19", "o12-20"]} title="Øving 12: flervalgsoppgavene" />
          </div>
        );
      }
    },
    {
      id: 9, title: "Eksamensrepetisjon", C: function T12t9() {
        return (
          <div>
            <h3>Begreper</h3>
            <table className="tab">
              <thead><tr><th>Begrep</th><th>Enkel forklaring</th></tr></thead>
              <tbody>
                <tr><td><b>{rtc12("[[s12:$s$]], [[t12:$t$]]")}</b></td><td>{rtc12("kilden der flyten starter, og sluket der den ender.")}</td></tr>
                <tr><td><b>{rtc12("[[c12:$c(u, v)$]], [[f12:$f(u, v)$]]")}</b></td><td>{rtc12("kapasitet og flyt på kanten. Det er alltid $0 \\leq f \\leq c$.")}</td></tr>
                <tr><td><b>{rtc12("$|f|$")}</b></td><td>{rtc12("flytverdien: det som går ut fra $s$.")}</td></tr>
                <tr><td><b>{rtc12("$c_f(u, v)$, $G_f$")}</b></td><td>{rtc12("restkapasitet og restnett. Framover er $c - f$, bakover er $f$.")}</td></tr>
                <tr><td><b>Forøkende sti</b></td><td>{rtc12("sti fra $s$ til $t$ i restnettet. Flaskehalsen er den minste restkapasiteten.")}</td></tr>
                <tr><td><b>Snitt $(S, T)$</b></td><td>{rtc12("deling med $s$ i $S$ og $t$ i $T$. Kapasiteten er kanter fra $S$ til $T$.")}</td></tr>
                <tr><td><b>Matching</b></td><td>{rtc12("kanter der hver node er med høyst én gang.")}</td></tr>
              </tbody>
            </table>
            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Kjøretid</th><th>Merknad</th></tr></thead>
              <tbody>
                <tr><td><b>Ford-Fulkerson</b></td><td>{rtc12("$O(E \\cdot \\lvert f^* \\rvert)$")}</td><td>{rtc12("heltall, positiv maks-flyt og $V=O(E)$ med nabolister")}</td></tr>
                <tr><td><b>Edmonds-Karp</b></td><td>{rtc12("$O(VE^2)$")}</td><td>{rtc12("BFS gir $O(VE)$ runder à $O(E)$ når $V=O(E)$")}</td></tr>
                <tr><td><b>Bipartitt matching</b> (flyt)</td><td>{rtc12("$O(VE)$")}</td><td>{rtc12("høyst $V$ runder, kapasiteter 1")}</td></tr>
              </tbody>
            </table>
            <h3>Fremgangsmåte</h3>
            <ul className="plain">
              <li><b>Maks-flyt:</b> {rtc12("start med $f = 0$. Finn en forøkende sti i restnettet med BFS. Send flaskehalsen. Gjenta til stien ikke finnes.")}</li>
              <li><b>Minimalt snitt:</b> {rtc12("kjør maks-flyt. Nodene som kan nås fra $s$ i restnettet, er $S$. Kapasiteten til $(S, T)$ er maks-flyten.")}</li>
              <li><b>Bipartitt matching:</b> {rtc12("legg til $s$ og $t$, sett alle kapasiteter til $1$, og løs maks-flyt. Kantene fra venstre til høyre med flyt $1$ er matchingen.")}</li>
              <li><b>Antiparallelle kanter:</b> {rtc12("sett inn en ny node på den ene kanten.")}</li>
            </ul>
            <h3>Eksamensfeller</h3>
            <ul className="plain">
              <li><b>Restnettet:</b> {rtc12("forøkende stier finnes i restnettet, ikke i flytnettet. Bakoverkanter er med.")}</li>
              <li><b>Flytverdi:</b> {rtc12("$|f|$ er utgående minus inngående flyt ved $s$.")}</li>
              <li><b>Edmonds-Karp:</b> {rtc12("BFS gir korteste sti i antall kanter. DFS gir ingen slik garanti.")}</li>
              <li><b>Snitt:</b> {rtc12("kapasiteten teller kanter fra $S$ til $T$. Snittet må ha $s$ i $S$ og $t$ i $T$.")}</li>
              <li><b>Matching:</b> {rtc12("antall par er maks-flyten, og ikke summen av kapasitetene.")}</li>
              <li><b>Kjøretid:</b> {rtc12("Ford-Fulkerson med vilkårlig stivalg kan bruke tid proporsjonal med verdien $|f^*|$, som kan være eksponentiell i antall biter som trengs for å skrive den.")}</li>
            </ul>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_12 = LECTURE12;
