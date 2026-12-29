// Det kodeeditoren trenger fra et programmeringsspråk. Et nytt språk legges til i languages.ts.
import type { ComponentType } from "react";
import type { KodeFeil } from "./python/editorProtokoll";

export type RunPhase = "laster" | "kjorer" | "venter";

export type RunEvents = {
  phase(phase: RunPhase): void;
  output(text: string): void;
};

export type RunResult =
  | { status: "ferdig"; feil: KodeFeil | null }
  | { status: "stoppet" | "tidsgrense" | "utskriftsgrense" | "lastefeil" | "forlang" }
  | { status: "krasj"; melding: string };

export type CodeSession = {
  /** Kjører koden. `inputs` brukes av input() før brukeren blir spurt. */
  run(code: string, inputs: readonly string[], events: RunEvents): Promise<RunResult>;
  /** Svarer på et ventende input(). */
  answer(text: string): void;
  stop(): void;
  /** Stopper alt og frigjør tolken. */
  dispose(): void;
};

export type CodeLanguageDefinition = {
  label: string;
  fileName: string;
  starter: string;
  /** Koden med farger og linjenummer. */
  Highlight: ComponentType<{ code: string }>;
  createSession(): CodeSession;
  explain(error: KodeFeil): string;
  /** Sant når nettleseren kan stoppe koden og vente på et svar. Ellers må svarene skrives inn før kjøring. */
  canWaitForInput(): boolean;
};
