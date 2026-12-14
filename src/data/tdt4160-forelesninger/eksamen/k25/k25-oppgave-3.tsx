import { AnnotertFigur, Samlebaand, Verdi, type CelleType } from "../felles/figurer";
import { videresendingTrinn, type VideresendingKoordinater } from "../felles/samlebaand";
import { FIGURFARGE as F } from "../felles/figurfarger";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// K25 oppgave 3: samlebåndsprosessor (20p). Programmet og figurene er fra oppgavesettet (side 12 og 15).
// Løsningene følger løsningsforslaget (sensorveiledningen, versjon 2).

const PROGRAM = `1 addi x1, x0, 10
2 addi x2, x0, 11
3 addi x3, x0, 12
4 add x3, x1, x1
5 add x5, x2, x3`;

// Klokkesyklusene for de fem instruksjonene. Hver rad er en instruksjon, og hver kolonne er en klokkesykel.
const T = 9;
const rad = (start: number): CelleType[] => {
  const celler: CelleType[] = Array(T).fill("");
  ["IF", "ID", "EX", "MEM", "WB"].forEach((t, i) => { celler[start - 1 + i] = t as CelleType; });
  return celler;
};
const KLOKKESYKLUSER = [1, 2, 3, 4, 5].map(n => ({ navn: `I${n}`, celler: rad(n) }));

// Koordinatene for samlebåndsfiguren (1594 × 901). Markeringene er våre egne.
const K25_SAMLEBAAND = {
  bredde: 1594, hoyde: 901,
  trinn: [
    {
      tittel: "Sykel 5: I1 skriver x1, I4 leser x1",
      forklaring: "I1 skriver x1 i første halvdel av sykel 5. I4 leser x1 i andre halvdel av samme sykel, så den får 10.",
      markeringer: [
        { form: "boks" as const, x: 1450, y: 125, w: 40, h: 668, farge: F.rod },
        { form: "boks" as const, x: 620, y: 357, w: 175, h: 184, farge: F.rod },
        { form: "boks" as const, x: 457, y: 125, w: 40, h: 668, farge: F.blaa },
        { form: "pil" as const, punkter: [[1570, 487], [1582, 487], [1582, 866], [585, 866], [585, 513], [620, 513]] as [number, number][], farge: F.rod },
        { form: "pil" as const, punkter: [[497, 448], [535, 448], [535, 368], [620, 368]] as [number, number][], farge: F.blaa },
      ],
    },
    {
      tittel: "Sykel 6: I2 skriver x2, I5 leser x2 og x3",
      forklaring: "I2 skriver x2 i første halvdel av sykel 6, og I5 leser x2 og får 11. I3 er i MEM og I4 er i EX, og x3 er ikke skrevet ennå.",
      markeringer: [
        { form: "boks" as const, x: 1450, y: 125, w: 40, h: 668, farge: F.rod },
        { form: "boks" as const, x: 620, y: 357, w: 175, h: 184, farge: F.rod },
        { form: "boks" as const, x: 457, y: 125, w: 40, h: 668, farge: F.blaa },
        { form: "boks" as const, x: 1163, y: 125, w: 38, h: 668, farge: F.oransje },
        { form: "boks" as const, x: 853, y: 125, w: 39, h: 668, farge: F.oransje },
        { form: "pil" as const, punkter: [[1570, 487], [1582, 487], [1582, 866], [585, 866], [585, 513], [620, 513]] as [number, number][], farge: F.rod },
        { form: "pil" as const, punkter: [[497, 448], [535, 448], [535, 368], [620, 368]] as [number, number][], farge: F.blaa },
        { form: "pil" as const, punkter: [[497, 448], [535, 448], [535, 418], [620, 418]] as [number, number][], farge: F.blaa },
      ],
    },
    {
      tittel: "Sykel 7: x5 = 11",
      forklaring: "I5 er i EX i sykel 7 og regner ut 11 + 0 = 11 i ALU. Resultatet skrives til x5 i WB.",
      markeringer: [
        { form: "boks" as const, x: 853, y: 125, w: 39, h: 668, farge: F.oransje },
        { form: "boks" as const, x: 1025, y: 370, w: 93, h: 130, farge: F.oransje },
        { form: "pil" as const, punkter: [[795, 390], [853, 390]] as [number, number][], farge: F.oransje },
        { form: "pil" as const, punkter: [[795, 460], [853, 460]] as [number, number][], farge: F.oransje },
      ],
    },
  ],
};

// Koordinatene for videresendingsfiguren (1554 × 954). Stegene er felles, og ligger i felles/samlebaand.ts.
const K25_VIDERESENDING: VideresendingKoordinater = {
  bredde: 1554, hoyde: 954,
  pc: { x: 45, y: 476, w: 33, h: 71 }, ifid: { x: 262, y: 312, w: 40, h: 475 },
  hazard: { x: 370, y: 25, w: 160, h: 90 }, bobleMux: { x: 686, y: 182, w: 34, h: 115 },
  idex: { x: 782, y: 312, w: 40, h: 475 }, muxA: { x: 960, y: 336, w: 33, h: 115 },
  muxB: { x: 960, y: 485, w: 33, h: 115 }, alu: { x: 1070, y: 380, w: 65, h: 203 },
  exmem: { x: 1152, y: 312, w: 40, h: 475 }, memwb: { x: 1395, y: 312, w: 40, h: 475 },
  fwd: { x: 1023, y: 790, w: 127, h: 82 },
  hazardTilPc: [[370, 50], [63, 50], [63, 476]], hazardTilIfid: [[370, 62], [282, 62], [282, 312]],
  hazardTilBoble: [[530, 80], [705, 80], [705, 182]], idexMemreadTilHazard: [[871, 240], [871, 72], [530, 72]],
  exmemRdTilFwd: [[1201, 755], [1201, 818], [1150, 818]], exmemWbTilFwd: [[1210, 237], [1210, 828], [1150, 828]],
  fwdTilMuxA: [[1033, 806], [1033, 475], [975, 475], [975, 452]], fwdTilMuxB: [[1012, 790], [1012, 625], [975, 625], [975, 600]],
  muxAUt: [[993, 395], [1070, 395]],
  memwbRdTilFwd: [[1440, 768], [1440, 845], [1150, 845]], memwbWbTilFwd: [[1462, 290], [1462, 862], [1150, 862]],
  memwbTilMuxB: [[1520, 487], [1530, 487], [1530, 925], [880, 925], [880, 545], [960, 545]],
  muxBUt: [[993, 545], [1070, 545]],
};

export function K25Oppgave3() {
  return (
    <OppgaveGruppe sett="K25" nummer={3} tittel="Samlebåndsprosessor">
      <AnnotertFigur
        fil="eksamen-k25/k25-3-samlebaand.png"
        alt="Samlebåndsprosessor med IF/ID, ID/EX, EX/MEM og MEM/WB, Registers, ALU, Data memory, Imm Gen, ALU control, PCSrc og Branch"
        tekst={<>Samlebåndsprosessoren fra oppgavesettet, som programmet under kjører på.</>}
        bredde={K25_SAMLEBAAND.bredde}
        hoyde={K25_SAMLEBAAND.hoyde}
        trinn={K25_SAMLEBAAND.trinn}
      />
      <pre className="eks-kode" aria-label="Programmet i oppgave 3">{PROGRAM}</pre>

      <EksamenKort
        sett="K25"
        del="3.1"
        tittel="Kjøretid"
        poeng={2}
        bankId="k25-3.1"
        oppgave={<p>Hvor mange klokkesykler tar det å kjøre programmet? Begrunn svaret.</p>}
        finne={<p>Hvor lenge det tar før den første instruksjonen er ferdig, og hvor mange som er igjen.</p>}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Første instruksjon" hvorfor="På et fem-trinns samlebånd er første instruksjon ferdig etter fem sykler.">
              <p>Første instruksjon er ferdig i sykel <Verdi rolle="verdi">5</Verdi>.</p>
            </Steg>
            <Steg tittel="De andre fire" hvorfor="Når samlebåndet er fullt, blir én instruksjon ferdig hver sykel.">
              <p>5 + 4 = <Verdi rolle="mål">9 sykler</Verdi>.</p>
            </Steg>
            <Steg tittel="Klokkesyklusoversikt" hvorfor="Hver rad er en instruksjon, og hver kolonne er en klokkesykel. Da ser vi når hver instruksjon er i hvert steg.">
              <Samlebaand rader={KLOKKESYKLUSER} sykler={T} />
            </Steg>
          </Losning>
        }
        svar={<p>Programmet tar <strong>9 klokkesykler</strong>. Den første instruksjonen er ferdig i sykel 5, og deretter blir en instruksjon ferdig per sykel.</p>}
      />

      <EksamenKort
        sett="K25"
        del="3.2"
        tittel="Registerverdier etter kjøring"
        poeng={4}
        bankId="k25-3.2"
        oppgave={<><p>Alle registre er satt til 0 når programmet starter. Hva er verdiene i x3 og x5 når programmet har kjørt? Oppgi svaret i titallsystemet. Vi gir 2 poeng for riktige svar og 0 poeng for feil svar.</p><p>x3 · x5</p></>}
        finne={<p>Verdiene i x3 og x5 etter den siste instruksjonen, med tanke på hva samlebåndet leser når.</p>}
        kildenote={<>Følger løsningsforslaget. Oppgave 3.2 og 3.3 rettes i sammenheng, og alle godt begrunnede løsninger gir uttelling.</>}
        steg={
          <Losning>
            <Steg tittel="x3" hvorfor="Instruksjon 4 leser x1, og x1 er skrevet av instruksjon 1 i en tidligere sykel.">
              <p><Verdi rolle="verdi">x1 = 10</Verdi>, så x3 = x1 + x1 = 10 + 10 = <Verdi rolle="mål">20</Verdi>.</p>
            </Steg>
            <Steg tittel="x5" hvorfor="Instruksjon 5 leser x3 før instruksjon 3 og 4 har skrevet det.">
              <p>x5 = x2 + x3, med x2 = 11 og x3 = 0 når instruksjon 5 leser. Derfor får vi 11 + 0 = <Verdi rolle="mål">11</Verdi>.</p>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "x3", verdi: "20" },
            { felt: "x5", verdi: "11" },
          ]} />
        }
      />

      <EksamenKort
        sett="K25"
        del="3.3"
        tittel="Hvorfor registerverdiene blir slik"
        poeng={4}
        bankId="k25-3.3"
        oppgave={<p>Forklar hvorfor x3 og x5 får disse verdiene.</p>}
        finne={<p>Hvilke instruksjoner som skriver og leser x1, x2 og x3, og når de gjør det i forhold til hverandre.</p>}
        kildenote={<>Følger løsningsforslaget. Oppgave 3.2 og 3.3 rettes i sammenheng.</>}
        steg={
          <Losning>
            <Steg tittel="Hvorfor x3 = 20" hvorfor="Skrivingen til x1 skjer før instruksjon 4 leser den.">
              <p>Instruksjon 1 skriver x1 i første halvdel av sykelen der instruksjon 4 leser x1. Verdien er 10, og 10 + 10 = 20.</p>
            </Steg>
            <Steg tittel="Hvorfor x5 = 11" hvorfor="Instruksjon 5 leser x3 før x3 er skrevet, så den får gammel verdi.">
              <p>Instruksjon 2 skriver x2 i første halvdel av sykelen der instruksjon 5 leser x2. Instruksjon 3 er i MEM og instruksjon 4 er i EX, og de har ikke skrevet x3 ennå. Verdien i x3 er 0 når instruksjon 5 er i ID, så 0 + 11 = 11.</p>
            </Steg>
          </Losning>
        }
        svar={<p>x3 = 20 fordi instruksjon 1 skriver x1 før instruksjon 4 leser den. x5 = 11 fordi instruksjon 5 leser x3 før instruksjon 3 og 4 har skrevet det.</p>}
      />

      <AnnotertFigur
        fil="eksamen-k25/k25-3-videresending.png"
        alt="Samlebåndsprosessor med Hazard detection unit, Forwarding unit, Control, IF/ID, ID/EX, EX/MEM og MEM/WB, og muxer som styres av ForwardA og ForwardB"
        tekst={<>Vi bytter nå til denne arkitekturen. Videresendingsenheten og faredeteksjonsenheten er tegnet inn.</>}
        bredde={K25_VIDERESENDING.bredde}
        hoyde={K25_VIDERESENDING.hoyde}
        trinn={videresendingTrinn(K25_VIDERESENDING)}
      />

      <EksamenKort
        sett="K25"
        del="3.4"
        tittel="Videresendingsenheten"
        poeng={5}
        bankId="k25-3.4"
        oppgave={<p>Forklar hvordan videresendingsenheten («Forwarding unit») virker.</p>}
        finne={<p>Når videresendingsenheten velger en verdi fra EX/MEM eller MEM/WB, i stedet for fra registerfila.</p>}
        kildenote={<>Følger løsningsforslaget. Her forventes en overordnet forklaring av prinsippene. Forwarding unit er forklart i kapittel 4.8 i læreboka.</>}
        steg={
          <Losning>
            <Steg tittel="Sammenlign" hvorfor="En instruksjon kan lese et register som en nyere instruksjon i samlebåndet skal skrive.">
              <p>Enheten sammenlikner kilderegistrene Rs1 og Rs2 i ID/EX med destinasjonen i EX/MEM og MEM/WB.</p>
            </Steg>
            <Steg tittel="Velg kilde" hvorfor="ALU-multiplekserne skal hente den riktige verdien.">
              <p>ForwardA og ForwardB styrer multiplekserne foran ALU. Hvis destinasjonen i EX/MEM er riktig register, velges verdien fra EX/MEM. Ellers velges MEM/WB, eller registerfila hvis ingen av dem skriver til kilden.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Videresendingsenheten sammenlikner kilderegistrene i ID/EX med destinasjonene i EX/MEM og MEM/WB. ForwardA og ForwardB setter ALU-multiplekserne til å hente den nyeste verdien i stedet for den gamle verdien i registerfila.</p>}
      />

      <EksamenKort
        sett="K25"
        del="3.5"
        tittel="Faredeteksjonsenheten"
        poeng={5}
        bankId="k25-3.5"
        oppgave={<p>Forklar hvordan faredeteksjonsenheten («Hazard detection unit») virker.</p>}
        finne={<p>Hvilken fare som ikke kan løses med videresending, og hva enheten gjør da.</p>}
        kildenote={<>Følger løsningsforslaget. Her forventes en overordnet forklaring av prinsippene. Hazard detection unit er også forklart i kapittel 4.8 i læreboka.</>}
        steg={
          <Losning>
            <Steg tittel="Oppdag faren" hvorfor="Hvis en lw er i EX og neste instruksjon leser destinasjonen, er verdien ikke klar ennå.">
              <p>ID/EX.MemRead = 1 og kilderegisteret til neste instruksjon er det samme som destinasjonen til lw.</p>
            </Steg>
            <Steg tittel="Stopp samlebåndet" hvorfor="Instruksjonen må vente én sykel, til verdien er lest fra minnet.">
              <p>Faredeteksjonsenheten holder PC og IF/ID, og setter inn en boble (stall) i ID/EX. Når verdien er klar, kan videresendingsenheten levere den.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Faredeteksjonsenheten oppdager lese-bruk-faren når en lw leser minnet og neste instruksjon bruker resultatet. Den stopper PC og IF/ID og setter inn en boble, slik at videresending kan levere verdien etterpå.</p>}
      />
    </OppgaveGruppe>
  );
}
