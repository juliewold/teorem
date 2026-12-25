import { countWord, type GreedyStep, type Variable } from "../../gradighet/steg";
import type { Activity } from "./eksempler";

/** The activities are numbered from 1. `finish` is f[k], and `overlap` is the time the activity m shares with the last one chosen. */
export type ActivityStep = GreedyStep & { chosen: readonly number[]; rejected: readonly number[]; m?: number; finish?: number; overlap?: readonly [from: number, to: number] };

/** The activities must be sorted by finish time, and there must be at least one. */
export function activitySelectorSteps(activities: readonly Activity[]) {
  const steps: ActivityStep[] = [], chosen: number[] = [], rejected: number[] = [];
  const s = (m: number) => activities[m - 1][0], f = (m: number) => activities[m - 1][1];
  const names = () => chosen.map(m => `a${m}`).join(", ");
  let k = 1, comparisons = 0;
  const add = (step: Omit<ActivityStep, "chosen" | "rejected" | "finish" | "counters">) => steps.push({
    ...step, chosen: [...chosen], rejected: [...rejected], finish: chosen.length ? f(k) : undefined, counters: [["Sammenligninger", comparisons]],
  });

  add({ vars: [], heading: `${countWord(activities.length)} aktiviteter, sortert etter sluttid`, text: "Sluttidene står i rekkefølge. Ingen er valgt ennå." });
  chosen.push(1);
  add({ line: "1", vars: [["A", names()]], heading: "[[A:A = {a1}]]: [[A:a1]] slutter tidligst", text: "[[A:a1]] tas med først. Den etterlater mest tid til de andre." });
  add({ line: "2", vars: [["k", 1], ["f[k]", f(1), "f"]], heading: `{{pk:1}}: siste valgte er [[k:a1]], som slutter kl. {{f:${f(1)}}}`, text: `Vi ser nå bare på aktiviteter som starter etter {{f:${f(1)}}}.` });
  for (let m = 2; m <= activities.length; m++) {
    const fits = s(m) >= f(k), vars: Variable[] = [["m", m], ["s[m]", s(m), "s"], ["f[k]", f(k), "f"]];
    const test = { line: ["3", "4"], m, vars, heading: `Aktivitet {{pm:${m}}} starter kl. {{s:${s(m)}}}`, answer: `{{s:${s(m)}}} ≥ {{f:${f(k)}}}: ${fits ? "[[ok:Ja]]" : "[[bad:Nei]]"}` };
    comparisons++;
    if (!fits) {
      rejected.push(m);
      add({ ...test, text: `[[m:a${m}]] overlapper [[A:det vi har valgt]], og hoppes over.`, next: [{ n: "3", c: "nei", tag: "usant: neste m" }], overlap: [s(m), f(k)] });
      continue;
    }
    add({ ...test, text: `[[m:a${m}]] starter etter at [[k:a${k}]] er ferdig, så den overlapper ikke.`, next: [{ n: "5", c: "ja", tag: "sant: ta med" }] });
    chosen.push(m);
    add({ line: "5", m, vars: [["A", names()]], heading: `Legg til [[m:a${m}]]: [[A:A = {${names()}}]]`, text: "Intervallet passer, så det er med i løsningen." });
    k = m;
    add({ line: "6", m, vars: [["k", m], ["f[k]", f(m), "f"]], heading: `Ny {{pk:${m}}}: [[k:a${m}]] slutter kl. {{f:${f(m)}}}`, text: `Vi ser nå på aktiviteter som starter etter {{f:${f(m)}}}.` });
  }
  add({ final: true, line: "7", vars: [["A", names(), "ok"]], heading: `[[A:A = {${names()}}]]: [[ok:${chosen.length} aktiviteter]]`, text: "Ingen av dem overlapper." });
  return steps;
}
