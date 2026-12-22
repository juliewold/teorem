import type { FlashcardStudyInfo } from "../study/flashcardTopics";
import { subjectModule } from "../../subjects/modules.ts";
import type { SubjectSettings } from "../../subjects/types.ts";

// The settings of each course are in its subject module, src/subjects/<id>/subject.ts, and are registered in
// src/subjects/registry.ts. This file reads them. See SubjectSettings for what each setting means.

/** Lazy loaders for the course settings that need course data. Loaded on demand, so this file does not import it. */
export async function loadInactiveFlashcardIds(subjectId: string): Promise<ReadonlySet<string> | undefined> {
  const load = subjectConfig(subjectId).inactiveFlashcards;
  return load ? load() : undefined;
}

/** The study plan of a course's flashcards, or undefined when the course has none. */
export async function loadFlashcardStudy(subjectId: string): Promise<ReadonlyMap<string, FlashcardStudyInfo> | undefined> {
  const load = subjectConfig(subjectId).flashcardStudy;
  return load ? load() : undefined;
}

/** The PostgREST list used in `.not("id", "in", ...)` for the given ids. */
export const notInList = (ids: ReadonlySet<string>): string => `(${[...ids].join(",")})`;

/** The settings for a course. Unknown ids, including inherited object names such as "constructor", get none. */
export function subjectConfig(subjectId: string | undefined): SubjectSettings {
  return subjectModule(subjectId)?.settings ?? {};
}
