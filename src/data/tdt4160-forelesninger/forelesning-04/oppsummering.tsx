import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringTabell } from "../shared/oppsummering";
import { FigurAluKontroll, FigurKontrollord, FigurMultipleksere } from "./lec4-visuelt";

// Oppsummering for forelesning 4: enkeltsyklusprosessoren, datastien og kontrollsignalene.
export function OppsummeringF4() {
  return (
    <div>
      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Enkeltsyklus", "Hver instruksjon fullføres på én klokkesyklus. Klokkeperioden må romme den lengste instruksjonen."],
          ["Datasti", "Komponentene og ledningene som flytter data: PC, instruksjonsminne, registerfil, ALU, dataminne og multipleksere."],
          ["Immediate generator", "Henter ut og utvider konstanten fra instruksjonen (fortegnsutvidelse)."],
          ["Kontrollenhet", "Leser opcode og lager kontrollsignalene. De styrer multiplekserne og enhetene i datastien."],
          ["ALU control", "Lager ALU-operasjonen fra ALUOp og funct-feltene, for eksempel add, sub, and eller or."],
          ["Kombinatorisk logikk", "Utgangen avhenger bare av inngangene akkurat nå. PC, registerfila og minnene er sekvensielle og husker verdier."],
        ]}
      />

      <h3>Kontrollsignalene</h3>
      <OppsummeringTabell
        kolonner={["Signal", "Når det er 1", "Når det er 0"]}
        rader={[
          ["RegWrite", "Resultatet skrives til registerfila.", "Ingen skriving."],
          ["ALUSrc", "ALU-en får immediate-verdien.", "ALU-en får registerverdien."],
          ["MemRead / MemWrite", "Dataminnet leses eller skrives.", "Ingen minnetilgang."],
          ["MemtoReg", "Verdien fra dataminnet skrives til registeret.", "ALU-resultatet skrives til registeret."],
          ["Branch", "Instruksjonen er en betinget hopp. Hoppet tas bare når også Zero er 1.", "Ingen betinget hopp."],
          ["PCSrc", "PC + imm velges. Det skjer når Branch og Zero er 1.", "PC + 4 velges."],
          ["ALUOp", "Sendes til ALU control. 00 gir add (lw og sw), og 01 gir subtraksjon (beq).", "R-type: funct-feltene velger operasjonen."],
        ]}
      />

      <h3>Hvorfor vi går videre</h3>
      <p>Enkeltsyklusprosessoren er enkel, men ytelsen er dårlig. Klokkeperioden må romme den lengste instruksjonen, og alle instruksjoner venter på den. Neste forelesninger bygger flersykel- og samlebåndsprosessorer for å få kortere klokkeperiode.</p>

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>Neste PC: PC + 4, eller hoppadressen når PCSrc = 1.</>,
          <>Enkeltsyklus: klokkeperioden = tiden for den lengste instruksjonen. Alle andre instruksjoner venter.</>,
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurKontrollord />
        <FigurMultipleksere />
        <FigurAluKontroll />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "K25 oppgave 2.1, 2.3 og 2.5", kunne: "Sette kontrollsignalene for en instruksjon, og si hva som blir 1, 0 eller X." },
          { kilde: "K25 oppgave 2.4", kunne: "Forklare veien gjennom datastien for lw." },
          { kilde: "D24 oppgave 2.1 og 2.3", kunne: "Kontrollsignalene for add og sw, og hvordan beq velger neste PC." },
          { kilde: "D24 oppgave 2.2", kunne: "Rollene til registerfila, ALU og dataminne for sw." },
          { kilde: "D24 oppgave 2.4", kunne: "Hvordan ALUen kan utvides for multiplikasjon, og hva som må endres i arkitekturen." },
          { kilde: "D25 oppgave 2.1 og 2.3", kunne: "Kontrollsignalene for slt og sb." },
          { kilde: "K26 oppgave 2.1–2.3", kunne: "Kontrollsignalene for sw, og hvordan et kontrollord kan brukes til å identifisere en instruksjon." },
        ]}
      />
    </div>
  );
}
