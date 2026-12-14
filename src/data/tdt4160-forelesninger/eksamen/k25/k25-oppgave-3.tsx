import { OriginalFigur, Verdi } from "../felles/figurer";
import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// K25 oppgave 3: samlebåndsprosessor (20p). Programmet og figurene er fra oppgavesettet (side 12 og 15).
// Løsningene følger løsningsforslaget (sensorveiledningen, versjon 2).

const PROGRAM = `1 addi x1, x0, 10
2 addi x2, x0, 11
3 addi x3, x0, 12
4 add x3, x1, x1
5 add x5, x2, x3`;

export function K25Oppgave3() {
  return (
    <OppgaveGruppe sett="K25" nummer={3} tittel="Samlebåndsprosessor">
      <OriginalFigur
        fil="eksamen-k25/k25-3-samlebaand.png"
        alt="Samlebåndsprosessor med IF/ID, ID/EX, EX/MEM og MEM/WB, Registers, ALU, Data memory, Imm Gen, ALU control, PCSrc og Branch"
        tekst={<>Samlebåndsprosessoren fra oppgavesettet, som programmet under kjører på.</>}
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

      <OriginalFigur
        fil="eksamen-k25/k25-3-videresending.png"
        alt="Samlebåndsprosessor med Hazard detection unit, Forwarding unit, Control, IF/ID, ID/EX, EX/MEM og MEM/WB, og muxer som styres av ForwardA og ForwardB"
        tekst={<>Vi bytter nå til denne arkitekturen. Videresendingsenheten og faredeteksjonsenheten er tegnet inn.</>}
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
