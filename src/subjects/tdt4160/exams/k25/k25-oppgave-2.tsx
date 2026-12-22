import { AnnotertFigur, Kontrollsignaler, Verdi } from "../felles/figurer";
import { enkeltsyklusTrinn, type EnkeltsyklusKoordinater } from "../felles/enkeltsykel";
import { EksamenKort, Losning, OppgaveGruppe, Steg } from "../felles/kort";

// K25 oppgave 2: enkeltsykelprosessor (24p). Figuren er fra oppgavesettet (side 5).
// Løsningene følger løsningsforslaget (sensorveiledningen, versjon 2). Automatisk rettede oppgaver: 0,5 poeng for riktig, -0,25 for feil.

// Koordinatene for K25-figuren (1574 × 1007). Stegene er felles, og ligger i felles/enkeltsykel.ts.
const K25_KOORDINATER: EnkeltsyklusKoordinater = {
  bredde: 1574, hoyde: 1007,
  pc: { x: 62, y: 355, w: 54, h: 172 }, imem: { x: 166, y: 407, w: 165, h: 239 },
  reg: { x: 645, y: 385, w: 225, h: 318 }, alusrc: { x: 948, y: 550, w: 48, h: 133 },
  alu: { x: 1030, y: 435, w: 156, h: 217 }, dmem: { x: 1237, y: 487, w: 191, h: 284 },
  mtr: { x: 1478, y: 543, w: 49, h: 134 }, immgen: { x: 705, y: 725, w: 105, h: 163 },
  aluctrl: { x: 970, y: 740, w: 110, h: 160 }, pcsrc: { x: 1288, y: 97, w: 47, h: 176 },
  pcTilImem: [[118, 440], [166, 440]],
  rs1: [[352, 425], [645, 425]], rs2: [[352, 492], [645, 492]], rd: [[352, 585], [645, 585]],
  imm: [[352, 806], [705, 806]], aluctl: [[605, 806], [605, 948], [935, 948], [935, 820], [968, 820]],
  rd1: [[870, 465], [1030, 465]], rd2: [[890, 575], [948, 575]], aluSrcUt: [[996, 612], [1030, 612]],
  aluResultat: [[1186, 567], [1237, 567]], minneLes: [[1428, 567], [1478, 567]],
  tilbakeskriving: [[1527, 610], [1545, 610], [1545, 985], [578, 985], [578, 662], [645, 662]],
  pcAdd4Inn: [[132, 360], [132, 116], [246, 116]], pcAdd4Ut: [[340, 188], [508, 188], [508, 126], [1288, 126]],
  pcTilbake: [[1335, 185], [1365, 185], [1365, 28], [22, 28], [22, 440], [62, 440]],
};

export function K25Oppgave2() {
  return (
    <OppgaveGruppe sett="K25" nummer={2} tittel="Enkeltsykelprosessor">
      <AnnotertFigur
        fil="eksamen-k25/k25-2-enkeltsykel.png"
        bredde={K25_KOORDINATER.bredde}
        hoyde={K25_KOORDINATER.hoyde}
        trinn={enkeltsyklusTrinn(K25_KOORDINATER)}
        alt="Enkeltsykelprosessor med PC, instruksjonsminne, registerfil med Read register 1 og 2, Write register og Write data, ALU med ALUSrc, Imm Gen, ALU control, dataminne med MemWrite og MemRead, og PCSrc"
        tekst={<>Enkeltsykelprosessoren fra oppgavesettet. Du må bruke «don’t care» (X) når du kan. Gjør alle nødvendige antagelser.</>}
      />

      <EksamenKort
        sett="K25"
        del="2.1"
        tittel="Kontrollsignaler for sub"
        poeng={3}
        bankId="k25-2.1"
        oppgave={<><p>Prosessoren skal utføre instruksjonen <em>sub x3, x1, x2</em>. Hvilke verdier må kontrollsignalene ha?</p><p>RegWrite · ALUSrc · PCSrc · MemWrite · MemRead · MemtoReg</p></>}
        finne={<p>Verdien på hvert av de seks kontrollsignalene for en R-type-instruksjon.</p>}
        kildenote={<>Følger løsningsforslaget. 0,5 poeng per riktig signal (3p), -0,25 per feil, ubesvart gir 0.</>}
        steg={
          <Losning>
                        <Steg tittel="RegWrite = 1" hvorfor="sub skriver resultatet til x3, så registerfila må skrives.">
              <p>RegWrite = 1.</p>
            </Steg>
            <Steg tittel="ALUSrc = 0" hvorfor="sub er R-type. Begge operandene er registre, så ALU-inngangen kommer fra registerfila og ikke fra en konstant.">
              <p>ALUSrc = 0.</p>
            </Steg>
            <Steg tittel="PCSrc = 0" hvorfor="sub hopper ikke. Neste instruksjon er PC+4.">
              <p>PCSrc = 0.</p>
            </Steg>
            <Steg tittel="MemWrite = 0" hvorfor="sub skriver ikke til minnet.">
              <p>MemWrite = 0.</p>
            </Steg>
            <Steg tittel="MemRead = 0" hvorfor="sub leser ikke fra minnet.">
              <p>MemRead = 0.</p>
            </Steg>
            <Steg tittel="MemtoReg = 0" hvorfor="Verdien som skal til x3 er resultatet fra ALU, ikke en verdi fra minnet.">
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
        sett="K25"
        del="2.2"
        tittel="Hvordan sub utføres"
        poeng={5}
        bankId="k25-2.2"
        oppgave={<p>Forklar hvordan kontrollsignalene du har oppgitt fører til at <em>sub x3, x1, x2</em> utføres korrekt.</p>}
        finne={<p>Hva hver del av datastien gjør for sub, fra PC til skrivingen til x3.</p>}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Hent instruksjonen" hvorfor="Prosessoren må først vite hva den skal gjøre.">
              <p>Adressen i PC brukes til å hente instruksjonen fra minnet, og instruksjonen dekodes.</p>
            </Steg>
            <Steg tittel="Regn ut" hvorfor="sub må trekke x2 fra x1. ALUSrc = 0 sørger for at ALU bruker verdien fra registerfila.">
              <p>Verdiene i <Verdi rolle="kilde">x1</Verdi> og <Verdi rolle="kilde2">x2</Verdi> hentes fra registerfila og legges i ALU. ALUSrc = 0. Resultatet er <Verdi rolle="mål">x1 − x2</Verdi>.</p>
            </Steg>
            <Steg tittel="Skriv resultatet" hvorfor="Resultatet skal tilbake til x3, ikke til minnet.">
              <p>MemtoReg = 0 sender ALU-resultatet tilbake til registerfila. RegWrite = 1 skriver det til x3. MemWrite og MemRead er 0, siden instruksjonen ikke bruker minnet.</p>
            </Steg>
            <Steg tittel="Neste instruksjon" hvorfor="Instruksjonen påvirker ikke kontrollflyten.">
              <p>PCSrc = 0, så neste instruksjon er PC + 4.</p>
            </Steg>
          </Losning>
        }
        svar={<p>PC hentes, x1 og x2 trekkes fra hverandre i ALU (ALUSrc = 0), og MemtoReg = 0 sender resultatet til registerfila. RegWrite = 1 skriver det til x3. PCSrc = 0 gir PC + 4.</p>}
      />

      <EksamenKort
        sett="K25"
        del="2.3"
        tittel="Kontrollsignaler for lw"
        poeng={3}
        bankId="k25-2.3"
        oppgave={<><p>Prosessoren skal utføre instruksjonen <em>lw x3, 16(x1)</em>. Hvilke verdier må kontrollsignalene ha?</p><p>RegWrite · ALUSrc · PCSrc · MemWrite · MemRead · MemtoReg</p></>}
        finne={<p>Verdien på hvert av de seks kontrollsignalene for lw.</p>}
        kildenote={<>Følger løsningsforslaget. 0,5 poeng per riktig signal (3p), -0,25 per feil, ubesvart gir 0.</>}
        steg={
          <Losning>
                        <Steg tittel="RegWrite = 1" hvorfor="lw skriver verdien fra minnet til x3.">
              <p>RegWrite = 1.</p>
            </Steg>
            <Steg tittel="ALUSrc = 1" hvorfor="Adressen er x1 + 16. Konstanten 16 står i instruksjonen, så ALU-inngangen er en konstant og ikke registerverdi.">
              <p>ALUSrc = 1.</p>
            </Steg>
            <Steg tittel="PCSrc = 0" hvorfor="lw hopper ikke. Neste instruksjon er PC+4.">
              <p>PCSrc = 0.</p>
            </Steg>
            <Steg tittel="MemWrite = 0" hvorfor="lw skriver ikke til minnet.">
              <p>MemWrite = 0.</p>
            </Steg>
            <Steg tittel="MemRead = 1" hvorfor="lw leser verdien fra minnet på adressen fra ALU.">
              <p>MemRead = 1.</p>
            </Steg>
            <Steg tittel="MemtoReg = 1" hvorfor="Verdien som skal til x3 kommer fra minnet, ikke fra ALU.">
              <p>MemtoReg = 1.</p>
            </Steg>
            <Steg tittel="Samlet" hvorfor="De seks signalene sett sammen, slik de vises i løsningsforslaget.">
              <Kontrollsignaler signaler={[
                { navn: "RegWrite", verdi: "1" }, { navn: "ALUSrc", verdi: "1" }, { navn: "PCSrc", verdi: "0" },
                { navn: "MemWrite", verdi: "0" }, { navn: "MemRead", verdi: "1" }, { navn: "MemtoReg", verdi: "1" },
              ]} />
            </Steg>
          </Losning>
        }
        svar={<p>RegWrite = 1, ALUSrc = 1, PCSrc = 0, MemWrite = 0, MemRead = 1, MemtoReg = 1.</p>}
      />

      <EksamenKort
        sett="K25"
        del="2.4"
        tittel="Hvordan lw utføres"
        poeng={5}
        bankId="k25-2.4"
        oppgave={<p>Forklar hvordan kontrollsignalene du har oppgitt fører til at <em>lw x3, 16(x1)</em> utføres korrekt.</p>}
        finne={<p>Hvordan adressen regnes ut, hvordan verdien leses fra minnet, og hvor den skrives.</p>}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Hent instruksjonen og adressen" hvorfor="lw trenger både basisregisteret og en konstant. Konstanten må gjøres om til 32 bit.">
              <p>Instruksjonen hentes fra PC og dekodes. Verdien i <Verdi rolle="kilde">x1</Verdi> hentes fra registerfila. Konstanten 16 plukkes ut og sendes til Imm Gen for fortegnsutvidelse.</p>
            </Steg>
            <Steg tittel="Regn ut adressen" hvorfor="ALU legger offset til basisadressen. ALUSrc = 1 sender konstanten inn i ALU.">
              <p><Verdi rolle="mål">x1 + 16</Verdi>, med ALUSrc = 1.</p>
            </Steg>
            <Steg tittel="Les og skriv" hvorfor="Verdien skal leses fra minnet og legges i x3. Minnet skal ikke skrives.">
              <p>MemRead = 1 leser fra adressen, og MemWrite = 0. MemtoReg = 1 sender minneverdien til registerfila, og RegWrite = 1 skriver den til x3.</p>
            </Steg>
            <Steg tittel="Neste instruksjon" hvorfor="lw påvirker ikke kontrollflyten.">
              <p>PCSrc = 0, så neste instruksjon er PC + 4.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Adressen x1 + 16 regnes ut i ALU (ALUSrc = 1). MemRead = 1 leser verdien, MemtoReg = 1 sender den til registerfila, og RegWrite = 1 skriver den til x3. PCSrc = 0 gir PC + 4.</p>}
      />

      <EksamenKort
        sett="K25"
        del="2.5"
        tittel="Kontrollsignaler for beq"
        poeng={2.5}
        bankId="k25-2.5"
        oppgave={<><p>Prosessoren skal utføre instruksjonen <em>beq x1, x2, 1024</em>. Hvilke verdier må kontrollsignalene under ha?</p><p>RegWrite · ALUSrc · MemWrite · MemRead · MemtoReg</p></>}
        finne={<p>Verdien på de fem signalene som er oppgitt, for en betinget hopp-instruksjon.</p>}
        kildenote={<>Følger løsningsforslaget. 0,5 poeng per riktig signal (2,5p), -0,25 per feil, ubesvart gir 0.</>}
        steg={
          <Losning>
                        <Steg tittel="RegWrite = 0" hvorfor="beq skriver ikke til registerfila. Den sjekker bare om x1 og x2 er like.">
              <p>RegWrite = 0.</p>
            </Steg>
            <Steg tittel="ALUSrc = 0" hvorfor="x1 og x2 trekkes fra hverandre i ALU, så begge inngangene er registerverdier.">
              <p>ALUSrc = 0.</p>
            </Steg>
            <Steg tittel="MemWrite = 0" hvorfor="beq skriver ikke til minnet.">
              <p>MemWrite = 0.</p>
            </Steg>
            <Steg tittel="MemRead = 0" hvorfor="beq leser ikke fra minnet.">
              <p>MemRead = 0.</p>
            </Steg>
            <Steg tittel="MemtoReg = X" hvorfor="Verdien brukes ikke, fordi RegWrite = 0.">
              <p>MemtoReg = X.</p>
            </Steg>
            <Steg tittel="Samlet" hvorfor="De seks signalene sett sammen, slik de vises i løsningsforslaget.">
              <Kontrollsignaler signaler={[
                { navn: "RegWrite", verdi: "0" }, { navn: "ALUSrc", verdi: "0" }, { navn: "MemWrite", verdi: "0" },
                { navn: "MemRead", verdi: "0" }, { navn: "MemtoReg", verdi: "X" },
              ]} />
            </Steg>
          </Losning>
        }
        svar={<p>RegWrite = 0, ALUSrc = 0, MemWrite = 0, MemRead = 0, MemtoReg = X.</p>}
      />

      <EksamenKort
        sett="K25"
        del="2.6"
        tittel="Hvordan beq utføres"
        poeng={5.5}
        bankId="k25-2.6"
        oppgave={<p>Forklar hvordan kontrollsignalene du har oppgitt fører til at <em>beq x1, x2, 1024</em> utføres korrekt.</p>}
        finne={<p>Hvordan x1 og x2 sammenliknes, og hvordan PCSrc velger riktig neste adresse.</p>}
        kildenote={<>Følger løsningsforslaget. Det gis inntil 3p for kontrollsignalene utenom PCSrc, og inntil 2,5p for hvordan betingede hopp implementeres, inkludert PCSrc.</>}
        steg={
          <Losning>
            <Steg tittel="Hent og dekod" hvorfor="beq trenger verdiene i x1 og x2 og konstanten 1024.">
              <p>Instruksjonen hentes fra PC og dekodes. Verdiene i x1 og x2 hentes fra registerfila, og konstanten 1024 plukkes ut og sendes til Imm Gen.</p>
            </Steg>
            <Steg tittel="Sammenlign" hvorfor="Zero-signalet forteller om x1 og x2 er like.">
              <p>x1 − x2 i ALU, med ALUSrc = 0. Zero går høyt hvis verdiene er like.</p>
            </Steg>
            <Steg tittel="Velg PCSrc" hvorfor="Hoppet tas bare hvis instruksjonen er et betinget hopp og verdiene er like.">
              <p>Zero og et signal for betinget hopp går inn i en AND-port, og utgangen styrer PCSrc.</p>
              <p>Ulike: <Verdi rolle="mål">PC + 4</Verdi> · Like: <Verdi rolle="mål">PC + 1024</Verdi></p>
            </Steg>
            <Steg tittel="Skrivinger" hvorfor="beq skriver verken til minnet eller registerfila.">
              <p>MemWrite = 0 og MemRead = 0 siden instruksjonen ikke bruker minnet. RegWrite = 0 siden registerfila ikke skrives, så MemtoReg er X.</p>
            </Steg>
          </Losning>
        }
        svar={<p>x1 og x2 trekkes fra hverandre i ALU. Zero går høyt hvis de er like, og AND-porten styrer PCSrc. Hvis de er ulike, blir neste instruksjon PC + 4. Hvis de er like, blir den PC + 1024.</p>}
      />
    </OppgaveGruppe>
  );
}
