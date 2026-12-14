import { Kontrollsignaler, OriginalFigur, SeEtter, Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// H24 oppgave 3: flersykelprosessor (13p). Figuren er fra oppgavesettet (side 13).
// Løsningene følger løsningsforslaget (sensorveiledningen, versjon 3).

export function H24Oppgave3() {
  return (
    <OppgaveGruppe sett="H24" nummer={3} tittel="Flersykelprosessor">
      <OriginalFigur
        fil="eksamen-h24/h24-3-flersykel.png"
        alt="Flersykelprosessor med PC, minne med IorD, MemRead, MemWrite og IRWrite, instruksjonsregister, registerfil med RegWrite, registrene A og B, ALU med ALUSrcA og ALUSrcB, ALUOut og ALU control med ALUOp"
        tekst={<>Flersykelprosessoren fra oppgavesettet. Kontrollsignalene står på de blå linjene.</>}
      />

      <EksamenKort
        sett="H24"
        del="3.1"
        tittel="Fordel med flersykel"
        poeng={3}
        bankId="h24-3.1"
        oppgave={<p>Denne oppgaven tar utgangspunkt i flersykelprosessoren vist over. Nevn en fordel med en flersykelprosessor sammenliknet med en enkeltsykelprosessor. (3p)</p>}
        finne={<p>Hva flersykelprosessoren gjør bedre enn enkeltsykelprosessoren.</p>}
        kildenote={<>Følger løsningsforslaget. Vi gir også poeng for bedre ytelse, så lenge begrunnelsen tar høyde for at antall klokkesykler per instruksjon øker.</>}
        steg={
          <Losning>
            <Steg tittel="Lavere areal" hvorfor="I en flersykelprosessor kan samme enhet brukes til flere oppgaver i ulike sykler.">
              <p>Samme ALU kan regne ut både neste instruksjonsadresse og resultatet av instruksjonen, for eksempel en addisjon for <em>add</em>.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Lavere areal, fordi samme ALU og minne kan brukes til flere oppgaver i ulike sykler.</p>}
      />

      <EksamenKort
        sett="H24"
        del="3.2"
        tittel="Kontrollsignaler i sykel 3"
        poeng={5}
        bankId="h24-3.2"
        oppgave={
          <>
            <p>Utføringen av en addisjonsinstruksjon vil ta 4 klokkesykler på denne arkitekturen, og vi er nå i den tredje klokkesykelen av instruksjonen <em>add x1, x2, x4</em> sin utføring.</p>
            <p>Oppgi verdiene til alle kontrollsignalene. (Du kan se bort fra signalet «ALUOp».) (5p)</p>
          </>
        }
        finne={<p>Hva som skjer i sykel 3: ALU regner ut addisjonen, og ingen av minnene eller registrene skal skrives.</p>}
        kunne={["Don't care (X) for signaler som ikke påvirker resultatet", "Hva hver klokkesyklus gjør i flersykelprosessoren"]}
        kildenote={<>Følger løsningsforslaget. Det trekkes 1 poeng per feil signal. Å oppgi korrekte signaler for feil sykel (sykel 2 eller 4) gir uttelling hvis de er riktige. Don't care må brukes riktig.</>}
        steg={
          <Losning>
            <Steg tittel="Hva skjer i sykel 3" hvorfor="ALU skal regne ut x2 + x4. A og B er allerede lest, og ingen skriver til minne eller registerfila.">
              <p>ALU legger sammen A (x2) og B (x4). Resultatet skrives til ALUOut ved slutten av sykelen.</p>
            </Steg>
            <Steg tittel="Kontrollsignalene" hvorfor="ALUSrcA = 1 velger A. ALUSrcB = 00 velger B. Minne og registerfil er inaktive, så de er 0. X betyr at signalet ikke påvirker resultatet.">
              <Kontrollsignaler signaler={[
                { navn: "IorD", verdi: "X" },
                { navn: "MemRead", verdi: "0" },
                { navn: "MemWrite", verdi: "0" },
                { navn: "IRWrite", verdi: "0" },
                { navn: "MemtoReg", verdi: "X" },
                { navn: "RegWrite", verdi: "0" },
                { navn: "ALUSrcA", verdi: "1" },
                { navn: "ALUSrcB", verdi: "00" },
              ]} />
              <SeEtter>MemRead er 0, ikke X. Det er feil å lese fra minnet når vi ikke skal lese.</SeEtter>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "IorD", verdi: "X" },
            { felt: "MemRead, MemWrite, IRWrite", verdi: "0, 0, 0" },
            { felt: "MemtoReg", verdi: "X" },
            { felt: "RegWrite", verdi: "0" },
            { felt: "ALUSrcA, ALUSrcB", verdi: "1, 00" },
          ]} />
        }
      />

      <EksamenKort
        sett="H24"
        del="3.3"
        tittel="Interne registre ved slutten av sykel 3"
        poeng={5}
        bankId="h24-3.3"
        oppgave={<p>Hvilke verdier er lagret i prosessorens interne registre ved slutten av klokkesyklen (altså i PC, «Instruction register», «Memory data register», A, B, og ALUOut)? (5p)</p>}
        finne={<p>Hva hvert interne register inneholder etter sykel 3. Vi må huske hva som skjedde i sykel 1 og 2.</p>}
        kildenote={<>Følger løsningsforslaget. Verdien i «Memory data register» kan ikke bestemmes sikkert, fordi minnet er inaktivt i sykel 2 og 3. Begge svarene under gir poeng. Det trekkes 1 poeng per feil verdi.</>}
        steg={
          <Losning>
            <Steg tittel="PC og Instruction register" hvorfor="I sykel 1 hentes instruksjonen, og PC går opp med 4.">
              <p>PC = adressen til instruksjonen + 4 · Instruction register = <em>add x1, x2, x4</em></p>
            </Steg>
            <Steg tittel="A og B" hvorfor="I sykel 2 leses registerne x2 og x4 inn i A og B.">
              <p>A = verdien i <Verdi rolle="kilde">x2</Verdi> · B = verdien i <Verdi rolle="kilde2">x4</Verdi></p>
            </Steg>
            <Steg tittel="ALUOut" hvorfor="I sykel 3 regner ALU ut summen, og den skrives til ALUOut.">
              <p>ALUOut = <Verdi rolle="mål">x2 + x4</Verdi></p>
            </Steg>
            <Steg tittel="Memory data register" hvorfor="Registeret oppdateres hver sykel, men minnet er inaktivt i sykel 2 og 3, så verdien følger det som sist lå på MemData.">
              <p>Enten den siste verdien fra minnet, for eksempel instruksjonen, eller en fast verdi som 0. Det kan vi ikke vite sikkert.</p>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "PC", verdi: "adressen til instruksjonen + 4" },
            { felt: "Instruction register", verdi: "add x1, x2, x4" },
            { felt: "Memory data register", verdi: "avhenger av minnet (ikke gitt)" },
            { felt: "A", verdi: "verdien i x2" },
            { felt: "B", verdi: "verdien i x4" },
            { felt: "ALUOut", verdi: "x2 + x4" },
          ]} />
        }
      />
    </OppgaveGruppe>
  );
}
