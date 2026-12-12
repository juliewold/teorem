import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringMal, OppsummeringTabell } from "../shared/oppsummering";
import { FigurFsmStruktur, FigurKombinatorisk, FigurKritiskSti, FigurLasVsVippe } from "./e2-figurer";

// Oppsummering for ekstraforelesning 2: sekvensiell logikk, SR-lås, D-lås, D-vippe, registre, tilstandsmaskiner og klokke.
export function OppsummeringE2() {
  return (
    <div>
      <OppsummeringMal lec="e2" />

      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Kombinatorisk og sekvensiell", "Kombinatorisk: utgangen avhenger av inngangene nå. Sekvensiell: utgangen avhenger også av tidligere tilstand."],
          ["Klokkesignal", "Styrer når minnet oppdateres. Flanke er overgangen fra 0 til 1 (stigende) eller 1 til 0 (synkende)."],
          ["Kritisk sti", "Den lengste veien mellom to vipper. Den bestemmer minste klokkeperiode."],
          ["Setup- og hold-tid", "Signalet må være stabilt en kort stund før og etter flanken."],
          ["Register", "Gruppe av D-vipper med et felles skrivesignal. En mux foran hver vippe velger om den skal oppdateres."],
          ["Registerfil", "Mange registre med to leseporter og én skriveport. Dekoderen velger raden som skrives."],
          ["Tilstandsmaskin", "Tilstandsregister, neste-tilstand-logikk og utgangslogikk. Neste tilstand avgjøres av inngangene og den nåværende tilstanden."],
        ]}
      />

      <h3>SR-lås, D-lås og D-vippe</h3>
      <OppsummeringTabell
        kolonner={["Krets", "Styres av", "Når endrer Q seg?"]}
        rader={[
          ["SR-lås", "S og R, uten klokke", "Straks S eller R endrer seg. S = R = 1 er ugyldig."],
          ["D-lås", "Nivå på C, og D", "Så lenge C = 1 følger Q verdien på D."],
          ["D-vippe", "Klokkeflanke, og D", "Bare på flanken. Q får verdien D hadde i det øyeblikket."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>Minste klokkeperiode ≥ kritisk sti: summen av porttidene i den lengste veien mellom to vipper, pluss tiden vippen trenger.</>,
          <>I oppgaver: 0 ns for koblinger og 1 ns per port, slik i D22 oppgave 7.1.</>,
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurKombinatorisk />
        <FigurLasVsVippe />
        <FigurKritiskSti porter={3} tPort={1} />
        <FigurFsmStruktur />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "D22 oppgave 2.1 og 2.2", kunne: "To positivt flankestyrte vipper, og out etter tilstandene A–H." },
          { kilde: "D22 oppgave 3.1", kunne: "SR-lås med S = R = Q = 0, og Q̄ = 1." },
          { kilde: "D22 oppgave 7.1", kunne: "2-bit ALU: tid for kretsen med porttidene." },
          { kilde: "August 2021 oppgave 2", kunne: "Tilstandsmaskin med to vipper og tre inngangsbit." },
        ]}
      />
    </div>
  );
}
