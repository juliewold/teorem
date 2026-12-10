import { EksamenBoks, EksamenSteg } from "../shared/eksamen";

// Eksamensoppgavene i forelesning 5. Oppgavene er parafraserte, og kilden (eksamen og oppgavenummer) står i hver boks.
// Hver oppgave følger det felles eksamenskortet: oppgave, hva som skal finnes, løsning og svar.

// ---- D25 oppgave 3: ALU-kontroll for a − b ----

export function EksamenD25AluKontroll() {
  return (
    <EksamenBoks
      kilde="D25 oppgave 3.1 og 3.2 (ALU-kontroll for a − b; 3 p og 4 p)"
      sporsmal={[
        "ALU-en skal utføre operasjonen a − b. Angi kontrollsignalene Bnegate, Ainvert og Operation.",
        "Forklar hvordan kontrollsignalene fører til at operasjonen a − b utføres.",
      ]}
      gitt={["En 32-bit ALU bygget av 1-bit ALU-er, vist i oppgaven", "ALU31 har logikk for overflyt, men den er ikke vist i figuren"]}
      finne={<p>Verdiene for Bnegate, Ainvert og Operation, og hvorfor de gir a − b.</p>}
      paaKortet={[
        "Figuren av 32-bit ALU-en: Bnegate, Ainvert og Operation går til alle 1-bit ALU-ene. Bnegate er også CarryIn i bit 0.",
        "Integer Computational: sub, som gjør rs1 − rs2",
      ]}
      kunne={[
        "Subtraksjon i to-komplement: a − b = a + ¬b + 1",
        "Bnegate inverterer B, og CarryIn i bit 0 settes til 1",
        "Operation velger utgangen fra adderen",
      ]}
      steg={
        <EksamenSteg>
          <li>
            <strong>Inverter B.</strong> Bnegate = 1 gir ¬b i hver bit. Ainvert = 0, fordi a skal være uendret.
          </li>
          <li>
            <strong>Legg til 1.</strong> CarryIn i bit 0 settes til 1, og det gir ¬b + 1, som er −b i to-komplement.
          </li>
          <li>
            <strong>Velg adderen.</strong> Operation = 10 sender summen a + ¬b + 1 til Result. Kombinasjonen av kontrollsignalene er 0110, som er subtract i figur A.5.13.
          </li>
        </EksamenSteg>
      }
      svar={<p>Bnegate = 1, Ainvert = 0 og Operation = 10. Subtraksjon gjøres ved å invertere B, sette bærtallet inn til 1 og legge til.</p>}
      merk={<p>Eksamensfiguren bruker Binvert i 1-bit ALU-en og Bnegate i 32-bit ALU-en. Det er den samme inverteringen av B. Svaret over gjelder den 32-bit ALU-en.</p>}
    />
  );
}

// ---- D25 oppgave 4: multiplikasjon ----

export function EksamenD25Multiplikasjon() {
  return (
    <EksamenBoks
      kilde="D25 oppgave 4.1 og 4.2 (multiplikasjon 1010 × 1001; 4 p og 4 p)"
      sporsmal={[
        "Multiplikatoren skal utføre 1010 × 1001. Angi verdien i Product etter hver av de fire iterasjonene.",
        "Forklar hvordan du fant verdiene i oppgave 4.1.",
      ]}
      gitt={["Multiplicand = 1010 og multiplier = 1001", "Product starter på 0000 0000"]}
      finne={<p>Verdien i Product etter hver av de fire iterasjonene, med fire bit i multiplier og åtte bit i Product.</p>}
      paaKortet={[
        "Forelesningens multiplikator: multiplicand skiftes venstre, og multiplier skiftes høyre",
        "Forelesningens figur for multiplikasjonsmaskinvaren: Test LSB = 1 gir Add",
      ]}
      kunne={[
        "Minste bit i multiplier avgjør om multiplicand legges til",
        "Multiplicand skiftes venstre og multiplier skiftes høyre i hver iterasjon",
      ]}
      steg={
        <EksamenSteg>
          <li>
            <strong>Iterasjon 1.</strong> Multiplier = 1001, LSB = 1, så 0000 1010 legges til. Product = 0000 1010.
          </li>
          <li>
            <strong>Iterasjon 2.</strong> Multiplier = 0100, LSB = 0, så ingenting legges til. Product forblir 0000 1010.
          </li>
          <li>
            <strong>Iterasjon 3.</strong> Multiplier = 0010, LSB = 0. Multiplicand er nå 0010 1000, og Product forblir 0000 1010.
          </li>
          <li>
            <strong>Iterasjon 4.</strong> Multiplier = 0001, LSB = 1, så 0101 0000 legges til: 0000 1010 + 0101 0000 = 0101 1010.
          </li>
        </EksamenSteg>
      }
      svar={<p>Product etter iterasjonene: 0000 1010, 0000 1010, 0000 1010 og 0101 1010. Det siste er 90, altså 10 × 9.</p>}
      merk={<p>Oppgaven er automatisk rettet, med 1 poeng for hver riktige registerverdi. Faglærer skriver at det er strengt tatt feil å bytte faktorene, men trekker ikke poeng hvis det er den eneste feilen.</p>}
    />
  );
}

// ---- D24 oppgave 2.4: multiplikasjon i ALU-en ----

export function EksamenD24Multiplikasjon() {
  return (
    <EksamenBoks
      kilde="D24 oppgave 2.4 (multiplikasjon i ALU-en; 7 p)"
      sporsmal={[
        "Enkeltsykelprosessoren skal få maskinvarestøtte for multiplikasjon. Beskriv kort hvordan du endrer ALU-en.",
        "Må du endre andre ting i arkitekturen? Begrunn svaret.",
      ]}
      gitt={["En enkeltsykelprosessor med ALU", "Multiplikasjon av to 32-bit tall"]}
      finne={<p>Hvordan multiplikasjon gjøres i maskinvare, og hva som må endres i arkitekturen.</p>}
      paaKortet={[
        "Multiplikatorfiguren i denne forelesningen: skift og addisjon, én iterasjon per steg",
        "Integer Multiplication and Division: mul og mulh",
      ]}
      kunne={[
        "Multiplikasjon i maskinvare er skift og addisjon, med ett steg per iterasjon",
        "Produktet av to 32-bit tall har 64 bit",
        "Flere klokkesykler per multiplikasjon passer ikke i en enkeltsyklusprosessor",
      ]}
      steg={
        <EksamenSteg>
          <li>
            <strong>Beskriv multiplikasjonen.</strong> Multiplicand skiftes venstre, multiplier skiftes høyre, og produktet får addert multiplicand når minste bit i multiplier er 1.
          </li>
          <li>
            <strong>Produktet blir dobbelt så bredt.</strong> Et 32-bit produkt av to 32-bit tall har 64 bit. RISC-V løser dette med to instruksjoner: mul gir de 32 nederste bitene, og mulh gir de 32 øverste.
          </li>
          <li>
            <strong>Klokkesykler.</strong> Multiplikasjonen tar flere steg, og det passer ikke i en enkeltsyklusprosessor. Bytt til flersyklusprosessor, eller stans IF og ID i et samlebånd til multiplikasjonen er ferdig i EX.
          </li>
        </EksamenSteg>
      }
      svar={<p>Beskriv skift og addisjon i ALU-en (inntil 4 poeng). Nevn en endring som må gjøres, for eksempel 64-bit produkt eller flere klokkesykler (inntil 3 poeng).</p>}
      merk={<p>Oppgaven er skrevet i tekst, og poengene går til en beskrivelse av multiplikasjonen og til en begrunnet endring i arkitekturen.</p>}
    />
  );
}

