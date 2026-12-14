import { OriginalFigur, Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// H25 oppgave 4: multiplikator (8p). Figuren er fra oppgavesettet (side 9). Løsningene følger løsningsforslaget (versjon 4).

export function H25Oppgave4() {
  return (
    <OppgaveGruppe sett="H25" nummer={4} tittel="Multiplikator">
      <OriginalFigur
        fil="eksamen-h25/h25-4-multiplikator.png"
        alt="Multiplikator med Multiplicand som skifter til venstre, 8 bit ALU, Product som skrives, Multiplier som skifter til høyre, og Control som styrer test"
        tekst={<>Multiplikatoren fra oppgavesettet. Multiplicand skifter til venstre, og Multiplier skifter til høyre.</>}
      />

      <EksamenKort
        sett="H25"
        del="4.1"
        tittel="Verdier i Product-registeret"
        poeng={4}
        bankId="h25-4.1"
        oppgave={<><p>Multiplikatoren skal gange de binære tallene 1010 og 1001 med hverandre, altså utføre operasjonen 1010 x 1001. Angi verdien som Product-registeret inneholder etter hver iterasjon.</p><p>Angi registerverdiene i binær med rett antall bit. Vi gir 1 poeng for hvert riktige svar. Feil svar/ubesvart gir 0 poeng.</p></>}
        finne={<p>Verdien i Product etter hver av de fire iterasjonene.</p>}
        kildenote={<>Automatisk rettet. Se 4.2 for utledning. 1 poeng for hvert riktige svar. Blanding av multiplikand og multiplikator gir ikke trekk, hvis det er den eneste feilen.</>}
        steg={
          <Losning>
            <Steg tittel="Start" hvorfor="Product starter på 0, og vi legger til multiplikanden når multiplikatorens minst signifikante bit er 1.">
              <p>Product = <Verdi rolle="verdi">0000 0000</Verdi></p>
            </Steg>
            <Steg tittel="Iterasjonene" hvorfor="Product akkumuleres etter hver iterasjon. Multiplikanden legges til når den minst signifikante biten i multiplikatoren er 1. Multiplikanden skifter ett hakk til venstre per iterasjon, så i 4. iterasjon er den 0101 0000.">
              <p>Iterasjon 1: multiplikatorens minst signifikante bit er 1, så vi legger til 0000 1010.</p>
              <p>Iterasjon 2 og 3: bit er 0, så Product endrer seg ikke.</p>
              <p>Iterasjon 4: bit er 1, så vi legger til det skiftede multiplikanden, 0101 0000.</p>
              <p>Etter 1. iterasjon: <Verdi rolle="verdi">0000 1010</Verdi> · Etter 2.: <Verdi rolle="verdi">0000 1010</Verdi> · Etter 3.: <Verdi rolle="verdi">0000 1010</Verdi></p>
              <p>Etter 4. iterasjon: 0000 1010 + 0101 0000 = <Verdi rolle="mål">0101 1010</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<Svarliste rader={[
          { felt: "Etter 1. iterasjon", verdi: "0000 1010" },
          { felt: "Etter 2. iterasjon", verdi: "0000 1010" },
          { felt: "Etter 3. iterasjon", verdi: "0000 1010" },
          { felt: "Etter 4. iterasjon", verdi: "0101 1010" },
        ]} />}
      />

      <EksamenKort
        sett="H25"
        del="4.2"
        tittel="Forklare multiplikatoren"
        poeng={4}
        bankId="h25-4.2"
        oppgave={<p>Forklar hvordan du kom frem til svaret i oppgave 4.1.</p>}
        finne={<p>Hvordan multiplikasjonen skjer skift for skift, og hvorfor Product blir 90.</p>}
        kildenote={<>Følger løsningsforslaget. Oppgaven er å regne ut 10 × 9 = 90.</>}
        steg={
          <Losning>
            <Steg tittel="Papirmetoden" hvorfor="Multiplikatoren gjør det samme som vi gjør på papir: hvert siffer i multiplikatoren gir en delsum.">
              <p>1010 × 1001: delsummene 1010, 0000, 0000 og 1010 blir summert med skift.</p>
            </Steg>
            <Steg tittel="Forskjellen i maskinen" hvorfor="Maskinen akkumulerer i Product etter hver iterasjon, i stedet for å summere alle delsummene til slutt.">
              <p>Product blir 0000 1010, 0000 1010, 0000 1010, og til slutt 0101 1010.</p>
            </Steg>
            <Steg tittel="Kontroll" hvorfor="En kontroll gjør det lett å se at svaret stemmer.">
              <p>0101 1010 = 2<sup>6</sup> + 2<sup>4</sup> + 2<sup>3</sup> + 2<sup>1</sup> = 64 + 16 + 8 + 2 = <Verdi rolle="mål">90</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<p>Multiplikatoren adderer multiplicanden til Product når biten i multiplikatoren er 1, og skifter etter hver iterasjon. Product blir til slutt 0101 1010, som er 90.</p>}
      />
    </OppgaveGruppe>
  );
}
