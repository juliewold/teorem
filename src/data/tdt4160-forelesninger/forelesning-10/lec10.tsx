import { ForelesningOversikt, OvDuo } from "../shared/oversikt";
import { KunnskapsTag } from "../shared/innhold";
import { LAERINGSMAL_FOR_FORELESNING } from "../laeringsmal";
import { FL_BASE } from "../routes";
import { FigurTeknologi } from "./lec10-minne";
import { FigurAdresse, FigurAmatBidrag, FigurAssosiativ, FigurBegreper, FigurIntegrasjon, FigurMatrise } from "./lec10-visuelt";
import { EKS_8BYTE, amat, matrisesnutt } from "./lec10-logikk";

// Forelesning 10: minneteknologier og hurtigbuffer (T6.1 og T6.2). T6.3 (TLB og virtuelt minne) hører til forelesning 11.

// ---- Tema 10.1: Minneteknologier. Egen fil, bygget fra grunnen av. ----
export { Tema101 } from "./lec10-minnetema";

// ---- Temaene 10.2–10.7: egen fil, samme oppbygging som 10.1 ----
export { Tema102, Tema103, Tema104, Tema105, Tema106, Tema107 } from "./lec10-temaer";

// ---- Oversikt ----

// Eksempel for gjennomsnittlig aksesstid: L1 og L2 før hovedminnet. Tallene er illustrasjon, ikke svar på en eksamensoppgave.
const NIVAER_OVERSIKT = [
  { navn: "L1", latens: 1, bomrate: 0.05 },
  { navn: "L2", latens: 10, bomrate: 0.2 },
];
const AMAT_OVERSIKT = amat(NIVAER_OVERSIKT, 100);

// Oversikten for forelesningen: en kort innledning, en kort introduksjon til hvert tema og sammenleggbare seksjoner.
export function OversiktF10() {
  return (
    <ForelesningOversikt
      base={`${FL_BASE}/f10`}
      intro={<p>Hurtigbufferen er et lite, raskt minne mellom prosessoren og hovedminnet. Forelesningen viser hvordan den fungerer, og hva den betyr for ytelsen.</p>}
      seksjoner={[
        {
          id: 1,
          label: "6.2",
          title: "Minneteknologier",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>SRAM er statisk og raskt, men dyrt. DRAM er dynamisk og tettere, og billigere per bit.</p>
                  <p>Volatilt minne mister innholdet uten strøm. Flash og disk beholder det.</p>
                </>
              }
              figur={<FigurTeknologi />}
            />
          ),
        },
        {
          id: 2,
          label: "6.1",
          title: "Adresser og linjer",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En blokk er enheten som flyttes mellom minnenivåene. En linje i cachen holder én blokk, pluss tag og bit som viser gyldig og endret.</p>
                </>
              }
              figur={<FigurBegreper />}
            />
          ),
        },
        {
          id: 3,
          label: "6.1",
          title: "Direktetilordnet hurtigbuffer",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>I en direktetilordnet cache har hver blokk én fast linje, som indeksen peker på.</p>
                  <p>Adressen deles i tag, indeks og offset. Taggen sjekkes for å avgjøre om det er treff.</p>
                </>
              }
              figur={<FigurAdresse f={EKS_8BYTE} />}
            />
          ),
        },
        {
          id: 4,
          label: "6.1",
          title: "Assosiativitet, LRU og bommer",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>En assosiativ cache lar en blokk ligge i flere linjer innenfor samme sett.</p>
                  <p>Ved bom velges en linje å kaste. LRU kaster den som er brukt lengst siden.</p>
                </>
              }
              figur={<FigurAssosiativ />}
            />
          ),
        },
        {
          id: 5,
          label: "6.1",
          title: "Skriving og samlebåndet",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Ved skriving kan cachen oppdatere minnet med en gang (write-through), eller først når blokken kastes (write-back).</p>
                  <p>I samlebåndet har instruksjons- og datacachen hvert sitt sted, i IF og MEM.</p>
                </>
              }
              figur={<FigurIntegrasjon />}
            />
          ),
        },
        {
          id: 6,
          label: "6.1",
          title: "Aksesstid, CPI og flere nivåer",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Gjennomsnittlig aksesstid, AMAT, summerer hva hvert nivå bidrar med. Et nivå får bare de forespørslene som bommet på nivået over.</p>
                  <p>En lav bomrate på første nivå gir mest.</p>
                </>
              }
              figur={<FigurAmatBidrag trinn={AMAT_OVERSIKT.trinn} total={AMAT_OVERSIKT.total} />}
            />
          ),
        },
        {
          id: 7,
          label: "6.1",
          title: "Lokalitet og blokkering",
          children: (
            <OvDuo
              tekst={
                <>
                  <p>Lokalitet betyr at data brukes igjen, både snart og nær andre data.</p>
                  <p>Blokkering endrer rekkefølgen av tilgangene, slik at blokkene i cachen brukes flere ganger før de kastes.</p>
                </>
              }
              figur={<FigurMatrise seq={matrisesnutt(1)} />}
            />
          ),
        },
      ]}
      laeringsmal={LAERINGSMAL_FOR_FORELESNING.f10}
      supplerende={[
        {
          tittel: "Pensum",
          children: <p>Patterson og Hennessy, kapittel 5.1, 5.3 og 5.4 for T6.1, og kapittel 5.2 og vedlegg A.9 for T6.2.</p>,
        },
        {
          tittel: "Eksamensoppgaver",
          children: (
            <ul>
              <li><strong>T6.1</strong> (delt med forelesning 9 og 11): K26 oppgave 6, K25 oppgave 4, D24 oppgave 5, K24 oppgave 4, D23 oppgave 6 og D22 oppgave 8. D26 oppgave 7 er ikke avholdt ennå.</li>
              <li><strong>T6.2:</strong> ingen spesielt relevante eksamensoppgaver.</li>
            </ul>
          ),
        },
        {
          tittel: "Øvinger",
          children: (
            <ul>
              <li><strong>Teoriøving 6</strong> for T6.1 er felles med forelesning 9 og 11.</li>
              <li><strong>T6.2:</strong> ingen tilgjengelige oppgaver i læringsutbyttedokumentet.</li>
            </ul>
          ),
        },
        {
          tittel: "Forenklinger i modellen",
          children: (
            <ul>
              <li>Adressene er byte-adresserbare, og blokkene er på 2 til 128 byte.</li>
              <li>Alle simuleringer starter med en tom cache.</li>
              <li>Tallene i aksesstid er typiske verdier, ikke målinger fra en bestemt prosessor.</li>
              <li>Overhead er tag, gyldig-bit og dirty-bit per linje. LRU-bits regnes med bare der oppgaven krever dem.</li>
            </ul>
          ),
        },
        {
          tittel: "Kunnskapstyper",
          children: (
            <ul className="t4160-kunnskap-liste">
              <li><KunnskapsTag type="maa" /> Du må skrive det ut av hodet på eksamen.</li>
              <li><KunnskapsTag type="slaa" /> Det står på referansekortet eller i oppgaven. Du må vite hvor.</li>
              <li><KunnskapsTag type="grunn" /> Du trenger det for å forstå oppgaven, men det testes sjelden direkte.</li>
            </ul>
          ),
        },
      ]}
    />
  );
}
