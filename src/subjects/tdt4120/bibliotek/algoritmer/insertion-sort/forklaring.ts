import type { NextLine } from "../../../../../components/lesson/PseudocodeWindow/codeLines";
import type { InsertionSortStep } from "./kjoring";

/**
 * The explanation of a step. {{role:value}} is drawn as a box with the same colour and shape as in the figure:
 * i and j are positions, key is the value being inserted, active is the value compared with key, A is any other value.
 */
export function explainStep(step: InsertionSortStep): { heading: string; text: string } {
  const { cells, i, j } = step;
  const key = `{{key:${step.key}}}`;
  const at = (position: number | null) => cells[(position ?? 0) - 1];
  const active = `{{active:${at(step.active)}}}`;

  switch (step.action) {
    case "start": return {
      heading: "Første element er alltid sortert",
      text: `{{A:${at(1)}}} står alene, så den sorterte delen er bare plass 1. Den grønne rammen viser den sorterte delen.`,
    };
    case "next-i": return {
      heading: `Ytre løkke: [[blue:i]] = {{i:${i}}}`,
      text: `Plass {{i:${i}}} har verdien {{A:${at(i)}}}. Den skal settes inn i den sorterte delen til venstre.`,
    };
    case "lift-key": return {
      heading: `[[purple:key]] = A[[[blue:i]]] = A[{{i:${i}}}] = ${key}`,
      text: `${key} kopieres ut av plass {{i:${i}}}. ` + (i === 2
        ? "Pseudokoden endrer ikke A[i] før noe skrives over den, så den tomme ruten er bare en tegning av ledig plass."
        : "Den tomme ruten viser ledig plass."),
    };
    case "set-j": return {
      heading: `[[orange:j]] = [[blue:i]] − 1 = {{i:${i}}} − 1 = {{j:${j}}}`,
      text: `[[orange:j]] starter på plassen rett til venstre for [[blue:i]], altså plass {{j:${j}}}.`,
    };
    case "test":
      if (j === 0) return {
        heading: "[[orange:j]] > 0? Nei, [[orange:j]] er {{j:0}}",
        text: `Det finnes ingen plass til venstre. ${key} settes inn først i tabellen.`,
      };
      return {
        heading: `[[orange:j]] > 0 og A[{{j:${j}}}] = ${active} > ${key}?`,
        text: step.isTrue
          ? `${active} er større enn ${key}, så ${active} må flyttes ett hakk til høyre.`
          : `${active} er ikke større enn ${key}. Riktig plass for ${key} er funnet.`,
      };
    case "shift": return {
      heading: `A[{{j:${j}}} + 1] = A[{{j:${j}}}] = ${active}`,
      text: `Flytt ${active} fra plass {{j:${j}}} til plass ${step.active}. Plass {{j:${j}}} er nå tom.`,
    };
    case "decrease-j": return {
      heading: `[[orange:j]] = [[orange:j]] − 1 = {{j:${j}}}`,
      text: j ? `[[orange:j]] går ett hakk til venstre, til plass ${j}.` : "[[orange:j]] er nå {{j:0}}. Det finnes ingen plass til venstre.",
    };
    case "insert-key": return {
      heading: `A[{{j:${j}}} + 1] = [[purple:key]] = {{key:${at(step.inserted)}}}`,
      text: `{{key:${at(step.inserted)}}} settes inn på plass ${step.inserted}, der den tomme ruten er. Plass 1 til ${i} er nå sortert.`,
    };
    case "done": return {
      heading: "Hele tabellen er sortert",
      text: `Alle ${cells.length} elementene står i sortert rekkefølge. Hver innsetting beholder at den sorterte delen er sortert. Det er løkkeinvarianten.`,
    };
  }
}

/** The line the while test jumps to. */
export function nextLine({ isTrue, j }: InsertionSortStep): NextLine[] {
  if (isTrue === null) return [];
  if (isTrue) return [{ n: "5", c: "ja", tag: "sant → flytt" }];
  return [{ n: "7", c: "nei", tag: j === 0 ? "stopp → sett key inn" : "usant → sett key inn" }];
}
