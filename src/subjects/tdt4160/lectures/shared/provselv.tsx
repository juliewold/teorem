import { useState, type ReactNode } from "react";

// «Prøv selv» etter standarden: en kort oppgave, og svaret ligger bak en knapp. Svaret vises ikke før leseren ber om det.
export function ProvSelv({ sporsmal, svar }: { sporsmal: ReactNode; svar: ReactNode }) {
  const [vis, setVis] = useState(false);
  return (
    <section className="t4160-f9-prov" aria-label="Prøv selv">
      <h4 className="t4160-f9-prov-tittel">Prøv selv</h4>
      <div className="t4160-f9-prov-oppgave">{sporsmal}</div>
      <button type="button" className="t4160-knapp" aria-expanded={vis} onClick={() => setVis(!vis)}>
        {vis ? "Skjul svar" : "Vis svar"}
      </button>
      {vis && <div className="t4160-f9-prov-svar">{svar}</div>}
    </section>
  );
}
