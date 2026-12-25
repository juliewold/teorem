// The topics of each TDT4109 lecture for the subject page and the pensum. Used by scripts/generate-lecture-outlines.mjs only,
// so the app never loads this file. Lectures that define themselves take their topics from lectureList.ts, the others from CONTENT.
import { outlineTopics, type LectureTopic } from "../../../components/lecture/LectureDefinition/defineLecture.ts";

type OutlineContext = { load: (path: string) => Promise<Record<string, unknown>> };

export async function lectureOutline({ load }: OutlineContext) {
  const { CONTENT } = await load("tdt4109/lectures/innhold.ts") as { CONTENT: Record<string, { themes: LectureTopic[] }> };
  const { LECTURES } = await load("tdt4109/lectures/lectureList.ts") as { LECTURES: { key: string; topics?: LectureTopic[] }[] };
  const outlines: Record<string, ReturnType<typeof outlineTopics>> = {};
  for (const [key, { themes }] of Object.entries(CONTENT)) outlines[key] = outlineTopics(themes);
  for (const lecture of LECTURES) if (lecture.topics) outlines[lecture.key] = outlineTopics(lecture.topics);
  // Keep the order f1, f2 … so the generated file does not change order.
  return Object.fromEntries(Object.entries(outlines).sort(([a], [b]) => Number(a.slice(1)) - Number(b.slice(1))));
}
