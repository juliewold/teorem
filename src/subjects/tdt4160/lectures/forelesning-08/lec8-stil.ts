import type { CSSProperties } from "react";
import { brikkeStil } from "../shared/farger";
import { STEG_ROLLE } from "../forelesning-07/lec7-oppsett";
import { avhengigheter, type Celle, type Spor } from "./lec8-logikk";
import type { FargeKart } from "../shared/farger";

// Stiler og tekster for samlebåndsceller. Filen eksporterer bare funksjoner og konstanter, så komponentfilene kan
// bruke dem uten å blande eksporter.

// Egen farge for feil vei og tømte plasser (flush). Den er ikke brukt av noen rolle, så den kan ikke forveksles med MEM.
export const FEIL_FARGE = "var(--theme-danger-text, #b91c1c)";

export const TOMT_STIL: CSSProperties = { border: `1px dashed ${FEIL_FARGE}`, color: FEIL_FARGE, background: "transparent", textDecoration: "line-through" };

export function cellStil(s: Celle["s"]): CSSProperties {
  switch (s) {
    case "I": return brikkeStil(STEG_ROLLE.IF);
    case "D": return brikkeStil(STEG_ROLLE.ID);
    case "E": return brikkeStil(STEG_ROLLE.EX);
    case "M": return brikkeStil(STEG_ROLLE.MEM);
    case "W": return brikkeStil(STEG_ROLLE.WB);
    case "S": return { border: "1px dashed var(--muted)", color: "var(--muted)", background: "transparent" };
    case "F": return TOMT_STIL;
  }
}

export const CELLE_NAVN: Record<Celle["s"], string> = {
  I: "henting (IF)",
  D: "dekoding og registerlesing (ID)",
  S: "stans, boble i EX",
  E: "utførelse (EX)",
  M: "minne (MEM)",
  W: "skriving til register (WB)",
  F: "tømt (flush), ikke utført",
};


// Instruksjonene har egen farge, slik at I1, I2 og I3 kan skilles i klokkesyklusen, i samlebåndsfiguren og i teksten.
export const INSTRUKSJON_FARGE = ["var(--f8-i1)", "var(--f8-i2)", "var(--f8-i3)", "var(--f8-i4)", "var(--f8-i5)"];

// Avhengighetene får én farge per register, i den rekkefølgen registrene først skaper en avhengighet.
// Fargene er ikke de samme som rollefargene, så de kan ikke forveksles med en rolle i samme figur.
const AVHENGIGHET_FARGE = ["var(--f8-r1)", "var(--f8-r2)", "var(--f8-r3)", "var(--f8-r4)", "var(--f8-r5)"];

// Fargekartet for ett eksempel: registrene som skaper en avhengighet får hver sin farge.
export function fargekart(spor: Spor, navn?: Record<number, string>): FargeKart {
  const reg = new Map<number, string>();
  for (const a of avhengigheter(spor.dyn)) {
    if (!reg.has(a.reg)) reg.set(a.reg, AVHENGIGHET_FARGE[reg.size % AVHENGIGHET_FARGE.length]);
  }
  return { reg, instr: INSTRUKSJON_FARGE, navn };
}
