import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFormler, OppsummeringMal, OppsummeringTabell } from "../shared/oppsummering";

// Oppsummering for forelesning 11: virtuelt minne, sidetabell, TLB, sidefeil og beskyttelse.
export function OppsummeringF11() {
  return (
    <div>
      <OppsummeringMal lec="f11" />

      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Virtuell og fysisk adresse", "Programmet ser virtuelle adresser. Minnet bruker fysiske adresser. Oversettelsen gjøres for hver tilgang."],
          ["Side", "Minnet deles i sider, typisk 4 KB. Den virtuelle adressen er VPN + offset."],
          ["Sidetabell", "Én rad per virtuell side. Raden gir fysisk sidenummer (PPN) og en gyldig-bit."],
          ["TLB", "Liten, rask cache for oversettelser. Fullt assosiativ i modellen, og gir treff og bom."],
          ["Sidefeil", "Siden finnes ikke i det fysiske minnet. Operativsystemet henter den fra disk."],
          ["Beskyttelse", "Hver prosess har sitt eget adresserom, og en prosess kan ikke lese en annens sider."],
          ["Virtuell maskin", "Et program som later som det er en hel maskin. Bygger på virtuelt minne."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>Fysisk adresse = PPN og offset, satt sammen. Offset er uendret, fordi den peker til samme byte i siden.</>,
          <>Effektiv aksesstid = TLB-tid + bomrate · tid for sidetabellen + sidefeilrate · tid for sidefeil + tid for dataaksessen.</>,
        ]}
      />

      <h3>Oppslaget</h3>
      <OppsummeringTabell
        kolonner={["Situasjon", "Hva skjer", "Kostnad"]}
        rader={[
          ["TLB-treff", "Fysisk adresse tas direkte fra TLB-en.", "Liten"],
          ["TLB-bom", "Oversettelsen hentes fra sidetabellen i minnet.", "Ett minneoppslag til"],
          ["Sidefeil", "Operativsystemet henter siden fra disk.", "Svært stor, ca. 1 000 000 sykler i simuleringen"],
        ]}
      />

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "21D oppgave 4", kunne: "Virtuelt minne og sidetabell." },
          { kilde: "23K oppgave 5 og 6", kunne: "Virtuelt minne: oversettelse, og effektiv aksesstid." },
          { kilde: "D24 oppgave 5.5", kunne: "Virtuelt minne og beskyttelse." },
          { kilde: "D25 oppgave 7.5", kunne: "TLB: treff, bom og hvilken linje som kastes." },
        ]}
      />
    </div>
  );
}
