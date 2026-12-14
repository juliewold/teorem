import { OppgaveGruppe, EksamenKort, Losning, Steg, Svarliste } from "../felles/kort";
import { Verdi, SeEtter } from "../felles/figurer";

// K24 oppgave 1: RISC-V-instruksjoner. Tekstene er gjengitt fra oppgavesettet. Løsningsforslaget følger sensorveiledningen.

export function K24Oppgave1() {
  return (
    <OppgaveGruppe sett="K24" nummer={1} tittel="RISC-V-instruksjoner">
      <p className="eks-merk">
        Oppgaven gir ikke instruksjonssettet. Du må bruke det du kjenner fra RISC-V, og si hvilke antagelser du gjør.
        Den forventede kunnskapen er hva instruksjonen gjør, ikke hvordan den kodes.
      </p>

      <EksamenKort
        sett="K24"
        del="1.1"
        tittel="Hva gjør add?"
        poeng={5}
        bankId="k24-1.1"
        oppgave={<p>Hva gjør instruksjonen <em>add t3, t1, t2</em>? Gjør alle nødvendige antagelser.</p>}
        finne={<p>Hva som skjer med registrene <em>t1</em>, <em>t2</em> og <em>t3</em>.</p>}
        kunne={["Format for R-instruksjoner: rd, rs1, rs2", "Lese en assembly-linje fra venstre mot høyre"]}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Les instruksjonen" hvorfor="I assembly er den første operanden alltid destinasjonen. Her er t3 destinasjonen, og t1 og t2 er kildene.">
              <p><em>add rd, rs1, rs2</em> med rd = t3, rs1 = t1, rs2 = t2</p>
            </Steg>
            <Steg tittel="Formel før tall" hvorfor="Add bruker verdiene i kildene og skriver resultatet til destinasjonen.">
              <p><Verdi rolle="mål">t3 = t1 + t2</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<p>Instruksjonen legger sammen verdiene i <em>t1</em> og <em>t2</em>, og lagrer summen i <em>t3</em>.</p>}
      />

      <EksamenKort
        sett="K24"
        del="1.2"
        tittel="Hva gjør lw?"
        poeng={5}
        bankId="k24-1.2"
        oppgave={<p>Hva gjør instruksjonen <em>lw t5, 4(t4)</em>? Verdien i t4 er 0x10000000. Gjør alle nødvendige antagelser.</p>}
        finne={<p>Hvilken adresse som leses, og hva som lagres i <em>t5</em>.</p>}
        kunne={["Forskjellen på adresse og verdi i minnet", "Ord = 4 byte i RISC-V (32 bit)"]}
        kildenote={<>Følger løsningsforslaget. Vi har lagt inn selve adresseberegningen som eget steg, slik at det er tydelig hva som er adresse og hva som er verdi.</>}
        steg={
          <Losning>
            <Steg tittel="Adressen er en sum" hvorfor="lw henter fra minnet på adressen rs1 + offset. Adressen er ikke verdien i minnet, men stedet vi leser fra.">
              <p><Verdi rolle="minne">adresse = t4 + 4</Verdi></p>
            </Steg>
            <Steg tittel="Sett inn tallene" hvorfor="t4 inneholder 0x10000000. Konstanten 4 legges til, og det gir adressen vi leser fra.">
              <p><Verdi rolle="minne">0x10000000 + 4 = 0x10000004</Verdi></p>
            </Steg>
            <Steg tittel="Hent ordet" hvorfor="Minnet er byteadressert, og et ord er 4 byte. Vi henter 4 byte fra adressen og legger verdien i t5.">
              <p>t5 = <Verdi rolle="verdi">ordet som ligger på 0x10000004</Verdi></p>
            </Steg>
          </Losning>
        }
        svar={<p>Instruksjonen henter et 32-bit ord fra minneadressen <strong>0x10000004</strong> og legger det i <em>t5</em>.</p>}
      />

      <EksamenKort
        sett="K24"
        del="1.3"
        tittel="Hva gjør beq?"
        poeng={5}
        bankId="k24-1.3"
        oppgave={<p>Hva gjør instruksjonen <em>beq t3, t5, x</em>? Gjør alle nødvendige antagelser.</p>}
        finne={<p>Under hvilket vilkår hoppet skjer, og hvor programmet fortsetter.</p>}
        kunne={["Betingede hopp: vilkår og målet for hoppet", "Hva PC blir når hoppet ikke tas"]}
        kildenote={<>Følger løsningsforslaget.</>}
        steg={
          <Losning>
            <Steg tittel="Vilkåret" hvorfor="beq er et betinget hopp. Vilkåret sjekkes først, før vi bestemmer hvor programmet fortsetter.">
              <p>Hopp hvis <Verdi rolle="kilde">t3 = t5</Verdi></p>
            </Steg>
            <Steg tittel="Hopp tas" hvorfor="Hvis vilkåret er sant, settes PC til målet x. Neste instruksjon er den som ligger på x i minnet.">
              <p><Verdi rolle="mål">PC = x</Verdi></p>
            </Steg>
            <Steg tittel="Hopp tas ikke" hvorfor="Hvis verdiene er ulike, fortsetter programmet med neste instruksjon i minnet.">
              <p><Verdi rolle="mål">PC = PC + 4</Verdi></p>
              <SeEtter>PC er adressen til beq-instruksjonen, og neste instruksjon ligger 4 byte senere.</SeEtter>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "hvis t3 = t5", verdi: "PC = x" },
            { felt: "ellers", verdi: "PC = PC + 4" },
          ]} />
        }
      />
    </OppgaveGruppe>
  );
}
