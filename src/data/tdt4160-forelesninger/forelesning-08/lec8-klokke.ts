import type { ReactNode } from "react";
import type { KlokkeRad, KlokkeVisning } from "../shared/klokkesyklus";
import type { Resultat, Spor } from "./lec8-logikk";

// Klokkesyklusoversikten uten farer: hver instruksjon i programrekkefølge starter én sykel etter den forrige.
export function idealRader(spor: Spor): KlokkeRad[] {
  return spor.dyn.map((d, i) => {
    const s = i + 1;
    return {
      navn: `I${i + 1}`,
      tekst: d.tekst,
      k: d.k,
      celler: [
        { c: s, s: "I" as const },
        { c: s + 1, s: "D" as const },
        { c: s + 2, s: "E" as const },
        { c: s + 3, s: "M" as const },
        { c: s + 4, s: "W" as const },
      ],
    };
  });
}

// Antall sykler uten farer: den siste instruksjonen er ferdig i WB fire sykler etter at den startet.
export function idealSykler(spor: Spor): number {
  return spor.dyn.length === 0 ? 0 : spor.dyn.length + 4;
}

export type Gruppe = {
  tittel: string;
  tekst: ReactNode;
  rader: KlokkeRad[];
  sykler: number;
  visning?: KlokkeVisning;
};

// En gruppe fra en simulering: samme rader og sykler som modellen gir.
export function gruppeFraSim(tittel: string, tekst: ReactNode, sim: Resultat, visning?: KlokkeVisning): Gruppe {
  return { tittel, tekst, rader: sim.rader, sykler: sim.sykler, visning };
}

