// Forelesning 10: minneteknologier og hurtigbuffer (T6.1 og T6.2). T6.3 (TLB og virtuelt minne) hører til forelesning 11.

const TRINN = [
  "Se hva som skjer på hver minneaksess: treff og bom",
  "Del adressen i tag, indeks og offset, og finn linja i cachen",
  "Følg adresser gjennom direktetilordnet og assosiativ cache",
  "Se hvordan LRU og skriveprinsipper endrer utfallet",
  "Regn ut gjennomsnittlig aksesstid og CPI",
  "Se hvorfor lokalitet gjør koden raskere",
];

// ---- Tema 10.1: Minneteknologier. Egen fil, bygget fra grunnen av. ----
export { Tema101 } from "./lec10-minnetema";

// ---- Temaene 10.2–10.7: egen fil, samme oppbygging som 10.1 ----
export { Tema102, Tema103, Tema104, Tema105, Tema106, Tema107 } from "./lec10-temaer";

// ---- Oversikt ----

export function OversiktF10() {
  return (
    <div className="t4160-tema t4160-visuell">
      <p className="t4160-ingress">
        Hurtigbufferen er et lite, raskt minne mellom prosessoren og hovedminnet. Denne forelesningen viser hvordan den fungerer, og hva den betyr for ytelsen.
      </p>

      <h3>Slik går vi gjennom stoffet</h3>
      <ol className="t4160-kjede-vertikal">
        {TRINN.map((t, n) => <li key={n}><span className="t4160-steg-nr">{n + 1}</span>{t}</li>)}
      </ol>

      <h3>Læringsmål og eksamen</h3>
      <ul className="t4160-f10-liste">
        <li><strong>T6.2</strong> Minneteknologier: tema 10.1. Eksamen: 21D oppgave 2 og 3.</li>
        <li><strong>T6.1</strong> Adresser, treff og bom: tema 10.2 og 10.3. Eksamen: 22D oppgave 8, K25 oppgave 4.2–4.4, K26 oppgave 6.3–6.4, og D24 oppgave 5.2.</li>
        <li><strong>T6.1</strong> Settassosiativ, LRU og bommer: tema 10.4. Eksamen: 23D oppgave 6, og K24 oppgave 4.3.</li>
        <li><strong>T6.1</strong> Write-through, write-back og write-allocate: tema 10.5. Eksamen: 22K oppgave 4.</li>
        <li><strong>T6.1</strong> AMAT, CPI og utførelsestid: tema 10.6. Eksamen: K26 oppgave 6, D25 oppgave 7, D24 oppgave 5.3–5.4, K24 oppgave 4.1–4.2, og 21D oppgave 6.</li>
        <li><strong>T6.1</strong> Lokalitet og blokkering: tema 10.7. Eksamen: K25 oppgave 4.1, og 22K oppgave 4.</li>
        <li><strong>T6.3</strong> TLB og virtuelt minne hører til forelesning 11.</li>
      </ul>

      <details className="t4160-utvid">
        <summary>Forenklinger i modellen</summary>
        <div className="t4160-utvid-innhold">
          <ul className="t4160-f10-liste">
            <li>Adressene er byte-adresserbare, og blokkene er på 2 til 128 byte.</li>
            <li>Alle simuleringer starter med en tom cache.</li>
            <li>Tallene i aksesstid er typiske verdier, ikke målinger fra en bestemt prosessor.</li>
            <li>Overhead er tag, gyldig-bit og dirty-bit per linje. LRU-bits regnes med bare der oppgaven krever dem.</li>
          </ul>
        </div>
      </details>

      <p className="t4160-merk">
        Læreboken: kapittel 5.1 til 5.4, med figurene 5.10 og 5.18, og tabell 5.2 for teknologiene. For SRAM og DRAM: figurene A.9.3, A.9.5 og A.9.6 i appendiks A.9.
      </p>
    </div>
  );
}
