import { Kontrollsignaler, OriginalFigur, Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg } from "../felles/kort";

// H25 oppgave 2: enkeltsykelprosessor (16p). Figuren er fra oppgavesettet (side 3).
// Løsningene følger løsningsforslaget (sensorveiledningen, versjon 4). Automatisk rettet: 0,5 poeng for riktig, -0,25 for feil.

export function H25Oppgave2() {
  return (
    <OppgaveGruppe sett="H25" nummer={2} tittel="Enkeltsykelprosessor">
      <OriginalFigur
        fil="eksamen-h25/h25-2-enkeltsykel.png"
        alt="Enkeltsykelprosessor med PC, instruksjonsminne, registerfil, ALU, dataminne, Imm Gen, ALU control, PCSrc, RegWrite, ALUSrc, MemWrite, MemRead, MemtoReg og ALUOp"
        tekst={<>Denne seksjonen omhandler prosessoren vist over. Du må bruke “don’t care” (X) når du kan. I oppgavene som er automatisk rettet, gir vi 0,5 poeng for riktige svar og -0,25 poeng for feil svar. Ubesvarte oppgaver gir 0 poeng.</>}
      />

      <EksamenKort
        sett="H25"
        del="2.1"
        tittel="Kontrollsignaler for slt"
        poeng={3}
        bankId="h25-2.1"
        oppgave={<p>Prosessoren skal utføre instruksjonen <em>slt</em>. Hvilke verdier skal kontrollsignalene under ha?</p>}
        finne={<p>Verdien på hvert av de seks kontrollsignalene for slt, som er R-type.</p>}
        kildenote={<>Automatisk rettet: 0,5 poeng for riktige svar og -0,25 poeng for feil svar. Ubesvarte oppgaver gir 0 poeng.</>}
        steg={
          <Losning>
                        <Steg tittel="RegWrite = 1" hvorfor="slt skriver resultatet (1 eller 0) til et register.">
              <p>RegWrite = 1.</p>
            </Steg>
            <Steg tittel="ALUSrc = 0" hvorfor="slt er R-type og sammenligner to registerverdier, så ALU-inngangen kommer fra registerfila.">
              <p>ALUSrc = 0.</p>
            </Steg>
            <Steg tittel="PCSrc = 0" hvorfor="slt hopper ikke. Neste instruksjon er PC+4.">
              <p>PCSrc = 0.</p>
            </Steg>
            <Steg tittel="MemWrite = 0" hvorfor="slt skriver ikke til minnet.">
              <p>MemWrite = 0.</p>
            </Steg>
            <Steg tittel="MemRead = 0" hvorfor="slt leser ikke fra minnet.">
              <p>MemRead = 0.</p>
            </Steg>
            <Steg tittel="MemtoReg = 0" hvorfor="Resultatet fra ALU skal til registeret, ikke fra minnet.">
              <p>MemtoReg = 0.</p>
            </Steg>
            <Steg tittel="Samlet" hvorfor="De seks signalene sett sammen, slik de vises i løsningsforslaget.">
              <Kontrollsignaler signaler={[
                { navn: "RegWrite", verdi: "1" }, { navn: "ALUSrc", verdi: "0" }, { navn: "PCSrc", verdi: "0" },
                { navn: "MemWrite", verdi: "0" }, { navn: "MemRead", verdi: "0" }, { navn: "MemtoReg", verdi: "0" },
              ]} />
            </Steg>
          </Losning>
        }
        svar={<p>RegWrite = 1, ALUSrc = 0, PCSrc = 0, MemWrite = 0, MemRead = 0, MemtoReg = 0.</p>}
      />

      <EksamenKort
        sett="H25"
        del="2.2"
        tittel="Hvordan slt utføres"
        poeng={5}
        bankId="h25-2.2"
        oppgave={<p>Forklar hvordan kontrollsignalene du oppga i oppgave 2.1 gjør at <em>slt</em>-instruksjonen utføres korrekt.</p>}
        finne={<p>Hva hver kontrollverdi gjør for slt, fra ALU til skrivingen i registerfila.</p>}
        kildenote={<>Rett svar og rett fremgangsmåte vurderes hver for seg. Full uttelling for fremgangsmåten er mulig selv om tallene i forrige deloppgave er feil.</>}
        steg={
          <Losning>
            <Steg tittel="Bruk av ALU" hvorfor="slt er R-type, så begge registerverdiene går inn i ALU.">
              <p>ALUSrc = 0 gir <Verdi rolle="kilde">registerverdien</Verdi> til ALU.</p>
            </Steg>
            <Steg tittel="Ingen kontrollflyt eller minne" hvorfor="slt hopper ikke og bruker ikke minnet.">
              <p>PCSrc = 0, og MemWrite = 0 og MemRead = 0.</p>
            </Steg>
            <Steg tittel="Skriv resultatet" hvorfor="Resultatet av slt skal tilbake til registerfila.">
              <p>MemtoReg = 0 sender ALU-resultatet til registerfila, og RegWrite = 1 skriver det.</p>
            </Steg>
          </Losning>
        }
        svar={<p>ALU bruker to registerverdier (ALUSrc = 0). PCSrc = 0, og minnet brukes ikke. MemtoReg = 0 sender resultatet tilbake, og RegWrite = 1 skriver det.</p>}
      />

      <EksamenKort
        sett="H25"
        del="2.3"
        tittel="Kontrollsignaler for sb"
        poeng={3}
        bankId="h25-2.3"
        oppgave={<p>Prosessoren skal utføre instruksjonen <em>sb</em>. Hvilke verdier skal kontrollsignalene under ha?</p>}
        finne={<p>Verdien på hvert av de seks kontrollsignalene for en lagringsinstruksjon.</p>}
        kildenote={<>Automatisk rettet: 0,5 poeng for riktige svar og -0,25 poeng for feil svar. Ubesvarte oppgaver gir 0 poeng.</>}
        steg={
          <Losning>
                        <Steg tittel="RegWrite = 0" hvorfor="sb skriver til minnet, ikke til registerfila.">
              <p>RegWrite = 0.</p>
            </Steg>
            <Steg tittel="ALUSrc = 1" hvorfor="Adressen regnes ut som registerverdi pluss konstant fra instruksjonen, så ALU-inngangen er en konstant.">
              <p>ALUSrc = 1.</p>
            </Steg>
            <Steg tittel="PCSrc = 0" hvorfor="sb hopper ikke. Neste instruksjon er PC+4.">
              <p>PCSrc = 0.</p>
            </Steg>
            <Steg tittel="MemWrite = 1" hvorfor="sb skriver en byte til minnet på adressen fra ALU.">
              <p>MemWrite = 1.</p>
            </Steg>
            <Steg tittel="MemRead = 0" hvorfor="sb leser ikke fra minnet.">
              <p>MemRead = 0.</p>
            </Steg>
            <Steg tittel="MemtoReg = X" hvorfor="Verdien brukes ikke, fordi RegWrite = 0.">
              <p>MemtoReg = X.</p>
            </Steg>
            <Steg tittel="Samlet" hvorfor="De seks signalene sett sammen, slik de vises i løsningsforslaget.">
              <Kontrollsignaler signaler={[
                { navn: "RegWrite", verdi: "0" }, { navn: "ALUSrc", verdi: "1" }, { navn: "PCSrc", verdi: "0" },
                { navn: "MemWrite", verdi: "1" }, { navn: "MemRead", verdi: "0" }, { navn: "MemtoReg", verdi: "X" },
              ]} />
            </Steg>
          </Losning>
        }
        svar={<p>RegWrite = 0, ALUSrc = 1, PCSrc = 0, MemWrite = 1, MemRead = 0, MemtoReg = X.</p>}
      />

      <EksamenKort
        sett="H25"
        del="2.4"
        tittel="Hvordan sb utføres"
        poeng={5}
        bankId="h25-2.4"
        oppgave={<p>Forklar hvordan kontrollsignalene du oppga i oppgave 2.3 gjør at <em>sb</em>-instruksjonen utføres korrekt.</p>}
        finne={<p>Hvordan adressen regnes ut, og hva som skrives til minnet.</p>}
        kildenote={<>Rett svar og rett fremgangsmåte vurderes hver for seg. Full uttelling for fremgangsmåten er mulig selv om tallene i forrige deloppgave er feil.</>}
        steg={
          <Losning>
            <Steg tittel="Adresse" hvorfor="sb regner ut adressen ved å legge immediate til verdien i rs1.">
              <p>ALUSrc = 1 gir immediate til ALU, så adressen er <Verdi rolle="mål">rs1 + immediate</Verdi>.</p>
            </Steg>
            <Steg tittel="Skriv til minnet" hvorfor="sb skal skrive, men ikke lese, og ikke skrive til registerfila.">
              <p>MemWrite = 1, MemRead = 0, og RegWrite = 0. MemtoReg er X fordi det ikke brukes.</p>
            </Steg>
            <Steg tittel="Kontrollflyt" hvorfor="Instruksjonen hopper ikke.">
              <p>PCSrc = 0.</p>
            </Steg>
          </Losning>
        }
        svar={<p>ALU regner ut adressen rs1 + immediate (ALUSrc = 1). MemWrite = 1 skriver verdien til minnet. RegWrite = 0 og PCSrc = 0.</p>}
      />
    </OppgaveGruppe>
  );
}
