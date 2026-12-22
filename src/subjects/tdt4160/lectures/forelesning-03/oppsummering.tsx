import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringTabell } from "../shared/oppsummering";
import { FigurBeqHopp, FigurFormater, FigurKallSekvens } from "./lec3-visuelt";

// Oppsummering for forelesning 3: kodeformater, hopp, funksjonskall, minnekart og adressemoduser.
export function OppsummeringF3() {
  return (
    <div>
      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Formatene", "R, I, S, SB, U og UJ. Opcode står alltid i de sju lavest bitene. Feltene plasseres ulikt for hvert format."],
          ["Opcode, funct3, funct7", "Velger instruksjonen. Verdiene står i oppgaven, ikke på referansekortet."],
          ["Hopp", "beq og bne endrer PC når betingelsen er oppfylt. jal lagrer returadressen i rd, for eksempel ra."],
          ["Funksjonskall", "Argumentene legges i a0–a7. Kallet gjøres med jal, og retur med jalr. Resultatet står i a0."],
          ["Minnekart", "Tekst, statiske data, dynamiske data (heap) og stakk. Stakken vokser nedover."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>Hoppadresse = PC + offset, og offset = måladresse − PC. Offsetet står i SB- og UJ-formatet.</>,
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
          { kilde: "D22 oppgave 1 (12 poeng)", kunne: "Byterekkefølge i minnet (big-endian og little-endian), og antall ord i en 20-bit adressebuss." },
          { kilde: "D24 oppgave 1.1–1.3", kunne: "Hva feltene betyr, binære feltverdier for add og addi, og adressen i lw." },
          { kilde: "D25 oppgave 1", kunne: "Maskinkode for slt, andi og sw, 16 poeng." },
          { kilde: "K24 oppgave 1.1–1.3", kunne: "Hva add, lw og beq gjør, 5 poeng hver." },
          { kilde: "K25 oppgave 1.1–1.3", kunne: "Maskinkode for xor, lw og sw." },
          { kilde: "K26 oppgave 1.1", kunne: "Maskinkode for sub, 6 poeng." },
          { kilde: "K26 oppgave 1.2 og 1.3", kunne: "Dekode 0xFF6A0293 til felt og assembly, 7 og 8 poeng." },
        ]}
      />
    </div>
  );
}
