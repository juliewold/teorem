import { OppsummeringBegreper, OppsummeringEksamen, OppsummeringFigurer, OppsummeringFormler, OppsummeringMal, OppsummeringTabell } from "../shared/oppsummering";
import { FigurAssosiativ, FigurBegreper, FigurIntegrasjon } from "./lec10-visuelt";
import { FigurTeknologi } from "./lec10-minne";

// Oppsummering for forelesning 10: minneteknologi, hurtigbuffer, adresseinndeling, bom og aksesstid.
export function OppsummeringF10() {
  return (
    <div>
      <OppsummeringMal lec="f10" />

      <h3>Sentrale begreper</h3>
      <OppsummeringBegreper
        rader={[
          ["Blokk og linje", "Blokk er bytene som flyttes som én enhet. Linje er plassen i cachen som holder én blokk, med tag, gyldig-bit og dirty-bit."],
          ["Sett", "En gruppe linjer som indeksen velger mellom."],
          ["Tag, indeks og offset", "Offset velger byten inni blokka. Indeks velger settet. Tag er resten, og skiller blokker som deler sett."],
          ["Treff og bom", "Treff: blokka er i cachen og taggen stemmer. Bom: blokka må hentes fra et lavere nivå."],
          ["Bomtyper", "Kompulsorisk: første gang blokka hentes. Kapasitet: cachen er for liten. Konflikt: flere blokker deler sett."],
          ["Skriving", "Write-through skriver også til minnet. Write-back skriver bare når linja fjernes, og dirty-bit viser hvilke linjer som må skrives."],
        ]}
      />

      <h3>Formler og huskeregler</h3>
      <OppsummeringFormler
        linjer={[
          <>Offset-bit = log₂(blokkstørrelse). 64 byte gir 6 bit.</>,
          <>Antall sett = antall linjer / assosiativitet. Indeks-bit = log₂(antall sett).</>,
          <>Tag-bit = adressebredde − indeks-bit − offset-bit.</>,
          <>AMAT = treffetid + bomrate · bomstraff. Flere nivåer gir en sum for hvert nivå.</>,
        ]}
      />

      <h3>SRAM og DRAM</h3>
      <OppsummeringTabell
        kolonner={["Egenskap", "SRAM", "DRAM"]}
        rader={[
          ["Lagring", "Bistabile kretser. Verdien holdes så lenge det er strøm.", "Ladning i en kondensator. Den lekker, og må oppfriskes."],
          ["Hastighet og pris", "Rask, og dyr per bit.", "Tettere og billigere, men tregere."],
          ["Brukes til", "Hurtigbuffer", "Hovedminne"],
        ]}
      />

      <h3>Figurer</h3>
      <OppsummeringFigurer>
        <FigurTeknologi />
        <FigurBegreper />
        <FigurAssosiativ />
        <FigurIntegrasjon />
      </OppsummeringFigurer>

      <h3>Må kunne løse på eksamen</h3>
      <OppsummeringEksamen
        oppgaver={[
          { kilde: "K25 oppgave 4.2–4.4", kunne: "Adresseformat, taglagring og treff eller bom." },
          { kilde: "D25 oppgave 7.1–7.4", kunne: "Adresseformat og aksesstid." },
          { kilde: "D24 oppgave 5.2–5.4", kunne: "Adresseinndeling, aksesstid og speed-up med to nivåer." },
          { kilde: "K26 oppgave 6", kunne: "Aksesstid med flere nivåer, og CPI." },
          { kilde: "23D oppgave 6", kunne: "Cache med 4-veis settassosiativ og 2 sett." },
          { kilde: "K24 oppgave 4.3", kunne: "Replacement policy: hvilken linje som kastes." },
        ]}
      />
    </div>
  );
}
