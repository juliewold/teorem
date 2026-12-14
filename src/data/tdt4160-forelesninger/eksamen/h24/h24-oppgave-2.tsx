import { AnnotertFigur, Kontrollsignaler, SeEtter, Verdi } from "../felles/figurer";
import { enkeltsyklusTrinn, type EnkeltsyklusKoordinater } from "../felles/enkeltsykel";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// H24 oppgave 2: enkeltsykelprosessor (27p). Figuren og ALU control-tabellen er fra oppgavesettet (side 5).
// Løsningene følger løsningsforslaget (sensorveiledningen, versjon 3).

// Koordinatene for H24-figuren (1514 × 974). Stegene er felles, og ligger i felles/enkeltsykel.ts.
const H24_KOORDINATER: EnkeltsyklusKoordinater = {
  bredde: 1514, hoyde: 974,
  pc: { x: 49, y: 342, w: 52, h: 168 }, imem: { x: 150, y: 393, w: 162, h: 234 },
  reg: { x: 620, y: 372, w: 219, h: 310 }, alusrc: { x: 918, y: 535, w: 44, h: 127 },
  alu: { x: 997, y: 420, w: 150, h: 213 }, dmem: { x: 1199, y: 472, w: 187, h: 276 },
  mtr: { x: 1436, y: 527, w: 45, h: 130 }, immgen: { x: 677, y: 705, w: 104, h: 157 },
  aluctrl: { x: 938, y: 720, w: 108, h: 155 }, pcsrc: { x: 1248, y: 92, w: 46, h: 170 },
  pcTilImem: [[116, 427], [150, 427]],
  rs1: [[330, 410], [620, 410]], rs2: [[330, 477], [620, 477]], rd: [[330, 568], [620, 568]],
  imm: [[330, 783], [677, 783]], aluctl: [[580, 783], [580, 922], [903, 922], [903, 797], [936, 797]],
  rd1: [[839, 450], [997, 450]], rd2: [[839, 557], [918, 557]], aluSrcUt: [[962, 594], [997, 594]],
  aluResultat: [[1147, 548], [1199, 548]], minneLes: [[1386, 548], [1436, 548]],
  tilbakeskriving: [[1481, 593], [1497, 593], [1497, 955], [553, 955], [553, 642], [620, 642]],
  pcAdd4Inn: [[116, 427], [116, 108], [230, 108]], pcAdd4Ut: [[322, 182], [485, 182], [485, 118], [1248, 118]],
  pcTilbake: [[1294, 175], [1322, 175], [1322, 20], [10, 20], [10, 427], [49, 427]],
};

export function H24Oppgave2() {
  return (
    <OppgaveGruppe sett="H24" nummer={2} tittel="Enkeltsykelprosessor">
      <AnnotertFigur
        fil="eksamen-h24/h24-2-enkeltsykel.png"
        bredde={H24_KOORDINATER.bredde}
        hoyde={H24_KOORDINATER.hoyde}
        trinn={enkeltsyklusTrinn(H24_KOORDINATER)}
        alt="Enkeltsykelprosessor med PC, instruksjonsminne, registerfil, ALU, dataminne, Imm Gen, ALU control og signalene PCSrc, RegWrite, ALUSrc, MemWrite, MemRead, MemtoReg og ALUOp"
        tekst={<>Enkeltsykelprosessoren fra oppgavesettet. Signalene er i blått, og ALU control styres av ALUOp.</>}
      />
      <table className="eks-tabell-liten">
        <caption>Utdrag fra sannhetstabellen til ALU control (fra oppgavesettet):</caption>
        <thead>
          <tr><th scope="col">Instruksjon</th><th scope="col">ALUOp</th><th scope="col">Operasjon</th><th scope="col">Funct7</th><th scope="col">Funct3</th><th scope="col">Ønsket ALU-handling</th><th scope="col">ALU control</th></tr>
        </thead>
        <tbody>
          <tr><td>lw</td><td>00</td><td>load word</td><td>XXXXXXX</td><td>XXX</td><td>add</td><td>0010</td></tr>
          <tr><td>sw</td><td>00</td><td>store word</td><td>XXXXXXX</td><td>XXX</td><td>add</td><td>0010</td></tr>
          <tr><td>beq</td><td>01</td><td>branch if equal</td><td>XXXXXXX</td><td>XXX</td><td>subtract</td><td>0110</td></tr>
          <tr><td>R-type</td><td>10</td><td>add</td><td>0000000</td><td>000</td><td>add</td><td>0010</td></tr>
          <tr><td>R-type</td><td>10</td><td>sub</td><td>0100000</td><td>000</td><td>subtract</td><td>0110</td></tr>
          <tr><td>R-type</td><td>10</td><td>and</td><td>0000000</td><td>111</td><td>AND</td><td>0000</td></tr>
          <tr><td>R-type</td><td>10</td><td>or</td><td>0000000</td><td>110</td><td>OR</td><td>0001</td></tr>
        </tbody>
      </table>

      <EksamenKort
        sett="H24"
        del="2.1"
        tittel="Kontrollsignaler for add og sw"
        poeng={6}
        bankId="h24-2.1"
        oppgave={
          <>
            <p>Denne oppgaven omhandler enkeltsykelprosessoren vist i figuren over. Et utdrag fra sannhetstabellen til enheten «ALU control» er også oppgitt.</p>
            <p>Enkeltsykelprosessoren utfører instruksjonen <em>add x1, x2, x3</em>. Hvilke verdier har kontrollsignalene? (3p)</p>
            <p>Enkeltsykelprosessoren utfører instruksjonen <em>sw x7, 8(x6)</em>. Hvilke verdier har kontrollsignalene? (3p)</p>
          </>
        }
        finne={<p>Verdien på hvert kontrollsignal for hver instruksjon. ALUOp-tabellen gir ALU-signalene.</p>}
        kunne={["ALUOp 10 for R-type, 00 for lw og sw", "Hva ALUSrc, MemWrite, MemRead, MemtoReg og RegWrite styrer"]}
        kildenote={<>Følger løsningsforslaget. Det trekkes 1 poeng per feil svar. Don't care skrives som X. Andre symboler for don't care trekkes ikke, men feil bruk av don't care teller som feil.</>}
        steg={
          <Losning>
            <Steg tittel="add x1, x2, x3" hvorfor="add skriver resultatet til et register og bruker to registerverdier. Den bruker ikke minnet og hopper ikke.">
              <Kontrollsignaler signaler={[
                { navn: "RegWrite", verdi: "1" }, { navn: "ALUSrc", verdi: "0" }, { navn: "ALUOp", verdi: "10" },
                { navn: "PCSrc", verdi: "0" }, { navn: "MemWrite", verdi: "0" }, { navn: "MemRead", verdi: "0" }, { navn: "MemToReg", verdi: "0" },
              ]} />
              <SeEtter>ALUSrc = 0, fordi ALU skal bruke verdien fra registeret og ikke konstanten.</SeEtter>
            </Steg>
            <Steg tittel="sw x7, 8(x6)" hvorfor="sw regner ut adressen x6 + 8 i ALU, og skriver verdien i x7 til minnet. Den skriver ikke til registerfila, så RegWrite er 0.">
              <Kontrollsignaler signaler={[
                { navn: "RegWrite", verdi: "0" }, { navn: "ALUSrc", verdi: "1" }, { navn: "ALUOp", verdi: "00" },
                { navn: "PCSrc", verdi: "0" }, { navn: "MemWrite", verdi: "1" }, { navn: "MemRead", verdi: "0" }, { navn: "MemToReg", verdi: "X" },
              ]} />
              <SeEtter>MemToReg er X, fordi verdien ikke brukes når RegWrite er 0.</SeEtter>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "add: RegWrite, ALUSrc, ALUOp", verdi: "1, 0, 10" },
            { felt: "add: PCSrc, MemWrite, MemRead, MemToReg", verdi: "0, 0, 0, 0" },
            { felt: "sw: RegWrite, ALUSrc, ALUOp", verdi: "0, 1, 00" },
            { felt: "sw: PCSrc, MemWrite, MemRead, MemToReg", verdi: "0, 1, 0, X" },
          ]} />
        }
      />

      <EksamenKort
        sett="H24"
        del="2.2"
        tittel="Rollene i sw"
        poeng={6}
        bankId="h24-2.2"
        oppgave={<p>Forklar rollen til registerfila («Registers»), ALU, og «Data Memory» når enkeltsykelprosessoren utfører instruksjonen <em>sw x7, 8(x6)</em>. Gjør alle nødvendige antagelser. (6p)</p>}
        finne={<p>Hva hver enhet bidrar med for at verdien i x7 skal havne i riktig minneadresse.</p>}
        kildenote={<>Følger løsningsforslaget. Sensorveiledningen sier at 2.1 og 2.2 rettes i sammenheng, fordi de gjelder samme instruksjon. Det gis inntil 2 poeng per enhet.</>}
        steg={
          <Losning>
            <Steg tittel="Registerfila" hvorfor="sw trenger basisadressen i x6 og verdien som skal skrives, i x7.">
              <p>Read data 1 gir <Verdi rolle="kilde">x6</Verdi> (grunnadressen). Read data 2 gir <Verdi rolle="kilde2">x7</Verdi> (verdien som skal til minnet).</p>
            </Steg>
            <Steg tittel="ALU" hvorfor="ALU regner ut adressen. Offset 8 må legges til verdien i x6.">
              <p><Verdi rolle="mål">x6 + 8</Verdi>. ALUSrc = 1 sender offset fra Imm Gen inn til ALU.</p>
            </Steg>
            <Steg tittel="Data Memory" hvorfor="Minnet skal skrive verdien fra x7 til adressen ALU regnet ut.">
              <p>MemWrite = 1 skriver <Verdi rolle="minne">x7</Verdi> til adressen <Verdi rolle="mål">x6 + 8</Verdi>. MemRead = 0.</p>
            </Steg>
          </Losning>
        }
        svar={<p><strong>Registerfila</strong> gir x6 og x7. <strong>ALU</strong> regner ut x6 + 8. <strong>Data Memory</strong> skriver x7 til adressen x6 + 8 fordi MemWrite = 1.</p>}
      />

      <EksamenKort
        sett="H24"
        del="2.3"
        tittel="PC, adderere og PCSrc for beq"
        poeng={8}
        bankId="h24-2.3"
        oppgave={<p>Forklar rollen til programtelleren («PC»), ALU, begge adderene, og «PCSrc» når enkeltsykelprosessoren utfører instruksjonen <em>beq x4, x5, -16</em>. Gjør alle nødvendige antagelser. (8p)</p>}
        finne={<p>Hvilken adresse PC får når hoppet tas, og når det ikke tas, og hva som styrer valget.</p>}
        kunne={["PC + 4 er neste instruksjon i vanlig rekkefølge", "Betingede hopp: Zero-signalet og en AND-port"]}
        kildenote={<>Følger løsningsforslaget. Det gis inntil 2 poeng per enhet, og PC-addereren og hopp-addereren teller som én enhet.</>}
        steg={
          <Losning>
            <Steg tittel="PC" hvorfor="PC inneholder adressen til beq-instruksjonen i starten av syklusen. På slutten får den én av to verdier.">
              <p>x4 ≠ x5: <Verdi rolle="mål">PC + 4</Verdi> · x4 = x5: <Verdi rolle="mål">PC − 16</Verdi></p>
            </Steg>
            <Steg tittel="ALU og Zero" hvorfor="beq må sjekke om x4 og x5 er like. ALU trekker x4 fra x5, og Zero settes til 1 når svaret er 0.">
              <p>ALUSrc = 0, ALUOp = 01. Zero = 1 hvis x4 = x5.</p>
            </Steg>
            <Steg tittel="De to adderene" hvorfor="PC-addereren gir neste instruksjon i vanlig rekkefølge. Hopp-addereren regner ut målet for hoppet.">
              <p>PC-addereren: <Verdi rolle="mål">PC + 4</Verdi> · Hopp-addereren: <Verdi rolle="mål">PC − 16</Verdi></p>
            </Steg>
            <Steg tittel="PCSrc" hvorfor="PCSrc velger hvilken adresse som går inn i PC. Hopp tas bare når instruksjonen er et betinget hopp og Zero er 1.">
              <p>PCSrc = Branch AND Zero. Når x4 = x5 blir PCSrc = 1.</p>
            </Steg>
          </Losning>
        }
        svar={<p>PC blir <em>PC + 4</em> når x4 ≠ x5, og <em>PC − 16</em> når x4 = x5. Zero-signalet fra ALU og signalet for betinget hopp går inn i en AND-port som styrer PCSrc.</p>}
      />

      <EksamenKort
        sett="H24"
        del="2.4"
        tittel="Multiplikasjon i ALU"
        poeng={7}
        bankId="h24-2.4"
        oppgave={<p>Vi ønsker å utvide enkeltsykelprosessoren med maskinvarestøtte for multiplikasjon. Beskriv kort hvordan du ville endret ALUen. Må du endre andre ting i arkitekturen? Begrunn svaret. (7p)</p>}
        finne={<p>Hvordan multiplikasjon gjøres i maskinvare, og hva som må endres i resten av prosessoren.</p>}
        kunne={["Multiplikasjon av to 32-bit tall gir 64 bit", "En enkeltsykelprosessor har ikke tid til en flersyklus multiplikasjon"]}
        kildenote={<>Følger løsningsforslaget. Det gis inntil 4 poeng for beskrivelsen av multiplikasjon i maskinvare, og inntil 3 poeng for en begrunnet forklaring av hva som må endres.</>}
        steg={
          <Losning>
            <Steg tittel="Multiplikasjon i ALU" hvorfor="Maskinvaren kan multiplisere ved å skifte og addere, slik figur 3.3 i pensumboka viser.">
              <p>ALU får en multiplikator som skifter og adderer, og som bruker flere klokkesykler.</p>
            </Steg>
            <Steg tittel="Hva må endres ellers" hvorfor="Resultatet blir 64 bit, og multiplikasjonen tar flere sykler enn en enkeltsykelprosessor har.">
              <ul className="eks-liste">
                <li>To instruksjoner: én som lagrer de 32 minst signifikante bitene, og én som lagrer de 32 mest signifikante bitene.</li>
                <li>Flersykel- eller samlebåndsprosessor, slik at multiplikasjonen får tid til å bli ferdig.</li>
              </ul>
            </Steg>
          </Losning>
        }
        svar={<p>ALUen får en multiplikator som skifter og adderer. Resultatet er 64 bit, så vi trenger to instruksjoner for de nederste og øverste 32 bitene, og en arkitektur som gir multiplikasjonen tid, for eksempel flersykel eller samlebånd.</p>}
      />
    </OppgaveGruppe>
  );
}
