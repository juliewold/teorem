import type { CSSProperties } from "react";
import { brikkeStil } from "../shared/farger";
import { STEG_ROLLE } from "../forelesning-07/lec7-oppsett";
import type { Celle } from "./lec8-logikk";

// Stiler og tekster for samlebåndsceller. Filen eksporterer bare funksjoner og konstanter, så komponentfilene kan
// bruke dem uten å blande eksporter.

// Egen farge for feil vei og tømte plasser (flush). Den er ikke brukt av noen rolle, så den kan ikke forveksles med MEM.
export const FEIL_FARGE = "#b91c1c";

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

