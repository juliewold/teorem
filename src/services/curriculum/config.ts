import { subjectModule } from "../../subjects/modules.ts";
import type { CurriculumConfig } from "./types";

// Subjects without a configuration use their Supabase topics as pensum units.
export const hasCurriculumConfig = (subjectId: string) => subjectModule(subjectId)?.curriculum !== undefined;

export const loadCurriculumConfig = async (subjectId: string): Promise<CurriculumConfig | undefined> =>
  subjectModule(subjectId)?.curriculum?.();
