import type { LectureAppDefinition } from "../../components/lecture/LectureTopicPage/lectureApp";
import type { PensumGroup } from "./pensum";

// The lecture module of a subject is the folder src/data/<subjectId>-forelesninger. Its two files are loaded
// on demand, so a subject's lectures are only downloaded when they are used:
// - lectureApp.tsx: the lecture pages. Only loaded on a lecture page.
// - pensum.ts: the lecture list on the subject page. Small, without the lecture pages.
// subjectConfig.lectureModule says which subjects have a folder; a test keeps the two in step.
const appLoaders = import.meta.glob<{ lectureApp: LectureAppDefinition }>("../../data/*-forelesninger/lectureApp.tsx");
const pensumLoaders = import.meta.glob<{ lecturePensum: () => PensumGroup[] }>("../../data/*-forelesninger/pensum.ts");

const subjectIdOf = (file: string): string | undefined => /\/([a-z0-9]+)-forelesninger\//.exec(file)?.[1];

const byId = <Module>(loaders: Record<string, () => Promise<Module>>) => new Map(
  Object.entries(loaders).flatMap(([file, load]) => {
    const id = subjectIdOf(file);
    return id ? [[id, load] as const] : [];
  }),
);

const APP_LOADERS = byId(appLoaders);
const PENSUM_LOADERS = byId(pensumLoaders);

/** The lecture pages of a subject, or undefined when its folder has none. */
export async function loadLectureApp(subjectId: string): Promise<LectureAppDefinition | undefined> {
  const load = APP_LOADERS.get(subjectId);
  return load ? (await load()).lectureApp : undefined;
}

/** The lecture list of a subject for the subject page, or undefined when its folder has none. */
export async function loadLecturePensum(subjectId: string): Promise<PensumGroup[] | undefined> {
  const load = PENSUM_LOADERS.get(subjectId);
  return load ? (await load()).lecturePensum() : undefined;
}
