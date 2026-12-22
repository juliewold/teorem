import { OriginalFigur, SeEtter, Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// H24 oppgave 1: instruksjonssett (17p). Oppgavetekstene er gjengitt fra oppgavesettet (side 2–4).
// Løsningene følger løsningsforslaget (sensorveiledningen, versjon 3).

export function H24Oppgave1() {
  return (
    <OppgaveGruppe sett="H24" nummer={1} tittel="Instruksjonssett">
      <OriginalFigur
        fil="eksamen-h24/h24-1-instruksjonsformat.png"
        alt="Instruksjonsformatene R og I i RISC-V med feltene funct7, rs2, rs1, funct3, rd og opcode for R, og immediate, rs1, funct3, rd og opcode for I, med bit-størrelsene"
        tekst={<>Figuren over angir strukturen til instruksjonsformatene R og I i RISC-V.</>}
      />

      <EksamenKort
        sett="H24"
        del="1.1"
        tittel="Felt i instruksjonsformatene"
        poeng={6}
        bankId="h24-1.1"
        oppgave={
          <>
            <p>Figuren over angir strukturen til instruksjonsformatene R og I i RISC-V.</p>
            <p>Hvilken informasjon gir hvert av de ulike feltene til datamaskinen?</p>
          </>
        }
        finne={<p>Hva hvert felt i R- og I-formatet forteller prosessoren.</p>}
        kunne={["opcode og func3/func7 velger operasjonen", "rs1, rs2 og rd er registernumre", "Immediate er en konstant"]}
        kildenote={<>Følger løsningsforslaget. Det gis 1 poeng per riktig felt.</>}
        steg={
          <Losning>
            <Steg tittel="opcode (7 bit)" hvorfor="Prosessoren må vite hvilken hovedoperasjon det er, før den kan gjøre noe annet.">
              <p>Forteller datamaskinen hvilken operasjon som skal utføres.</p>
            </Steg>
            <Steg tittel="func3 og func7" hvorfor="Operasjonen er ikke alltid entydig fra opcode alene, så disse feltene velger den nøyaktige operasjonen.">
              <p>Brukes sammen med opcode til å bestemme operasjonen.</p>
            </Steg>
            <Steg tittel="rs1 og rs2" hvorfor="Instruksjonen må vite hvilke registre den henter operandene fra.">
              <p>Registernummeret til registeret med første operand (rs1), og til registeret med andre operand (rs2).</p>
            </Steg>
            <Steg tittel="rd" hvorfor="Resultatet må skrives til et bestemt register.">
              <p>Registernummeret til destinasjonsregisteret.</p>
            </Steg>
            <Steg tittel="Immediate" hvorfor="Noen instruksjoner trenger en konstant direkte i instruksjonen.">
              <p>En konstantverdi. I <em>addi</em> legges den direkte til et register.</p>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "opcode", verdi: "operasjonen (hovedtype)" },
            { felt: "func3 og func7", verdi: "velger operasjonen innenfor opcode" },
            { felt: "rs1 og rs2", verdi: "registernummer for første og andre operand" },
            { felt: "rd", verdi: "registernummer for destinasjonen" },
            { felt: "immediate", verdi: "konstantverdi" },
          ]} />
        }
      />

      <EksamenKort
        sett="H24"
        del="1.2"
        tittel="Koding av instruksjoner"
        poeng={9}
        bankId="h24-1.2"
        oppgave={
          <>
            <p>Hva blir feltverdiene under i binær for instruksjonen <em>add x1, x2, x3</em>? (3p)</p>
            <p>rs1: ____ · rs2: ____ · rd: ____</p>
            <p>Hva blir feltverdiene under i binær for instruksjonen <em>addi x5, x4, -5</em>? (3p)</p>
            <p>rs1: ____ · rd: ____ · immediate: ____</p>
            <p>Hva blir feltverdiene under i binær for instruksjonen <em>lw x7, 8(x6)</em>? (3p)</p>
            <p>rs1: ____ · rd: ____ · immediate: ____</p>
          </>
        }
        finne={<p>Registernumrene i binær med fem bit, og immediate med tolv bit i to-komplement.</p>}
        kunne={["Registernummer i binær: x3 = 00011", "Negative tall i to-komplement"]}
        kildenote={<>Følger løsningsforslaget. Det gis 1 poeng per riktig felt, og svaret må være binært med riktig antall bit.</>}
        steg={
          <Losning>
            <Steg tittel="add x1, x2, x3" hvorfor="rs1 og rs2 er kildene, og rd er destinasjonen. Hvert register kodes med fem bit.">
              <p>rs1 = x2 = <Verdi rolle="kilde">00010</Verdi> · rs2 = x3 = <Verdi rolle="kilde2">00011</Verdi> · rd = x1 = <Verdi rolle="mål">00001</Verdi></p>
            </Steg>
            <Steg tittel="addi x5, x4, -5" hvorfor="Konstanten -5 skrives i to-komplement med tolv bit. Vi regner ut 5 først, inverterer, og legger til 1.">
              <p>5 = <Verdi rolle="verdi">0000 0000 0101</Verdi>, inverter: 1111 1111 1010, legg til 1: <Verdi rolle="verdi">1111 1111 1011</Verdi></p>
              <p>rs1 = x4 = <Verdi rolle="kilde">00100</Verdi> · rd = x5 = <Verdi rolle="mål">00101</Verdi> · immediate = <Verdi rolle="verdi">1111 1111 1011</Verdi></p>
            </Steg>
            <Steg tittel="lw x7, 8(x6)" hvorfor="Basisregisteret er x6, offset 8 er immediate, og lasting skriver til x7.">
              <p>rs1 = x6 = <Verdi rolle="kilde">00110</Verdi> · rd = x7 = <Verdi rolle="mål">00111</Verdi> · immediate = <Verdi rolle="verdi">0000 0000 1000</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "add x1, x2, x3: rs1, rs2, rd", verdi: "00010, 00011, 00001" },
            { felt: "addi x5, x4, -5: rs1, rd", verdi: "00100, 00101" },
            { felt: "addi x5, x4, -5: immediate", verdi: "1111 1111 1011" },
            { felt: "lw x7, 8(x6): rs1, rd", verdi: "00110, 00111" },
            { felt: "lw x7, 8(x6): immediate", verdi: "0000 0000 1000" },
          ]} />
        }
      />

      <EksamenKort
        sett="H24"
        del="1.3"
        tittel="Adresseregning for lw"
        poeng={2}
        bankId="h24-1.3"
        oppgave={
          <>
            <p>Hvordan regner <em>lw x7, 8(x6)</em> ut adressen som skal lastes fra minnet?</p>
            <p>Hvis du ønsker, kan du forklare hvordan du kom frem til svarene i oppgave 1.2 i tekstboksen under.</p>
          </>
        }
        finne={<p>Hvilket register som brukes som basis, og hvilken konstant som legges til.</p>}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Adresse = basis + offset" hvorfor="lw henter fra en adresse som er et register pluss en konstant.">
              <p><Verdi rolle="minne">adresse = x6 + 8</Verdi></p>
              <SeEtter>at det er minnet på adressen som lastes, ikke verdien i x6.</SeEtter>
            </Steg>
          </Losning>
        }
        svar={<p>Den tar verdien i <em>x6</em> og legger til <em>8</em>.</p>}
      />
    </OppgaveGruppe>
  );
}
