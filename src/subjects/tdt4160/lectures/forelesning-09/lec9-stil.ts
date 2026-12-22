import type { CSSProperties } from "react";
import { ROLLE_FOR, brikkeStil, type Rolle } from "../shared/farger";
import { TILSTAND_TEKST, type Tilstand } from "./lec9-logikk";

// Stiler og tekster for tidslinjene i forelesning 9. Hver tilstand har en rollefarge fra den delte paletten.
// Stegfargene fra F7 og F8 (IF, ID, EX, MEM, WB) brukes der de passer: henting, dispatch, utførelse og fullføring.
// Venting og forkastede instruksjoner er nedtonet, slik at de skiller seg fra det som kjører.

export type Stil = Exclude<Tilstand, "">;

export const TILSTAND_ROLLE: Record<Stil, Rolle> = {
  I: ROLLE_FOR.instruksjon, // henting: fiolett, som IF i F7
  D: ROLLE_FOR.kilde,       // dispatch til ROB og issue buffer: grønn, som ID i F7
  V: ROLLE_FOR.kilde2,      // venter på en operand: rosa
  R: ROLLE_FOR.tilstand,    // klar, men venter på enhet eller bredde: amber
  E: ROLLE_FOR.valg,        // utføres i en enhet: oransje, som EX i F7
  F: ROLLE_FOR.verdi,       // ferdig, venter på fullføring i rekkefølge: blå
  C: ROLLE_FOR.mål,         // fullført og skrevet: turkis, som WB i F7
  U: ROLLE_FOR.minne,       // gir unntak: skifer
  X: ROLLE_FOR.minne,       // forkastet: skifer, stiplet
};

export function tilstandStil(s: Tilstand): CSSProperties {
  if (s === "") return {};
  if (s === "X") return { border: "1px dashed var(--muted)", color: "var(--muted)", background: "transparent", textDecoration: "line-through" };
  if (s === "V") return { ...brikkeStil(TILSTAND_ROLLE.V), border: "1px dashed var(--f3-rs2-c)" };
  return brikkeStil(TILSTAND_ROLLE[s]);
}

export function tilstandTekst(s: Tilstand): string {
  return s === "" ? "ikke i pipelinen" : TILSTAND_TEKST[s];
}

// Bokstaven i cellen. Samme bokstav brukes i tegnforklaringen og i tekstene, så leseren kan koble dem.
export const TILSTAND_BOKSTAV: Record<Stil, string> = {
  I: "I", D: "D", V: "V", R: "R", E: "E", F: "F", C: "C", U: "!", X: "×",
};

// Farge for hver avhengighetstype i avhengighetslisten. Lik farge som i de andre figurene der rollen passer.
export const AVH_FARGE: Record<"RAW" | "WAR" | "WAW", { rolle: Rolle; tekst: string }> = {
  RAW: { rolle: "rd", tekst: "lest etter skriving" },
  WAR: { rolle: "rs2", tekst: "skriving etter lesing" },
  WAW: { rolle: "funct3", tekst: "skriving etter skriving" },
};
