import { ROLLE_FOR, type Rolle } from "../shared/farger";

// Faste roller for virtuelt minne i hele forelesningen. Samme del har samme farge i figurer, simuleringer og eksamenskort.
export const ADRESSE_ROLLE = {
  vpn: ROLLE_FOR.kilde, // virtuelt sidenummer (VPN), grønn
  ppn: ROLLE_FOR.mål, // fysisk sidenummer, eller rammenummer (PPN), blågrønn
  offset: ROLLE_FOR.verdi, // offset, som ikke endres ved oversettelse, blå
  indeks: "funct7", // indeks i hurtigbufferen, brun
  tag: "funct3", // tag i hurtigbufferen, oransje, som gyldig-bit (begge er kontrollfelt)
} as const satisfies Record<string, Rolle>;

// Faste roller for hendelser i sidetabellen, TLB-en og minnehierarkiet.
export const MINNE_ROLLE = {
  gyldig: ROLLE_FOR.valg, // gyldig-bit i sidetabellen, oransje
  tlbTreff: ROLLE_FOR.mål, // TLB-treff, blågrønn
  tlbBom: ROLLE_FOR.kilde2, // TLB-bom, rosa
  sidefeil: ROLLE_FOR.tilstand, // sidefeil, og oppdatering av tabell og TLB, amber
  disk: ROLLE_FOR.instruksjon, // disk og swap-område, fiolett
  cacheTreff: ROLLE_FOR.mål, // blokka er i hurtigbufferen, blågrønn som andre treff
  cacheBom: ROLLE_FOR.minne, // blokka hentes fra hovedminnet, skiferblå
  minne: ROLLE_FOR.minne, // hovedminne og fysiske adresser, skiferblå
} as const satisfies Record<string, Rolle>;
