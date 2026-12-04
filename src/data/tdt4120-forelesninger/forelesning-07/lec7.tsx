// @ts-nocheck
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { Mac5 } from "../forelesning-05/lec5-mac";
import { SimFraksjonell } from "./lec7-simuleringer";
import { SimActivitySelector, SimHuffman } from "./lec7-slide-sim";
import { SimDecode } from "./lec7-decode";
import { SimDrink } from "./lec7-drink";
import { CoinFig, ExchangeFig, ActCounterFig, HuffBytteFig, HuffProblemFig, AntenneFig } from "./lec7-figurer";
import { VCODE7, WIN7 } from "./lec7-farger";

// ---------- Forelesning 7: Grådige algoritmer ----------
// Pensum: kap. 15 i CLRS 4. utgave (innledning og 15.1–15.3). Læringsmål G1–G4 (pensumheftet, side 9).
// Lysarkene (forelesn07_kort) styrer rekkefølgen og pseudokoden for Greedy-Activity-Selector, Rec-Act-Sel, Huffman og Decode-PFC.
// Den fraksjonelle ryggsekken har ingen pseudokode på lysarkene. Stabil matching (Gale–Shapley) er ikke i G1–G4, og er utelatt.
// Eksamensoppgaven om antenner (e26a-19) ligger under tema 1 (grådig valg): den grådige sjekken er det som skal forstås.
// Temainndelingen følger lysarkene (side 4): 1 Grådighet, 2 Fraksjonell ryggsekk, 3 Aktivitetsutvelgelse, 4 Huffman.
// Øving 7 og eksamensrepetisjon er tema 5 og 6. Stabil matching (Gale–Shapley) er ikke i G1–G4, og er utelatt.
//
// Prinsippet for hvert tema: først det eleven må kunne, og hvorfor. Så figur eller simulering. Så korte setninger
// som forklarer hvorfor hvert valg er riktig. Bare formelle bevis og utledninger står i sammenleggbare bokser.

// Sammenleggbar boks: bare for utledninger og formelle bevis. Intuisjonen står alltid synlig.
function Fordyp({ tittel, children }) {
  return (
    <details className="fl-fold">
      <summary>{rt(tittel)}</summary>
      <div className="fl-fold-body">{children}</div>
    </details>
  );
}

// Hva du må kunne, og hvorfor. Den første linjen leser du alltid.
function Maa({ kunne, hvorfor }) {
  return (
    <div className="rule">
      <b>Må kunne:</b> {rt(kunne)}
      <div className="muted" style={{ fontSize: 14, marginTop: 2 }}><b>Hvorfor:</b> {rt(hvorfor)}</div>
    </div>
  );
}

// Eksamenstrikset for temaet: hvordan du kjenner igjen oppgaven.
function Trikset({ children }) {
  return <div className="rule"><b>Eksamenstrikset:</b> {rt(children)}</div>;
}

// Lysarkets pseudokode for Rec-Act-Sel (lysark 90–99). Vises i Mac-kodevindu, med hele koden synlig.
export const REC_ACT_CODE = [
  { hdr: true, t: "Rec-Act-Sel(s, f, k, n)" },
  { n: "1", ln: 1, t: "m = k + 1" },
  { n: "2", ln: 2, t: "while m ≤ n and s[m] < f[k]" },
  { n: "3", ln: 3, t: "  m = m + 1" },
  { n: "4", ln: 4, t: "if m ≤ n" },
  { n: "5", ln: 5, t: "  S = Rec-Act-Sel(s, f, m, n)" },
  { n: "6", ln: 6, t: "  return {a_m} ∪ S" },
  { n: "7", ln: 7, t: "else return ∅" }
];

// Motseksempel før bevis (tidligere tema 5). En grådig regel avvises med ett lite motseksempel.
function Motseksempel() {
  return (
          <div>
            <p><b>Slik avgjør du om en grådig regel er riktig:</b></p>
            <ol className="plain">
              <li>Prøv først et <b>lite motseksempel</b> med 2–4 elementer. Finner du ett, er regelen feil.</li>
              <li>Finner du ikke ett, må du vise to ting: <b>grådighetsegenskapen</b> (bytte eller forsprang) og <b>optimal delstruktur</b> (resten løses optimalt etter det første valget).</li>
            </ol>
            <h3>Kortest først feiler</h3>
            <p>Regelen «ta den kortest aktiviteten» virker rimelig, men den feiler her:</p>
            <ActCounterFig />
            <p>Med «kortest først» velger vi M, og da får vi bare én aktivitet. Med «tidligst slutt» velger vi L og R, og da får vi to.</p>
            <h3>Verdi endrer regelen (eksamen-type: øving 7, oppgave 7)</h3>
            <p>Tidligst slutt er riktig når alle aktiviteter er like verdt. Med verdi kan den som slutter tidligst være den minst verdifulle:</p>
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th>Aktivitet</th><th>Start</th><th>Slutt</th><th>Verdi</th></tr></thead>
              <tbody>
                <tr><td>a</td><td>1</td><td>4</td><td>3</td></tr>
                <tr><td>b</td><td>2</td><td>5</td><td>5</td></tr>
              </tbody>
            </table></div>
            <p>{rt("Regelen velger $a$ (verdi 3), og overlapp gjør at vi bare kan ta én. Men $b$ gir 5. Motseksempel: svaret er nei.")}</p>
            <h3>Tidsfrist: sorter etter frist og sett inn (eksamen-type: øving 7, oppgave 9)</h3>
            <p>{rt("Fire rom, gitt som (frist, vasketid): $1$ (8, 3), $2$ (11, 8), $3$ (7, 2) og $4$ (4, 3). Regelen «sorter etter frist, og sett hvert rom på det seneste ledige før fristen» gir bare to rom. Tre rom er mulig: $4$ på $0$–$3$, $3$ på $3$–$5$, og $1$ på $5$–$8$. Motseksempel: svaret er nei.")}</p>
            <h3>0-1-ryggsekken: samme regel, annen oppgave</h3>
            <p>{rt("Den grådige regelen fra tema 2 feiler når gjenstander ikke kan deles. Med kapasitet $W = 50$:")}</p>
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th>Gjenstand</th><th>Vekt</th><th>Verdi</th><th>Verdi per kilo</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>10</td><td>60</td><td>6</td></tr>
                <tr><td>2</td><td>20</td><td>100</td><td>5</td></tr>
                <tr><td>3</td><td>30</td><td>120</td><td>4</td></tr>
              </tbody>
            </table></div>
            <ul className="plain">
              <li>{rt("Grådig etter verdi per kilo: gjenstand 1 og 2 gir vekt 30 og verdi 160. Gjenstand 3 får ikke plass, så vi får $160$.")}</li>
              <li>{rt("Optimalt: gjenstand 2 og 3, med vekt 50 og verdi $100 + 120 = 220$.")}</li>
            </ul>
            <p>Det grådige valget låser oss til gjenstand 1. I 0-1-varianten sammenligner dynamisk programmering verdien med og uten hver gjenstand, for hver gjenværende kapasitet.</p>
            <Trikset>Ser du «hele gjenstander», «ja eller nei», eller «velg blant alle»? Lag et motseksempel før du bruker grådighet. Er motseksemplet et tall du kan regne ut, er regelen feil.</Trikset>
            <ExamSection ids={["o7-4", "o7-7", "o7-9"]} />
          </div>
  );
}

// Grådig eller DP? Sammenligning og huskeregel (tidligere tema 6). Vises i eksamensrepetisjonen.
function GrådigEllerDP() {
  return (
          <div>
            <Maa kunne="forklare forskjellen mellom å ta ett valg med en gang og å prøve alle valg og lagre svarene, og velge metode for en oppgave." hvorfor="valget avgjør om vi kan bruke en rask regel, eller må bygge en tabell. Forskjellen er et av de viktigste eksamenspoengene." />
            <p>Begge metodene løser problemer ved å dele opp i delproblemer. Forskjellen er <b>når</b> vi velger.</p>
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th></th><th><span style={{ color: "#2563eb" }}>Grådig</span></th><th><span style={{ color: "#7c3aed" }}>Dynamisk programmering</span></th></tr></thead>
              <tbody>
                <tr><td><b>Valg</b></td><td>{rt("Ett valg, tatt med én gang")}</td><td>{rt("Prøv alle valg, og velg det beste")}</td></tr>
                <tr><td><b>Delinstanser</b></td><td>{rt("Løs én mindre instans")}</td><td>{rt("Beregn delinstansene som trengs")}</td></tr>
                <tr><td><b>Tabell</b></td><td>{rt("Ingen tabell med delproblemløsninger")}</td><td>{rt("Svar på delinstanser lagres")}</td></tr>
                <tr><td><b>Når</b></td><td>{rt("Når grådighetsegenskapen og optimal delstruktur gjelder")}</td><td>{rt("Når optimal delstruktur og overlappende delinstanser gjelder")}</td></tr>
              </tbody>
            </table></div>
            <h3>Samme problem, to metoder</h3>
            <p>{rt("Fraksjonell ryggsekk er grådig: vi kan dele gjenstander, og valget er sikkert. 0-1-ryggsekk er DP: vi kan ikke dele, og hvert valg må sammenlignes med alternativet.")}</p>
            <p>{rt("Aktivitetsutvelgelse er grådig, fordi det første valget alltid er trygt. Stavkutting fra forelesning 6 er DP, fordi en kutt-løsning kan bli best først når vi har prøvd flere kutt.")}</p>
            <div className="rule"><b>Huskeregel:</b> {rt("Kan du bevise et trygt valg og optimal delstruktur? Da kan du løse én rest. Når du må sammenligne alternativer og delinstansene overlapper, kan DP gjenbruke svarene.")}</div>
            <Trikset>Grådighet velger først og løser én rest. Dynamisk programmering bruker verdiene fra flere delinstanser for å sammenligne valg. Et motseksempel avviser den foreslåtte grådige regelen.</Trikset>
          </div>
  );
}

export const LECTURE7 = {
  no: "7", title: "Grådige algoritmer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Grådighet: hva er det?", C: function T7t1() {
        return (
          <div>
            <Maa kunne="forklare hva et grådig valg er, og hvorfor det beste valget akkurat nå ikke alltid gir den beste løsningen totalt. Gjøre designmetoden i tre steg." hvorfor="G1 og G2. Alle de andre temaene bruker det samme resonnementet." />
            <h3>Slik konstruerer du en grådig algoritme</h3>
            <ol className="plain">
              <li>Gjør problemet om til ett valg og en mindre instans (X5).</li>
              <li>Foreslå en regel, og prøv et motseksempel med 3–4 elementer.</li>
              <li>Vis grådighetsegenskapen med et bytteargument.</li>
              <li>Vis optimal delstruktur: en bedre løsning på resten måtte også forbedret hele løsningen.</li>
              <li>Regn ut kjøretiden, inkludert eventuell sortering.</li>
            </ol>
            <p>Har målet form «størst mulig minste avstand» eller «minst mulig største verdi»? Gjør det om til et ja/nei-spørsmål: kan vi få til verdien d? Svaret på ja/nei-spørsmålet er ofte grådig å sjekke, og da kan vi søke binært på d (tema 3).</p>
            <h3>Problemet</h3>
            <p>Vi skal betale 6 kr med så få mynter som mulig. Vi har mynter på 1, 3 og 4 kr, og ubegrenset antall av hver.</p>
            <p>En grådig algoritme gjør <b>ett valg om gangen</b>. Den tar det som ser best ut akkurat nå, og løser det som er igjen som en mindre instans av samme problem. Den ser aldri tilbake.</p>
            <p>Hvorfor går det ikke alltid bra? Se på mynter 1, 3 og 4, og beløpet 6:</p>
            <CoinFig />
            <p>Grådig tar 4 først, fordi det er størst. Så må vi ta 1 og 1, altså tre mynter. Men 3 og 3 gir også 6, med to mynter. <b>Det lokalt beste valget var ikke det globalt beste.</b> Den grådige regelen er bare riktig når vi kan bevise at valget aldri skader.</p>
            <h3>Designmetoden i tre steg</h3>
            <ol className="plain">
              <li>Formuler problemet slik at vi gjør <b>ett valg</b>, og det blir ett mindre delproblem.</li>
              <li><b>Grådighetsegenskapen:</b> det finnes en optimal løsning som tar det grådige valget.</li>
              <li><b>Optimal delstruktur:</b> resten av en optimal løsning er optimal for delproblemet.</li>
            </ol>
            <p>Steg 2 og 3 må begge være på plass. Grådighetsegenskapen alene sier bare at <i>det første</i> valget er trygt.</p>
            <div className="warn"><b>Snubletråd:</b> grådighetsegenskapen gir ikke optimalitet alene. Du trenger også optimal delstruktur, slik at vi kan fortsette å velge grådig.</div>
            <h3>Motseksempel før bevis</h3>
            <Motseksempel />
            <Trikset>Har oppgaven en tabell eller liste der du skal velge ut noe, og et valg som kan gjøres med én gang? Tenk grådig først. Prøv et lite motseksempel før du stoler på regelen.</Trikset>
            <ExamSection ids={["e18a-4", "e26a-19", "o7-2", "o7-3"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Fraksjonell ryggsekk", C: function T7t2() {
        return (
          <div>
            <Maa kunne="velge gjenstander etter verdi per kilo, ta en brøkdel hvis den neste gjenstanden bare delvis får plass." hvorfor="G3. Eksamen 2026 aug. 9 er akkurat denne oppgaven, og den er tydelig med tall." />
            <p><b>Problemet:</b> {rt("Velg andeler av gjenstander med positiv vekt $w$ og ikke-negativ verdi $v$. Maksimer totalverdien innenfor kapasitet $W$.")}</p>
            <h3>Drinkproblemet</h3>
            <p>Vi har tre flasker med ulik drikke, og et glass som rommer 6 l. Hvilken drikke skal glasset få, for mest mulig verdi?</p>
            <SimDrink />
            <h3>Problemet og løsningen</h3>
            <SimFraksjonell />
            <h3>Hvorfor ta høyest verdi per kilo?</h3>
            <p>Hvert kilo i sekken bør være så verdifullt som mulig. Hvis vi har et kilo av en gjenstand med lav verdi per kilo, kan vi bytte det mot et kilo av en med høyere verdi per kilo. Vekten er den samme, og verdien går ikke ned. Ta mest mulig av den med høyest verdi per kilo først.</p>
            <div className="rule"><b>Slik løser du oppgaven:</b> {rt("1) regn ut $v/w$ for hver gjenstand. 2) sorter synkende. 3) ta hele gjenstander til neste ikke får plass. 4) ta akkurat det som får plass, eller stopp hvis alle gjenstander er brukt.")}</div>
            <Fordyp tittel="Korrekthet: bytteargument (formelt)">
              <p>{rt("La $g$ ha størst verdi per kilo. Målet er å ta $\\min(w_g,W)$ kilo av den. Start med en optimal sekk: fyll eventuell ledig plass med $g$, og bytt deretter like mye vekt fra andre gjenstander til $g$ til målet er nådd. Ved lik kilopris er byttet også trygt.")}</p>
              <p>Etter valget må resten være optimal for den ledige kapasiteten. Ellers kunne vi byttet inn en bedre rest og økt totalverdien.</p>
            </Fordyp>
            <p><b>Kjøretid:</b> {rt("Med flettesortering tar det $\\Theta(n\\lg n)$. Gjennomgangen tar høyst $O(n)$.")}</p>
            <Fordyp tittel="Slik finner du kjøretiden">
              <RuntimeDerivation title="fraksjonell ryggsekk" code={[["1", "sorter etter v[i] / w[i], synkende"], ["2", "rest = W"], ["3", "for hver gjenstand i sortert rekkefølge"], ["4", "  ta med min(w[i], rest) av gjenstand i"], ["5", "  rest = rest − min(w[i], rest)"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink" }} rows={[{ line: "1", code: "sorter etter kilopris", counts: ["$\\Theta(n \\lg n)$"], why: "med flettesortering" }, { line: "2", code: "rest = W", counts: ["1"], why: "konstant" }, { line: "3", code: "for hver gjenstand", counts: ["$n$"], why: "én runde per gjenstand" }, { line: "4", code: "ta med så mye vi får plass til", counts: ["$n$"], why: "konstant arbeid" }, { line: "5", code: "rest = rest − …", counts: ["$n$"], why: "konstant arbeid" }]} sums={["[[blue:$\\Theta(n \\lg n)$]] + [[purple:$1$]] + [[teal:$n$]] + [[orange:$n$]] + [[pink:$n$]] = [[green:$\\Theta(n \\lg n)$]]"]} result={"$\\Theta(n \\lg n)$."} />
            </Fordyp>
            <Trikset>Ordene «brøk», «del», «kontinuerlig» eller «fraksjonell» betyr grådig etter verdi per kilo. Når gjenstander må tas hele, kan verdi per kilo gi feil valg. Se moteksemplet i tema 1 og DP-løsningen i forelesning 6.</Trikset>
            <ExamSection ids={["e26a-9"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Aktivitetsutvelgelse", C: function T7t3() {
        return (
          <div>
            <Maa kunne="velge aktiviteten som slutter tidligst og ikke overlapper de valgte, følge algoritmen på en tabell, og forklare hvorfor input må være sortert etter sluttid." hvorfor="G3. Øving og eksamen gir en tabell med starttider og sluttider, og du må kjøre algoritmen på den." />
            <p><b>Problemet:</b> {rt("Gitt aktiviteter med start $s$ og slutt $f>s$, velg flest mulig uten overlapp. Neste aktivitet kan starte akkurat ved forrige sluttid.")}</p>
            <SimActivitySelector />
            <h3>Hvorfor den som slutter tidligst?</h3>
            <p>Den aktiviteten som slutter tidligst, etterlater mest tid til de andre. Når vi har valgt den, blir det bare aktiviteter som starter etter den som er igjen. Se «Motseksempel før bevis» under tema 1 for hva som skjer hvis vi velger den korteste i stedet.</p>
            <h3>Hvorfor er det riktig? (bytte)</h3>
            <p>{rt("Anta en optimal løsning som ikke tar den første aktiviteten $a_1$. Bytt den første aktiviteten i løsningen med $a_1$. Siden $a_1$ slutter tidligst, overlapper den ikke noe som kommer etter. Løsningen har like mange aktiviteter, så den er fortsatt optimal. Hvis vi kunne valgt flere fra resten, kunne vi beholdt førstevalget og forbedret hele planen.")}</p>
            <ExchangeFig />
            <Fordyp tittel="Den rekursive versjonen (lysark 90–99)">
              <p>{rt("Rec-Act-Sel velger den første lovlige aktiviteten etter $a_k$, og løser resten rekursivt. Ved start kan $a_k$ være en fiktiv aktivitet som slutter før alle andre starter. Den iterative versjonen tar de samme valgene. I simuleringen velger begge $a_1$, $a_4$, $a_8$ og $a_{11}$.")}</p>
              <Mac5 lines={REC_ACT_CODE} active={[]} title="Rec-Act-Sel(s, f, k, n)" varColors={VCODE7} winVars={WIN7} codeFont="clamp(12px, 2.4vw, 15px)" />
            </Fordyp>
            <p><b>Kjøretid:</b> {rt("$\\Theta(n)$ for den iterative skanningen etter sortering på sluttid. Med flettesortering blir totalen $\\Theta(n\\lg n)$. Rekursjonen går bare fremover, så hvert intervall sjekkes høyst én gang.")}</p>
            <Fordyp tittel="Slik finner du kjøretiden">
              <RuntimeDerivation title="aktivitetsutvelgelse" code={[["1", "A = {a1}"], ["2", "k = 1"], ["3", "for m = 2 to n"], ["4", "  if s[m] ≥ f[k]"], ["5", "    A = A ∪ {a_m}"], ["6", "    k = m"], ["7", "return A"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green", "7": "blue" }} rows={[{ line: "1", code: "A = {a1}", counts: ["1"], why: "konstant" }, { line: "2", code: "k = 1", counts: ["1"], why: "konstant" }, { line: "3", code: "for m = 2 to n", counts: ["$n - 1$"], why: "én runde per aktivitet" }, { line: "4", code: "if s[m] ≥ f[k]", counts: ["$n - 1$"], why: "én sjekk per runde" }, { line: "5", code: "A = A ∪ {a_m}", counts: ["$\\le n - 1$"], why: "høyst én gang per aktivitet" }, { line: "6", code: "k = m", counts: ["$\\le n - 1$"], why: "følger linje 5" }, { line: "7", code: "return A", counts: ["1"], why: "konstant" }]} sums={["[[teal:$n - 1$]] + [[orange:$n - 1$]] + [[pink:$\\le n - 1$]] + [[green:$\\le n - 1$]] = [[green:$\\Theta(n)$]] gitt sortering"]} result={"$\\Theta(n)$ gitt sortering."} />
            </Fordyp>
            <h3>Samme idé på avstander: antenner (eksamen 2026, oppgave 19)</h3>
            <p>{rt("Vi har $n$ punkter i en tunnel, og skal velge $k$ for antenner. Den minste avstanden mellom to antenner skal være så stor som mulig. Det er ikke en aktivitetsoppgave, men målet har samme form: velg så mye som mulig, med en avstandsregel.")}</p>
            <p>{rt("Gjør det om til ja/nei: kan vi få $k$ antenner med avstand minst $d$? Testen er grådig: ta første punkt, og deretter det første punktet som er minst $d$ lenger fram. Vi taper aldri på å ta det første punktet.")}</p>
            <AntenneFig />
            <p>{rt("Svaret på ja/nei-spørsmålet er monotont i $d$: er $d$ mulig, er også mindre $d$ mulig. Da kan vi søke binært over $d$ i $1 \\ldots m$, og få $\\Theta(n \\lg m)$ totalt, som oppgaven krever.")}</p>
            <Trikset>En tabell med starttider og sluttider, og et spørsmål om flest mulig som ikke overlapper. Sorter etter sluttid, først, og kjør algoritmen linje for linje.</Trikset>
            <ExamSection ids={["e23d-11", "o7-5", "o7-6"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Huffman-koder", C: function T7t4() {
        return (
          <div>
            <Maa kunne="forklare hvorfor vanlige tegn bør ha korte koder, bygge Huffman-treet ved å slå sammen de to minste, lese av koder fra treet og dekode en bitstreng, og regne ut antall bit." hvorfor="G4. Oppgavene spør om koden for ett tegn, om dekoding, eller om antall bit i en fil." />
            <p><b>Problemet:</b> vi vil kode tegn som bits, og få teksten så kort som mulig. Med fast lengde trenger fire tegn to bit hver. Men D er mye vanligere enn A. Da er det bedre å gi D en kort kode og A en lang. Det kalles variabel lengde.</p>
            <HuffProblemFig />
            <p><b>Prefiksfri kode:</b> ingen kode er begynnelsen på en annen. Da kan vi lese bitene uten skilletegn. Treet gjør dette synlig: <b>venstre kant er 0, høyre kant er 1</b>, og koden for et tegn er bitene fra roten ned til bladet.</p>
            <h3>Dekoding: les koden fra treet</h3>
            <SimDecode />
            <h3>Bygg treet: slå sammen de to minste</h3>
            <p>Grådig regel: slå sammen de to letteste trærne i køen under en ny node. Den nye noden har summen av frekvensene, og settes tilbake i køen som om den var ett tegn.</p>
            <SimHuffman />
            <h3>Hvor mange bit?</h3>
            <p>Kodelengden er dybden i treet. Antall bit i en fil er summen av frekvens · kodelengde over alle tegn.</p>
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th>Tegn</th><th>Frekvens</th><th>Kode</th><th>Kodelengde</th><th>Bit totalt</th></tr></thead>
              <tbody>
                <tr><td>A</td><td>5</td><td>010</td><td>3</td><td>{rt("$5 \\cdot 3 = 15$")}</td></tr>
                <tr><td>B</td><td>9</td><td>011</td><td>3</td><td>{rt("$9 \\cdot 3 = 27$")}</td></tr>
                <tr><td>C</td><td>12</td><td>00</td><td>2</td><td>{rt("$12 \\cdot 2 = 24$")}</td></tr>
                <tr><td>D</td><td>35</td><td>1</td><td>1</td><td>{rt("$35 \\cdot 1 = 35$")}</td></tr>
              </tbody>
            </table></div>
            <div className="math">{rt("$15 + 27 + 24 + 35 = 101$ bit")}</div>
            <h3>Hvorfor er det riktig? Den vanlige skal stå grunt</h3>
            <p>Et optimalt tre kan velges fullt: en node med ett barn kan trekkes sammen. Da har et dypeste blad et søsken på samme dybde. Vi kan bytte inn de to sjeldneste på disse plassene uten å øke kostnaden.</p>
            <HuffBytteFig />
            <p><b>Resten av treet er også riktig.</b> Når de to sjeldneste er slått sammen til ett tegn, står vi igjen med et mindre problem. Løser vi det riktig, og deler den nye noden opp igjen, får vi et optimalt tre for hele alfabetet. Det er optimal delstruktur, og den gir at den grådige regelen kan gjentas trinn for trinn.</p>
            <Fordyp tittel="Formelle bevis (lysark 258–281)">
              <ul className="plain">
                <li><b>Grådighetsegenskapen:</b> {rt("det finnes en optimal kode der de to sjeldneste tegnene $X$ og $Y$ står som søsken lengst nede. Ved hvert bytte får den sjeldnere av to symboler den lengre koden. Kostnaden vi sparer er frekvensforskjellen ganger dybdeforskjellen.")}</li>
                <li><b>Optimal delstruktur:</b> {rt("behandle $X$ og $Y$ som ett tegn med frekvens $X.f + Y.f$. Løs det mindre problemet optimalt, og del opp igjen. Kostnaden for hele treet er kostnaden for det mindre treet pluss $X.f + Y.f$. Hadde et bedre mindre tre eksistert, ville vi fått et bedre helt tre ved å utvide det.")}</li>
                <li><b>Merk:</b> {rt("med bare ett tegn blir koden tom. Lengden må derfor lagres separat (lysark 281).")}</li>
              </ul>
            </Fordyp>
            <p><b>Kjøretid:</b> {rt("$O(n\\lg n)$. Q er en min-haug, slik at Extract-Min og Insert tar $O(\\lg n)$, og det er $n - 1$ runder. $n$ er antall ulike symboler.")}</p>
            <Fordyp tittel="Slik finner du kjøretiden">
              <RuntimeDerivation title="Huffman" code={[["1", "n = |C|"], ["2", "Q = C"], ["3", "for i = 1 to n − 1"], ["4", "  z = ny node"], ["5", "  x = Extract-Min(Q)"], ["6", "  y = Extract-Min(Q)"], ["7", "  z.left, z.right = x, y"], ["8", "  z.freq = x.freq + y.freq"], ["9", "  Insert(Q, z)"], ["10", "return Extract-Min(Q)"]]} cols={["Antall ganger", "Kostnad hver"]} lineColors={{ "2": "blue", "3": "purple", "4": "teal", "5": "orange", "6": "pink", "7": "green", "8": "green", "9": "orange", "10": "blue" }} rows={[{ line: "2", code: "Q = C (bygg heap)", counts: ["1", "$\\Theta(n)$"], why: "heapen bygges én gang" }, { line: "3", code: "for i = 1 to n − 1", counts: ["$n - 1$", "—"], why: "én runde per sammenslåing" }, { line: "4", code: "z = ny node", counts: ["$n - 1$", "konstant"], why: "én ny node per runde" }, { line: "5", code: "Extract-Min(Q)", counts: ["$n - 1$", "$O(\\lg n)$"], why: "heap-uttak" }, { line: "6", code: "Extract-Min(Q)", counts: ["$n - 1$", "$O(\\lg n)$"], why: "heap-uttak" }, { line: "9", code: "Insert(Q, z)", counts: ["$n - 1$", "$O(\\lg n)$"], why: "heap-innsetting" }]} sums={["[[blue:$\\Theta(n)$]] + [[purple:$(n - 1)$]] · ([[orange:$O(\\lg n)$]] + [[pink:$O(\\lg n)$]] + [[green:$O(\\lg n)$]]) = [[green:$O(n\\lg n)$]]"]} result={"$O(n\\lg n)$. Hver runde bruker $O(\\lg n)$ på $Q$, og det er $n - 1$ runder. $n$ er antall ulike symboler."} />
            </Fordyp>
            <Trikset>Har oppgaven en frekvenstabell, spør den om kodeordet for ett tegn eller antall bit? Bygg treet med de to minste først, og les koden som bitene fra roten. Dekoding er det motsatte: følg bitene fra roten.</Trikset>
            <ExamSection ids={["e20n-1", "e17a-5", "e18d-2", "e23d-4", "e24d-8", "o7-13", "o7-14", "o7-15"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Øving 7", C: function T7t7Oving() {
        return (
          <div>
            <div className="rule"><b>Slik jobber du:</b> {rt("prøv først uten å se på svaret, og les løsningen etterpå. Oppgavene er fra øving 7 og hører til forelesning 7.")}</div>
            <ExamSection title="Øvingsoppgaver til forelesning 7" ids={["o7-2", "o7-3", "o7-4", "o7-5", "o7-6", "o7-7", "o7-9", "o7-13", "o7-14", "o7-15"]} />
          </div>
        );
      }
    },
    {
      id: 6, title: "Eksamensrepetisjon", C: function T7t8() {
        const Kort = ({ c, children }) => <div style={{ border: "2px solid " + c, borderRadius: 10, padding: "8px 10px", background: "var(--surface)" }}>{children}</div>;
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <GrådigEllerDP />
            <h3>Begrepene</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 8 }}>
              <Kort c="#2563eb"><b style={{ color: "#2563eb" }}>Grådig valg</b><div className="small">{rt("Det beste lokale valget nå.")}</div></Kort>
              <Kort c="#16a34a"><b style={{ color: "#16a34a" }}>Grådighetsegenskapen</b><div className="small">{rt("Det finnes en optimal løsning som tar det grådige valget.")}</div></Kort>
              <Kort c="#7c3aed"><b style={{ color: "#7c3aed" }}>Optimal delstruktur</b><div className="small">{rt("Resten er optimal for delinstansen.")}</div></Kort>
              <Kort c="#ea580c"><b style={{ color: "#ea580c" }}>Bytteargument</b><div className="small">{rt("Bytt inn det grådige valget i en optimal løsning.")}</div></Kort>
              <Kort c="#db2777"><b style={{ color: "#db2777" }}>Prefiksfri kode</b><div className="small">{rt("Ingen kode er begynnelsen på en annen.")}</div></Kort>
            </div>
            <h3>Algoritmer</h3>
            <div style={{ overflowX: "auto" }}><table className="tab">
              <thead><tr><th>Problem</th><th>Grådig regel</th><th>Kjøretid</th></tr></thead>
              <tbody>
                <tr><td><b>Aktivitetsutvelgelse</b></td><td>{rt("Tidligst sluttid først")}</td><td>{rt("$\\Theta(n\\lg n)$ med flettesortering")}</td></tr>
                <tr><td><b>Fraksjonell ryggsekk</b></td><td>{rt("Best verdi per kilo først")}</td><td>{rt("$\\Theta(n\\lg n)$ med flettesortering")}</td></tr>
                <tr><td><b>Huffman</b></td><td>{rt("Slå sammen de to letteste trærne")}</td><td>{rt("$O(n\\lg n)$ med min-haug")}</td></tr>
                <tr><td><b>0-1 ryggsekk</b></td><td>{rt("Ikke grådig. Bruk DP")}</td><td>{rt("$\\Theta(nW)$")}</td></tr>
                <tr><td><b>Decode-PFC</b></td><td>{rt("Følg stien fra roten. Blad gir tegn.")}</td><td>{rt("$\\Theta(n)$, der $n$ er antall bit")}</td></tr>
              </tbody>
            </table></div>
            <div className="rule"><b>Huskeregel:</b> {rt("grådighet er rask, men må bevises. Sjekk alltid med et lite motseksempel først.")}</div>
          </div>
        );
      }
    }
  ]
};

export const LECTURE_ENTRY_7 = LECTURE7;
