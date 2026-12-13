import type { ReactNode } from "react";

// Innledning til en simulering: hva eksempelet går ut på, hvilke verdier som er gitt og hvor de kommer fra,
// og hva som skal finnes. Holdes kort. Generell teori står utenfor simuleringen.
export function SimIntro({ eksempel, gitt, finn }: { eksempel: ReactNode; gitt: ReactNode; finn: ReactNode }) {
  return (
    <dl className="t4160-sim-intro">
      <div><dt>Eksempel</dt><dd>{eksempel}</dd></div>
      <div><dt>Gitt</dt><dd>{gitt}</dd></div>
      <div><dt>Finn</dt><dd>{finn}</dd></div>
    </dl>
  );
}
