import { tdt4100 } from "./tdt4100/subject.ts";
import { tdt4109 } from "./tdt4109/subject.ts";
import { tdt4120 } from "./tdt4120/subject.ts";
import { tdt4140 } from "./tdt4140/subject.ts";
import { tdt4160 } from "./tdt4160/subject.ts";
import { tma4240 } from "./tma4240/subject.ts";
import { tma4412 } from "./tma4412/subject.ts";
import type { SubjectModule } from "./types";

// The code of each course that has some, keyed by subject id (the ids in ./registry.ts). Only the settings and the
// lazy loaders are here; the course code itself is downloaded when a page uses it.
export const subjectModules: Readonly<Record<string, SubjectModule>> = { tdt4100, tdt4109, tdt4120, tdt4140, tdt4160, tma4240, tma4412 };

/** The subject module of a course, or undefined. Inherited names such as "constructor" get none. */
export function subjectModule(subjectId: string | undefined): SubjectModule | undefined {
  return subjectId !== undefined && Object.hasOwn(subjectModules, subjectId) ? subjectModules[subjectId] : undefined;
}
