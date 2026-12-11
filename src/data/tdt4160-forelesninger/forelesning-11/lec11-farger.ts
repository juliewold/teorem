import { ROLLE_FOR, type Rolle } from "../shared/farger";
import { BOM_BG, BOM_FARGE, TREFF_FARGE } from "../forelesning-10/lec10-farger";

// Faste roller for virtuelt minne. Der begrepene også finnes i forelesning 10, er fargene de samme: offset er blå, tag er
// fiolett, indeks er grønn, gyldig er oransje, dirty er skiferblå, og treff og bom er grønne og røde.
export const ADRESSE_ROLLE = {
  vpn: ROLLE_FOR.kilde2, // virtuelt sidenummer (VPN), rosa
  ppn: ROLLE_FOR.mål, // fysisk sidenummer, eller rammenummer (PPN), blågrønn
  offset: ROLLE_FOR.verdi, // offset, som ikke endres ved oversettelse, blå
  indeks: ROLLE_FOR.kilde, // indeks i hurtigbufferen, grønn (som i forelesning 10)
  tag: ROLLE_FOR.instruksjon, // tag i hurtigbufferen, fiolett (som i forelesning 10)
} as const satisfies Record<string, Rolle>;

export const MINNE_ROLLE = {
  gyldig: ROLLE_FOR.valg, // gyldig-bit i sidetabellen, oransje
  dirty: ROLLE_FOR.minne, // dirty-bit, skiferblå
  minne: ROLLE_FOR.minne, // hovedminne og fysiske rammer, skiferblå
} as const satisfies Record<string, Rolle>;

// Utfallene skilles med farge og tekst. TLB-bom er gul, cache-bom er rød, og sidefeil er fiolett, som disken.
export type UtfallStil = { id: "treff" | "tlbBom" | "cacheBom" | "sidefeil"; bg: string; tekst: string; c: string };

export const UTFALL_FARGE: Record<UtfallStil["id"], UtfallStil> = {
  treff: { id: "treff", bg: "#dcfce7", tekst: "#14532d", c: TREFF_FARGE },
  tlbBom: { id: "tlbBom", bg: "#fef3c7", tekst: "#78350f", c: "#b45309" },
  cacheBom: { id: "cacheBom", bg: BOM_BG, tekst: BOM_FARGE, c: BOM_FARGE },
  sidefeil: { id: "sidefeil", bg: "#ede9fe", tekst: "#4c1d95", c: "#6d28d9" },
};

// Disken er nøytral grå. Den skal ikke forveksles med sidefeil, selv om sidefeil henter fra disk.
export const DISK_FARGE = { bg: "#e7e5e4", tekst: "#292524", c: "#57534e" };
