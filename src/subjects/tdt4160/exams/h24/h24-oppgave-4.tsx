import { AnnotertFigur, SeEtter, Verdi } from "../felles/figurer";
import { videresendingTrinn, type VideresendingKoordinater } from "../felles/samlebaand";
import { FIGURFARGE as F } from "../felles/figurfarger";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// H24 oppgave 4: samlebåndsprosessor (20p). Programmet er gjengitt fra oppgavesettet (side 15, 17 og 19).
// Figurene er fra oppgavesettet (side 17 og 19). Løsningene følger løsningsforslaget (sensorveiledningen, versjon 3).

const PROGRAM = `1       addi x1, x0, 0
2       addi x2, x0, 5
3       addi x3, x0, 0
4       lui x3, 0x10000
5       addi x4, x0, 0

merkelapp:
8       lw x7, 0(x3)
9       add x4, x4, x7
10      addi x3, x3, 4
11      addi x1, x1, 1
12      ble x1, x2, merkelapp`;

// Figurene i 4.2 og 4.3 er fra oppgavesettet. Markeringene er våre egne, og viser samme forløp som løsningsforslaget.
// 4.2: uten videresending (1527 × 851). Linje 4 (lui) skriver x3 i WB, og linje 8 (lw) leser x3 i ID.
const H24_UTEN_VIDERESENDING = {
  bredde: 1527, hoyde: 851,
  trinn: [
    {
      tittel: "Linje 8 (lw) leser x3 i ID",
      forklaring: "Når lw er i ID, er lui i MEM. lui har ikke skrevet x3 ennå, så lw leser den gamle verdien.",
      markeringer: [
        { form: "boks" as const, x: 409, y: 115, w: 39, h: 652, farge: F.blaa },
        { form: "boks" as const, x: 568, y: 340, w: 172, h: 181, farge: F.blaa },
        { form: "boks" as const, x: 1099, y: 115, w: 39, h: 652, farge: F.blaa },
        { form: "pil" as const, punkter: [[448, 430], [483, 430], [483, 352], [568, 352]] as [number, number][], farge: F.blaa },
      ],
    },
    {
      tittel: "Linje 4 (lui) skriver x3 i WB",
      forklaring: "lui skriver x3 først i WB, én syklus etter at lw leste registeret. Skrivingen kommer for sent for lw.",
      markeringer: [
        { form: "boks" as const, x: 1381, y: 115, w: 39, h: 652, farge: F.rod },
        { form: "boks" as const, x: 568, y: 340, w: 172, h: 181, farge: F.rod },
        { form: "pil" as const, punkter: [[1498, 465], [1510, 465], [1510, 838], [535, 838], [535, 495], [568, 495]] as [number, number][], farge: F.rod },
      ],
    },
    {
      tittel: "Resultat: lw får feil adresse",
      forklaring: "Når lw er i EX, er lui i WB. ALU regner adressen med den gamle x3, og lw leser feil minneord.",
      markeringer: [
        { form: "boks" as const, x: 796, y: 115, w: 39, h: 652, farge: F.oransje },
        { form: "boks" as const, x: 965, y: 355, w: 90, h: 130, farge: F.oransje },
        { form: "boks" as const, x: 1183, y: 392, w: 172, h: 175, farge: F.oransje },
        { form: "pil" as const, punkter: [[1055, 430], [1099, 430]] as [number, number][], farge: F.oransje },
        { form: "pil" as const, punkter: [[1138, 435], [1183, 435]] as [number, number][], farge: F.oransje },
      ],
    },
  ],
};

// 4.3: med videresending (1514 × 941). Koordinatene er i pikslene til den originale figuren.
const H24_VIDERESENDING: VideresendingKoordinater = {
  bredde: 1514, hoyde: 941,
  pc: { x: 8, y: 465, w: 37, h: 72 }, ifid: { x: 228, y: 300, w: 40, h: 477 },
  hazard: { x: 337, y: 12, w: 159, h: 92 }, bobleMux: { x: 654, y: 170, w: 32, h: 115 },
  idex: { x: 749, y: 300, w: 40, h: 477 }, muxA: { x: 927, y: 325, w: 33, h: 115 },
  muxB: { x: 927, y: 472, w: 33, h: 115 }, alu: { x: 1040, y: 368, w: 60, h: 202 },
  exmem: { x: 1118, y: 300, w: 41, h: 477 }, memwb: { x: 1362, y: 300, w: 41, h: 477 },
  fwd: { x: 990, y: 780, w: 127, h: 80 },
  hazardTilPc: [[337, 40], [28, 40], [28, 460]], hazardTilIfid: [[337, 60], [246, 60], [246, 300]],
  hazardTilBoble: [[496, 68], [670, 68], [670, 172]], idexMemreadTilHazard: [[838, 228], [838, 68], [496, 68]],
  exmemRdTilFwd: [[1168, 743], [1168, 800], [1117, 800]], exmemWbTilFwd: [[1180, 225], [1180, 815], [1117, 815]],
  fwdTilMuxA: [[1000, 780], [1000, 465], [943, 465], [943, 440]], fwdTilMuxB: [[980, 780], [980, 613], [943, 613], [943, 587]],
  muxAUt: [[960, 385], [1040, 385]],
  memwbRdTilFwd: [[1400, 757], [1400, 832], [1117, 832]], memwbWbTilFwd: [[1430, 275], [1430, 852], [1117, 852]],
  memwbTilMuxB: [[1487, 470], [1500, 470], [1500, 915], [848, 915], [848, 535], [927, 535]],
  muxBUt: [[960, 530], [1040, 530]],
};

export function H24Oppgave4() {
  return (
    <OppgaveGruppe sett="H24" nummer={4} tittel="Samlebåndsprosessor">
      <pre className="eks-kode" aria-label="Programmet i oppgave 4">{PROGRAM}</pre>
      <p className="eks-merk">
        Linjenumrene er de som står i oppgavesettet. «ble» er en pseudoinstruksjon, den står ikke på RISC-V Green Card, og den står for «branch less than or equal».
      </p>

      <EksamenKort
        sett="H24"
        del="4.1"
        tittel="Dataavhengigheter"
        poeng={9}
        bankId="h24-4.1"
        oppgave={<p>Denne oppgaven tar utgangspunkt i programmet over. Hvilke dataavhengigheter er det i programmet? Oppgi avhengighetene ved å referere til linjenumrene til instruksjonene. (9p)</p>}
        finne={<p>Hvilke instruksjoner som leser et register en tidligere instruksjon skriver. Både innenfor én gjennomgang og mellom iterasjonene i løkka.</p>}
        kunne={["Avhengigheter er en egenskap ved programmet, ikke ved maskinen", "Løkker gir avhengigheter mellom iterasjoner"]}
        kildenote={<>Følger løsningsforslaget. Avhengighetene innenfor én gjennomgang gir 6 poeng, og avhengighetene mellom iterasjonene gir 3 poeng. Det trekkes 1 poeng per feil avhengighet. Å nevne 3 → 8 og 3 → 10 gir verken poeng eller trekk.</>}
        steg={
          <Losning>
            <Steg tittel="Innenfor én gjennomgang" hvorfor="Vi leser programmet fra toppen og ser hvilke instruksjoner som leser et register en tidligere instruksjon har skrevet.">
              <ul className="eks-liste">
                <li><em>x1</em>: 1 → 11, og 11 → 12</li>
                <li><em>x2</em>: 2 → 12</li>
                <li><em>x3</em>: 4 → 8, og 4 → 10</li>
                <li><em>x4</em>: 5 → 9</li>
                <li><em>x7</em>: 8 → 9</li>
              </ul>
            </Steg>
            <Steg tittel="Mellom iterasjonene" hvorfor="Løkka kjører flere ganger, så en instruksjon i én iterasjon kan lese en verdi som en instruksjon i forrige iterasjon skrev.">
              <ul className="eks-liste">
                <li><em>x1</em>: 11 → 11</li>
                <li><em>x3</em>: 10 → 8, og 10 → 10</li>
                <li><em>x4</em>: 9 → 9</li>
              </ul>
              <SeEtter>at vi ikke trenger å vite hva <em>lui</em> gjør for å finne disse avhengighetene.</SeEtter>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "innenfor én gjennomgang", verdi: "1→11, 11→12, 2→12, 4→8, 4→10, 5→9, 8→9" },
            { felt: "mellom iterasjoner", verdi: "11→11, 10→8, 10→10, 9→9" },
          ]} />
        }
      />

      <EksamenKort
        sett="H24"
        del="4.2"
        tittel="Datafare som gir feil svar"
        poeng={3}
        bankId="h24-4.2"
        oppgave={
          <>
            <AnnotertFigur
              fil="eksamen-h24/h24-4-samlebaand.png"
              alt="Samlebåndsprosessor uten videresending med IF/ID, ID/EX, EX/MEM og MEM/WB, Registers, ALU, Data memory, Imm Gen og PCSrc"
              tekst={<>Arkitekturen fra oppgavesettet. Det finnes ingen videresending i denne versjonen.</>}
              bredde={H24_UTEN_VIDERESENDING.bredde}
              hoyde={H24_UTEN_VIDERESENDING.hoyde}
              trinn={H24_UTEN_VIDERESENDING.trinn}
            />
            <p>Programmet over kjøres nå uendret på arkitekturen over, men det gir feil svar. Gi ett konkret eksempel på en datafare i programmet som bidrar til dette. (3p)</p>
          </>
        }
        finne={<p>En instruksjon som leser et register før en tidligere instruksjon har skrevet det.</p>}
        kildenote={<>Følger løsningsforslaget. Det er mange farer i programmet, og alle godt begrunnede svar gir poeng.</>}
        steg={
          <Losning>
            <Steg tittel="Hvilken fare" hvorfor="Arkitekturen har ingen videresending. Da kan en instruksjon lese et register før en tidligere instruksjon har skrevet det.">
              <p><em>lw</em> på linje 8 bruker <em>x3</em> som adresse. <em>lui</em> på linje 4 skriver til x3.</p>
            </Steg>
            <Steg tittel="Hva går galt" hvorfor="Når linje 4 er i WB, er linje 8 allerede i EX. Da har lw lest den gamle verdien av x3 i ID.">
              <p>Minneadressen blir feil, og <Verdi rolle="minne">x7</Verdi> får feil verdi.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Linje 8 (<em>lw</em>) leser <em>x3</em> før linje 4 (<em>lui</em>) har skrevet det. Da blir minneadressen feil.</p>}
      />

      <EksamenKort
        sett="H24"
        del="4.3"
        tittel="Videresending og faredeteksjon"
        poeng={8}
        bankId="h24-4.3"
        oppgave={
          <>
            <AnnotertFigur
              fil="eksamen-h24/h24-4-forwarding.png"
              alt="Samlebåndsprosessor med Hazard detection unit, Forwarding unit, Control, IF/ID, ID/EX, EX/MEM og MEM/WB, og muxer som styres av ForwardA og ForwardB"
              tekst={<>Arkitekturen med videresendingsenhet og faredeteksjonsenhet fra oppgavesettet.</>}
              bredde={1514}
              hoyde={941}
              trinn={videresendingTrinn(H24_VIDERESENDING)}
            />
            <p>Det er upraktisk at prosessoren regner feil, og vi forbedrer dermed arkitekturen gjennom å legge til videresendingsenheten («Forwarding unit») og faredeteksjonsenheten («Hazard detection unit») som vist i figuren over.</p>
            <p>Finn én konkret datafare i eksempelprogrammet og forklar hvordan videresendingsenheten håndterer den. (4p)</p>
            <p>Finn én konkret datafare i eksempelprogrammet som videresendingsenheten ikke kan håndtere alene, og forklar hvordan faredeteksjonsenheten håndterer den. (4p)</p>
          </>
        }
        finne={<p>En fare som videresending løser, og en les-bruk-fare som krever stall.</p>}
        kunne={["Videresending fra EX/MEM til ALU", "Les-bruk-fare: én stall (bubble) og så videresending"]}
        kildenote={<>Følger løsningsforslaget. Det gis inntil 2 poeng for å identifisere faren og inntil 2 poeng for å beskrive håndteringen, for hver av de to delene.</>}
        steg={
          <Losning>
            <Steg tittel="Del 1: videresending av x1" hvorfor="Linje 11 skriver x1, og linje 12 leser x1 rett etter. Verdien er klar i EX/MEM når linje 12 er i EX.">
              <p>Videresendingsenheten setter den øverste ALU-multiplekseren til å hente <Verdi rolle="verdi">x1</Verdi> fra EX/MEM i stedet for fra registerfila.</p>
            </Steg>
            <Steg tittel="Del 2: les-bruk-fare for x7" hvorfor="Linje 8 laster x7 fra minnet, og linje 9 bruker x7 rett etter. Verdien er først klar mot slutten av MEM, så videresending er ikke nok.">
              <p>Faredeteksjonsenheten holder igjen IF og ID, og EX får en boble (bubble) i sykelen linje 8 er i MEM. Deretter videresendes den riktige verdien til EX, og linje 9 kan kjøres.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Videresending løser avhengigheten <em>x1</em> mellom linje 11 og 12. Les-bruk-faren mellom linje 8 og 9 løses av faredeteksjonsenheten med én boble, og deretter videresending.</p>}
      />
    </OppgaveGruppe>
  );
}
