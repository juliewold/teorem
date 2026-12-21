import { lectureThemeItems, type PensumGroup } from "../../services/subjects/pensum";
import { VISIBLE_LECTURES } from "./lectureIndex";

// The lecture list on the subject page for TDT4160. Kept apart from the lecture pages, so the subject page does not load them.
export function lecturePensum(): PensumGroup[] {
  const items = VISIBLE_LECTURES.filter(lecture => lecture.ready).map(lecture => ({
    id: lecture.key,
    code: lecture.key.toUpperCase(),
    title: lecture.title,
    path: `forelesninger/${lecture.key}`,
    themes: lectureThemeItems("tdt4160", lecture.key, `forelesninger/${lecture.key}`),
  }));
  if (!items.length) return [];
  // «Forstå faget» is an introduction recommended before the first lecture. It is not a lecture, so it is
  // listed apart from the pensum. The path is FORSTA_FAGET_KEY in tdt4160-forelesninger/forsta-faget, which is not
  // imported here because that module carries the whole page (tests/subject-page-links.test.mjs checks it).
  return [
    { id: "forelesninger", title: "Forelesninger", items },
    { id: "stottelitteratur", title: "Støttelitteratur", supporting: true, note: "Anbefalt før forelesning 1",
      items: [{ id: "forsta-faget", title: "Forstå faget", path: "forelesninger/forsta-faget" }] },
  ];
}
