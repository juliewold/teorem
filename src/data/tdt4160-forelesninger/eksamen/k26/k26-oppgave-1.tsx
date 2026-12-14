import { BitFelt, Nibbel, OriginalFigur, SeEtter, Verdi } from "../felles/figurer";
import { K26Kort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";
import { bygRFormat, dekodIFormat, ordTilBits, usignert } from "./k26-logikk";

// Oppgave 1: maskinkode i RISC-V. Tallene er regnet ut fra funksjonene i eks-logikk.
const SUB_ORD = bygRFormat({ funct7: "0110000", rs2: "10001", rs1: "11101", funct3: "000", rd: "00010", opcode: "0110011" });
const ADDI_ORD = 0xff6a0293;
const ADDI = dekodIFormat(ADDI_ORD);

export function K26Oppgave1() {
  return (
    <OppgaveGruppe sett="K26" nummer={1} tittel="Maskinkode i RISC-V">
      <OriginalFigur
        fil="eksamen-k26/k26-1-instruksjonstabell.png"
        alt="Tabell over instruksjonene i oppgavesettet, med opcode, funct3 og funct7 for hver instruksjon"
        tekst={<>Instruksjonstabellen i oppgavesettet. Svarene i oppgave 1 skal bygge på denne tabellen, ikke på det du husker.</>}
      />
      <p className="eks-merk">
        Tabellen er oppgavens egen. For <code>sub</code> står funct7 som <code>0110000</code>. I standard RISC-V er funct7 for <code>sub</code> <code>0100000</code>,
        og det er den verdien du finner i læreboka. Her gjelder tabellen.
      </p>

      <K26Kort
        del="1.1"
        bankId="k26-1.1"
        tittel="Maskinkode for sub"
        poeng={6}
        oppgave={
          <>
            <p>Angi maskinkode for instruksjonen <em>sub x2, x29, x17</em>. Oppgi verdiene i binær med rett antall bit. Vi gir 1 poeng for hvert riktige svar. Feil svar/ubesvart gir 0 poeng.</p>
            <p><strong>Svar:</strong></p>
            <Svarliste rader={[
              { felt: "opcode", verdi: "" },
              { felt: "rs1", verdi: "" },
              { felt: "rs2", verdi: "" },
              { felt: "rd", verdi: "" },
              { felt: "func3", verdi: "" },
              { felt: "func7", verdi: "" },
            ]} />
          </>
        }
        finne={<p>Verdien i hvert felt i R-formatet: funct7, rs2, rs1, funct3, rd og opcode.</p>}
        kunne={["Registernummer for x2, x17 og x29"]}
        kildenote={<>Følger løsningsforslaget. Vi har lagt til hvilket register som gir hvilket felt, og hvorfor rekkefølgen er slik.</>}
        steg={
          <Losning>
            <Steg tittel="Velg riktig format" hvorfor="sub tar tre registre og ingen konstant, og da er det R-formatet som gjelder.">
              <BitFelt tittel="R-format: 32 bit, fra høyeste til laveste" felter={[
                { navn: "funct7", fra: 31, til: 25, rolle: "funct7", verdi: "0110000" },
                { navn: "rs2", fra: 24, til: 20, rolle: "rs2", verdi: "10001" },
                { navn: "rs1", fra: 19, til: 15, rolle: "rs1", verdi: "11101" },
                { navn: "funct3", fra: 14, til: 12, rolle: "funct3", verdi: "000" },
                { navn: "rd", fra: 11, til: 7, rolle: "rd", verdi: "00010" },
                { navn: "opcode", fra: 6, til: 0, rolle: "opcode", verdi: "0110011" },
              ]} />
              <SeEtter>feltene og bitposisjonene i R-formatet på referansekortet. Summen av feltene er 7 + 5 + 5 + 3 + 5 + 7 = 32 bit.</SeEtter>
            </Steg>
            <Steg tittel="Opcode, funct3 og funct7 fra tabellen" hvorfor="Disse tre feltene skiller sub fra de andre instruksjonene i tabellen. Vi henter dem fra oppgavens tabell, fordi tallene der er de eksamenen bygger på.">
              <p><Verdi rolle="instruksjon">opcode = 0110011</Verdi> · <Verdi rolle="valg">funct3 = 000</Verdi> · <Verdi rolle="valg">funct7 = 0110000</Verdi></p>
            </Steg>
            <Steg tittel="Registernumrene" hvorfor="Et register skrives som et 5-bit tall. Vi gjør om hvert navn til et tall og så til binær: 29 = 16 + 8 + 4 + 1 gir 11101.">
              <ul className="eks-rekke">
                <li><Verdi rolle="kilde">rs1 = x29 = 11101</Verdi> første kilde, står først i assembly</li>
                <li><Verdi rolle="kilde2">rs2 = x17 = 10001</Verdi> andre kilde, 17 = 16 + 1</li>
                <li><Verdi rolle="mål">rd = x2 = 00010</Verdi> resultatet, står først i assembly</li>
              </ul>
            </Steg>
          </Losning>
        }
        svar={
          <>
            <p><strong>opcode</strong> 0110011 · <strong>rs1</strong> 11101 · <strong>rs2</strong> 10001 · <strong>rd</strong> 00010 · <strong>func3</strong> 000 · <strong>func7</strong> 0110000</p>
            <p className="eks-tekst-liten">Ordet som binær streng: <code>{SUB_ORD}</code></p>
          </>
        }
      />

      <K26Kort
        del="1.2"
        bankId="k26-1.2"
        tittel="Dekode av 0xFF6A0293"
        poeng={7}
        oppgave={
          <>
            <p>Angi maskinkode for instruksjonen <em>0xFF6A0293</em>. Oppgi verdiene i binær med rett antall bit. Hvis det er felt som ikke brukes, angir du strengen "IB". Vi gir 1 poeng for hvert riktige svar. Feil svar/ubesvart gir 0 poeng.</p>
            <p><strong>Svar:</strong></p>
            <Svarliste rader={[
              { felt: "opcode", verdi: "" },
              { felt: "rs1", verdi: "" },
              { felt: "rs2", verdi: "" },
              { felt: "rd", verdi: "" },
              { felt: "imm", verdi: "" },
              { felt: "func3", verdi: "" },
              { felt: "func7", verdi: "" },
            ]} />
          </>
        }
        finne={<p>Verdien i hvert felt i ordet 0xFF6A0293, og hvilke felt som ikke brukes.</p>}
        kunne={["Hex til binær: fire bit per siffer", "Forskjellen på I-format og R-format"]}
        kildenote={<>Følger løsningsforslaget. Løsningsforslaget bruker samme verdier, og vi har lagt til hvordan hvert felt leses av bitposisjonene.</>}
        steg={
          <Losning>
            <Steg tittel="Gjør heks om til binær" hvorfor="Bitfeltene leses bare i binær. Hvert hex-siffer tilsvarer nøyaktig fire bit, så vi kan gjøre det siffer for siffer.">
              <Nibbel bits={ordTilBits(ADDI_ORD)} />
              <SeEtter>hvert hex-siffer F, F, 6, A, 0, 2, 9, 3 får sin egen gruppe på fire bit.</SeEtter>
            </Steg>
            <Steg tittel="Opcode står nederst" hvorfor="Opcode er de sju minst signifikante bitene, bit 6 til 0. Fra tabellen i oppgaven ser vi at 0010011 hører til addi og ori.">
              <p><Verdi rolle="instruksjon">opcode = {ADDI.opcode}</Verdi></p>
            </Steg>
            <Steg tittel="funct3 velger mellom addi og ori" hvorfor="addi og ori har samme opcode. Funct3 (bit 14 til 12) er det som skiller dem: 000 er addi og 110 er ori.">
              <p><Verdi rolle="valg">funct3 = {ADDI.funct3}</Verdi> gir <strong>addi</strong></p>
            </Steg>
            <Steg tittel="Les ut de resterende feltene" hvorfor="addi er et I-format. I I-formatet finnes ikke rs2 og funct7, og de skal derfor skrives som «IB».">
              <BitFelt tittel="I-format for ordet 0xFF6A0293" felter={[
                { navn: "imm", fra: 31, til: 20, rolle: "imm", verdi: ADDI.imm, merke: `= ${ADDI.immDesimal}` },
                { navn: "rs1", fra: 19, til: 15, rolle: "rs1", verdi: ADDI.rs1, merke: `= x${ADDI.rs1Nummer}` },
                { navn: "funct3", fra: 14, til: 12, rolle: "funct3", verdi: ADDI.funct3, merke: "addi" },
                { navn: "rd", fra: 11, til: 7, rolle: "rd", verdi: ADDI.rd, merke: `= x${ADDI.rdNummer}` },
                { navn: "opcode", fra: 6, til: 0, rolle: "opcode", verdi: ADDI.opcode },
              ]} />
              <p className="eks-tekst-liten">rs2 og funct7 står ikke i I-formatet, så de blir «IB».</p>
            </Steg>
            <Steg tittel="Imm er negativt" hvorfor="Bit 31 er 1, så immediate er et negativt tall i to's komplement. Vi finner verdien ved å trekke fra 2¹² = 4096.">
              <p>imm = <code>{ADDI.imm}</code> = {usignert(ADDI.imm)} − 4096 = <Verdi rolle="verdi">{ADDI.immDesimal}</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={
          <>
            <p><strong>opcode</strong> 0010011 · <strong>rs1</strong> 10100 · <strong>rs2</strong> IB · <strong>rd</strong> 00101 · <strong>imm</strong> 111111110110 · <strong>func3</strong> 000 · <strong>func7</strong> IB</p>
            <p className="eks-tekst-liten">Instruksjonen er <code>addi x5, x20, -10</code>.</p>
          </>
        }
      />

      <K26Kort
        del="1.3"
        bankId="k26-1.3"
        tittel="Forklar og skriv assembly"
        poeng={8}
        oppgave={
          <p>Forklar hvordan du kom frem til svaret i oppgave 1.2. Angi instruksjonen i assembly.</p>
        }
        finne={<p>Hvordan du går fra heks til felt, og instruksjonen skrevet i assembly.</p>}
        kildenote={<>Følger løsningsforslaget. Løsningsforslaget påpeker at assembly er et eget krav: svar uten assembly gir høyst 6 av 8 poeng.</>}
        steg={
          <Losning>
            <Steg tittel="Heks til binær, deretter felt" hvorfor="Feltene må leses av bitene, ikke av hex-tallet direkte. Da ser vi at opcode og funct3 bestemmer instruksjonen.">
              <p>Opcode <code>0010011</code> og funct3 <code>000</code> gir <strong>addi</strong>, som er et I-format.</p>
            </Steg>
            <Steg tittel="Skriv instruksjonen i assembly" hvorfor="Assembly er det endelige svaret. Rekkefølgen er rd, rs1, imm.">
              <p><code>addi x5, x20, -10</code></p>
              <p className="eks-tekst-liten">Samme verdi kan skrives som <code>0b111111110110</code> eller <code>0xFF6</code>, fordi immediate er 12 bit.</p>
            </Steg>
          </Losning>
        }
        svar={
          <>
            <p>Opcode 0010011 og funct3 000 gir addi, et I-format. Feltene gir <code>rd = x5</code>, <code>rs1 = x20</code> og <code>imm = -10</code>. Instruksjonen er <strong><code>addi x5, x20, -10</code></strong>.</p>
          </>
        }
      />
    </OppgaveGruppe>
  );
}
