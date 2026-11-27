// Migrert fra TDT4120-artifacten (31-lec7.jsx). Se docs/tdt4120-forelesninger.md.
// @ts-nocheck: migrert fra artifacten og ikke typet ennå. Fjernes når filen typesettes.
import { ExamSection, RuntimeDerivation, rt } from "../shared/felles-komponenter";
import { SimAktivitet, SimFraksjonell, SimHuffman } from "./lec7-simuleringer";

// ---------- Forelesning 7: Grådige algoritmer (ordinært eksamenspensum) ----------
// Pensum: Kap. 15 (innledning og 15.1–15.3): aktivitetsutvelgelse, grådighetsegenskapen og Huffman-koder.
// Læringsmål G1–G4. Stabil matching (Gale–Shapley) fra lysarket er ikke med i denne forelesningen.

export const LECTURE7 = {
  no: "7", title: "Grådige algoritmer (ordinært eksamenspensum)", themes: [
    {
      id: 1, title: "Grådighet: Hva er det?", C: function T7t1() {
        return (
          <div>
            <div className="rule"><div><b>Må kunne til eksamen:</b> {rt("Bruke grådig valg på aktivitetsutvelgelse og det kontinuerlige ryggsekkproblemet (G3). Lage en Huffman-kode (G4).")}</div><div><b>Må forstå:</b> {rt("Grådighetsegenskapen, og hvorfor grådig kan feile, for eksempel i 0-1-ryggsekken (G1–G2).")}</div></div>
            <div className="rule"><b>Grådig:</b> gjør det som ser best ut nå, og gå videre med en mindre instans av samme problem. Den tenker ikke på helheten.</div>
            <div className="rule"><b>Huskeregel:</b> dynamisk programmering prøver alle valg. Grådighet tar ett valg, og går videre med én delinstans. Derfor er grådighet raskere, men ikke alltid riktig.</div>
            <h3>Grådig eller dynamisk programmering?</h3>
            <table className="tab">
              <thead><tr><th></th><th><span style={{ color: "#2563eb" }}>Grådig</span></th><th><span style={{ color: "#7c3aed" }}>Dynamisk programmering</span></th></tr></thead>
              <tbody>
                <tr><td><b>Valg</b></td><td>{rt("Ett valg, tatt med én gang")}</td><td>{rt("Prøv alle valg, og velg det beste")}</td></tr>
                <tr><td><b>Delinstanser</b></td><td>{rt("Løs bare én mindre instans")}</td><td>{rt("Løs alle delinstansene")}</td></tr>
                <tr><td><b>Tabell</b></td><td>{rt("Ingen")}</td><td>{rt("Ja, svarene lagres")}</td></tr>
                <tr><td><b>Når den er riktig</b></td><td>{rt("Når grådighetsegenskapen holder")}</td><td>{rt("Alltid, når delstrukturen er optimal")}</td></tr>
              </tbody>
            </table>
            <h3>Tre steg for en grådig algoritme</h3>
            <ol className="plain">
              <li>{rt("Gjør et grådig valg $c$, og gjør det bindende.")}</li>
              <li>{rt("Krymp instansen til en mindre instans $y$ av samme type.")}</li>
              <li>{rt("Løs $y$ på samme måte, og sett sammen $c$ med svaret for $y$.")}</li>
            </ol>
            <ul className="plain">
              <li><b>Grådighetsegenskapen:</b> det finnes en optimal løsning som starter med det grådige valget.</li>
              <li><b>Optimal delstruktur:</b> resten av en optimal løsning er en optimal løsning for den mindre delinstansen.</li>
            </ul>
            <div className="warn"><b>Snubletråd:</b> grådighetsegenskapen sier bare at det første valget er trygt. For å få hele løsningen må vi også ha optimal delstruktur, og gjenta det grådige valget på den mindre delinstansen.</div>
            <ExamSection ids={["o7-4"]} />
            <h3>Tre måter å begrunne et grådig valg</h3>
            <ul className="plain">
              <li><b>Bytteargument:</b> ta en optimal løsning, og bytt inn det grådige valget uten å gjøre den dårligere.</li>
              <li><b>Forsprang:</b> vis at den grådige løsningen alltid er like god eller bedre enn en annen, etter hvert steg.</li>
              <li><b>Trygg kant:</b> en lett kant over et snitt som ikke bryter tidligere valg, kan legges til trygt. Brukes for minimale spenntrær, som er senere i faget.</li>
            </ul>
            <div className="rule"><b>Huskeregel:</b> grådighetsegenskap + optimal delstruktur = grådig algoritme er optimal.</div>
            <ExamSection ids={["o7-2"]} />
          </div>
        );
      }
    },
    {
      id: 2, title: "Eksempel: Ryggsekk", C: function T7t4() {
        return (
          <div>
            <div className="rule"><b>Fraksjonell ryggsekk:</b> vi kan ta en brøkdel av en gjenstand, for eksempel halve. <b>0-1:</b> vi kan ikke dele gjenstander.</div>
            <SimFraksjonell />
            <ul className="plain">
              <li><b>Fraksjonell:</b> grådig etter verdi per kilo er optimal. Har vi en gjenstand med lav verdi per kilo i sekken, kan vi bytte den mot en med høyere verdi per kilo, og verdien går opp.</li>
              <li><b>0-1:</b> samme regel gir ikke alltid riktig svar. Eksemplet under viser det.</li>
            </ul>
            <div className="rule"><b>Huskeregel:</b> {rt("kan vi dele gjenstander, er grådig etter verdi per kilo optimal. Kan vi ikke dele, er den ikke det. 0-1 løses med dynamisk programmering i $\\Theta(nW)$, som i forelesning 6.")}</div>
            <h3>Lite eksempel: tre gjenstander og W = 50</h3>
            <table className="tab">
              <thead><tr><th>Gjenstand</th><th>Vekt</th><th>Verdi</th><th>Verdi per kilo</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>10</td><td>60</td><td>6</td></tr>
                <tr><td>2</td><td>20</td><td>100</td><td>5</td></tr>
                <tr><td>3</td><td>30</td><td>120</td><td>4</td></tr>
              </tbody>
            </table>
            <ul className="plain">
              <li>{rt("Grådig etter verdi per kilo: ta gjenstand 1 og 2 hele. Vekt: $10 + 20 = 30$. Verdi: $60 + 100 = 160$.")}</li>
              <li>{rt("Det er $50 - 30 = 20$ kg igjen. Gjenstand 3 har vekt 30, så vi tar en brøkdel: $\\frac{20}{30} \\cdot 120 = 80$.")}</li>
              <li>{rt("Samlet verdi: $160 + 80 = 240$.")}</li>
            </ul>
            <div className="rule">{rt("Med 0-1-regelen (vi kan ikke dele) blir svaret $220$, fra gjenstand 2 og 3 sammen. Da er vekten $50$, og verdien $100 + 120 = 220$.")}</div>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="fraksjonell ryggsekk" code={[["1", "sorter gjenstandene etter verdi per kilo"], ["2", "for hver gjenstand i rekkefølge"], ["3", "  ta så mye vi får plass til"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal" }} rows={[{ line: "1", code: "sorter etter verdi per kilo", counts: ["$\\Theta(n \\lg n)$"], why: "sortering tar $\\Theta(n \\lg n)$" }, { line: "2", code: "for hver gjenstand", counts: ["$n$"], why: "én runde per gjenstand" }, { line: "3", code: "ta så mye vi får plass til", counts: ["$n$"], why: "konstant arbeid per gjenstand" }]} sums={["[[blue:$\\Theta(n \\lg n)$]] + [[purple:$n$]] + [[teal:$n$]] = [[green:$\\Theta(n \\lg n)$]]"]} result="$\Theta(n \lg n)$. Sorteringen er det dyreste steget." />
            <ExamSection ids={["e26a-9"]} />
          </div>
        );
      }
    },
    {
      id: 3, title: "Eksempel: Aktivitetsutvalg", C: function T7t3() {
        return (
          <div>
            <div className="rule"><b>Grådig valg:</b> velg den aktiviteten som slutter tidligst. Hopp over alle som starter før den er ferdig, og gjenta.</div>
            <SimAktivitet />
            <h3>Hvorfor sluttid og ikke varighet?</h3>
            <p>Den som slutter tidligst, etterlater mest tid til de andre. En kort aktivitet midt i tidslinjen kan blokkere flere andre. Regelen «ta den kortest» er derfor feil.</p>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="aktivitetsutvelgelse" code={[["1", "sorter aktivitetene etter sluttid"], ["2", "for hver aktivitet i rekkefølge"], ["3", "  hvis den starter etter siste valgte slutter: velg den"]]} cols={["Antall ganger"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal" }} rows={[{ line: "1", code: "sorter etter sluttid", counts: ["$\\Theta(n \\lg n)$"], why: "sortering tar $\\Theta(n \\lg n)$" }, { line: "2", code: "for hver aktivitet", counts: ["$n$"], why: "én gang per aktivitet" }, { line: "3", code: "hvis starter etter …", counts: ["$n$"], why: "én sjekk per aktivitet, med konstant tid" }]} sums={["[[blue:$\\Theta(n \\lg n)$]] + [[purple:$n$]] + [[teal:$n$]] = [[green:$\\Theta(n \\lg n)$]]"]} result="$\Theta(n \lg n)$. Sorteringen er det dyreste steget. Selve grådigheten koster bare $\Theta(n)$." />
            <ExamSection ids={["e23d-11", "o7-5"]} />
          </div>
        );
      }
    },
    {
      id: 4, title: "Eksempel: Huffman", C: function T7t5() {
        return (
          <div>
            <div className="rule"><b>Prefiksfri kode:</b> ingen kode er begynnelsen på en annen kode. Da kan vi dekode uten skilletegn. I treet: venstre kant gir 0, høyre kant gir 1, og tegnene står i bladene.</div>
            <h3>Slik bygger du treet</h3>
            <ol className="plain">
              <li>Lag en liste med alle tegnene og frekvensene.</li>
              <li>Ta de to minste, og slå dem sammen til en ny node med summen av frekvensene.</li>
              <li>Sett den nye noden tilbake i listen. Gjenta til det bare er én node igjen.</li>
            </ol>
            <SimHuffman />
            <h3>Slik finner du binærkodene</h3>
            <div className="rule"><b>Regel:</b> {rt("gå fra roten ned til bladet. Venstre kant gir 0, høyre kant gir 1. Koden er bitene du passerer, i rekkefølge.")}</div>
            <ul className="plain">
              <li>{rt("$D$: 0, deretter 0, deretter 0, altså $000$.")}</li>
              <li>{rt("$E$: 0, deretter 1, altså $01$.")}</li>
              <li>{rt("$B$: 1, deretter 1, altså $11$.")}</li>
            </ul>
            <h3>Regn ut antall bit</h3>
            <table className="tab">
              <thead><tr><th>Tegn</th><th>Frekvens</th><th>Kode</th><th>Kodelengde</th><th>Bit totalt</th></tr></thead>
              <tbody>
                <tr><td>D</td><td>53</td><td>000</td><td>3</td><td>{rt("$53 \\cdot 3 = 159$")}</td></tr>
                <tr><td>A</td><td>86</td><td>001</td><td>3</td><td>{rt("$86 \\cdot 3 = 258$")}</td></tr>
                <tr><td>E</td><td>210</td><td>01</td><td>2</td><td>{rt("$210 \\cdot 2 = 420$")}</td></tr>
                <tr><td>F</td><td>116</td><td>100</td><td>3</td><td>{rt("$116 \\cdot 3 = 348$")}</td></tr>
                <tr><td>C</td><td>127</td><td>101</td><td>3</td><td>{rt("$127 \\cdot 3 = 381$")}</td></tr>
                <tr><td>B</td><td>253</td><td>11</td><td>2</td><td>{rt("$253 \\cdot 2 = 506$")}</td></tr>
              </tbody>
            </table>
            <div className="math">{rt("$159 + 258 + 420 + 348 + 381 + 506 = 2072$ bit")}</div>
            <div className="rule"><b>Huskeregel:</b> {rt("kodelengden til et tegn er dybden i treet. Antall bit er $\\sum (\\text{frekvens} \\cdot \\text{kodelengde})$, summert over alle tegn.")}</div>
            <h3>Kjøretid</h3>
            <RuntimeDerivation title="Huffman" code={[["1", "Q = C"], ["2", "for i = 1 to n − 1"], ["3", "  z = ny node"], ["4", "  x = EXTRACT-MIN(Q), y = EXTRACT-MIN(Q)"], ["5", "  z.venstre = x, z.høyre = y, z.frekvens = x.frekvens + y.frekvens"], ["6", "  INSERT(Q, z)"]]} cols={["Antall ganger", "Hver"]} lineColors={{ "1": "blue", "2": "purple", "3": "teal", "4": "orange", "5": "pink", "6": "green" }} rows={[{ line: "1", code: "Q = C", counts: ["1", "$\\Theta(n)$ å bygge"], why: "heapen bygges én gang" }, { line: "2", code: "for i = 1 to n − 1", counts: ["$n - 1$", "—"], why: "én runde per sammenslåing" }, { line: "3", code: "z = ny node", counts: ["$n - 1$", "konstant"], why: "én ny node per runde" }, { line: "4", code: "EXTRACT-MIN to ganger", counts: ["$n - 1$", "$O(\\lg n)$ hver"], why: "to uttak per runde" }, { line: "5", code: "sett barn og frekvens", counts: ["$n - 1$", "konstant"], why: "én gang per runde" }, { line: "6", code: "INSERT(Q, z)", counts: ["$n - 1$", "$O(\\lg n)$ hver"], why: "én innsetting per runde" }]} sums={["[[teal:$n - 1$]] runder · ([[orange:$2 \\cdot O(\\lg n)$]] + [[green:$O(\\lg n)$]]) = [[green:$O(n \\lg n)$]]"]} result="$O(n \lg n)$. Hver runde bruker $O(\lg n)$ på $Q$, og det er $n - 1$ runder." />
            <ExamSection ids={["e23d-4", "o7-13", "o7-14"]} />
          </div>
        );
      }
    },
    {
      id: 5, title: "Når grådighet feiler", C: function T7t6() {
        return (
          <div>
            <div className="rule"><b>Motseksempel:</b> ett eksempel der regelen gir feil svar. Ett motseksempel er nok til å avvise regelen.</div>
            <p>{rt("Samme eksempel som i tema 2, med 0-1-regelen og $W = 50$ kg. Grådig etter verdi per kilo tar gjenstand 1 og 2, som gir 160. Men 2 og 3 veier 50 kg og gir 220. Der feiler den grådige regelen.")}</p>
            <h3>Slik lager du en egen grådig algoritme</h3>
            <ol className="plain">
              <li><b>Finn et lokalt valg som kan være trygt.</b> For eksempel tidligste sluttid, eller best verdi per kilo.</li>
              <li><b>Test regelen på små eksempler.</b> Hvis den feiler, har du et motseksempel.</li>
              <li><b>Begrunn grådighetsegenskapen og optimal delstruktur.</b> Bruk bytteargument eller forsprang.</li>
            </ol>
            <div className="rule"><b>Huskeregel:</b> en grådig regel er bare korrekt hvis du kan vise at det første valget kan byttes inn i en optimal løsning. Ett motseksempel avslører feil regler.</div>
            <ExamSection ids={["e26a-19", "o7-9"]} />
          </div>
        );
      }
    }

  ]
};

export const LECTURE_ENTRY_7 = LECTURE7;

