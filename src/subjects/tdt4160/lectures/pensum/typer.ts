// Typene for innholdet i pensumoppsummeringen. Innholdet står i emner-1.tsx og emner-2.tsx, og eksamensoppgavene i eksempler.tsx.
import type { ComponentType } from "react";
import type { Kunnskap } from "../shared/innhold";

// Ett underemne, for eksempel T2.2. Læringsmålene hentes fra maal.ts, og resten er skrevet her.
export type Emne = {
  kode: string; // «T2.2»
  navn: string; // «Heltall og logiske operasjoner»
  // Hva studenten må klare, på én eller to setninger.
  mal: string;
  // Figurer først. Hver figur får en kort forklaring under seg.
  figurer?: { tekst: string; Komp: ComponentType }[];
  begreper?: { ord: string; forklaring: string }[];
  // Formler vises i egen, uthevet boks.
  formler?: { formel: string; forklaring?: string }[];
  // Fremgangsmåter, ett steg per linje.
  regler?: string[];
  tabell?: { tekst: string; overskrift: string[]; rader: string[][] };
  // Hva studenten må kunne selv, hva som kan slås opp på referansekortet, og hva eksamensoppgaven gir.
  kunnskap: { tekst: string; type: Kunnskap }[];
  // Eksamensoppgaver som tester emnet (fra læringsutbyttedokumentet, kort form).
  eksamen?: string;
};

export type Hovedtema = {
  nr: number;
  navn: string;
  ingress: string;
  emner: Emne[];
};
