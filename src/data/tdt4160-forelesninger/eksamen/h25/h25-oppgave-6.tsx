import { Kontrollsignaler, OriginalFigur, Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// H25 oppgave 6: samlebåndsprosessor (16p). Figurene er fra oppgavesettet (side 13 og 15).
// Løsningene følger løsningsforslaget (sensorveiledningen, versjon 4). Automatisk rettet: 0,5 poeng for riktig, -0,25 for feil.

export function H25Oppgave6() {
  return (
    <OppgaveGruppe sett="H25" nummer={6} tittel="Samlebåndsprosessor">
      <OriginalFigur
        fil="eksamen-h25/h25-6-samlebaand.png"
        alt="Samlebåndsprosessor med instruksjonene I1 sw x1, 0(x2), I2 lw x1, 4(x2), I3 addi x3, x2, 4 og I4 beq x4, x5, merkelapp i ulike trinn"
        tekst={<>Figuren viser en spesifikk klokkesykel i utføringen av et program. I1 er i WB, I2 i MEM, I3 i EX og I4 i ID.</>}
      />

      <EksamenKort
        sett="H25"
        del="6.1"
        tittel="Kontrollsignaler i klokkesykelen"
        poeng={5}
        bankId="h25-6.1"
        oppgave={<><p>Figuren over viser en spesifikk klokkesykel i utføringen av et program på en samlebåndsprosessor. Hva er verdiene til følgende kontrollsignaler i denne klokkesykelen?</p><p>Du må bruke “don’t care” (X) når du kan. Vi gir 0,5 poeng for riktige svar og -0,25 poeng for feil svar. Ubesvarte oppgaver gir 0 poeng.</p></>}
        finne={<p>Verdiene for kontrollsignalene i ID/EX, EX/MEM og MEM/WB for instruksjonene som er i trinnene akkurat nå.</p>}
        kunne={["Kontrollsignalene følger instruksjonen som er i trinnet", "X betyr at signalet ikke brukes"]}
        kildenote={<>Følger løsningsforslaget. Her er det en viss fare å bomme med en klokkesykel, men ellers tenke rett. Vi gir inntil 3 poeng på denne oppgaven, forutsatt at forklaringen i 6.2 klart viser at kandidaten har forstått hvordan maskinen virker.</>}
        steg={
          <Losning>
            <Steg tittel="ID/EX og EX/MEM" hvorfor="I ID/EX er I3 (addi), og I2 (lw) er i EX/MEM.">
              <Kontrollsignaler signaler={[
                { navn: "ID/EX ALUSrc", verdi: "1" }, { navn: "ID/EX MemWrite", verdi: "0" }, { navn: "ID/EX MemRead", verdi: "0" }, { navn: "ID/EX RegWrite", verdi: "1" },
                { navn: "EX/MEM MemWrite", verdi: "0" }, { navn: "EX/MEM MemRead", verdi: "1" }, { navn: "EX/MEM RegWrite", verdi: "1" }, { navn: "EX/MEM MemtoReg", verdi: "1" },
              ]} />
            </Steg>
            <Steg tittel="MEM/WB" hvorfor="I MEM/WB er I1 (sw), som ikke skriver til registerfila.">
              <Kontrollsignaler signaler={[
                { navn: "MEM/WB RegWrite", verdi: "0" }, { navn: "MEM/WB MemtoReg", verdi: "X" },
              ]} />
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "ID/EX ALUSrc, MemWrite, MemRead, RegWrite", verdi: "1, 0, 0, 1" },
            { felt: "EX/MEM MemWrite, MemRead, RegWrite, MemtoReg", verdi: "0, 1, 1, 1" },
            { felt: "MEM/WB RegWrite, MemtoReg", verdi: "0, X" },
          ]} />
        }
      />

      <EksamenKort
        sett="H25"
        del="6.2"
        tittel="Hvordan kontrollsignalene styrer programmet"
        poeng={6}
        bankId="h25-6.2"
        oppgave={<p>Hvordan sørger kontrollsignalene for at programmet i oppgave 6.1 utføres korrekt? Forklaringen skal dekke alle kontrollsignaler unntatt ALUOp for instruksjonene I1, I2, og I3.</p>}
        finne={<p>Hva kontrollsignalene for I1, I2 og I3 gjør i trinnene sine.</p>}
        kildenote={<>Følger løsningsforslaget. Faglærers anmerkning: Oppgaven kan også tolkes slik at vi ber om kontrollsignalene for I1, I2 og I3 i alle klokkesykler. Her vurderes bare kontrollsignalene som gjelder den viste klokkesykelen. Merk at oppgaven ikke spør om ALUOp.</>}
        steg={
          <Losning>
            <Steg tittel="I1: sw" hvorfor="sw skal ikke skrive til registerfila i WB.">
              <p>RegWrite = 0, og MemtoReg = X siden det ikke brukes.</p>
            </Steg>
            <Steg tittel="I2: lw" hvorfor="lw leser fra minnet i MEM, og verdien skal skrives til registerfila i WB.">
              <p>MemRead = 1, MemWrite = 0 og Branch = 0. MemtoReg = 1 og RegWrite = 1 tas med videre.</p>
            </Steg>
            <Steg tittel="I3: addi" hvorfor="addi regner ut i EX og skriver resultatet til registerfila i WB.">
              <p>ALUSrc = 1 gir immediate 4 til ALU. I MEM: Branch = 0, MemRead = 0, MemWrite = 0. I WB: MemtoReg = 0 og RegWrite = 1.</p>
            </Steg>
          </Losning>
        }
        svar={<p>I1 skriver ikke til registerfila. I2 leser minnet i MEM og skriver til registerfila i WB. I3 legger x2 og immediate 4 sammen i EX, og skriver resultatet i WB.</p>}
      />

      <OriginalFigur
        fil="eksamen-h25/h25-6-korrekt.png"
        alt="Samlebåndsprosessor med Hazard detection unit, Forwarding unit, Control, IF/ID, ID/EX, EX/MEM og MEM/WB, og muxer for ForwardA og ForwardB, med instruksjonene I1 add x5, x1, x2, I2 add x6, x5, x2, I3 add x7, x5, x6 og I4 add x8, x7, x2"
        tekst={<>En ny klokkesykel for et annet program på en annen prosessor, med videresending og faredeteksjon.</>}
      />

      <EksamenKort
        sett="H25"
        del="6.3"
        tittel="Hvordan I3 utføres korrekt"
        poeng={5}
        bankId="h25-6.3"
        oppgave={<p>Figuren over viser en ny klokkesykel for et annet program på en annen prosessor. Hvordan sørger prosessoren for at instruksjon I3 utføres korrekt?</p>}
        finne={<p>Hvilke verdier I3 leser, hvor de skrives, og hvordan videresendingsenheten løser faren.</p>}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Faren" hvorfor="I3 er i EX, men x5 og x6 er ikke skrevet ennå.">
              <p>I3 har lest gamle verdier av <Verdi rolle="kilde">x5</Verdi>, fordi I1 bare er i WB. Og av <Verdi rolle="kilde2">x6</Verdi>, fordi I2 er i MEM.</p>
            </Steg>
            <Steg tittel="Videresending" hvorfor="Videresendingsenheten sammenlikner kildeadressene til I3 med destinasjonene i MEM og WB.">
              <p>ForwardA velger verdien for x5 fra WB, og ForwardB videresender x6 fra MEM til nederste ALU-inngang.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Videresendingsenheten sammenlikner kildeadressene til I3 med destinasjonene i MEM og WB. ForwardA setter x5 fra I1 inn i øverste ALU-operand, og ForwardB setter x6 fra I2 inn i nederste.</p>}
      />
    </OppgaveGruppe>
  );
}
