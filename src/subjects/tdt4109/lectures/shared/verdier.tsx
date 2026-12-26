import type { ReactNode } from "react";
import { minneFra, PythonFeil, regnUt, vis, type Feil, type TypeNavn, type Verdi } from "./python";

// Verdier i tekst, tabeller og utregninger. Fargene er de samme som i kodevinduet: tekst er grønn, tall og True/False er
// oransje. Typen står alltid med ord ved siden av, for int og float har samme farge.

export function VerdiTekst({ verdi, utenType }: { verdi: Verdi; utenType?: boolean }) {
  return (
    <span className="itgk-verdi">
      <code className={verdi.type === "str" ? "is-tekst" : verdi.type === "bool" ? "is-bool" : ["int", "float"].includes(verdi.type) ? "is-tall" : undefined}>{vis(verdi)}</code>
      {!utenType && verdi.type !== "type" && verdi.type !== "NoneType" && <small>{verdi.type}</small>}
    </span>
  );
}

export function FeilTekst({ feil }: { feil: Feil }) {
  return <span className="itgk-verdi"><code className="is-feil">{feil.navn}</code></span>;
}

/** Svaret på et uttrykk, regnet ut av tolken. */
export function Svar({ uttrykk, med, utenType }: { uttrykk: string; med?: string; utenType?: boolean }) {
  let svar: Verdi | undefined;
  let feil: Feil | undefined;
  try {
    ({ svar, feil } = regnUt(uttrykk, minneFra(med)));
  } catch (e) {
    if (!(e instanceof PythonFeil)) throw e;
    feil = e.feil;
  }
  return svar ? <VerdiTekst verdi={svar} utenType={utenType} /> : <FeilTekst feil={feil as Feil} />;
}

/** En liten figur som deler en kodelinje i biter, med en forklaring under hver bit. */
export function Deler({ deler }: { deler: { kode: string; navn: string; type?: TypeNavn }[] }) {
  return (
    <figure className="itgk-deler">
      {deler.map((del, i) => (
        <span key={i} className="itgk-del">
          <code className={del.type === "str" ? "is-tekst" : del.type === "bool" ? "is-bool" : del.type ? "is-tall" : undefined}>{del.kode}</code>
          <span>{del.navn}</span>
        </span>
      ))}
    </figure>
  );
}

/** Navn med pil til verdien, slik Python husker dem. */
export function Minnefigur({ navn }: { navn: [string, string][] }) {
  return (
    <figure className="itgk-minnefigur">
      {navn.map(([n, uttrykk]) => <MinneRad key={n} navn={n}><Svar uttrykk={uttrykk} /></MinneRad>)}
    </figure>
  );
}

export function MinneRad({ navn, children }: { navn: string; children: ReactNode }) {
  return <span className="itgk-minnerad"><code>{navn}</code><span className="itgk-pil" role="img" aria-label="viser til" />{children}</span>;
}

/** En verdi som sendes gjennom flere funksjoner etter hverandre. */
export function Kjede({ start, funksjoner }: { start: string; funksjoner: string[] }) {
  return (
    <figure className="itgk-kjede">
      <Svar uttrykk={start} />
      {funksjoner.map((f, i) => (
        <span key={i} className="itgk-kjede-ledd">
          <span className="itgk-pil has-navn"><code>{f}()</code></span>
          <Svar uttrykk={funksjoner.slice(0, i + 1).reduce((u, g) => `${g}(${u})`, start)} />
        </span>
      ))}
    </figure>
  );
}
