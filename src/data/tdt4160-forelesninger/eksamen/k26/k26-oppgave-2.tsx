import { AnnotertFigur, Kontrollsignaler, OriginalFigur, SeEtter, Verdi } from "../felles/figurer";
import { enkeltsyklusTrinn, type EnkeltsyklusKoordinater } from "../felles/enkeltsykel";
import { K26Kort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// Oppgave 2: enkeltsykelprosessoren. Figuren og signalnavnene er hentet fra oppgavesettet.
const SW_SIGNALER = [
  { navn: "RegWrite", verdi: "0" },
  { navn: "ALUSrc", verdi: "1" },
  { navn: "PCSrc", verdi: "0" },
  { navn: "MemWrite", verdi: "1" },
  { navn: "MemRead", verdi: "0" },
  { navn: "MemtoReg", verdi: "X" },
  { navn: "ALUOp0", verdi: "0" },
  { navn: "ALUOp1", verdi: "0" },
];

// Koordinatene for K26-figuren (1381 × 901). Stegene er felles, og ligger i felles/enkeltsykel.ts.
const K26_KOORDINATER: EnkeltsyklusKoordinater = {
  bredde: 1381, hoyde: 901,
  pc: { x: 67, y: 318, w: 47, h: 148 }, imem: { x: 157, y: 362, w: 143, h: 207 },
  reg: { x: 570, y: 344, w: 193, h: 273 }, alusrc: { x: 832, y: 480, w: 39, h: 120 },
  alu: { x: 902, y: 386, w: 134, h: 188 }, dmem: { x: 1080, y: 432, w: 164, h: 244 },
  mtr: { x: 1288, y: 480, w: 40, h: 113 }, immgen: { x: 621, y: 636, w: 92, h: 140 },
  aluctrl: { x: 850, y: 650, w: 94, h: 140 }, pcsrc: { x: 1123, y: 97, w: 40, h: 150 },
  pcTilImem: [[114, 392], [157, 392]],
  rs1: [[316, 378], [566, 378]], rs2: [[316, 436], [566, 436]], rd: [[316, 517], [566, 517]],
  imm: [[316, 706], [621, 706]], aluctl: [[535, 706], [535, 830], [818, 830], [818, 718], [850, 718]],
  rd1: [[763, 412], [902, 412]], rd2: [[763, 508], [832, 508]], aluSrcUt: [[871, 540], [902, 540]],
  aluResultat: [[1035, 500], [1080, 500]], minneLes: [[1244, 500], [1288, 500]],
  tilbakeskriving: [[1328, 540], [1343, 540], [1343, 858], [512, 858], [512, 583], [570, 583]],
  pcAdd4Inn: [[127, 392], [127, 112], [226, 112]], pcAdd4Ut: [[307, 176], [452, 176], [452, 120], [1123, 120]],
  pcTilbake: [[1163, 172], [1189, 172], [1189, 36], [35, 36], [35, 392], [67, 392]],
};

export function K26Oppgave2() {
  return (
    <OppgaveGruppe sett="K26" nummer={2} tittel="Enkeltsykelprosessor">
      <AnnotertFigur
        fil="eksamen-k26/k26-2-enkeltsykel.png"
        bredde={K26_KOORDINATER.bredde}
        hoyde={K26_KOORDINATER.hoyde}
        trinn={enkeltsyklusTrinn(K26_KOORDINATER)}
        alt="Enkeltsykelprosessor med datasti, kontrollsignaler, ALU og minne, slik den står i oppgavesettet"
        tekst={<>Datastien fra oppgavesettet. Orienteringen er den samme som i originalen.</>}
      />
      <OriginalFigur
        fil="eksamen-k26/k26-2-alu-kontroll.png"
        alt="Tabell over ALUOp, funct7, funct3 og ALU-kontrollinnganger for lw, sw, beq og R-type"
        tekst={<>Tabellen fra oppgavesettet. Den viser hvordan ALUOp og funct-feltene styrer ALU-kontrollen.</>}
      />
      <p className="eks-merk">Denne seksjonen omhandler prosessoren vist over. Følgende informasjon kan være nyttig:</p>

      <K26Kort
        del="2.1"
        bankId="k26-2.1"
        tittel="Kontrollsignaler for sw"
        poeng={4}
        oppgave={
          <>
            <p>Du skal utføre instruksjonen <em>sw x4, 32(x7)</em>. Hva blir kontrollsignalene under?</p>
            <p>ALUOp0 er det minst signifikante bitet i ALUOp-signalet, og ALUOp1 er det mest signifikante bitet i ALUOp-signalet. Du må bruke "don’t care" (X) når du kan.  Vi gir 0,5 poeng for riktige svar og -0,25 poeng for feil svar. Ubesvarte oppgaver gir 0 poeng.</p>
            <p><strong>Svar:</strong></p>
            <Svarliste rader={["RegWrite", "ALUSrc", "PCSrc", "MemWrite", "MemRead", "MemtoReg", "ALUOp0", "ALUOp1"].map(felt => ({ felt, verdi: "" }))} />
          </>
        }
        finne={<p>Verdien for hvert kontrollsignal når sw kjøres. X betyr at signalet ikke påvirker resultatet.</p>}
        kunne={["Hva sw gjør: skriver et register til minnet", "X betyr «ikke relevant»"]}
        kildenote={<>Følger løsningsforslaget. Løsningsforslaget gir MemtoReg = X, og vi har forklart hvorfor.</>}
        steg={
          <Losning>
            <Steg tittel="Hva sw skal gjøre" hvorfor="Hvert kontrollsignal bestemmes av hva instruksjonen må gjøre. Vi starter med handlingen.">
              <p><Verdi rolle="kilde">x7</Verdi> + 32 gir adressen. <Verdi rolle="kilde2">x4</Verdi> skal skrives til minnet på den adressen.</p>
            </Steg>
            <Steg tittel="Ingen registerskriving" hvorfor="sw skriver ikke til registerfila, så RegWrite er 0. Da spiller MemtoReg-valget ingen rolle, og vi skriver X.">
              <p><Verdi rolle="tilstand">RegWrite = 0</Verdi> · <Verdi rolle="verdi">MemtoReg = X</Verdi></p>
              <SeEtter>RegWrite-ledningen ved Registers, og MemtoReg-multiplekseren helt til høyre.</SeEtter>
            </Steg>
            <Steg tittel="ALU regner ut adressen" hvorfor="Adressen er x7 + 32. Immediate 32 må velges i ALU-multiplekseren, og ALU skal legge sammen. Tabellen viser at lw og sw bruker ALUOp = 00 for add.">
              <p><Verdi rolle="verdi">ALUSrc = 1</Verdi> velger immediate · <Verdi rolle="valg">ALUOp = 00</Verdi> gir add · <Verdi rolle="tilstand">PCSrc = 0</Verdi> ingen hopp</p>
              <SeEtter>ALUSrc-multiplekseren ved ALU, og ALU control som får ALUOp.</SeEtter>
            </Steg>
            <Steg tittel="Minnet skriver, leser ikke" hvorfor="sw skriver til minnet, så MemWrite er 1. Den leser ikke fra minnet, så MemRead er 0.">
              <p><Verdi rolle="minne">MemWrite = 1</Verdi> · <Verdi rolle="minne">MemRead = 0</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={
          <Kontrollsignaler signaler={SW_SIGNALER} />
        }
      />

      <K26Kort
        del="2.2"
        bankId="k26-2.2"
        tittel="Hvorfor signalene gir sw"
        poeng={4}
        oppgave={
          <p>Forklar hvordan kontrollsignalene du oppga i oppgave 2.1 fører til at sw-instruksjonen utføres korrekt.</p>
        }
        finne={<p>Hvilken vei dataene går i datastien: fra x7 til adresse, og fra x4 til minnet.</p>}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Adressen" hvorfor="Basisregisteret x7 leses ut på Read data 1 og går til ALU. Immediate 32 kommer via ALUSrc, og ALU gir adressen til Data memory.">
              <SeEtter>Read data 1 → ALU → Address i Data memory, med ALUSrc = 1.</SeEtter>
            </Steg>
            <Steg tittel="Verdien som lagres" hvorfor="Verdien i x4 går ut på Read data 2 og inn på Write data til Data memory. Det er bare der sw trenger den.">
              <SeEtter>Read data 2 → Write data i Data memory, og MemWrite = 1.</SeEtter>
            </Steg>
            <Steg tittel="Ingen register skrives" hvorfor="Registerfila skal ikke endres. RegWrite = 0 hindrer det, og derfor er MemtoReg uten betydning.">
              <p>Instruksjonen endrer bare minnet, ikke registrene.</p>
            </Steg>
          </Losning>
        }
        svar={
          <p>x7 + 32 gir minneadressen (ALUSrc = 1, ALUOp = 00). x4 går til Write data, og MemWrite = 1 skriver den til minnet. RegWrite = 0, så ingen register endres.</p>
        }
      />

      <K26Kort
        del="2.3"
        bankId="k26-2.3"
        tittel="Identifiser instruksjonen fra signalene"
        poeng={4}
        oppgave={
          <>
            <p>Anta følgende kontrollsignaler:</p>
            <ul className="eks-liste">
              <li>RegWrite: 1</li>
              <li>ALUSrc: 0</li>
              <li>PCSrc: 0</li>
              <li>MemWrite: 0</li>
              <li>MemRead: 0</li>
              <li>MemtoReg: 0</li>
              <li>ALUOp: 10</li>
            </ul>
            <p>Forklar hva disse kontrollsignalene får prosessoren til å gjøre. Kan du identifisere instruksjonen?</p>
          </>
        }
        finne={<p>Hva signalene gjør, og om de er nok til å si hvilken instruksjon det er.</p>}
        kunne={["ALUOp = 10 betyr R-type", "Hvilke felt som må være med for å skille add, sub, and og or"]}
        kildenote={<>Følger løsningsforslaget. Vi har lagt til hvilke felt som må til for å identifisere instruksjonen fullt ut.</>}
        steg={
          <Losning>
            <Steg tittel="Les signalene" hvorfor="Hvert signal forteller hva datastien gjør. Vi går gjennom dem én for én.">
              <ul className="eks-rekke">
                <li><Verdi rolle="valg">ALUOp = 10</Verdi> ALU control ser på funct-feltene, slik tabellen viser for R-type.</li>
                <li><Verdi rolle="mål">RegWrite = 1 og MemtoReg = 0</Verdi> resultatet fra ALU skrives til rd.</li>
                <li><Verdi rolle="kilde2">ALUSrc = 0</Verdi> ALU får to registerverdier, ikke immediate.</li>
                <li><Verdi rolle="minne">MemRead = 0, MemWrite = 0</Verdi> minnet brukes ikke.</li>
                <li><Verdi rolle="tilstand">PCSrc = 0</Verdi> ingen hopp.</li>
              </ul>
            </Steg>
            <Steg tittel="Hvilken instruksjon?" hvorfor="ALUOp 10 finnes for alle R-type-instruksjoner, og signalene kan ikke skille dem. add, sub, and og or har alle ALUOp = 10 i tabellen.">
              <p>Signalene sier at det er en R-type-instruksjon. Vi trenger funct3 og funct7 fra selve instruksjonen for å si hvilken det er.</p>
            </Steg>
          </Losning>
        }
        svar={
          <p>Signalene gjør at ALU utfører en R-type-operasjon med to registerverdier, og resultatet skrives til et register. Instruksjonen er en av <code>add</code>, <code>sub</code>, <code>and</code> eller <code>or</code>. Den kan ikke identifiseres fullt ut uten funct3 og funct7. For å identifisere instruksjonen helt må vi også vite registerfeltene rs1, rs2 og rd.</p>
        }
      />
    </OppgaveGruppe>
  );
}
