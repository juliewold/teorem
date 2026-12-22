// @ts-nocheck
// Tema 2 (Rekurrenser) i forelesning 3, skrevet på nytt 2026-12-01.
// Rekkefølgen: hva en rekurrens er, hva T(n) betyr, hva det vil si å løse en, deretter de fire metodene,
// med konkrete tall før generelle formler. Alle gjennomregnede eksempler har oppgave, mål, steg, markert svar og
// en forklaring på hvorfor vi er ferdige (`Gjennomregnet`).
import * as React from "react";
import { rt, TeX, MstPseudo } from "../shared/felles-komponenter";
import { ExamSection } from "../../../subjects/tdt4120/exams/felles-eksamen";
import { MSol, Eks } from "../shared/felles-losning";
import { RekTreeFig } from "./lec3-rectree";
import { MK, mc } from "./lec3-splitt-og-hersk-farger";

// Felles mal for gjennomregnede eksempler. Eksemplet er sammenleggbart (`Eks`, lukket som standard), og tittelen viser
// rekurrensen eller oppgaven før det åpnes. Figur, oppgave, steg, mellomregninger, forklaringer og endelig svar ligger inne i eksemplet.
export function Gjennomregnet({ tittel, oppgave, finn, steg, svar, ferdig, figur }) {
  return (
    <div style={{ margin: "12px 0" }}>
      <Eks tittel={tittel}>
        <div className="rule"><b>Oppgaven:</b> {rt(oppgave)}</div>
        <div className="rule"><b>Vi skal finne:</b> {rt(finn)}</div>
        {figur}
        <MSol steps={steg.map((st, i) => (i === steg.length - 1 && typeof st === "object" ? { ...st, res: undefined } : st))} />
        <div style={{ border: "3px solid " + MK.tot, borderRadius: 10, padding: "8px 12px", background: "var(--surface)", fontWeight: 800 }}>
          {rt("Endelig svar: " + svar)}
        </div>
        <div className="small">{rt("Hvorfor er vi ferdige: " + ferdig)}</div>
      </Eks>
    </div>
  );
}

// Tabell over nivåene, brukt når treet ikke er like store deler. Hver rad er ett nivå.
function NivaTabell({ rows }) {
  return (
    <table className="tab rek3">
      <thead><tr><th>Nivå</th><th>Kall</th><th>Størrelse</th><th>Kostnad per kall</th><th>Kostnad per nivå</th></tr></thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}><td>{rt(r[0])}</td><td>{rt(r[1])}</td><td>{rt(r[2])}</td><td>{rt(r[3])}</td><td>{rt(r[4])}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

export function T3Rekurrenser() {
  return (
    <div>
      <div className="rule"><b>Må kunne til eksamen (C6, C7):</b> {rt("Løse rekurrenser: sette opp rekurrensen fra en algoritme, og finne en eksakt formel eller $\\Theta$-svar med rekursjonstre, substitusjon, iterasjon eller masterteoremet.")}</div>

      <h3>1. Hva er en rekurrens?</h3>
      <div className="small">{rt("Start med en algoritme som kaller seg selv på et mindre problem:")}</div>
      <div className="rule">
        <TeX block s={"T(n) = T(n-1) + 1 \\quad\\text{for } n > 1, \\qquad T(1) = 1"} />
        {rt("Dette er en rekurrens. Den har to deler: et ledd med $T$ for et mindre problem, og et grunntilfelle $T(1) = 1$ som stopper rekursjonen. Ledd uten $T$, her $+1$, er arbeidet algoritmen gjør selv.")}
      </div>
      <div className="rule"><b>Algoritmisk rekurrens:</b> {rt("grunntilfellet har konstant størrelse, og rekursjonen stopper etter et endelig antall kall. Om ikke annet er sagt, antar vi at rekurrensene er algoritmiske.")}</div>
      <div className="small">{rt("Tall først. Vi regner ut $T$ for små $n$ ved å sette inn én gang om gangen:")}</div>
      <table className="tab rek3">
        <thead><tr><th>{rt("$n$")}</th><th>Regnestykke</th><th>{rt("$T(n)$")}</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>grunntilfellet</td><td>1</td></tr>
          <tr><td>2</td><td>{rt("$T(1) + 1 = 1 + 1$")}</td><td>2</td></tr>
          <tr><td>3</td><td>{rt("$T(2) + 1 = 2 + 1$")}</td><td>3</td></tr>
          <tr><td>4</td><td>{rt("$T(3) + 1 = 3 + 1$")}</td><td>4</td></tr>
        </tbody>
      </table>
      <div className="small">{rt("Vi ser at $T(n) = n$ for disse verdiene. Men vi vet det bare fordi vi telte. For $n = 1\\,000\\,000$ må vi finne en formel.")}</div>

      <h3>2. Hvorfor trenger vi rekurrenser?</h3>
      <div className="rule">{rt("En rekursiv algoritme er definert ved seg selv, så kjøretiden hennes er også definert ved seg selv: $T(n)$ står på begge sider. Vi vil ha en formel uten $T$ på høyre side, slik at vi kan sammenligne algoritmer direkte. For eksempel er Merge-Sort $\\Theta(n\\lg n)$ og Insertion-Sort $\\Theta(n^2)$, og det ser vi først når vi har løst rekurrensene.")}</div>

      <h3>{rt("3. Hva betyr $T(n)$?")}</h3>
      <div className="rule">{rt("$T(n)$ er antall grunnleggende steg (eller tiden) algoritmen bruker på et input med $n$ tall. Det er en funksjon av $n$. Vi bryr oss ikke om hvilken maskin det er, bare hvordan $T(n)$ vokser når $n$ vokser.")}</div>
      <div className="small">{rt("Eksempel: Bisect bruker én sammenligning per kall, og halverer området hver gang. Da sier vi at $T(n) = T(\\frac{n}{2}) + 1$.")}</div>

      <h3>4. Hva er det å løse en rekurrens?</h3>
      <div className="rule">{rt("Å løse en rekurrens er å gå fra en ligning som har $T$ på begge sider, til et svar der $T$ bare står alene på venstre side. Vi tar det i tre nivåer, med samme eksempel $T(n) = T(n-1) + 1$, $T(1) = 1$:")}</div>
      <table className="tab rek3">
        <thead><tr><th>Nivå</th><th>Hva det er</th><th>Eksempel</th></tr></thead>
        <tbody>
          <tr><td><b>Konkret verdi</b></td><td>{rt("tallet for ett bestemt $n$")}</td><td>{rt("$T(4) = 4$")}</td></tr>
          <tr><td><b>Eksakt generell løsning</b></td><td>{rt("en formel for alle $n$, uten $T$ på høyre side")}</td><td>{rt("$T(n) = n$")}</td></tr>
          <tr><td><b>Asymptotisk kjøretid</b></td><td>{rt("vekstordenen, med $\\Theta$, $O$ eller $\\Omega$, og uten konstanter")}</td><td>{rt("$T(n) = \\Theta(n)$")}</td></tr>
        </tbody>
      </table>
      <div className="small">{rt("Det første er bare en konkret verdi, og gir ikke svaret for andre $n$. Det andre er svaret på «løs eksakt». Det tredje er svaret på «oppgi i $\\Theta$-notasjon». Samme rekurrens kan ha alle tre.")}</div>

      <h3>5. Hvordan vet jeg hva oppgaven spør etter?</h3>
      <table className="tab rek3">
        <thead><tr><th>Det oppgaven skriver</th><th>Det du skal gjøre</th></tr></thead>
        <tbody>
          <tr><td>{rt("«Løs eksakt», «uten asymptotisk notasjon»")}</td><td>{rt("Finn en formel for $T(n)$ uten $\\Theta$, $O$ og $\\Omega$, for eksempel $n^2/2$.")}</td></tr>
          <tr><td>{rt("«Oppgi i $\\Theta$-notasjon», «asymptotisk kjøretid»")}</td><td>{rt("Finn vekstordenen. Dropp konstanter og lavere ledd.")}</td></tr>
          <tr><td>{rt("«Vis at $T(n) = O(\\ldots)$», «bevis»")}</td><td>{rt("Bruk substitusjon med induksjon, og finn en konstant $c$ som gjør at ulikheten holder.")}</td></tr>
          <tr><td>{rt("«Finn kjøretiden» til en algoritme")}</td><td>{rt("Sett først opp rekurrensen fra koden (punkt 7), og løs den etterpå.")}</td></tr>
        </tbody>
      </table>

      <h3>6. Hvordan vet jeg at jeg er ferdig?</h3>
      <div className="rule">
        <div>{rt("1. $T$ står ikke lenger på høyre side, bare på venstre.")}</div>
        <div>{rt("2. Formelen gir riktig verdi for grunntilfellet, for eksempel $T(1) = 1$.")}</div>
        <div>{rt("3. Svaret er i riktig form: eksakt hvis oppgaven spør etter eksakt, og $\\Theta$ hvis den spør etter asymptotisk kjøretid.")}</div>
      </div>

      <h3>7. Fra kode til rekurrens</h3>
      <div className="small">{rt("Se på én kjøring av algoritmen, og svar på tre spørsmål. Svarene går rett inn i rekurrensen.")}</div>
      <ol className="plain">
        <li>{rt("Hvor mange rekursive kall gjøres? Det er $a$.")}</li>
        <li>{rt("Hvor store er kallene? Hvis hvert kall er $\\frac{n}{b}$, er $b$ tallet som deler. Hvis størrelsen går ned med noe annet, for eksempel $n - 1$, skriver du det direkte.")}</li>
        <li>{rt("Hva koster arbeidet utenfor kallene? Det er $f(n)$. Konstant arbeid skriver vi som $\\Theta(1)$.")}</li>
      </ol>
      <table className="tab rek3">
        <thead><tr><th>Algoritme</th><th>Kall</th><th>Størrelse</th><th>Arbeid utenfor kallene</th><th>Rekurrens</th></tr></thead>
        <tbody>
          <tr><td><b>Bisect</b></td><td>{rt("1")}</td><td>{rt("$\\frac{n}{2}$")}</td><td>{rt("konstant, $1$")}</td><td>{rt("$T(n) = T(\\frac{n}{2}) + 1$")}</td></tr>
          <tr><td><b>Merge-Sort</b></td><td>{rt("2")}</td><td>{rt("$\\frac{n}{2}$ hver")}</td><td>{rt("flettingen, $n$")}</td><td>{rt("$T(n) = 2\\,T(\\frac{n}{2}) + n$")}</td></tr>
          <tr><td><b>Quicksort</b>, verste tilfelle</td><td>{rt("1, den andre er tom")}</td><td>{rt("$n - 1$ (pivot ytterst)")}</td><td>{rt("partisjonen, $n$")}</td><td>{rt("$T(n) = T(n - 1) + n$")}</td></tr>
        </tbody>
      </table>
      <div className="small muted">{rt("Konstanten $1$ kan være 2 sammenligninger i stedet for 1. Det endrer ikke svaret i $\\Theta$-notasjon. Quicksort har ikke størrelse $\\frac{n}{b}$, så formlene for halvering gjelder ikke der.")}</div>

      <h3>8. De fire metodene</h3>
      <table className="tab rek3">
        <thead><tr><th>Metode</th><th>Du får oppgitt</th><th>Du skal finne</th><th>Slik går du frem</th><th>Endelig svar</th></tr></thead>
        <tbody>
          <tr><td><b>Rekursjonstre</b></td><td>{rt("$T(n)$ med $T$ for mindre problemer")}</td><td>{rt("kostnaden, eller en gjetning")}</td><td>{rt("tegn treet for konkrete $n$, summer hvert nivå, tell nivåene, summer alt")}</td><td>{rt("en formel for totalen, og $\\Theta$")}</td></tr>
          <tr><td><b>Iterasjon</b></td><td>{rt("$T(n)$ med $T$ for mindre problemer, og $T(0)$ eller $T(1)$")}</td><td>{rt("en formel uten $T$")}</td><td>{rt("sett inn rekurrensen i seg selv til argumentet når grunntilfellet, og tell")}</td><td>{rt("en eksakt formel")}</td></tr>
          <tr><td><b>Substitusjon</b></td><td>{rt("en gjetning om $T(n)$")}</td><td>{rt("bevis at gjetningen holder")}</td><td>{rt("induksjon: anta gjetningen for mindre $n$, sett inn, og sjekk grunntilfellet")}</td><td>{rt("gjetningen, bevist")}</td></tr>
          <tr><td><b>Masterteoremet</b></td><td>{rt("$T(n) = a\\,T(n/b) + f(n)$")}</td><td>{rt("$\\Theta$ for $T(n)$")}</td><td>{rt("finn $a$, $b$, $f(n)$, $c = \\log_b a$, og sammenlign $f(n)$ med $n^c$ (tema 6)")}</td><td>{rt("$\\Theta$ etter tilfelle 1, 2 eller 3")}</td></tr>
        </tbody>
      </table>

      <h3>9. Metode 1: rekursjonstre</h3>
      <div className="small">{rt("Først konkrete tall, så den generelle formelen. Ett nivå er alle kallene som kjøres samtidig.")}</div>

      <Gjennomregnet
        figur={<RekTreeFig n={5} split={s => (s > 1 ? [s - 1] : [])} f={() => 1} aName="1" sizeTex="n − i" costTex="1" />}
        tittel="Utregning: rekursjonstre for $T(n) = T(n-1) + 1$, med $n = 5$"
        oppgave="$T(n) = T(n-1) + 1$, med $T(1) = 1$. Tegn treet for $n = 5$."
        finn="kostnaden per nivå, antall nivåer og total kostnad, og så den generelle formelen."
        steg={[
          { h: "Det første kallet", goal: "hva rot-noden gjør.", rows: [
            { lab: "Rot-noden har størrelse 5. Den kaller seg selv med størrelse 4, og legger til 1 steg.", m: "T(5) = 1 + T(4)" }
          ]},
          { h: "Tegn treet for n = 5", goal: "nivåene.", rows: [
            { lab: "Hvert kall har ett barn, med størrelse én mindre. Vi stopper ved størrelse 1.", m: "5 \\to 4 \\to 3 \\to 2 \\to 1" },
            { lab: "Kostnaden per kall er 1. Hvert nivå har ett kall, så kostnaden per nivå er 1.", m: "\\text{nivå 0 til nivå 4: } 1 + 1 + 1 + 1 + 1 = 5" }
          ]},
          { h: "Generelt", goal: "antall kall, størrelse, kostnad og nivåer for et vilkårlig $n$.", rows: [
            { lab: "Antall kall per nivå $i$: $1$. Størrelsen på nivå $i$ er $n - i$. Kostnaden per kall er $1$, og per nivå også $1$.", m: "\\text{nivå } i:\\quad 1 \\text{ kall},\\quad \\text{størrelse } n - i,\\quad 1 \\text{ per nivå}" },
            { lab: "Antall nivåer: størrelsen er 1 på nivå $n - 1$, så det er $n$ nivåer, fra $i = 0$ til $i = n - 1$.", m: "n \\text{ nivåer}" },
            { lab: "Total kostnad: summen av ett steg per nivå.", m: "T(n) = \\sum_{i=0}^{n-1} 1 = n" }
          ], res: "$T(n) = n$, altså $\\Theta(n)$." }
        ]}
        svar="$T(n) = n = \Theta(n)$."
        ferdig="$T$ står ikke på høyre side, grunntilfellet gir $T(1) = 1$, og summen er tellet over alle nivåene."
      />

      <Gjennomregnet
        tittel="Utregning: Quicksort i verste tilfelle, $T(n) = T(n-1) + n$, med $n = 5$"
        oppgave="Quicksort i verste tilfelle: $T(n) = T(n-1) + n$, med $T(1) = 1$. Tegn treet for $n = 5$."
        finn="kostnaden per nivå, og den eksakte summen for alle $n$."
        steg={[
          { h: "Tegn treet for n = 5", goal: "størrelse og kostnad per nivå.", rows: [
            { lab: "Pivoten står ytterst, så den ene delen har størrelse $n - 1$ og den andre er tom. Kostnaden per kall er størrelsen, fordi partisjonen går over alle tallene.", m: "5 \\to 4 \\to 3 \\to 2 \\to 1" },
            { lab: "Kostnad per nivå: 5, 4, 3, 2 og 1. Summen er", m: "5 + 4 + 3 + 2 + 1 = 15" }
          ]},
          { h: "Generelt", goal: "størrelse og kostnad på nivå $i$.", rows: [
            { lab: "Størrelsen på nivå $i$ er $n - i$, og kostnaden er $n - i$. Her er størrelsen minus $i$, ikke delt på $b^i$. Halvering $\\frac{n}{b^i}$ gjelder ikke her.", m: "\\text{nivå } i:\\quad \\text{størrelse } n - i,\\quad \\text{kostnad } n - i" },
            { lab: "Antall nivåer er $n$, fra $i = 0$ til $i = n - 1$. Total kostnad er summen av $n - i$ over alle nivåene. Vi kan skrive om summen som $1 + 2 + \\ldots + n$.", m: "T(n) = \\sum_{i=0}^{n-1} (n - i) = \\sum_{k=1}^{n} k" },
            { lab: "Gauss-summen: for $n = 4$ er $4 + 3 + 2 + 1 = 10 = \\frac{4 \\cdot 5}{2}$. Generelt er $\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}$.", m: "T(n) = \\frac{n(n+1)}{2} = \\frac{n^2 + n}{2}" }
          ], res: "$T(n) = \\frac{n(n+1)}{2}$, altså $\\Theta(n^2)$." }
        ]}
        svar="$T(n) = \frac{n(n+1)}{2} = \Theta(n^2)$."
        ferdig="Summen er over alle $n$ nivåer, og Gauss-summen gir den eksakte formelen. Den har ingen $T$ igjen."
      />

      <Gjennomregnet
        figur={
          <>
            <RekTreeFig n={8} split={s => (s > 1 ? [s / 2, s / 2] : [])} f={s => s} aName="2" />
            <div className="small">{rt("Nivå 0 har ett kall, nivå 1 har to kall, og så videre. Lag en tabell med én rad per nivå, slik at du ser mønsteret:")}</div>
            <NivaTabell rows={[
              ["0", "1", "8", "8", "8"],
              ["1", "2", "4", "4", "8"],
              ["2", "4", "2", "2", "8"],
              ["3 (bladene)", "8", "1", "1", "8"]
            ]} />
          </>
        }
        tittel="Utregning: Merge-Sort, $T(n) = 2\,T(n/2) + n$, med $n = 8$"
        oppgave="$T(n) = 2\,T(n/2) + n$, med $T(1) = 1$, og $n = 2^k$."
        finn="kostnaden per nivå, antall nivåer, total kostnad, og så den generelle formelen."
        steg={[
          { h: "Generelt: antall kall, størrelse og kostnad", goal: "tallene for nivå $i$.", rows: [
            { lab: "Antall kall på nivå $i$: hvert kall gir to barn, så $2^i$ kall.", m: "2^i \\text{ kall}" },
            { lab: "Størrelse hvert kall: $n$ deles i to, $i$ ganger.", m: "\\frac{n}{2^i}" },
            { lab: "Kostnad per kall: $f$ av størrelsen, altså størrelsen selv. Kostnad per nivå: antall kall ganger kostnad per kall.", m: "2^i \\cdot \\frac{n}{2^i} = n" }
          ]},
          { h: "Antall nivåer", goal: "$i$ der bladene er.", rows: [
            { lab: "Bladene har størrelse 1, så vi vil ha $\\frac{n}{2^i} = 1$, altså $2^i = n$. Da er $i = \\lg n$, fordi $\\lg$ er den inverse av $2^x$.", m: "\\frac{n}{2^i} = 1 \\quad\\Rightarrow\\quad i = \\lg n" },
            { lab: "Nivåene går fra $i = 0$ til $i = \\lg n$, og det er $\\lg n + 1$ nivåer. For $n = 8$: $\\lg 8 + 1 = 4$.", m: "\\lg n + 1 \\text{ nivåer}" }
          ]},
          { h: "Total kostnad", goal: "summen over alle nivåene.", rows: [
            { lab: "Hvert nivå koster $n$, og det er $\\lg n + 1$ nivåer. Bladene er med: de er nivå $\\lg n$.", m: "T(n) = n(\\lg n + 1) = n\\lg n + n" },
            { lab: "Kontroll for $n = 8$: $8 \\cdot 4 = 32$, og tabellen gir $8 + 8 + 8 + 8 = 32$.", m: "T(8) = 8 \\lg 8 + 8 = 24 + 8 = 32" }
          ], res: "$T(n) = n\\lg n + n$." }
        ]}
        svar="$T(n) = n\lg n + n = \Theta(n\lg n)$."
        ferdig="Vi har summert alle nivåene, med bladene med, og de lg n + 1 nivåene dekker hele treet. Formelen stemmer med $n = 8$."
      />

      <Gjennomregnet
        figur={<RekTreeFig n={8} split={s => (s > 1 ? [s / 2] : [])} f={() => 1} aName="1" />}
        tittel="Utregning: Bisect, $T(n) = T(n/2) + 1$, med $n = 8$"
        oppgave="$T(n) = T(\frac{n}{2}) + 1$, med $T(1) = 1$, og $n = 2^k$."
        finn="antall nivåer, kostnad per nivå, og den eksakte formelen."
        steg={[
          { h: "Generelt", goal: "kall, størrelse og kostnad på nivå $i$.", rows: [
            { lab: "Ett kall per nivå, størrelse $\\frac{n}{2^i}$, og kostnad 1 per kall. Kostnad per nivå er derfor 1.", m: "1 \\text{ kall},\\quad \\frac{n}{2^i},\\quad 1 \\text{ per nivå}" }
          ]},
          { h: "Antall nivåer", goal: "$i$ der bladet er.", rows: [
            { lab: "Bladet har størrelse 1, så $\\frac{n}{2^i} = 1$, altså $i = \\lg n$. Det er $\\lg n + 1$ nivåer.", m: "\\lg n + 1 \\text{ nivåer}" },
            { lab: "For $n = 8$: $\\lg 8 + 1 = 4$ nivåer, med kostnad 1 hver. Totalt $4$.", m: "T(8) = 4" }
          ]},
          { h: "Total kostnad", goal: "summen over nivåene.", rows: [
            { lab: "Summen av $\\lg n + 1$ nivåer med 1 hver.", m: "T(n) = (\\lg n + 1) \\cdot 1 = \\lg n + 1" }
          ], res: "$T(n) = \\lg n + 1$." }
        ]}
        svar="$T(n) = \lg n + 1 = \Theta(\lg n)$."
        ferdig="Vi har telt alle nivåene fra roten til bladet, og $\lg n + 1$ er det eksakte antallet."
      />

      <div className="rule"><b>Hvordan formlene oppstår:</b> {rt("For et tre der hver deling gir to barn av størrelse $\\frac{n}{b}$, er nivå $i$ fullt av kall: $a^i$ kall, hver med størrelse $\\frac{n}{b^i}$. Kostnaden per nivå er $a^i\\,f(\\frac{n}{b^i})$. Treet har $\\log_b n + 1$ nivåer, fordi bladet har størrelse 1 når $\\frac{n}{b^i} = 1$. Summen over nivåene gir $T(n)$.")}</div>
      <div className="warn"><b>{rt("Når er $\\frac{n}{b^i}$ riktig?")}</b> {rt("Bare når hver deling gir størrelse $\\frac{n}{b}$. Quicksort i verste tilfelle deler i $n - 1$ og $0$, så størrelsen på nivå $i$ er $n - i$. Bruk den formelen i stedet, og ikke $\\frac{n}{b^i}$.")}</div>

      <h3>10. Metode 2: iterasjon</h3>
      <div className="small">{rt("Iterasjon er samme idé som rekursjonstreet, men du jobber direkte på ligningen: sett rekurrensen inn i seg selv, og tell hvor mange ganger du gjorde det. Pensum er appendiks C.")}</div>

      <Gjennomregnet
        tittel="Utregning: iterasjon for $T(n) = T(n-1) + 1$, med $T(0) = 0$"
        oppgave="$T(n) = T(n-1) + 1$, med $T(0) = 0$."
        finn="en formel for $T(n)$ uten $T$ på høyre side."
        steg={[
          { h: "Ekspander ett og ett trinn", goal: "mønsteret i uttrykket.", rows: [
            { lab: "Første innsetting: sett $T(n-1) = T(n-2) + 1$ inn i $T(n)$.", m: "T(n) = T(n-2) + 2" },
            { lab: "Andre innsetting: sett $T(n-2) = T(n-3) + 1$ inn.", m: "T(n) = T(n-3) + 3" },
            { lab: "Etter $i$ innsettinger er mønsteret:", m: "T(n) = T(n-i) + i" }
          ]},
          { h: "Stopp ved grunntilfellet", goal: "$i$ slik at argumentet blir $0$.", rows: [
            { lab: "Argumentet $n - i$ skal være $0$, så $i = n$.", m: "T(n) = T(n-n) + n = T(0) + n" },
            { lab: "Grunntilfellet er $T(0) = 0$.", m: "T(n) = n" }
          ], res: "$T(n) = n$." }
        ]}
        svar="$T(n) = n = \Theta(n)$."
        ferdig="Argumentet er nådd grunntilfellet $T(0) = 0$, så det finnes ikke flere $T$ på høyre side. Substitusjon bekrefter svaret i metode 3."
      />

      <Gjennomregnet
        tittel="Utregning: iterasjon for Bisect, $T(n) = T(n/2) + 1$, med $n = 2^k$"
        oppgave="Bisect: $T(n) = T(\frac{n}{2}) + 1$, med $T(1) = 1$ og $n = 2^k$."
        finn="en formel for $T(n)$, og hvor mange ekspansjoner som trengs."
        steg={[
          { h: "Ekspander", goal: "mønsteret.", rows: [
            { lab: "Første innsetting: $T(n) = T(\\frac{n}{2}) + 1$. Andre: $T(\\frac{n}{2}) = T(\\frac{n}{4}) + 1$.", m: "T(n) = T(\\frac{n}{4}) + 2" },
            { lab: "Etter $i$ innsettinger:", m: "T(n) = T(\\frac{n}{2^i}) + i" }
          ]},
          { h: "Stopp ved grunntilfellet", goal: "$i$ der argumentet er $1$.", rows: [
            { lab: "Vi vil ha $\\frac{n}{2^i} = 1$, altså $2^i = n$, så $i = \\lg n$.", m: "i = \\lg n" },
            { lab: "Setter vi inn:", m: "T(n) = T(1) + \\lg n = 1 + \\lg n" }
          ], res: "$T(n) = \\lg n + 1$." }
        ]}
        svar="$T(n) = \lg n + 1 = \Theta(\lg n)$."
        ferdig="Argumentet har nådd $1$, som er grunntilfellet. Antall ekspansjoner er $\lg n$, og vi regnet ut $T(1)$ til slutt."
      />

      <Gjennomregnet
        tittel="Utregning: iterasjon for $T(n) = T(n-1) + 2n - 1$, med $T(0) = 0$"
        oppgave="$T(n) = T(n-1) + 2n - 1$, med $T(0) = 0$."
        finn="den eksakte formelen. Bruk konkrete tall først."
        steg={[
          { h: "Konkrete tall", goal: "mønsteret i verdiene.", rows: [
            { lab: "$T(1) = T(0) + 1 = 1$. $T(2) = T(1) + 3 = 4$. $T(3) = T(2) + 5 = 9$.", m: "T(1) = 1,\\quad T(2) = 4,\\quad T(3) = 9" },
            { lab: "Verdiene er kvadrattall. Vi må bevise det generelt.", m: "T(n) = n^2?" }
          ]},
          { h: "Ekspander generelt", goal: "summen etter $i$ ekspansjoner.", rows: [
            { lab: "Etter $i$ ekspansjoner:", m: "T(n) = T(n-i) + \\sum_{k=n-i+1}^{n} (2k - 1)" },
            { lab: "Sett $i = n$. Da er $T(n - n) = T(0) = 0$, og summen er over alle $k$ fra $1$ til $n$.", m: "T(n) = \\sum_{k=1}^{n} (2k - 1)" },
            { lab: "Summen av de $n$ første oddetallene er $n^2$. For $n = 3$: $1 + 3 + 5 = 9 = 3^2$.", m: "T(n) = n^2" }
          ], res: "$T(n) = n^2$." }
        ]}
        svar="$T(n) = n^2 = \Theta(n^2)$."
        ferdig="Vi har ekspandert til grunntilfellet $T(0) = 0$, og summen er tellet over alle $k$. Tallene 1, 4, 9 stemmer med formelen."
      />

      <div className="rule"><b>Teleskopsum:</b> {rt("Hvis leddet er $g(n) - g(n-1)$, forkorter summen seg. For $T(n) = T(n-1) + n^2 - (n-1)^2$ er $T(n) = T(0) + n^2 - 0^2 = n^2$, fordi alle midtleddene går mot null. Samme idé gjelder for logaritmer: $\\lg\\frac{n}{n-1} = \\lg n - \\lg(n-1)$.")}</div>

      <Gjennomregnet
        tittel="Utregning: multiplikativ rekurrens, $T(n) = T(n-1)\cdot 2^{2^n}$, med $T(0) = 2$"
        oppgave="Multiplikativ rekurrens: $T(n) = T(n-1)\cdot 2^{2^n}$, med $T(0) = 2$."
        finn="en eksakt formel for $T(n)$. Skriv $T(n) = 2^{e(n)}$, og finn en formel for eksponenten $e(n)$."
        steg={[
          { h: "Konkrete tall", goal: "mønsteret i eksponenten.", rows: [
            { lab: "$T(0) = 2 = 2^{1}$, så $e(0) = 1$. $T(1) = 2 \\cdot 2^{2} = 8 = 2^{3}$, så $e(1) = 3$. $T(2) = 8 \\cdot 2^{4} = 2^{7}$, så $e(2) = 7$.", m: "e(0) = 1,\\quad e(1) = 3,\\quad e(2) = 7" }
          ]},
          { h: "Eksponenten blir en sum", goal: "$e(n)$ generelt.", rows: [
            { lab: "Når vi ganger, legges eksponentene sammen. Faktoren $2^{2^n}$ har eksponent $2^n$, så $e(n) = e(n-1) + 2^n$.", m: "e(n) = e(n-1) + 2^n" },
            { lab: "Ekspander til grunntilfellet $e(0) = 1$:", m: "e(n) = 1 + 2^1 + 2^2 + \\ldots + 2^n" }
          ]},
          { h: "Summen av toerpotenser", goal: "den lukkede formelen.", rows: [
            { lab: "Sjekk for $n = 1, 2, 3$: $2$, $2 + 4 = 6$, $2 + 4 + 8 = 14$. Det er $2^{n+1} - 2$.", m: "\\sum_{k=1}^{n} 2^k = 2^{n+1} - 2" },
            { lab: "Da er $e(n) = 1 + 2^{n+1} - 2 = 2^{n+1} - 1$, og $T(n) = 2^{e(n)}$.", m: "T(n) = 2^{2^{n+1} - 1}" }
          ], res: "$T(n) = 2^{2^{n+1} - 1}$." }
        ]}
        svar="$T(n) = 2^{2^{n+1} - 1}$."
        ferdig="Eksponenten har et grunntilfelle $e(0) = 1$, og vi har ekspandert til det. Konkrete verdier $e(1) = 3$ og $e(2) = 7$ stemmer med formelen."
      />

      <h4>{rt("Kvadratrot i argumentet: høyden på rekursjonstreet")}</h4>
      <div className="small">{rt("Her spør oppgaven ikke etter summen, bare etter hvor mange nivåer treet har. Kvadratroten halverer eksponenten: $\\sqrt{n} = n^{1/2}$, og $\\sqrt{n^{1/2}} = n^{1/4}$. Vi må altså finne hvor mange ganger vi må ta kvadratroten før vi når grunntilfellet.")}</div>
      <Gjennomregnet
        tittel="Utregning: høyden på rekursjonstreet, $T(n) = 4\,T(\sqrt{n}) + n^3$, med $T(2) = 1$"
        oppgave="$T(n) = 4\,T(\sqrt{n}) + n^3$, med $T(2) = 1$. Hva er høyden på rekursjonstreet?"
        finn="antall nivåer, altså hvor mange ganger vi kan ta kvadratroten før argumentet er $2$ eller mindre."
        steg={[
          { h: "Ekspander, og følg argumentet", goal: "hvordan argumentet ser ut etter $k$ nivåer.", rows: [
            { lab: "Første innsetting: $T(n) = 4\\,T(n^{1/2}) + n^3$. Argumentet er nå $n^{1/2}$.", m: "T(n) = 4\\,T(n^{1/2}) + n^3" },
            { lab: "Andre innsetting: $T(n^{1/2}) = 4\\,T(n^{1/4}) + (n^{1/2})^3$. Argumentet er nå $n^{1/4}$.", m: "T(n) = 4\\,T(n^{1/4}) + \\ldots" },
            { lab: "Etter $k$ innsettinger er argumentet $n^{1/2^k}$.", m: "T(n) = \\ldots + T\\!\\left(n^{1/2^k}\\right)" }
          ]},
          { h: "Stopp ved grunntilfellet", goal: "$k$ der argumentet er $2$.", rows: [
            { lab: "Vi vil ha $n^{1/2^k} = 2$. Ta $\\lg$ på begge sider: $\\frac{1}{2^k}\\lg n = 1$.", m: "\\frac{\\lg n}{2^k} = 1" },
            { lab: "Så er $2^k = \\lg n$. Ta $\\lg$ en gang til:", m: "2^k = \\lg n \\quad\\Rightarrow\\quad k = \\lg\\lg n" }
          ], res: "$k = \\lg\\lg n$ nivåer." },
          { h: "Sjekk med et tall", goal: "at formelen stemmer.", rows: [
            { lab: "La $n = 2^{16}$. Da blir argumentet $2^{8}$, $2^{4}$, $2^{2}$, og til slutt $2$. Det er $4$ nivåer.", m: "\\lg\\lg 2^{16} = \\lg 16 = 4" }
          ], res: "Stemmer med $k = \\lg\\lg n$." }
        ]}
        svar="Høyden er $\lg\lg n$, altså $\Theta(\lg\lg n)$."
        ferdig="Grunntilfellet $T(2)$ er nådd når argumentet er $2$. Vi har regnet ut det $k$ som gjør det, og tallsjekken gir samme svar. Konstantene og avrundingen er ikke med i $\Theta$-svaret."
      />

      <h3>11. Metode 3: substitusjon</h3>
      <div className="small">{rt("Substitusjon er induksjon. Du gjetter svaret, og viser at gjetningen holder for alle $n$. Gjetningen kan komme fra et rekursjonstre.")}</div>

      <Gjennomregnet
        tittel="Utregning: substitusjon for $T(n) = T(n-1) + 1$, med gjetningen $T(n) = n$"
        oppgave="$T(n) = T(n-1) + 1$, med $T(1) = 1$. Gjetning: $T(n) = n$."
        finn="at gjetningen holder for alle $n \ge 1$, ved induksjon."
        steg={[
          { h: "Grunntilfellet", goal: "at gjetningen stemmer for $n = 1$.", rows: [
            { lab: "$T(1) = 1$, og gjetningen gir $1$.", m: "T(1) = 1 = 1" }
          ]},
          { h: "Induksjonshypotese og induksjonssteg", goal: "at gjetningen holder for $n$.", rows: [
            { lab: "Anta at $T(n-1) = n - 1$. Sett inn i rekurrensen:", m: "T(n) = T(n-1) + 1 = (n-1) + 1" },
            { lab: "Forenkle:", m: "T(n) = n" }
          ], res: "gjetningen holder for alle $n \\ge 1$." }
        ]}
        svar="$T(n) = n$, bevist ved induksjon."
        ferdig="Grunntilfellet stemmer, og induksjonssteget viser at gjetningen for $n - 1$ gir gjetningen for $n$. Da gjelder den for alle $n \ge 1$."
      />

      <Gjennomregnet
        tittel="Utregning: substitusjon for Merge-Sort, $T(n) = 2\,T(n/2) + n$, med gjetningen $T(n) = n\lg n + n$"
        oppgave="Merge-Sort: $T(n) = 2\,T(n/2) + n$, med $T(1) = 1$ og $n = 2^k$. Gjetning: $T(n) = n\lg n + n$."
        finn="at gjetningen holder for alle $n$ som er potenser av 2."
        steg={[
          { h: "Grunntilfellet", goal: "at gjetningen stemmer for $n = 1$.", rows: [
            { lab: "$T(1) = 1$. Gjetningen gir $1 \\lg 1 + 1 = 0 + 1 = 1$.", m: "T(1) = 1 = 1\\lg 1 + 1" }
          ]},
          { h: "Induksjonshypotese", goal: "hva vi antar.", rows: [
            { lab: "Anta at gjetningen holder for $\\frac{n}{2}$:", m: "T(\\frac{n}{2}) = \\frac{n}{2}\\lg\\frac{n}{2} + \\frac{n}{2}" }
          ]},
          { h: "Sett inn i rekurrensen", goal: "$T(n)$.", rows: [
            { lab: "Rekurrensen: $T(n) = 2\\,T(\\frac{n}{2}) + n$", m: "T(n) = 2\\left(\\frac{n}{2}\\lg\\frac{n}{2} + \\frac{n}{2}\\right) + n" }
          ]},
          { h: "Forenkle", goal: "at vi får gjetningen tilbake.", rows: [
            { lab: "Bruk $\\lg\\frac{n}{2} = \\lg n - 1$, fordi $\\lg \\frac{n}{2} = \\lg n - \\lg 2$ og $\\lg 2 = 1$.", m: "T(n) = n(\\lg n - 1) + n + n" },
            { lab: "Regn ut:", m: "T(n) = n\\lg n - n + 2n = n\\lg n + n" }
          ], res: "gjetningen holder for $n$." }
        ]}
        svar="$T(n) = n\lg n + n$, bevist ved induksjon. Derfor er $T(n) = \Theta(n\lg n)$."
        ferdig="Grunntilfellet holder, og induksjonssteget gir gjetningen tilbake. Da holder den for alle $n = 2^k$."
      />

      <h4>{rt("Asymptotisk bevis med induksjon: $T(n) = O(n\\lg n)$")}</h4>
      <div className="small">{rt("Noen ganger vil vi ikke ha en eksakt formel, bare en øvre grense. Da velger vi en konstant $c$, og viser $T(n) \\le c\\,n\\lg n$. Konstanten gjør at vi slipper å regne eksakt, men $c$ må være den samme i hypotesen og i induksjonssteget.")}</div>
      <Gjennomregnet
        tittel="Utregning: øvre grense med konstanten $c$, $T(n) = 2\,T(n/2) + n$"
        oppgave="$T(n) = 2\,T(n/2) + n$, med $T(1) = 1$ og $n = 2^k$. Vis at $T(n) \le c\,n\lg n$ for en konstant $c$."
        finn="en konstant $c$, og et bevis med induksjon for alle $n \ge 2$."
        steg={[
          { h: "Grunntilfellet, $n = 2$", goal: "en $c$ som gjør at ulikheten holder for $n = 2$.", rows: [
            { lab: "$T(2) = 2\\,T(1) + 2 = 4$. Ulikheten gir $c \\cdot 2 \\cdot \\lg 2 = 2c$, så vi trenger $4 \\le 2c$, altså $c \\ge 2$.", m: "4 \\le 2c \\quad\\Rightarrow\\quad c \\ge 2" }
          ]},
          { h: "Induksjonshypotese", goal: "hva vi antar.", rows: [
            { lab: "Anta at $T(k) \\le c\\,k\\lg k$ for $2 \\le k < n$, og bruk $k = \\frac{n}{2}$.", m: "T(\\frac{n}{2}) \\le c\\,\\frac{n}{2}\\lg\\frac{n}{2}" }
          ]},
          { h: "Induksjonssteget", goal: "at $T(n) \\le c\\,n\\lg n$.", rows: [
            { lab: "Sett inn i rekurrensen:", m: "T(n) \\le 2\\cdot c\\,\\frac{n}{2}\\lg\\frac{n}{2} + n = c\\,n(\\lg n - 1) + n" },
            { lab: "Forenkle:", m: "T(n) \\le c\\,n\\lg n - cn + n" },
            { lab: "Leddet $-cn + n$ er $\\le 0$ når $c \\ge 1$, så det er $\\le c\\,n\\lg n$.", m: "-cn + n \\le 0 \\quad\\text{når } c \\ge 1" }
          ], res: "$T(n) \\le c\\,n\\lg n$ for $c = 2$ og alle $n = 2^k \\ge 2$." }
        ]}
        svar="$T(n) = O(n\lg n)$, med $c = 2$."
        ferdig="Grunntilfellet holder med $c = 2$, og induksjonssteget holder for alle $c \ge 1$. Da holder ulikheten for alle $n$, og $O$-grensen er bevist."
      />

      <div className="warn"><b>Fallgruve, og rett bevis:</b> {rt("Å si «gitt $T(n-1) = O(1)$, da er $T(n) = O(1)$» er feil for $T(n) = T(n-1) + 1$. Da får vi $T(n) \\le c + 1$, og konstanten vokser for hvert steg, så vi kan ikke konkludere. Riktig: vis $T(n) \\le c\\,n$ med $c = 1$. Induksjonssteget blir $T(n) \\le c(n-1) + 1 = cn - (c - 1) \\le cn$ når $c \\ge 1$.")}</div>

      <h3>12. Hvilken metode skal jeg bruke?</h3>
      <table className="tab rek3">
        <thead><tr><th>Metode</th><th>Bruk den når</th><th>Hva du må gjøre</th></tr></thead>
        <tbody>
          <tr><td><b>Rekursjonstre</b></td><td>{rt("du vil se mønsteret, eller gjette svaret.")}</td><td>{rt("Finn kostnaden per nivå og antall nivåer, og summer.")}</td></tr>
          <tr><td><b>Iterasjon</b></td><td>{rt("du vil regne ut en eksakt formel direkte, for eksempel med en teleskopsum.")}</td><td>{rt("Sett inn til argumentet er grunntilfellet, og tell.")}</td></tr>
          <tr><td><b>Substitusjon</b></td><td>{rt("du har en gjetning og vil bevise den.")}</td><td>{rt("Anta hypotesen, sett inn, forenkle, sjekk grunntilfellet.")}</td></tr>
          <tr><td><b>Masterteoremet</b></td><td>{rt("rekurrensen har formen $a\\,T(n/b) + f(n)$ med like store delinstanser.")}</td><td>{rt("Følg de fem stegene i tema 6. Passer ikke formen, bruk en av de andre metodene.")}</td></tr>
        </tbody>
      </table>

      <h3>13. Ulike delproblemstørrelser</h3>
      <div className="small">{rt("Masterteoremet krever like store delinstanser. Her deler algoritmen i to ulike størrelser, $\\frac{n}{5}$ og $\\frac{4n}{5}$. Vi bruker rekursjonstreet.")}</div>
      <div className="rule">
        <TeX block s={"T(n) = T\\!\\left(\\frac{n}{5}\\right) + T\\!\\left(\\frac{4n}{5}\\right) + n"} />
      </div>
      <Gjennomregnet
        tittel="Utregning: ulike delproblemstørrelser, $T(n) = T(n/5) + T(4n/5) + n$"
        oppgave="$T(n) = T(\frac{n}{5}) + T(\frac{4n}{5}) + n$. Tegn de første nivåene for $n = 25$, og finn kostnaden per nivå."
        finn="kostnaden per nivå, dybden til bladene, og $\Theta$-svaret."
        steg={[
          { h: "De første nivåene for n = 25", goal: "størrelsene og kostnaden per nivå.", rows: [
            { lab: "Nivå 0: ett kall, størrelse 25, kostnad 25.", m: "25 \\quad\\Rightarrow\\quad \\text{sum } 25" },
            { lab: "Nivå 1: to kall, størrelse $\\frac{25}{5} = 5$ og $\\frac{4 \\cdot 25}{5} = 20$. Kostnad per kall er størrelsen, så summen er $5 + 20$.", m: "5 + 20 = 25" },
            { lab: "Nivå 2: fra 5 får vi $1$ og $4$, og fra 20 får vi $4$ og $16$. Summen er $1 + 4 + 4 + 16 = 25$.", m: "1 + 4 + 4 + 16 = 25" }
          ]},
          { h: "Hvorfor blir hvert nivå $n$?", goal: "kostnaden per nivå generelt.", rows: [
            { lab: "Delene av et kall av størrelse $s$ har størrelsene $\\frac{s}{5}$ og $\\frac{4s}{5}$. Sammen er de $s$. Derfor summerer hvert nivå seg til $n$, så lenge alle nodene deles videre.", m: "\\frac{s}{5} + \\frac{4s}{5} = s" }
          ]},
          { h: "Hvor dypt går treet?", goal: "dybden til korteste og lengste vei til et blad.", rows: [
            { lab: "Korteste vei: deler alltid med 5. Blad når $\\frac{n}{5^i} = 1$, så $i = \\log_5 n$.", m: "\\log_5 n" },
            { lab: "Lengste vei: den største delen, $\\frac{4}{5}$, deles hver gang. Blad når $(\\frac{4}{5})^i n = 1$, så $i = \\log_{5/4} n$.", m: "\\log_{5/4} n" },
            { lab: "Begge er $\\Theta(\\lg n)$, siden $\\log_b n = \\frac{\\lg n}{\\lg b}$ og $b$ er konstant.", m: "\\Theta(\\lg n)" }
          ]},
          { h: "Totalen", goal: "$\\Theta$ for $T(n)$.", rows: [
            { lab: "Hvert nivå koster $n$, og det er mellom $\\log_5 n$ og $\\log_{5/4} n$ nivåer. Begge er $\\Theta(\\lg n)$, så totalen er $\\Theta(n\\lg n)$.", m: "T(n) = \\Theta(n\\lg n)" }
          ], res: "$T(n) = \\Theta(n\\lg n)$." }
        ]}
        svar="$T(n) = \Theta(n\lg n)$."
        ferdig="Alle nivåene summerer seg til $n$, og dybden er $\Theta(\lg n)$ uansett hvilken vei vi går. Det er $\Theta(n \lg n)$, Den øvre grensen med substitusjon er ikke gjennomregnet her. Summen over nivåene er tilstrekkelig for $\Theta$-svaret."
      />

      <h4>{rt("Substitusjon for ulike delproblemer: $T(n) = O(n\\lg n)$")}</h4>
      <Gjennomregnet
        tittel="Utregning: substitusjon for ulike delproblemer, $T(n) = T(n/5) + T(4n/5) + n$"
        oppgave="$T(n) = T(\frac{n}{5}) + T(\frac{4n}{5}) + n$. Vis at $T(n) \le c\,n\lg n$ for en konstant $c$."
        finn="en konstant $c$ som gjør at induksjonssteget holder."
        steg={[
          { h: "Induksjonshypotese", goal: "hva vi antar.", rows: [
            { lab: "Anta at $T(k) \\le c\\,k\\lg k$ for mindre $k$. Bruk $k = \\frac{n}{5}$ og $k = \\frac{4n}{5}$.", m: "T(\\frac{n}{5}) + T(\\frac{4n}{5}) \\le c\\,\\frac{n}{5}\\lg\\frac{n}{5} + c\\,\\frac{4n}{5}\\lg\\frac{4n}{5}" }
          ]},
          { h: "Regn ut og samle", goal: "leddet $c\\,n\\lg n$ og resten.", rows: [
            { lab: "Skriv $\\lg\\frac{n}{5} = \\lg n - \\lg 5$ og $\\lg\\frac{4n}{5} = \\lg n - \\lg\\frac{5}{4}$.", m: "\\lg\\frac{n}{5} = \\lg n - \\lg 5,\\qquad \\lg\\frac{4n}{5} = \\lg n - \\lg\\frac{5}{4}" },
            { lab: "Sett inn, og samle leddene med $\\lg n$. Konstanten er $\\frac{1}{5}\\lg 5 + \\frac{4}{5}\\lg\\frac{5}{4} = \\lg 5 - \\frac{8}{5} \\approx 0{,}72$.", m: "c\\,n\\lg n - c\\,n\\left(\\lg 5 - \\tfrac{8}{5}\\right) + n" }
          ]},
          { h: "Velg c", goal: "at $-c\\,n(\\lg 5 - \\frac{8}{5}) + n \\le 0$.", rows: [
            { lab: "Vi trenger $c(\\lg 5 - \\frac{8}{5}) \\ge 1$, altså $c \\ge \\frac{1}{0{,}72} \\approx 1{,}39$. Velg $c = 2$: $2 \\cdot 0{,}72 \\approx 1{,}44 \\ge 1$.", m: "c = 2" }
          ], res: "$T(n) \\le 2\\,n\\lg n$ i induksjonssteget." }
        ]}
        svar="$T(n) = O(n\lg n)$, med $c = 2$. Den nedre grensen med $c = 1$ gir $T(n) = \Omega(n\lg n)$, så $T(n) = \Theta(n\lg n)$."
        ferdig="Øvre grense: induksjonssteget holder når $c \ge 1{,}39$. Nedre grense: med $c = 1$ er $-0{,}72\,n + n \ge 0$, så ulikheten går den andre veien. Forutsetningen er at vi later som om $\frac{n}{5}$ er heltall, slik lysarkene gjør."
      />

      <h3>14. Eksamensoppgaver til tema 2</h3>
      <ExamSection ids={["e25d-14", "e24a-14", "e23d-3a", "e26a-14", "e21a-6", "e23a-12", "e21d-7"]} />
    </div>
  );
}

// Tillegg til tema 6: når masterteoremet ikke kan brukes, og rekurrenser som må omformes først.
export function T3MasterUtvidet() {
  return (
    <div>
      <h3>15. Når kan ikke masterteoremet brukes?</h3>
      <div className="small">{rt("Masterteoremet gjelder rekurrenser på formen $T(n) = a\\,T(n/b) + f(n)$ når ett av de tre tilfellene passer. Tilfellene 1 og 3 krever et polynomisk gap fra $n^{\\log_b a}$. Tilfelle 3 krever også regularitet. Tilfelle 2 dekker $f(n)=\\Theta(n^{\\log_b a}\\lg^k n)$ for $k \\ge 0$.")}</div>
      <table className="tab rek3">
        <thead><tr><th>Rekurrens</th><th>Hvorfor masterteoremet ikke gjelder</th><th>Metode</th></tr></thead>
        <tbody>
          <tr><td>{rt("$T(n) = T(n-1) + n$")}</td><td>{rt("Argumentet er $n - 1$, ikke $\\frac{n}{b}$.")}</td><td>{rt("iterasjon (tema 2)")}</td></tr>
          <tr><td>{rt("$T(n) = T(\\frac{n}{5}) + T(\\frac{4n}{5}) + n$")}</td><td>{rt("De to delinstansene har ulik størrelse.")}</td><td>{rt("rekursjonstre og substitusjon (tema 2, punkt 13)")}</td></tr>
          <tr><td>{rt("$T(n) = 2\\,T(\\frac{n}{2}) + \\frac{n}{\\lg n}$")}</td><td>{rt("$f(n)=n/\\lg n$ er mindre enn $n$, men mangler det polynomiske gapet som tilfelle 1 krever. Tilfelle 2 dekker ikke en negativ logaritmeeksponent.")}</td><td>{rt("rekursjonstre, med harmonisk sum (under)")}</td></tr>
          <tr><td>{rt("To rekurrenser som henger sammen, for eksempel $T$ og $S$")}</td><td>{rt("Det er to ukjente, og masterteoremet tar bare én.")}</td><td>{rt("sett den ene inn i den andre først (under)")}</td></tr>
        </tbody>
      </table>

      <h4>{rt("Ett eksempel der masterteoremet feiler: $T(n) = 2\\,T(n/2) + n/\\lg n$")}</h4>
      <Gjennomregnet
        tittel="Utregning: masterteoremet på $T(n) = 2\,T(n/2) + n/\lg n$"
        oppgave="$T(n) = 2\,T(\frac{n}{2}) + \frac{n}{\lg n}$, med $n = 2^k$. Kan masterteoremet brukes?"
        finn="om masterteoremet gjelder, og i så fall $\Theta$-svaret. Hvis ikke, bruk rekursjonstreet."
        steg={[
          { h: "Sjekk masterteoremet", goal: "om $f(n)$ passer i et av tilfellene.", rows: [
            { lab: "Her er $a = 2$, $b = 2$, så $c = 1$. Tilfelle 2 krever $\\lg^{k} n$ med $k \\ge 0$, men $f(n) = \\frac{n}{\\lg n}$ har $k = -1$. Tilfelle 1 krever $n^{c-\\varepsilon}$, og $\\frac{n}{\\lg n}$ er ikke så lite. Tilfelle 3 krever $f(n)$ større enn $n$, og det er den ikke.", m: "f(n) = n\\lg^{-1} n \\quad\\Rightarrow\\quad \\text{ingen tilfelle passer}" }
          ], res: "masterteoremet kan ikke brukes." },
          { h: "Rekursjonstreet, nivå for nivå", goal: "kostnaden per nivå.", rows: [
            { lab: "Nivå $i$ har $2^i$ kall, størrelse $\\frac{n}{2^i}$, og kostnad $\\frac{n/2^i}{\\lg(n/2^i)} = \\frac{n/2^i}{\\lg n - i}$ per kall. Per nivå: $\\frac{n}{\\lg n - i}$.", m: "\\text{kost per nivå } i = \\frac{n}{\\lg n - i}" },
            { lab: "For $n = 16$ (fire nivåer med kost, og bladene):", m: "4 + \\tfrac{16}{3} + 8 + 16 + 16 = 49{,}3" }
          ]},
          { h: "Summen", goal: "den harmoniske summen.", rows: [
            { lab: "Sett $j = \\lg n - i$. Da går $j$ fra $\\lg n$ ned til $1$, og summen blir en harmonisk sum.", m: "T(n) = n\\sum_{j=1}^{\\lg n} \\frac{1}{j} + \\Theta(n)" },
            { lab: "Den harmoniske summen $\\sum_{j=1}^{m} \\frac{1}{j}$ er $\\Theta(\\lg m)$, fordi den er nær $\\ln m$. Med $m = \\lg n$ er den $\\Theta(\\lg\\lg n)$.", m: "\\sum_{j=1}^{\\lg n} \\frac{1}{j} = \\Theta(\\lg\\lg n)" }
          ], res: "$T(n) = \\Theta(n\\lg\\lg n)$." }
        ]}
        svar="$T(n) = \Theta(n\lg\lg n)$. Masterteoremet kunne ikke brukes."
        ferdig="Vi har summert alle nivåene, og bladene (de $n$ kallene med størrelse 1) er med. Den harmoniske summen er $\Theta(\lg\lg n)$, så totalen er $\Theta(n\lg\lg n)$."
      />

      <h4>{rt("Ligningssett: $T(n) = 2\\,S(n/2) + (n\\lg n)^2$ og $S(n) = 8\\,T(n/2) + n^2$")}</h4>
      <Gjennomregnet
        tittel="Utregning: ligningssett, $T(n) = 2\,S(n/2) + (n\lg n)^2$ og $S(n) = 8\,T(n/2) + n^2$"
        oppgave="$T(n) = 2\,S(\frac{n}{2}) + (n\lg n)^2$ og $S(n) = 8\,T(\frac{n}{2}) + n^2$. Oppgi $T(n)$ i $\Theta$-notasjon."
        finn="$T(n)$, med én rekurrens og masterteoremet."
        steg={[
          { h: "Sett den ene inn i den andre", goal: "én rekurrens for $T$.", rows: [
            { lab: "Fra $S(n) = 8\\,T(\\frac{n}{2}) + n^2$ får vi $S(\\frac{n}{2}) = 8\\,T(\\frac{n}{4}) + \\frac{n^2}{4}$.", m: "S(\\tfrac{n}{2}) = 8\\,T(\\tfrac{n}{4}) + \\tfrac{n^2}{4}" },
            { lab: "Sett inn i $T(n)$:", m: "T(n) = 2\\left(8\\,T(\\tfrac{n}{4}) + \\tfrac{n^2}{4}\\right) + (n\\lg n)^2 = 16\\,T(\\tfrac{n}{4}) + \\tfrac{n^2}{2} + n^2\\lg^2 n" }
          ]},
          { h: "Finn $f(n)$ som én potens av n og lg n", goal: "$\\Theta$ av $f(n)$.", rows: [
            { lab: "For $n \\ge 2$ er $\\frac{n^2}{2} \\le n^2\\lg^2 n$, så det største leddet bestemmer $\\Theta$.", m: "f(n) = \\Theta(n^2\\lg^2 n)" }
          ]},
          { h: "Masterteoremet", goal: "tilfellet.", rows: [
            { lab: "$a = 16$, $b = 4$, så $c = \\log_4 16 = 2$. Og $d = 2$, $k = 2$, så $d = c$: tilfelle 2.", m: "c = 2,\\quad d = 2,\\quad k = 2 \\Rightarrow \\text{tilfelle 2}" },
            { lab: "Tilfelle 2 gir ett ekstra lg:", m: "T(n) = \\Theta(n^2\\lg^{3} n)" }
          ], res: "$T(n) = \\Theta(n^2\\lg^3 n)$." }
        ]}
        svar="$T(n) = \Theta(n^2\lg^3 n)$."
        ferdig="Nå står det bare én $T$ igjen, med $f(n)$ i formen $n^d\lg^k n$. Tilfelle 2 gir $\lg^{k+1}$, så $\lg^3$."
      />

      <div className="warn"><b>Fallgruve:</b> {rt("Ikke skriv $f(n)$ sitt eget svar. $\\Theta(n^2\\lg^2 n)$ er $f(n)$, ikke $T(n)$. Tilfelle 2 øker lg-potensen med én.")}</div>

      <h3>16. Ulikheter i rekurrensen: øvre og nedre grense</h3>
      <div className="rule">{rt("Med $\\le$ i rekurrensen får du en øvre grense, $O$. Med $\\ge$ får du en nedre grense, $\\Omega$. Bare når du har begge, og de stemmer med hverandre, får du $\\Theta$.")}</div>
      <Gjennomregnet
        tittel="Utregning: nedre grense, $T(n) \ge 7\,T(n/4) + \Theta(n\lg n)$"
        oppgave="$T(n) \ge 7\,T(\frac{n}{4}) + \Theta(n\lg n)$. Hva kan vi si om $T(n)$?"
        finn="en nedre grense for $T(n)$, og om vi kan få $O$ eller $\Theta$."
        steg={[
          { h: "Bytt ulikheten med likhet", goal: "en rekurrens masterteoremet kan løse.", rows: [
            { lab: "Vi vet at $T(n)$ er minst $7T(\\frac{n}{4}) + \\Theta(n\\lg n)$. La $S(n) = 7\\,S(\\frac{n}{4}) + \\Theta(n\\lg n)$ med likhet. Da er $T(n) \\ge S(n)$ for store $n$.", m: "T(n) = \\Omega(S(n))" }
          ]},
          { h: "Masterteoremet på S", goal: "tilfellet.", rows: [
            { lab: "$a = 7$, $b = 4$, så $c = \\log_4 7 \\approx 1{,}40$. Vannskillen er $n^{1{,}40}$.", m: "c = \\log_4 7 \\approx 1{,}40" },
            { lab: "$f(n) = n\\lg n$ er $O(n^{1{,}2})$, og $1{,}2 = c - 0{,}2$. Tilfelle 1 gir en grense.", m: "n\\lg n = O\\!\\left(n^{\\log_4 7 - 0{,}2}\\right)" },
            { lab: "Da er $S(n) = \\Theta(n^{\\log_4 7})$.", m: "S(n) = \\Theta(n^{\\log_4 7})" }
          ], res: "$S(n) = \\Theta(n^{\\log_4 7})$." },
          { h: "Overfør til T", goal: "nedre grense for $T$.", rows: [
            { lab: "Siden $T(n) \\ge S(n)$, er $T(n) = \\Omega(n^{\\log_4 7})$.", m: "T(n) = \\Omega(n^{\\log_4 7})" },
            { lab: "Siden $\\log_4 7 > 1$, er $n^{\\log_4 7} \\ge n\\lg n$ for store $n$. Da er også $T(n) = \\Omega(n\\lg n)$.", m: "T(n) = \\Omega(n\\lg n)" }
          ], res: "$T(n) = \\Omega(n^{\\log_4 7})$ og $T(n) = \\Omega(n\\lg n)$." }
        ]}
        svar="$T(n) = \Omega(n^{\log_4 7})$ og $T(n) = \Omega(n\lg n)$. Vi kan ikke si $O$ eller $\Theta$."
        ferdig="Ulikheten gir bare en nedre grense, så vi kan ikke bevise $O$. Hvis oppgaven bare spør etter en nedre grense, er begge svarene riktige."
      />
      <Gjennomregnet
        tittel="Utregning: øvre grense, $T(n) \le 3\,T(n/4) + \Theta(n\lg n)$"
        oppgave="$T(n) \le 3\,T(\frac{n}{4}) + \Theta(n\lg n)$. Hva kan vi si om $T(n)$ i $O$-notasjon?"
        finn="en øvre grense for $T(n)$."
        steg={[
          { h: "Bytt med likhet", goal: "en rekurrens masterteoremet kan løse.", rows: [
            { lab: "Vi vet at $T(n)$ er høyst $3\\,T(\\frac{n}{4}) + \\Theta(n\\lg n)$. La $S(n) = 3\\,S(\\frac{n}{4}) + \\Theta(n\\lg n)$. Da er $T(n) \\le S(n)$ for store $n$.", m: "T(n) = O(S(n))" }
          ]},
          { h: "Masterteoremet på S", goal: "tilfellet, og om regulariteten holder.", rows: [
            { lab: "$a = 3$, $b = 4$, så $c = \\log_4 3 \\approx 0{,}79$.", m: "c = \\log_4 3 \\approx 0{,}79" },
            { lab: "$f(n) = n\\lg n = \\Omega(n^{0{,}99})$, og $0{,}99 = c + 0{,}2$. Tilfelle 3 krever regularitet: $3\\,f(\\frac{n}{4}) \\le k\\,f(n)$ med $k < 1$.", m: "3\\cdot\\frac{n}{4}\\lg\\frac{n}{4} \\le \\frac{3}{4}\\,n\\lg n" },
            { lab: "Regulariteten holder med $k = \\frac{3}{4}$, og da er $S(n) = \\Theta(n\\lg n)$.", m: "S(n) = \\Theta(n\\lg n)" }
          ], res: "$S(n) = \\Theta(n\\lg n)$." },
          { h: "Overfør til T", goal: "øvre grense for $T$.", rows: [
            { lab: "Siden $T(n) \\le S(n)$, er $T(n) = O(n\\lg n)$.", m: "T(n) = O(n\\lg n)" }
          ], res: "$T(n) = O(n\\lg n)$." }
        ]}
        svar="$T(n) = O(n\lg n)$. Denne ulikheten gir ingen nedre grense."
        ferdig="Ulikheten med $\le$ gir bare en øvre grense. Regulariteten må sjekkes, fordi tilfelle 3 krever den, og $\frac{3}{4} < 1$ oppfyller kravet."
      />

      <Gjennomregnet
        tittel="Utregning: nedre grense, $T(n) \ge 2\,T(n/3) + O(n)$"
        oppgave="$T(n) \ge 2\,T(\frac{n}{3}) + O(n)$. Leddet $O(n)$ er kjøretid, så det er aldri negativt. Hva kan vi si om $T(n)$?"
        finn="en nedre grense for $T(n)$."
        steg={[
          { h: "Tegn treet for den nedre grensen", goal: "antall blader.", rows: [
            { lab: "Hvert kall gir $2$ kall, og argumentet deles med $3$. Etter $i$ nivåer er det $2^i$ kall, med argument $\\frac{n}{3^i}$.", m: "2^i \\text{ kall på nivå } i" },
            { lab: "Bladene er der argumentet er $1$, altså $i = \\log_3 n$. Da er antall blader $2^{\\log_3 n} = n^{\\log_3 2}$.", m: "2^{\\log_3 n} = n^{\\log_3 2}" }
          ], res: "$n^{\\log_3 2}$ blader." },
          { h: "Bruk at f ikke er negativ", goal: "nedre grense.", rows: [
            { lab: "Hvert blad koster minst $1$, og $f \\ge 0$. Da er summen minst antall blader.", m: "T(n) \\ge n^{\\log_3 2}" }
          ], res: "$T(n) = \\Omega(n^{\\log_3 2})$." }
        ]}
        svar="$T(n) = \Omega(n^{\log_3 2})$. Denne ulikheten gir ingen øvre grense."
        ferdig="Oppgave 22 gir derfor to svar: $\Omega(n^{\log_3 2})$ fra denne ulikheten, og $O(n\lg n)$ fra den forrige. Vi kan ikke kombinere dem til $\Theta$."
      />
    </div>
  );
}


const STACK_STEPS = [
  ["Kall F(3)", "–", "Ingen returverdi ennå"],
  ["Kall F(2)", "3", "3 venter på å gange med returverdien"],
  ["Kall F(1)", "3, 2", "2 venter på å gange med returverdien"],
  ["Treff grunntilfellet", "3, 2", "F(1) returnerer 1"],
  ["Ta av rammen for 2", "3", "2 · 1 = 2"],
  ["Ta av rammen for 3", "–", "3 · 2 = 6"],
];

export function RekursjonOgIterasjon() {
  const [step, setStep] = React.useState(0);
  const [action, stack, result] = STACK_STEPS[step];
  return (
    <div>
      <h3>Rekursjon og iterasjon (appendiks G)</h3>
      <p>En løkkerunde kan bli ett rekursivt kall. Send med variablene som neste runde trenger. Sjekk en while-betingelse før arbeidet og en repeat-while-betingelse etter arbeidet.</p>
      <MstPseudo lines={["Sum(i, n, s)", "  if i > n: return s", "  return Sum(i + 1, n, s + i)"]} />
      <p>{rt("Start med $\\text{Sum}(1,n,0)$. Før hvert kall er $s$ summen av tallene før $i$. Returverdien fra det rekursive kallet sendes rett videre. Du kan erstatte halekallet med samtidige oppdateringer av $i$ og $s$ og gå tilbake til betingelsen.")}</p>

      <h4>Når det gjenstår arbeid etter returen</h4>
      <p>{rt("I $F(n)=n\\cdot F(n-1)$ med $F(1)=1$ venter hvert kall på en verdi det skal gange med. Legg verdien av $n$ på en eksplisitt stakk før du går videre. Her er ganging det eneste som kan gjenstå. I en generell algoritme lagrer en ramme de lokale variablene som trengs, hvor utførelsen skal fortsette og eventuelle ferdige delresultater.")}</p>
      <MstPseudo lines={["F-Iterativ(n), n ≥ 1", "  S = tom stakk", "  while n > 1", "    Push(S, n)", "    n = n − 1", "  verdi = 1", "  while S ikke er tom", "    verdi = Pop(S) · verdi", "  return verdi"]} />
      <table className="tab">
        <thead><tr><th>Handling for F(3)</th><th>Stakk fra bunn til topp</th><th>Resultat</th></tr></thead>
        <tbody><tr><td>{action}</td><td>{stack}</td><td>{result}</td></tr></tbody>
      </table>
      <div aria-label="Steg i kallstakken">
        <button type="button" className="navbtn" disabled={step === 0} onClick={() => setStep(step - 1)}>← Forrige</button>{" "}
        <span aria-live="polite">Steg {step + 1} av {STACK_STEPS.length}</span>{" "}
        <button type="button" className="navbtn" disabled={step === STACK_STEPS.length - 1} onClick={() => setStep(step + 1)}>Neste →</button>
      </div>
      <p>Pop gjenopptar det nyeste ventende kallet først. Det gjenskaper retur­rekkefølgen. Har et kall flere rekursive delkall, oppdaterer du rammen med delresultatet og neste instruksjon før du legger neste delkall på stakken.</p>
    </div>
  );
}
