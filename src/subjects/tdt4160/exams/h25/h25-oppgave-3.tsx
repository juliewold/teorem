import { OriginalFigur, Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// H25 oppgave 3: ALU (7p). Figuren er fra oppgavesettet (side 7). Løsningene følger løsningsforslaget (sensorveiledningen, versjon 4).

export function H25Oppgave3() {
  return (
    <OppgaveGruppe sett="H25" nummer={3} tittel="Aritmetisk-logisk enhet">
      <OriginalFigur
        fil="eksamen-h25/h25-3-alu.png"
        alt="32-bit ALU med ALU0 til ALU31, Bnegate, Ainvert og Operation, og 1-bit ALU med Ainvert, Binvert, Operation og CarryIn"
        tekst={<>Den 32-bit brede ALUen (til venstre), bygget opp av 1-bit ALUer (til høyre). ALU31 har også overflytlogikk, som ikke er vist.</>}
      />

      <EksamenKort
        sett="H25"
        del="3.1"
        tittel="ALU-kontrollsignaler for a − b"
        poeng={3}
        bankId="h25-3.1"
        oppgave={<><p>ALUen skal utføre operasjonen a−b. Angi korrekte kontrollsignaler.</p><p>Angi signalverdier i binær med rett antall bit. Vi gir 1 poeng for riktige svar og -0,25 poeng for feil svar. Ubesvarte oppgaver gir 0 poeng.</p></>}
        finne={<p>Hvilke verdier Bnegate, Ainvert og Operation må ha for subtraksjon.</p>}
        kildenote={<>Følger løsningsforslaget. 1 poeng per riktig verdi, og −0,25 for feil.</>}
        steg={
          <Losning>
            <Steg tittel="Subtraksjon" hvorfor="a − b er det samme som a + (not b) + 1. Vi må invertere b og legge til 1.">
              <p>Bnegate = <Verdi rolle="verdi">1</Verdi>, Ainvert = <Verdi rolle="verdi">0</Verdi>, Operation = <Verdi rolle="verdi">10</Verdi> (addisjonsenheten).</p>
            </Steg>
          </Losning>
        }
        svar={<Svarliste rader={[
          { felt: "Bnegate", verdi: "1" },
          { felt: "Ainvert", verdi: "0" },
          { felt: "Operation", verdi: "10" },
        ]} />}
      />

      <EksamenKort
        sett="H25"
        del="3.2"
        tittel="Forklare ALU-kontrollsignalene"
        poeng={4}
        bankId="h25-3.2"
        oppgave={<p>Forklar hvordan kontrollsignalene du har oppgitt i oppgave 3.1 fører til at operasjonen a − b utføres.</p>}
        finne={<p>Hvorfor hver kontrollverdi gjør at a − b blir riktig.</p>}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Represent b som to-komplement" hvorfor="Subtraksjon gjøres som addisjon av −b.">
              <p>Vi inverterer alle bitene i b og legger til 1. Det gjør vi med Bnegate = 1.</p>
            </Steg>
            <Steg tittel="Behold a" hvorfor="a skal ikke endres.">
              <p>Ainvert = 0 lar a gå uendret inn i addisjonsenheten.</p>
            </Steg>
            <Steg tittel="Velg addisjon" hvorfor="Resultatet skal komme fra addisjonsenheten.">
              <p>Operation = 10 velger utgangen fra addisjonsenheten.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Bnegate = 1 inverterer b og legger til 1, så ALU regner a + (−b). Ainvert = 0 lar a være uendret. Operation = 10 velger addisjonsenheten.</p>}
      />
    </OppgaveGruppe>
  );
}
