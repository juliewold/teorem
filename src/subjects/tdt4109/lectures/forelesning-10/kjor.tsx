import { KodeMedUtskrift } from "../shared/kode";
import { FILER, PROGRAM, SVAR, TJENER } from "./eksempler";

export type Navn = keyof typeof PROGRAM;

/** Et program fra eksempler.ts med utskrift. Filene og svarene fra tjeneren følger med. */
export function Kjor({ navn }: { navn: Navn }) {
  return <KodeMedUtskrift kode={PROGRAM[navn]} svar={SVAR[navn]} filer={FILER[navn]} />;
}

/** Innholdet i filen programmet leser. */
export function Fil({ navn }: { navn: Navn }) {
  return <pre className="itgk-fil">{Object.values(FILER[navn] ?? {})[0]}</pre>;
}

/** Teksten tjeneren svarer med, uten statuskoden foran. */
export function Svartekst({ adresse }: { adresse: string }) {
  return <pre className="itgk-fil is-brutt">{TJENER[adresse].slice(4)}</pre>;
}
