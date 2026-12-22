import type { LectureAppDefinition } from "../../components/lecture/LectureTopicPage/lectureApp";
import { subjectModule } from "../../subjects/modules.ts";
import type { PensumGroup } from "./pensum";

// The lecture module of a subject is declared in its subject module (src/subjects/<id>/subject.ts). Both parts are
// loaded on demand, so a subject's lectures are only downloaded when they are used:
// - lectures.app: the lecture pages. Only loaded on a lecture page.
// - lectures.pensum: the lecture list on the subject page. Small, without the lecture pages.
// settings.lectureModule says which subjects have one; a test keeps the two in step.

/** The lecture pages of a subject, or undefined when it has no lecture module. */
export async function loadLectureApp(subjectId: string): Promise<LectureAppDefinition | undefined> {
  const load = subjectModule(subjectId)?.lectures?.app;
  return load ? load() : undefined;
}

/** The lecture list of a subject for the subject page, or undefined when it has no lecture module. */
export async function loadLecturePensum(subjectId: string): Promise<PensumGroup[] | undefined> {
  const load = subjectModule(subjectId)?.lectures?.pensum;
  return load ? load() : undefined;
}
