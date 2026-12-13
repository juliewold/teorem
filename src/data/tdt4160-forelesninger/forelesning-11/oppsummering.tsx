import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringTabell } from "../shared/oppsummering";
import { FigurOversettKompakt } from "./lec11-visuelt";

// Oppsummering for forelesning 11: virtuelt minne, sidetabell, TLB, sidefeil og beskyttelse.
export function OppsummeringF11() {
  return (
    <div>
      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Virtuell og fysisk adresse", "Programmet ser virtuelle adresser. Minnet bruker fysiske adresser. Oversettelsen gjøres for hver tilgang."],
          ["Side", "Minnet deles i sider, typisk 4 KB. Den virtuelle adressen er VPN + offset."],
          ["Sidetabell", "Én rad per virtuell side. Raden gir fysisk sidenummer (PPN) og en gyldig-bit."],
          ["TLB", "Liten, rask cache for oversettelser. Fullt assosiativ i modellen, og gir treff og bom."],
          ["Sidefeil", "Siden finnes ikke i det fysiske minnet. Operativsystemet henter den fra disk."],
          ["Sideerstatning", "Når minnet er fullt, velger operativsystemet en side å kaste ut. Endrede sider skrives tilbake til disk."],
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

      <h3>Figur</h3>
      <OppsummeringFigurer>
        <FigurOversettKompakt />
      </OppsummeringFigurer>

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
          { kilde: "21D oppgave 4", kunne: "Oversette tre virtuelle adresser til fysiske, med sidetabellen." },
          { kilde: "23K oppgave 5", kunne: "Fylle inn sidetabellen fra en liste over fysiske sideadresser." },
          { kilde: "23K oppgave 6", kunne: "Størrelsen på sidetabellen, og hvorfor en flat tabell blir for stor med 64 bit adresser." },
          { kilde: "D24 oppgave 5.5", kunne: "Hva virtuelt minne er, en fordel med det, og hvordan oversettelsen gjøres raskt." },
          { kilde: "D25 oppgave 7.5", kunne: "Hva TLB-en gjør, og hvorfor den trengs." },
        ]}
      />
    </div>
  );
}
