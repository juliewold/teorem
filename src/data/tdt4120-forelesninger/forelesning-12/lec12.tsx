// Migrert fra TDT4120-artifacten (45-lec12.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { SimBipMatch, SimEKA, SimEdmondsKarp, SimFFBad, SimFlowBasics, SimMinCut, SimResidual } from "./lec12-sim";
import { Eks, MSol } from "../forelesning-03/lec3-splitt-og-hersk";
import { PseudoBlock } from "../forelesning-02a/lec2a";

// ---------- Forelesning 12: Maksimal flyt (ordinært eksamenspensum) ----------
// Pensum: CLRS kap. 24 (24.1 flytnett, 24.2 Ford-Fulkerson og Edmonds-Karp, 24.3 bipartitt matching).
// Lysark og øving 12 (2026) er brukt for læringsmålene. Eksamenskortene er hentet fra eksamensbanken og løsningsforslagene.

export const LECTURE12 = {
  no: "12", title: "Maksimal flyt (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Flytnett og flyt", C: function T12t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Flytnett, restnett, forøkende sti, minimalt snitt og Edmonds-Karp (L1, L3, L5, L6, L9). Konstruere reduksjoner til maks-flyt (L13).")}</div><div><b>Må forstå:</b> {rt("Maks-flyt/min-snitt-teoremet, heltallsteoremet og bipartitt matching (L7, L11, L12). Ford-Fulkerson kan også finne minimalt snitt (L10).")}</div></div>
            <div className="rule"><b>Flytnett:</b> {rt("en rettet graf der hver kant $(u, v)$ har en [[amber:kapasitet]] $c(u, v) \\geq 0$. Det er en øvre grense for hvor mye som kan sendes langs kanten.")}</div>
            <div className="rule"><b>Kilden og sluket:</b> {rt("[[teal:$s$]] er kilden, der flyten starter. [[pink:$t$]] er sluket, der den ender. I figurene er [[teal:$s$]] alltid turkis og [[pink:$t$]] alltid rosa.")}</div>
            <div className="rule"><b>Flyt:</b> {rt("[[brown:$f(u, v)$]] er hvor mye som faktisk sendes langs kanten. Tallet vises som [[brown:flyt]]/[[amber:kapasitet]], for eksempel $1/2$.")}</div>
            <h3>Tre regler</h3>
            <ol>
              <li><b>Kapasitet:</b> {rt("$0 \\leq f(u, v) \\leq c(u, v)$. Ingen kant tar mer enn kapasiteten.")}</li>
              <li><b>Flytbevaring:</b> {rt("i alle noder unntatt $s$ og $t$ er det like mye inn som ut: $\\sum_{u} f(u, v) = \\sum_{w} f(v, w)$.")}</li>
              <li><b>Flytverdi:</b> {rt("$|f|$ er det som går ut fra $s$, altså $\\sum_{v} f(s, v)$.")}</li>
            </ol>
            <div className="rule"><b>Maks-flyt-problemet:</b> {rt("finn en flyt med størst mulig $|f|$.")}</div>
            <SimFlowBasics />
            <div className="rule"><b>Huskeregel:</b> {rt("kapasitet er et tak per kant. Flytbevaring betyr at ingenting forsvinner i de mellomliggende nodene.")}</div>
            <h3>Spesialtilfeller</h3>
            <ul className="plain">
              <li><b>Antiparallelle kanter</b> {rt("($u \\to v$ og $v \\to u$): sett inn en ny node $v'$ på den ene kanten, slik at $(u, v')$ og $(v', v)$ får samme kapasitet som den gamle kanten. Da blir flyten den samme.")}</li>
              <li><b>Flere kilder eller sluk:</b> {rt("legg til en superkilde med kant til hver kilde, og et supersluk med kant fra hvert sluk. Kantene som er nye, får kapasitet $\\infty$.")}</li>
            </ul>
            <ExamSection ids={["e24a-12", "e23a-14"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Restnett og forøkende sti", C: function T12t2() {
        return (
          <div>
            <div className="rule"><b>Restkapasitet:</b> {rt("$c_f(u, v) = c(u, v) - f(u, v)$ framover. Bakover er $c_f(v, u) = f(u, v)$: det vi kan oppheve.")}</div>
            <div className="rule"><b>Restnettet</b> {rt("$G_f$ har bare kantene med positiv restkapasitet. Det kan finnes både en framoverkant og en bakoverkant mellom to noder.")}</div>
            <div className="rule"><b>Forøkende sti:</b> {rt("en sti fra [[teal:$s$]] til [[pink:$t$]] i restnettet. [[amber:Flaskehalsen]] er den minste restkapasiteten på stien. Så mye kan vi øke flyten med.")}</div>
            <div className="warn"><b>Viktig:</b> {rt("en bakoverkant ([[sky:↩]]) finnes bare fordi det allerede går flyt i den motsatte retningen. Den betyr at vi kan oppheve flyt. Det er ikke en ny kant i nettverket.")}</div>
            <div className="rule"><b>Antiparallelle kanter:</b> {rt("Har nettverket både u → v og v → u? Sett inn en ny node w midt på den ene kanten: u → w og w → v, begge med samme kapasitet som før. Da finnes det ingen to kanter motsatt vei.")}</div>
            <SimResidual />
            <Eks tittel={"Regneeksempel: flaskehalsen i to runder"}>
              <MSol steps={[
                { h: "første forøkende sti", goal: "stien $s \\to a \\to b \\to t$ og flaskehalsen", rows: [{ lab: "Restkapasiteter på stien", m: "c_f(s,a) = 2, \\quad c_f(a,b) = 1, \\quad c_f(b,t) = 2" }, { lab: "Flaskehalsen", m: "\\min(2, 1, 2) = 1" }], res: "Vi sender 1 enhet. Nå er $f(s,a) = 1$, $f(a,b) = 1$ og $f(b,t) = 1$." },
                { h: "andre sti bruker en bakoverkant", goal: "stien $s \\to b \\to a \\to t$", rows: [{ lab: "Restkapasiteter på stien", m: "c_f(s,b) = 2, \\quad c_f(b,a) = f(a,b) = 1, \\quad c_f(a,t) = 2" }, { lab: "Flaskehalsen", m: "\\min(2, 1, 2) = 1" }, { lab: "Framover øker flyten", m: "f(s,b) = 0 + 1 = 1, \\quad f(a,t) = 0 + 1 = 1" }, { lab: "Bakoverkanten opphever flyt på $a \\to b$", m: "f(a,b) = 1 - 1 = 0" }], res: "Flyten er nå $|f| = 2$. Kanten $a \\to b$ har flyt $0$ igjen." }
              ]} />
            </Eks>
            <div className="rule"><b>Huskeregel:</b> {rt("ny flyt legges til framover og trekkes fra bakover. Alle tall må holde seg innenfor kapasiteten og ha flytbevaring.")}</div>
            <ExamSection ids={["e25d-8", "e22d-13"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Ford–Fulkerson", C: function T12t3() {
        return (
          <div>
            <div className="rule"><b>Ford-Fulkerson-metoden:</b> {rt("så lenge det finnes en forøkende sti i restnettet, send flyt langs den. Når det ikke finnes flere, er flyten maksimal.")}</div>
            <div className="rule"><b>Valget av sti er ikke bestemt.</b> {rt("Metoden sier bare «finn en sti». Hvilken sti vi tar, kan avgjøre hvor mange runder vi trenger.")}</div>
            <PseudoBlock title="Ford-Fulkerson-Method(G, s, t)" lines={["initialize flow f to 0", "while there is an augm. path p in G_f", "\u00a0\u00a0augment flow f along p", "return f"]} />
            <PseudoBlock title="Ford-Fulkerson(G, s, t)" lines={["for each edge (u, v) ∈ G.E", "\u00a0\u00a0(u, v).f = 0", "while there is a path p from s to t in G_f", "\u00a0\u00a0c_f(p) = min{c_f(u, v): (u, v) is in p}", "\u00a0\u00a0for each edge (u, v) in p", "\u00a0\u00a0\u00a0\u00a0if (u, v) ∈ E", "\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0(u, v).f = (u, v).f + c_f(p)", "\u00a0\u00a0\u00a0\u00a0else (v, u).f = (v, u).f − c_f(p)", "return f"]} />
            <SimFFBad />
            <div className="warn"><b>Snubletråd:</b> {rt("med store kapasiteter kan en uheldig sti bare gi en liten økning hver runde. CLRS har et eksempel med kapasiteter på $10^6$, der stiene kan velges slik at det tar $2 \\cdot 10^6$ runder.")}</div>
            <h3>Heltallsteoremet</h3>
            <div className="rule"><b>Heltallsteoremet:</b> {rt("hvis alle kapasitetene er heltall, finnes det en maks-flyt der alle flytverdiene er heltall. Ford-Fulkerson med heltallskapasiteter gir en heltallig flyt, fordi hver flaskehals er et heltall.")}</div>
            <ExamSection ids={["e22d-12", "e26a-11"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Edmonds-Karp", C: function T12t4() {
        return (
          <div>
            <div className="rule"><b>Edmonds-Karp:</b> {rt("Ford-Fulkerson der stien finnes med [[sky:BFS]]. BFS gir stien med færrest kanter, så den er alltid den korteste i antall kanter.")}</div>
            <div className="rule"><b>Hva er forskjellen fra Ford-Fulkerson?</b> {rt("Bare hvordan stien velges. Ford-Fulkerson kan velge en hvilken som helst forøkende sti. Edmonds-Karp velger den med færrest kanter, og lysarkene har ingen egen pseudokode for den. Simuleringen under viser stiene steg for steg.")}</div>
            <SimEKA />
            <table className="tab">
              <thead><tr><th>Samme nettverk</th><th>Ford-Fulkerson (uheldige stier)</th><th>Edmonds-Karp (BFS)</th></tr></thead>
              <tbody>
                <tr><td>Antall runder</td><td>{rt("4")}</td><td>{rt("2")}</td></tr>
                <tr><td>Stier</td><td>{rt("$s a b t$, $s b a t$, $s a t$, $s b t$")}</td><td>{rt("$s a t$, $s b t$")}</td></tr>
                <tr><td>Flaskehals per runde</td><td>{rt("1, 1, 1, 1")}</td><td>{rt("2, 2")}</td></tr>
                <tr><td>Maks-flyt</td><td>{rt("4")}</td><td>{rt("4")}</td></tr>
              </tbody>
            </table>
            <div className="rule"><b>Hvorfor er det viktig?</b> {rt("Edmonds-Karp har høyst $O(VE)$ runder, uansett kapasiteter. Ford-Fulkerson har ingen slik garanti, så kjøretiden kan avhenge av verdien $|f^*|$.")}</div>
            <h3>Et større eksempel</h3>
            <p>{rt("Nettverket under er fra CLRS. Edmonds-Karp finner tre forøkende stier, og maks-flyten er $23$.")}</p>
            <SimEdmondsKarp />
            <ExamSection ids={["e22d-17", "e23d-6", "e25d-17"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Minimalt snitt", C: function T12t5() {
        return (
          <div>
            <div className="rule"><b>Snitt</b> {rt("$(S, T)$: en deling av nodene i to mengder, der [[teal:$s$]] er i $S$ og [[pink:$t$]] er i $T$.")}</div>
            <div className="rule"><b>Kapasiteten til snittet</b> {rt("$c(S, T)$ er summen av kapasitetene på kantene fra $S$ til $T$. Kanter fra $T$ til $S$ teller ikke.")}</div>
            <div className="rule"><b>Netto flyt over et snitt:</b> {rt("$f(S, T) = \\sum_{u \\in S} \\sum_{v \\in T} f(u, v) - \\sum_{u \\in S} \\sum_{v \\in T} f(v, u)$. Lemma 24.4: $f(S, T) = |f|$ for alle snitt. Korollar 24.5: $|f| \\le c(S, T)$.")}</div>
            <div className="rule"><b>Maks-flyt/min-snitt-teoremet:</b> {rt("maks-flyten er lik den minste kapasiteten av alle snitt.")}</div>
            <SimMinCut />
            <h3>Hvorfor er det sant?</h3>
            <ul className="plain">
              <li>{rt("Derfor er maks-flyt $\\leq$ min-snitt: flyten over et snitt er $|f|$, og den er aldri større enn $c(S, T)$.")}</li>
              <li>{rt("Når Ford-Fulkerson stopper, er nodene som kan nås fra [[teal:$s$]] i restnettet en mengde $S$. Alle kanter fra $S$ til $T$ er fulle, og ingen kant fra $T$ til $S$ har flyt. Flyten er da lik kapasiteten.")}</li>
            </ul>
            <div className="warn"><b>Snubletråd:</b> {rt("kapasiteten teller bare kanter fra $S$ til $T$. En kant fra $T$ til $S$ har ingen betydning for kapasiteten, men flyt der må være null.")}</div>
            <ExamSection ids={["e22d-20"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Bipartitt matching", C: function T12t6() {
        return (
          <div>
            <div className="rule"><b>Bipartitt graf:</b> {rt("nodene kan deles i to grupper, $L$ og $R$, slik at alle kanter går fra $L$ til $R$.")}</div>
            <div className="rule"><b>Matching:</b> {rt("et sett kanter der hver node er med høyst én gang. En [[sky:maksimal matching]] har flest mulig kanter.")}</div>
            <h3>Reduksjon til maks-flyt</h3>
            <ol className="plain">
              <li>{rt("Legg til en kilde [[teal:$s$]] med kant til hver node i $L$, og et sluk [[pink:$t$]] med kant fra hver node i $R$.")}</li>
              <li>{rt("Gi alle kanter kapasitet $1$. Da kan hver node bare brukes én gang.")}</li>
              <li>{rt("Løs maks-flyt. Maks-flyten er antall par.")}</li>
              <li>{rt("Kantene mellom $L$ og $R$ med flyt $1$ er matchingen. Heltallsteoremet gir at flyten er $0$ eller $1$ på hver kant.")}</li>
            </ol>
            <SimBipMatch />
            <Eks tittel={"Regneeksempel: fra 2 par til 3 par"}>
              <MSol steps={[
                { h: "to par fra en tilfeldig start", goal: "antall par etter de to første parene", rows: [{ lab: "Flyt fra s til L-nodene", m: "f(s,L_1) + f(s,L_3) = 1 + 1 = 2" }], res: "To par: $L_1$–$R_1$ og $L_3$–$R_2$. $L_2$ er ennå ikke matchet." },
                { h: "forøkende sti gir ett par til", goal: "flytverdien etter stien", rows: [{ lab: "Flaskehalsen i stien $s \\to L_2 \\to R_1 \\to L_1 \\to R_2 \\to L_3 \\to R_3 \\to t$", m: "\\min(1, 1, 1, 1, 1, 1, 1) = 1" }, { lab: "Ny flytverdi", m: "|f| = 2 + 1 = 3" }], res: "Tre par. Kanten $L_1$–$R_1$ er nå tom, og $L_2$–$R_1$ er med." }
              ]} />
            </Eks>
            <div className="warn"><b>Snubletråd:</b> {rt("antall par er maks-flyten, ikke summen av kapasitetene. Alle kantene har kapasitet 1, så summen av kapasitetene er ikke svaret.")}</div>
            <h3>Flere reduksjoner</h3>
            <div className="rule"><b>Ferieplan på legekontor:</b> {rt("hver lege kan jobbe $c$ feriedager i alt, og høyst én dag per ferie. Kilden får kant til hver lege med kapasitet $c$. Hver lege og hver ferie får en egen node, med kapasitet 1 på kanten inn og kanten ut. Feriedagene får kant til sluket med kapasitet 1. Maks-flyten er lik antall feriedager hvis alle dagene kan dekkes.")}</div>
            <div className="rule"><b>Bildesegmentering:</b> {rt("hver piksel er en node. Kanten fra [[teal:$s$]] er forgrunnsaktighet, kanten til [[pink:$t$]] er bakgrunnsaktighet, og kanter mellom naboer har stor kapasitet når pikslene er like. Et minimalt snitt skiller forgrunn fra bakgrunn.")}</div>
            <div className="rule"><b>Veisperring:</b> {rt("veinettet settes opp som en flytgraf, der kostnaden for en sperring er kapasiteten. Et minimalt snitt gir den billigste omringingen.")}</div>
            <div className="rule"><b>Baseball-eliminasjon (lysark 101–116):</b> {rt("kan et lag fortsatt vinne? Hver kamp som gjenstår, er en node med tilbud 1. Hvert lag er en node med kapasitet til sluket. Vi har løst problemet hvis flyten fyller alle kantene fra kampene.")}</div>
            <ExamSection ids={["e23a-17", "e24d-19"]} />
          </div>
        );
      }
    },
    {
      id: 7, title: "Kjøretid, korrekthet og forskjeller", C: function T12t7() {
        return (
          <div>
            <RuntimeDerivation title="EDMONDS-KARP" code={[["1–2", "f = 0 på alle kanter"], ["3", "while BFS finner sti p i G_f"], ["4", "c_f(p) = min over p"], ["5–8", "for each edge in p: øk eller reduser f"]]} cols={["Antall ganger"]} lineColors={{ "1–2": "blue", "3": "purple", "4": "teal", "5–8": "orange" }} rows={[{ line: "1–2", code: "f = 0", counts: ["$|E|$"], why: "én gang per kant" }, { line: "3", code: "while BFS finner sti", counts: ["$O(VE)$"], why: "Edmonds-Karp har høyst $O(VE)$ forøkende stier, og hver BFS koster $O(V + E)$" }, { line: "4", code: "c_f(p) = min", counts: ["$O(VE)$"], why: "én gang per forøkende sti" }, { line: "5–8", code: "øk eller reduser f", counts: ["$O(VE) \\cdot O(E)$"], why: "stien har høyst $|E|$ kanter" }]} sums={["[[blue:$O(E)$]] + [[purple:$O(VE) \\cdot O(V + E)$]] + [[orange:$O(VE) \\cdot O(E)$]] = $O(VE^2)$"]} result="$O(VE^2)$. Dette er den kjente grensen for Edmonds-Karp. Du må kjenne resultatet, og ikke beviset." />
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Kjøretid</th><th>Merknad</th></tr></thead>
              <tbody>
                <tr><td><b>Ford-Fulkerson</b> (vilkårlig sti)</td><td>{rt("$O(E \\cdot \\lvert f^* \\rvert)$")}</td><td>{rt("avhenger av verdien $|f^*|$, ikke bare av størrelsen på grafen")}</td></tr>
                <tr><td><b>Edmonds-Karp</b> (BFS)</td><td>{rt("$O(VE^2)$")}</td><td>{rt("uavhengig av kapasitetene")}</td></tr>
                <tr><td><b>Bipartitt matching</b> med flyt</td><td>{rt("$O(VE)$")}</td><td>{rt("flyten er høyst $V$, og kapasitetene er $1$")}</td></tr>
              </tbody>
            </table>
            <h3>Korrekthet</h3>
            <ul className="plain">
              <li>{rt("Når stien ikke finnes lenger, er flyten maksimal. Det følger av maks-flyt/min-snitt-teoremet.")}</li>
              <li>{rt("Med heltallskapasiteter er kjøretiden begrenset av $|f^*|$, og flyten blir heltallig.")}</li>
            </ul>
            <div className="warn"><b>Ford-Fulkerson kan gå evig:</b> {rt("med irrasjonale kapasiteter kan metoden fortsette uten å bli ferdig, og den kan nærme seg en flyt som ikke er maksimal. Edmonds-Karp har ikke dette problemet, siden antall runder er $O(VE)$ uansett kapasiteter.")}</div>
            <div className="rule"><b>Forskjeller:</b> {rt("Ford-Fulkerson er en metode der stien kan velges fritt. Edmonds-Karp er en konkret valgregel (BFS), og den gir en garantert kjøretid.")}</div>
          </div>
        );
      }
    },
    {
      id: 8, title: "Eksamensrepetisjon", C: function T12t8() {
        return (
          <div>
            <h3>Begreper</h3>
            <table className="tab">
              <thead><tr><th>Begrep</th><th>Enkel forklaring</th></tr></thead>
              <tbody>
                <tr><td><b>{rt("[[teal:$s$]], [[pink:$t$]]")}</b></td><td>{rt("kilden der flyten starter, og sluket der den ender.")}</td></tr>
                <tr><td><b>{rt("[[amber:$c(u, v)$]], [[brown:$f(u, v)$]]")}</b></td><td>{rt("kapasitet og flyt på kanten. Det er alltid $0 \\leq f \\leq c$.")}</td></tr>
                <tr><td><b>{rt("$|f|$")}</b></td><td>{rt("flytverdien: det som går ut fra $s$.")}</td></tr>
                <tr><td><b>{rt("$c_f(u, v)$, $G_f$")}</b></td><td>{rt("restkapasitet og restnett. Framover er $c - f$, bakover er $f$.")}</td></tr>
                <tr><td><b>Forøkende sti</b></td><td>{rt("sti fra $s$ til $t$ i restnettet. Flaskehalsen er den minste restkapasiteten.")}</td></tr>
                <tr><td><b>Snitt $(S, T)$</b></td><td>{rt("deling med $s$ i $S$ og $t$ i $T$. Kapasiteten er kanter fra $S$ til $T$.")}</td></tr>
                <tr><td><b>Matching</b></td><td>{rt("kanter der hver node er med høyst én gang.")}</td></tr>
              </tbody>
            </table>
            <h3>Algoritmer</h3>
            <table className="tab">
              <thead><tr><th>Algoritme</th><th>Beste</th><th>Gjennomsnittlig</th><th>Verste</th></tr></thead>
              <tbody>
                <tr><td><b>Ford-Fulkerson</b></td><td>{rt("$O(E \\cdot \\lvert f^* \\rvert)$")}</td><td>{rt("$O(E \\cdot \\lvert f^* \\rvert)$")}</td><td>{rt("$O(E \\cdot \\lvert f^* \\rvert)$")}</td></tr>
                <tr><td><b>Edmonds-Karp</b></td><td>{rt("$O(VE^2)$")}</td><td>{rt("$O(VE^2)$")}</td><td>{rt("$O(VE^2)$")}</td></tr>
                <tr><td><b>Bipartitt matching</b> (flyt)</td><td>{rt("$O(VE)$")}</td><td>{rt("$O(VE)$")}</td><td>{rt("$O(VE)$")}</td></tr>
              </tbody>
            </table>
            <h3>Fremgangsmåte</h3>
            <ul className="plain">
              <li><b>Maks-flyt:</b> {rt("start med $f = 0$. Finn en forøkende sti i restnettet med BFS. Send flaskehalsen. Gjenta til stien ikke finnes.")}</li>
              <li><b>Minimalt snitt:</b> {rt("kjør maks-flyt. Nodene som kan nås fra $s$ i restnettet, er $S$. Kapasiteten til $(S, T)$ er maks-flyten.")}</li>
              <li><b>Bipartitt matching:</b> {rt("legg til $s$ og $t$, sett alle kapasiteter til $1$, og løs maks-flyt. Kantene med flyt $1$ er matchingen.")}</li>
              <li><b>Antiparallelle kanter:</b> {rt("sett inn en ny node på den ene kanten.")}</li>
            </ul>
            <h3>Eksamensfeller</h3>
            <ul className="plain">
              <li><b>Restnettet:</b> {rt("forøkende stier finnes i restnettet, ikke i flytnettet. Bakoverkanter er med.")}</li>
              <li><b>Flytverdi:</b> {rt("$|f|$ er det som går ut fra $s$, og ikke summen av alle flyter i nettet.")}</li>
              <li><b>Edmonds-Karp:</b> {rt("BFS gir korteste sti i antall kanter. DFS gir ingen slik garanti.")}</li>
              <li><b>Snitt:</b> {rt("kapasiteten teller kanter fra $S$ til $T$. Snittet må ha $s$ i $S$ og $t$ i $T$.")}</li>
              <li><b>Matching:</b> {rt("antall par er maks-flyten, og ikke summen av kapasitetene.")}</li>
            </ul>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_12 = LECTURE12;

