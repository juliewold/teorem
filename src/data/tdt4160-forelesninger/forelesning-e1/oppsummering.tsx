import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringMal, OppsummeringTabell } from "../shared/oppsummering";
import { FigurBuss, FigurDekoder, FigurHalvadderer, FigurMux, FigurSopKrets } from "./e1-figurer";

// Oppsummering for ekstraforelesning 1: binær addisjon, logiske porter, boolsk algebra, multiplekser, dekoder og busser.
export function OppsummeringE1() {
  return (
    <div>
      <OppsummeringMal lec="e1" />

      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Porter", "AND, OR, NOT, NAND og NOR. En sirkel på utgangen betyr inverter."],
          ["Kombinatorisk logikk", "Utgangen avhenger bare av inngangene akkurat nå. Ingen minne."],
          ["Halvadder", "Adderer to bit. Gir sum og bærtall."],
          ["Overflyt", "Ufortegnet: bærtallet ut av den mest signifikante biten er 1. Med to's komplement: fortegnet blir feil."],
          ["Multiplekser", "Velger én av to innganger med et velgesignal."],
          ["Dekoder", "n inngangsbit gir 2ⁿ utganger, og bare én av dem er 1."],
          ["Buss", "En gruppe ledninger som bærer ett tall. A[4-0] er bussen med bit 4 til bit 0, altså fem ledninger."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>A + B betyr A eller B. A · B betyr A og B. Ā betyr ikke A.</>,
          <>Halvadder: sum = A ⊕ B, bærtall = A · B.</>,
          <>Multiplekser: Ut = S̄ · I0 + S · I1.</>,
          <>Sum av produkter: én rad per 1 i sannhetstabellen. Sett radene sammen med +.</>,
        ]}
      />

      <h3>Sammenligning</h3>
      <OppsummeringTabell
        kolonner={["Krets", "Inn", "Ut", "Bruk"]}
        rader={[
          ["Multiplekser", "2 data og 1 velger", "1", "Velge mellom to kilder"],
          ["Dekoder", "n bit", "2ⁿ, bare én er 1", "Velge én rad, for eksempel i en registerfil eller et minnekart"],
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurHalvadderer a={1} b={1} />
        <FigurMux s={0} i0={1} i1={0} />
        <FigurDekoder inn={[1, 0]} />
        <FigurSopKrets />
        <FigurBuss />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "D22 oppgave 4 og 5", kunne: "Halvadderen: sum og bærtall (5 + 4 poeng)." },
          { kilde: "D22 oppgave 6.1", kunne: "2-bit ALU, med A + B." },
          { kilde: "D23 oppgave 1f", kunne: "Porttyper og sannhetstabeller." },
          { kilde: "D23 oppgave 3b", kunne: "2 × 2-bit krets (5 poeng)." },
          { kilde: "K22 oppgave 3", kunne: "Minnekart (10 poeng)." },
          { kilde: "K23 oppgave 2", kunne: "Buss og digitallogikk (5 + 5 poeng)." },
          { kilde: "K24 oppgave 2.1", kunne: "Verdier fra SRAM (8 poeng)." },
        ]}
      />
    </div>
  );
}
