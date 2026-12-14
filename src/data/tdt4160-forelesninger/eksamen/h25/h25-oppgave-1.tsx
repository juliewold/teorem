import { Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// H25 oppgave 1: instruksjonssett (16p). Oppgavetekstene er gjengitt fra oppgavesettet (side 2–3).
// Løsningene følger løsningsforslaget (sensorveiledningen, versjon 4). Inspera gir 1 poeng per riktig verdi.

export function H25Oppgave1() {
  return (
    <OppgaveGruppe sett="H25" nummer={1} tittel="Instruksjonssett">
      <EksamenKort
        sett="H25"
        del="1.1"
        tittel="Maskinkode for slt x10, x15, x20"
        poeng={6}
        bankId="h25-1.1"
        oppgave={<><p>Angi maskinkode for instruksjonen <em>slt x10, x15, x20</em>.</p><p>opcode · rs1 · rs2 · rd · func3 · func7</p></>}
        finne={<p>Hvert felt i R-formatet for slt.</p>}
        kildenote={<>Følger løsningsforslaget. 1 poeng per riktig verdi.</>}
        steg={
          <Losning>
            <Steg tittel="Opcode, funct3 og funct7" hvorfor="slt er R-type. Operasjonen velges av opcode og funct-feltene.">
              <p>opcode = <Verdi rolle="verdi">0110011</Verdi>, func3 = <Verdi rolle="verdi">010</Verdi>, func7 = <Verdi rolle="verdi">0000000</Verdi></p>
            </Steg>
            <Steg tittel="Registerne" hvorfor="Hvert register kodes med fem bit. rs1 = x15, rs2 = x20 og rd = x10.">
              <p>rs1 = x15 = <Verdi rolle="kilde">01111</Verdi> · rs2 = x20 = <Verdi rolle="kilde2">10100</Verdi> · rd = x10 = <Verdi rolle="mål">01010</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<Svarliste rader={[
          { felt: "opcode", verdi: "0110011" },
          { felt: "rs1", verdi: "01111" },
          { felt: "rs2", verdi: "10100" },
          { felt: "rd", verdi: "01010" },
          { felt: "func3", verdi: "010" },
          { felt: "func7", verdi: "0000000" },
        ]} />}
      />

      <EksamenKort
        sett="H25"
        del="1.2"
        tittel="Maskinkode for andi x5, x4, 0x7fb"
        poeng={5}
        bankId="h25-1.2"
        oppgave={<><p>Angi maskinkode for instruksjonen <em>andi x5, x4, 0x7fb</em>.</p><p>opcode · rs1 · rd · imm · func3</p></>}
        finne={<p>Hvordan den heksadesimale konstanten skrives i binær med 12 bit.</p>}
        kildenote={<>Følger løsningsforslaget. Hver heksadesimale siffer er 4 bit.</>}
        steg={
          <Losning>
            <Steg tittel="Heksadesimal til binær" hvorfor="Hvert heksadesimale siffer er nøyaktig 4 bit, så vi kan konvertere siffer for siffer.">
              <p>0x7fb: 7 = <Verdi rolle="verdi">0111</Verdi>, f = <Verdi rolle="verdi">1111</Verdi>, b = <Verdi rolle="verdi">1011</Verdi>, altså <Verdi rolle="verdi">0111 1111 1011</Verdi>.</p>
            </Steg>
            <Steg tittel="Registerne" hvorfor="rs1 er x4, og rd er x5.">
              <p>rs1 = x4 = <Verdi rolle="kilde">00100</Verdi> · rd = x5 = <Verdi rolle="mål">00101</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<Svarliste rader={[
          { felt: "opcode", verdi: "0010011" },
          { felt: "rs1", verdi: "00100" },
          { felt: "rd", verdi: "00101" },
          { felt: "imm", verdi: "0111 1111 1011" },
          { felt: "func3", verdi: "111" },
        ]} />}
      />

      <EksamenKort
        sett="H25"
        del="1.3"
        tittel="Maskinkode for sw x30, -16(x14)"
        poeng={5}
        bankId="h25-1.3"
        oppgave={<><p>Angi maskinkode for instruksjonen <em>sw x30, -16(x14)</em>.</p><p>opcode · rs1 · r2 · imm · func3</p></>}
        finne={<p>Hvordan −16 skrives i to-komplement med 12 bit, og hvordan S-formatet deler immediate.</p>}
        kildenote={<>Følger løsningsforslaget. Kontrollregning: −2<sup>11</sup> + 2<sup>10</sup> + 2<sup>9</sup> + 2<sup>8</sup> + 2<sup>7</sup> + 2<sup>6</sup> + 2<sup>5</sup> + 2<sup>4</sup> = −16.</>}
        steg={
          <Losning>
            <Steg tittel="Immediate i to-komplement" hvorfor="16 = 0000 0001 0000. Vi inverterer og legger til 1 for å få −16.">
              <p>16 = <Verdi rolle="verdi">0000 0001 0000</Verdi>, inverter: 1111 1110 1111, pluss 1: <Verdi rolle="verdi">1111 1111 0000</Verdi></p>
            </Steg>
            <Steg tittel="Registerne" hvorfor="rs1 er basisregisteret x14, og rs2 er x30 som lagres.">
              <p>rs1 = x14 = <Verdi rolle="kilde">01110</Verdi> · rs2 = x30 = <Verdi rolle="kilde2">11110</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<Svarliste rader={[
          { felt: "opcode", verdi: "0100011" },
          { felt: "rs1", verdi: "01110" },
          { felt: "rs2", verdi: "11110" },
          { felt: "imm", verdi: "1111 1111 0000" },
          { felt: "func3", verdi: "010" },
        ]} />}
      />
    </OppgaveGruppe>
  );
}
