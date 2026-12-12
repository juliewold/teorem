import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringMal, OppsummeringTabell } from "../shared/oppsummering";
import { FigurAluKontroll, FigurKontrollord, FigurMultipleksere } from "./lec4-visuelt";

// Oppsummering for forelesning 4: enkeltsyklusprosessoren, datastien og kontrollsignalene.
export function OppsummeringF4() {
  return (
    <div>
      <OppsummeringMal lec="f4" />

      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Enkeltsyklus", "Hver instruksjon fullføres på én klokkesyklus. Klokkeperioden må romme den lengste instruksjonen."],
          ["Datasti", "Komponentene og ledningene som flytter data: PC, instruksjonsminne, registerfil, ALU, dataminne og multipleksere."],
          ["Immediate generator", "Henter ut og utvider konstanten fra instruksjonen (fortegnsutvidelse)."],
          ["Kontrollenhet", "Leser opcode og lager kontrollsignalene. De styrer multiplekserne og enhetene i datastien."],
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
          ["ALUOp", "Sendes til ALU control. 00 gir add (lw og sw), og 01 gir subtraksjon (beq).", "R-type: funct-feltene velger operasjonen."],
        ]}
      />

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
          { kilde: "D24 oppgave 2.1 og 2.3", kunne: "Datastien og kontrollsignalene for instruksjonene i oppgaven." },
          { kilde: "D24 oppgave 2.4", kunne: "Hva hvert steg i datastien gjør, og hvilke verdier det gir." },
          { kilde: "D25 oppgave 2.1 og 2.3", kunne: "Kontrollsignaler og ALU control for instruksjonene i oppgaven." },
          { kilde: "K26 oppgave 2.1–2.3", kunne: "Datastien og kontrollsignaler for instruksjonene i oppgaven." },
        ]}
      />
    </div>
  );
}
