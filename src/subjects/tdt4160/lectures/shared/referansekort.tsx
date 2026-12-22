import { useEffect, useState } from "react";
import { PdfVisning } from "./pdf-visning";
import { REFERANSEKORT_NAVN, referansekortKilde } from "./referansekort-konfig";

// Åpner referansekortet i en dialog, slik at du kan se kortet uten å forlate oppgaven.
// «sted» forteller hvilken del av kortet du skal se på i akkurat denne oppgaven.
// Knappen vises bare når det finnes en godkjent kilde (eller den lokale kopien i utviklingsserveren).
export function ReferansekortKnapp({ sted }: { sted?: string }) {
  const [aapen, setAapen] = useState(false);
  const kilde = referansekortKilde();

  useEffect(() => {
    if (!aapen) return;
    const lukk = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAapen(false);
    };
    window.addEventListener("keydown", lukk);
    return () => window.removeEventListener("keydown", lukk);
  }, [aapen]);

  if (!kilde) return null;

  return (
    <>
      <button type="button" className="t4160-ref-knapp t4160-ref-apne" onClick={() => setAapen(true)}>
        Åpne referansekortet
      </button>
      {aapen && (
        <div className="t4160-ref-bakgrunn" role="presentation" onClick={() => setAapen(false)}>
          <div className="t4160-ref-dialog" role="dialog" aria-modal="true" aria-label={REFERANSEKORT_NAVN} onClick={event => event.stopPropagation()}>
            <header className="t4160-ref-hode">
              <strong>{REFERANSEKORT_NAVN}</strong>
              <button type="button" className="t4160-ref-knapp" onClick={() => setAapen(false)}>Lukk</button>
            </header>
            {sted && <p className="t4160-ref-sted"><span>Se etter:</span> {sted}</p>}
            <PdfVisning kilde={kilde} tittel={REFERANSEKORT_NAVN} />
          </div>
        </div>
      )}
    </>
  );
}
