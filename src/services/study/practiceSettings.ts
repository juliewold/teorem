// Remembers the learner's last choices for grouped practice. Storage is a convenience only.
import type { DrillCategory, DrillMode } from "./flashcardDrill";
import type { PracticeLength, PracticeOrder } from "./flashcardPracticeOrder";

export type PracticeSettings = {
  category: DrillCategory;
  mode: DrillMode;
  length: PracticeLength;
  order: PracticeOrder;
};

const storageKey = "teorem-flashcard-practice-settings";

export const defaultPracticeSettings: PracticeSettings = {
  category: "mixed",
  mode: "typed",
  length: "all",
  order: "random",
};

const allowed: { [Name in keyof PracticeSettings]: readonly PracticeSettings[Name][] } = {
  category: ["mixed", "runtime", "theory"],
  mode: ["flip", "choice", "typed"],
  length: [10, 20, 30, "all"],
  order: ["random", "curriculum"],
};

export const loadPracticeSettings = (storage?: Pick<Storage, "getItem">): PracticeSettings => {
  try {
    const stored = JSON.parse((storage ?? localStorage).getItem(storageKey) ?? "null") as Record<string, unknown> | null;
    const pick = <Name extends keyof PracticeSettings>(name: Name) =>
      allowed[name].find((value) => value === stored?.[name]) ?? defaultPracticeSettings[name];
    return { category: pick("category"), mode: pick("mode"), length: pick("length"), order: pick("order") };
  } catch {
    return defaultPracticeSettings;
  }
};

export const savePracticeSettings = (settings: PracticeSettings, storage?: Pick<Storage, "setItem">) => {
  try {
    (storage ?? localStorage).setItem(storageKey, JSON.stringify(settings));
  } catch {
    // Practice works without storage.
  }
};
