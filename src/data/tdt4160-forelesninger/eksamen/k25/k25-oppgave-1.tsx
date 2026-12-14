import { Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// K25 oppgave 1: instruksjonssett (17p). Oppgavetekstene er gjengitt fra oppgavesettet (side 2–4).
// Løsningene følger løsningsforslaget (sensorveiledningen, versjon 2).

const INSTRUKSJONER = [
  { navn: "add", opcode: "0110011", funct3: "000", funct7: "0000000" },
  { navn: "lw", opcode: "0000011", funct3: "010", funct7: "—" },
  { navn: "sll", opcode: "0110011", funct3: "001", funct7: "0000000" },
  { navn: "xor", opcode: "0110011", funct3: "100", funct7: "0000000" },
  { navn: "andi", opcode: "0010011", funct3: "111", funct7: "—" },
  { navn: "sw", opcode: "0100011", funct3: "010", funct7: "—" },
  { navn: "slt", opcode: "0110011", funct3: "010", funct7: "0000000" },
  { navn: "sra", opcode: "0110011", funct3: "101", funct7: "0100000" },
  { navn: "sub", opcode: "0110011", funct3: "000", funct7: "0110000" },
  { navn: "addi", opcode: "0010011", funct3: "000", funct7: "—" },
];

export function K25Oppgave1() {
  return (
    <OppgaveGruppe sett="K25" nummer={1} tittel="Instruksjonssett">
      <p className="eks-merk">I denne oppgaven må feltene vi spør om kodes i binær med rett antall bit for å få uttelling. Vi gir 1 poeng for hver riktig verdi og 0 poeng hvis verdien er feil eller spørsmålet er ubesvart.</p>
      <p className="eks-merk">Instruksjonsformatene i RISC-V er gitt i vedlegget «RISC-V Reference Card». Annen nyttig informasjon er gitt i tabellen under:</p>
      <table className="eks-tabell-liten">
        <caption>Tabell over opcode, funct3 og funct7 (fra oppgavesettet):</caption>
        <thead><tr><th scope="col">Instruksjon</th><th scope="col">Opcode</th><th scope="col">Funct3</th><th scope="col">Funct7</th></tr></thead>
        <tbody>
          {INSTRUKSJONER.map(r => (
            <tr key={r.navn}><td>{r.navn}</td><td>{r.opcode}</td><td>{r.funct3}</td><td>{r.funct7}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="eks-merk">Merk: Tabellen over er gjengitt slik den står i oppgavesettet, med originale skrivefeil. Funct7 for <em>sub</em> er oppgitt som 0110000 der RISC-V Reference Card har 0100000. Oppgave 1 har ingen sub-spørsmål, men <em>sub</em> brukes i oppgave 2.</p>

      <EksamenKort
        sett="K25"
        del="1.1"
        tittel="Maskinkode for xor x7, x3, x2"
        poeng={6}
        bankId="k25-1.1"
        oppgave={<><p>Angi maskinkode for <em>xor x7, x3, x2</em>.</p><p>Opcode · Rs1 · Rs2 · Rd · Funct3 · Funct7</p></>}
        finne={<p>Hvert felt i R-formatet for instruksjonen: opcode, registernumre, funct3 og funct7.</p>}
        kildenote={<>Følger løsningsforslaget. 1 poeng per riktig verdi. Blandede rs1 og rs2 trekkes ikke. Feil antall bit gir 0,5 poeng per verdi når tallverdien er riktig.</>}
        steg={
          <Losning>
            <Steg tittel="Opcode og funct3, funct7" hvorfor="Hentes fra tabellen for xor. Opcode og funct-feltene velger operasjonen.">
              <p>xor: opcode = <Verdi rolle="verdi">0110011</Verdi>, funct3 = <Verdi rolle="verdi">100</Verdi>, funct7 = <Verdi rolle="verdi">0000000</Verdi></p>
            </Steg>
            <Steg tittel="Registernumrene" hvorfor="Hvert register kodes med fem bit. x3 = 00011, x2 = 00010 og x7 = 00111.">
              <p>rs1 = x3 = <Verdi rolle="kilde">00011</Verdi> · rs2 = x2 = <Verdi rolle="kilde2">00010</Verdi> · rd = x7 = <Verdi rolle="mål">00111</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "Opcode", verdi: "0110011" },
            { felt: "Rs1", verdi: "00011" },
            { felt: "Rs2", verdi: "00010" },
            { felt: "Rd", verdi: "00111" },
            { felt: "Funct3", verdi: "100" },
            { felt: "Funct7", verdi: "0000000" },
          ]} />
        }
      />

      <EksamenKort
        sett="K25"
        del="1.2"
        tittel="Maskinkode for lw x8, 12(x10)"
        poeng={5}
        bankId="k25-1.2"
        oppgave={<><p>Angi maskinkode for <em>lw x8, 12(x10)</em>.</p><p>Opcode · Rs1 · Rd · Imm · Funct3</p></>}
        finne={<p>Hvert felt i I-formatet for lw.</p>}
        kildenote={<>Følger løsningsforslaget. Riktig tallverdi med feil antall bit gir 0,5 poeng per verdi.</>}
        steg={
          <Losning>
            <Steg tittel="Opcode og funct3" hvorfor="lw har opcode 0000011 og funct3 010 i tabellen.">
              <p>opcode = <Verdi rolle="verdi">0000011</Verdi>, funct3 = <Verdi rolle="verdi">010</Verdi></p>
            </Steg>
            <Steg tittel="Registernumrene" hvorfor="Basisregisteret er x10, og destinasjonen er x8. Begge kodes med fem bit.">
              <p>rs1 = x10 = <Verdi rolle="kilde">01010</Verdi> · rd = x8 = <Verdi rolle="mål">01000</Verdi></p>
            </Steg>
            <Steg tittel="Immediate" hvorfor="Offset 12 skrives med tolv bit. 12 = 8 + 4.">
              <p>12 = <Verdi rolle="verdi">0000 0000 1100</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "Opcode", verdi: "0000011" },
            { felt: "Rs1", verdi: "01010" },
            { felt: "Rd", verdi: "01000" },
            { felt: "Imm", verdi: "0000 0000 1100" },
            { felt: "Funct3", verdi: "010" },
          ]} />
        }
      />

      <EksamenKort
        sett="K25"
        del="1.3"
        tittel="Maskinkode for sw x15, 32(x11)"
        poeng={6}
        bankId="k25-1.3"
        oppgave={<><p>Angi maskinkode for <em>sw x15, 32(x11)</em>.</p><p>Opcode · Rs1 · Rs2 · Imm[4:0] · Imm[11:5] · Funct3</p></>}
        finne={<p>Hvordan immediate deles i S-formatet: de fem minst signifikante bitene i ett felt og de syv øverste i et annet.</p>}
        kildenote={<>Følger løsningsforslaget. Det er ikke trekk for å blande rs1 og rs2.</>}
        steg={
          <Losning>
            <Steg tittel="Immediate deles i to" hvorfor="I S-formatet står de fem minst signifikante bitene av immediate i ett felt, og de syv mest signifikante i et annet.">
              <p>32 = <Verdi rolle="verdi">0000 0010 0000</Verdi>. Imm[4:0] = 00000 og Imm[11:5] = 0000001.</p>
            </Steg>
            <Steg tittel="Registerne" hvorfor="rs1 er basisregisteret x11, og rs2 er x15 som skal lagres.">
              <p>rs1 = x11 = <Verdi rolle="kilde">01011</Verdi> · rs2 = x15 = <Verdi rolle="kilde2">01111</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "Opcode", verdi: "0100011" },
            { felt: "Rs1", verdi: "01011" },
            { felt: "Rs2", verdi: "01111" },
            { felt: "Imm[4:0]", verdi: "00000" },
            { felt: "Imm[11:5]", verdi: "0000001" },
            { felt: "Funct3", verdi: "010" },
          ]} />
        }
      />

      <EksamenKort
        sett="K25"
        del="1.4"
        tittel="Antagelser"
        poeng={0}
        bankId="k25-1.4"
        oppgave={<p>Oppgi eventuelle antagelser her:</p>}
        finne={<p>Hvilke antagelser du har gjort, hvis noen.</p>}
        kildenote={<>Oppgaven gir 0 poeng. Den finnes i oppgavesettet, og den er tatt med for å vise hele oppgaven.</>}
        steg={<Losning><Steg tittel="Ingen egne steg" hvorfor="Oppgaven gir 0 poeng, så det er ingen løsning å vise."><p>Skriv antagelsene dine i besvarelsen.</p></Steg></Losning>}
        svar={<p>Ingen fasit. Oppgaven gir 0 poeng.</p>}
      />
    </OppgaveGruppe>
  );
}
