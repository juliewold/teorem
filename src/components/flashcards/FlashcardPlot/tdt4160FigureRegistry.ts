// Registry for TDT4160-figurer. Every figure_key in the database points to an entry here.
// Kept apart from the drawings so the drawing file exports only components.
import { createElement, type ComponentType, type ReactElement } from "react";

import { Adresse, Enkeltsykel, Logikk, Riscv, Samleband } from "./tdt4160Figures";

type Variantfigur = (props: { variant?: string }) => ReactElement;


function med(Figur: Variantfigur, variant?: string): () => ReactElement {
  return function MedVariant() {
    return createElement(Figur, { variant });
  };
}

export const tdt4160Figures: Record<string, ComponentType> = {
  "t4160-enkeltsykel": med(Enkeltsykel),
  "t4160-enkeltsykel:quiz-alu": med(Enkeltsykel, "quiz-alu"),
  "t4160-enkeltsykel:quiz-regfil": med(Enkeltsykel, "quiz-regfil"),
  "t4160-enkeltsykel:quiz-dmem": med(Enkeltsykel, "quiz-dmem"),
  "t4160-enkeltsykel:quiz-imem": med(Enkeltsykel, "quiz-imem"),
  "t4160-enkeltsykel:quiz-mux_alu": med(Enkeltsykel, "quiz-mux_alu"),
  "t4160-enkeltsykel:quiz-signext": med(Enkeltsykel, "quiz-signext"),
  "t4160-enkeltsykel:quiz-pc": med(Enkeltsykel, "quiz-pc"),
  "t4160-enkeltsykel:sti-lw": med(Enkeltsykel, "sti-lw"),
  "t4160-enkeltsykel:sti-add": med(Enkeltsykel, "sti-add"),
  "t4160-samleband:stall": med(Samleband, "stall"),
  "t4160-samleband:forward": med(Samleband, "forward"),
  "t4160-samleband:flush": med(Samleband, "flush"),
  "t4160-logikk:halvadder": med(Logikk, "halvadder"),
  "t4160-logikk:halvadder-quiz": med(Logikk, "halvadder-quiz"),
  "t4160-logikk:fulladder": med(Logikk, "fulladder"),
  "t4160-logikk:mux": med(Logikk, "mux"),
  "t4160-logikk:mux-quiz": med(Logikk, "mux-quiz"),
  "t4160-adresse:cache": med(Adresse, "cache"),
  "t4160-adresse:cache-quiz": med(Adresse, "cache-quiz"),
  "t4160-adresse:virtuell": med(Adresse, "virtuell"),
  "t4160-riscv:alle": med(Riscv, "alle"),
  "t4160-riscv:quiz-S": med(Riscv, "quiz-S"),
  "t4160-riscv:quiz-B": med(Riscv, "quiz-B"),
};

/** Every figure key the admin can choose from, in the order the registry lists them. */
export const TDT4160_FIGURE_KEYS: readonly string[] = Object.keys(tdt4160Figures);
