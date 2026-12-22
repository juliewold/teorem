import { AnnotertFigur, SeEtter, Verdi } from "../felles/figurer";
import { flersyklusTrinn, type FlersyklusKoordinater } from "../felles/flersykel";
import { K26Kort, Losning, OppgaveGruppe, Steg } from "../felles/kort";

// Oppgave 4: flersykelprosessoren. Kolonnene og radene følger oppgavens tabell. Svarene er de samme som i løsningsforslaget.
const KOLONNER = ["PCWrite", "IorD", "MemRead", "MemWrite", "IRWrite", "MemToReg", "RegWrite", "ALUSrcA", "ALUSrcB"] as const;
const SVAR: Record<number, string[]> = {
  1: ["1", "0", "1", "0", "1", "X", "0", "0", "01"],
  2: ["0", "X", "0", "0", "0", "X", "0", "X", "XX"],
  3: ["0", "X", "0", "0", "0", "X", "0", "1", "00"],
  4: ["0", "X", "0", "0", "0", "0", "1", "X", "XX"],
};

function Kontrolltabell({ medSvar }: { medSvar: boolean }) {
  return (
    <table className="eks-tabell-liten eks-kontrolltabell">
      <thead>
        <tr><th scope="col">Sykel</th>{KOLONNER.map(k => <th scope="col" key={k}>{k}</th>)}</tr>
      </thead>
      <tbody>
        {[1, 2, 3, 4].map(sykel => (
          <tr key={sykel}>
            <th scope="row">{sykel}</th>
            {KOLONNER.map((k, i) => (
              <td key={k}>{medSvar ? <code>{SVAR[sykel][i]}</code> : ""}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Koordinatene for K26-figuren (1354 × 828). Stegene er felles, og ligger i felles/flersykel.ts.
const K26_FLERSYKEL: FlersyklusKoordinater = {
  bredde: 1354, hoyde: 828,
  pc: { x: 64, y: 137, w: 46, h: 122 }, iord: { x: 140, y: 220, w: 40, h: 70 },
  minne: { x: 205, y: 213, w: 135, h: 212 }, ir: { x: 371, y: 187, w: 126, h: 256 },
  reg: { x: 678, y: 187, w: 180, h: 273 }, a: { x: 883, y: 248, w: 32, h: 34 },
  b: { x: 883, y: 372, w: 32, h: 30 }, immgen: { x: 676, y: 540, w: 95, h: 125 },
  alumuxA: { x: 975, y: 215, w: 40, h: 75 }, alumuxB: { x: 965, y: 354, w: 48, h: 104 },
  alu: { x: 1045, y: 220, w: 120, h: 190 }, aluctrl: { x: 1025, y: 548, w: 95, h: 120 },
  aluout: { x: 1218, y: 300, w: 90, h: 62 }, mdr: { x: 377, y: 540, w: 101, h: 85 },
  mtr: { x: 600, y: 417, w: 40, h: 113 },
  pcTilIorD: [[118, 198], [140, 198]], iordUt: [[180, 255], [205, 255]],
  minneTilIr: [[340, 318], [371, 318]], minneTilMdr: [[345, 318], [345, 578], [377, 578]],
  rs1: [[497, 222], [678, 222]], rs2: [[497, 292], [678, 292]], imm: [[510, 577], [676, 577]],
  rd1: [[858, 262], [883, 262]], rd2: [[858, 382], [883, 388]],
  aTilMuxA: [[917, 265], [975, 280]], bTilMuxB: [[915, 388], [965, 388]],
  muxAUt: [[1015, 250], [1045, 250]], muxBUt: [[1013, 400], [1045, 400]],
  aluResultatTilAluOut: [[1165, 330], [1218, 330]],
  aluResultatTilPc: [[1195, 305], [1200, 108], [40, 108], [40, 195], [64, 195]],
  aluOutTilIorD: [[1322, 330], [1322, 745], [110, 745], [110, 276], [140, 276]],
  mdrTilMtr: [[478, 560], [580, 560], [580, 528], [600, 528]],
  mtrTilRegistre: [[640, 430], [678, 432]],
  aluOutTilMtr: [[1322, 330], [1322, 745], [570, 745], [570, 437], [600, 437]],
};

export function K26Oppgave4() {
  return (
    <OppgaveGruppe sett="K26" nummer={4} tittel="Flersykelprosessor">
      <AnnotertFigur
        fil="eksamen-k26/k26-4-flersykel.png"
        bredde={K26_FLERSYKEL.bredde}
        hoyde={K26_FLERSYKEL.hoyde}
        trinn={flersyklusTrinn(K26_FLERSYKEL)}
        alt="Flersykelprosessor med PC, minne, instruksjonsregister, registerfil, ALU og ALUOut, og kontrollsignalene merket i blått"
        tekst={<>Flersykelprosessoren fra oppgavesettet. Kontrollsignalene står merket i blått på figuren.</>}
      />
      <p className="eks-merk">Denne oppgaven omhandler flersykelprosessoren under.</p>

      <K26Kort
        del="4.1"
        bankId="k26-4.1"
        tittel="Kontrollsignaler for srl"
        poeng={9}
        oppgave={
          <>
            <p>Flersykelprosessoren skal utføre instruksjonen <em>srl x3, x1, x2</em>. Hva må kontrollsignalene under være for at instruksjonen skal utføres korrekt?</p>
            <p>Bruk "don't care" (X) der du kan, og oppgi kontrollsignalene i binær med rett antall bit. Vi gir 0,25 poeng for hvert riktige signal og 0 poeng for feil/ubesvart.</p>
            <p><strong>Svar:</strong></p>
            <Kontrolltabell medSvar={false} />
          </>
        }
        finne={<p>Hva hver av de fire syklusene gjør, og verdien av hvert signal i hver syklus.</p>}
        kunne={["Fire steg i en flersyklus R-type: hent, les, utfør, skriv", "Når X er lov"]}
        kildenote={<>Følger løsningsforslaget. Løsningsforslaget påpeker at andre rimelige løsninger finnes, for eksempel å regne ut neste PC i sykel 2 eller 4. Vi viser valget i løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Fire sykler for en R-type" hvorfor="Flersykelprosessoren bruker én sykel per trinn og gjenbruker ALU og minne. Srl er en R-type, så den går gjennom hent, les, utfør og skriv.">
              <p>Sykel 1 henter, sykel 2 leser, sykel 3 utfører og sykel 4 skriver.</p>
            </Steg>
            <Steg tittel="Sykel 1: hent instruksjonen" hvorfor="Instruksjonen hentes fra minnet på adressen i PC. Samtidig regner ALU ut PC + 4, fordi ALU ikke brukes til noe annet i denne syklusen.">
              <p><Verdi rolle="minne">MemRead = 1</Verdi> og <Verdi rolle="verdi">IorD = 0</Verdi> (PC som adresse) · <Verdi rolle="minne">IRWrite = 1</Verdi> lagrer instruksjonen</p>
              <p><Verdi rolle="tilstand">PCWrite = 1</Verdi> · <Verdi rolle="kilde">ALUSrcA = 0</Verdi> (PC) · <Verdi rolle="verdi">ALUSrcB = 01</Verdi> (konstant 4)</p>
              <SeEtter>ALUSrcB-multiplekseren med 1 = konstant 4, og PCWrite-ledningen.</SeEtter>
            </Steg>
            <Steg tittel="Sykel 2: les registrene" hvorfor="Operandene leses fra registerfila til registrene A og B. Ingen av dem skrives, og ALU brukes ikke, så de signalene kan være X.">
              <p>Alle skrivesignaler er 0. ALU ikke i bruk, derfor X på ALUSrcA og ALUSrcB.</p>
            </Steg>
            <Steg tittel="Sykel 3: utfør shiften" hvorfor="ALU skal skifte verdien i A med verdien i B. A er den første kilden (ALUSrcA = 1), og B er den andre kilden (ALUSrcB = 00). Resultatet lagres i ALUOut.">
              <p><Verdi rolle="kilde">ALUSrcA = 1</Verdi> (A) · <Verdi rolle="kilde2">ALUSrcB = 00</Verdi> (B)</p>
            </Steg>
            <Steg tittel="Sykel 4: skriv til registeret" hvorfor="Resultatet i ALUOut skal skrives til rd = x3. MemToReg = 0 velger ALUOut, og RegWrite = 1 skriver det til registerfila.">
              <p><Verdi rolle="mål">MemToReg = 0</Verdi> (ALUOut) · <Verdi rolle="mål">RegWrite = 1</Verdi> (skriv x3)</p>
            </Steg>
          </Losning>
        }
        svar={<Kontrolltabell medSvar={true} />}
      />

      <K26Kort
        del="4.2"
        bankId="k26-4.2"
        tittel="Hvorfor signalene gir riktig resultat"
        poeng={8}
        oppgave={
          <p>Forklar hvordan kontrollsignalene du oppga i oppgave 4.1 fører til at instruksjonen utføres korrekt.</p>
        }
        finne={<p>Hvilke deler av datastien som er aktive i hver syklus, og hvorfor resultatet blir riktig.</p>}
        kunne={["Forskjellen på logisk og aritmetisk skift"]}
        kildenote={<>Følger løsningsforslaget. Vi har lagt til forklaring på shift-typen, siden den avgjør hva som settes inn til venstre.</>}
        steg={
          <Losning>
            <Steg tittel="Srl er logisk skift" hvorfor="Srl fyller med 0 fra venstre. Aritmetisk skift (sra) kopierer fortegnsbitet i stedet. Det er forskjellen mellom dem, og den avgjør hva ALU gjør i sykel 3.">
              <p>Logisk skift setter nye bit lengst til venstre til 0.</p>
            </Steg>
            <Steg tittel="Sykel 1 henter og øker PC" hvorfor="Instruksjonen må være i instruksjonsregisteret før vi kan dekode den. PC øker samtidig, slik at den peker på neste instruksjon.">
              <p>Minne → Instruction register, og PC + 4 → PC.</p>
            </Steg>
            <Steg tittel="Sykel 2 og 3 gjør operasjonen" hvorfor="Registerverdiene må være i A og B før ALU kan skifte. Da kan ALU bruke verdiene i sykel 3.">
              <p>x1 → A og x2 → B i sykel 2. A skiftes med B i sykel 3, og resultatet havner i ALUOut.</p>
            </Steg>
            <Steg tittel="Sykel 4 skriver resultatet" hvorfor="Resultatet skal ende i x3, og det skjer bare hvis RegWrite er 1 og MemToReg er 0.">
              <p>ALUOut → x3, med RegWrite = 1.</p>
            </Steg>
          </Losning>
        }
        svar={
          <p>Sykel 1 henter instruksjonen og øker PC. Sykel 2 leser x1 og x2 inn i A og B. Sykel 3 skifter A logisk med B og skriver resultatet til ALUOut. Sykel 4 skriver ALUOut til x3, så <code>x3 = x1 &gt;&gt; x2</code>.</p>
        }
      />
    </OppgaveGruppe>
  );
}
