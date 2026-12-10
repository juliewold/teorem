import { useEffect, useState } from "react";
import { REFERANSEKORT_NAVN, REFERANSEKORT_URL } from "./referansekort-konfig";

// Åpner referansekortet i en dialog, slik at du kan se kortet uten å forlate oppgaven.
// «sted» forteller hvilken del av kortet du skal se på i akkurat denne oppgaven.
export function ReferansekortKnapp({ sted }: { sted?: string }) {
  const [aapen, setAapen] = useState(false);

  useEffect(() => {
    if (!aapen) return;
    const lukk = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAapen(false);
    };
    window.addEventListener("keydown", lukk);
    return () => window.removeEventListener("keydown", lukk);
  }, [aapen]);

  return (
    <>
      <button type="button" className="t4160-ref-knapp" onClick={() => setAapen(true)}>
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
            {REFERANSEKORT_URL ? (
              <>
                <iframe title={REFERANSEKORT_NAVN} src={REFERANSEKORT_URL} className="t4160-ref-ramme" />
                <p className="t4160-ref-merk">
                  Bruk zoom i leseren for å forstørre. <a href={REFERANSEKORT_URL} target="_blank" rel="noreferrer">Åpne hele dokumentet i ny fane</a>
                </p>
              </>
            ) : (
              <p className="t4160-ref-merk">Referansekortet er ikke tilgjengelig her ennå.</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
