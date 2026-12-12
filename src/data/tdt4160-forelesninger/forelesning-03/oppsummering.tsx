import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringMal, OppsummeringTabell } from "../shared/oppsummering";
import { FigurBeqHopp, FigurFormater, FigurKallSekvens } from "./lec3-visuelt";

// Oppsummering for forelesning 3: kodeformater, hopp, funksjonskall, minnekart og adressemoduser.
export function OppsummeringF3() {
  return (
    <div>
      <OppsummeringMal lec="f3" />

      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Formatene", "R, I, S, B, U og J. Opcode står alltid i de sju lavest bitene. Feltene plasseres ulikt for hvert format."],
          ["Opcode, funct3, funct7", "Velger instruksjonen. Verdiene står i oppgaven, ikke på referansekortet."],
          ["Hopp", "beq og bne endrer PC når betingelsen er oppfylt. jal lagrer returadressen i ra."],
          ["Funksjonskall", "Argumentene legges i a0–a7. Kallet gjøres med jal, og retur med jalr. Resultatet står i a0."],
          ["Minnekart", "Tekst, statiske data, dynamiske data (heap) og stakk. Stakken vokser nedover."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>Hoppadresse = PC + offset. PC-relative hopp bruker offsetten i B- og J-formatet.</>,
          <>Stor konstant: lui legger de øvre 20 bitene, og addi legger til de nederste 12.</>,
        ]}
      />

      <h3>De fire adressemodusene</h3>
      <OppsummeringTabell
        kolonner={["Modus", "Eksempel", "Adressen eller verdien"]}
        rader={[
          ["Konstant", <code key="k">addi x5, x0, 7</code>, "Konstanten står i instruksjonen."],
          ["Register", <code key="r">add x3, x1, x2</code>, "Verdiene står i to registre."],
          ["Grunnadresse", <code key="g">lw x5, 8(x6)</code>, "x6 + 8."],
          ["PC-relativ", <code key="p">beq x1, x2, offset</code>, "PC + offset."],
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurFormater />
        <FigurBeqHopp />
        <FigurKallSekvens />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "D22 oppgave 1 (del 1 og del 2)", kunne: "Koding og dekoding av instruksjoner, 12 poeng." },
          { kilde: "D24 oppgave 1.2 og 1.3", kunne: "add og lw: felt, adresse og verdier." },
          { kilde: "D25 oppgave 1", kunne: "slt, andi og sw: 16 poeng." },
          { kilde: "K24 oppgave 1.1–1.3", kunne: "Koding og adresseberegning, 5 poeng hver." },
          { kilde: "K25 oppgave 1.1–1.3", kunne: "xor, lw og sw." },
          { kilde: "K26 oppgave 1.1", kunne: "Oversette assembly til maskinkode, 6 poeng." },
          { kilde: "K26 oppgave 1.2 og 1.3", kunne: "Maskinkode i heksadesimal, og hvilken instruksjon den er." },
        ]}
      />
    </div>
  );
}
