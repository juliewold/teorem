import { lectureThemeItems, type PensumGroup } from "../../../services/subjects/pensum";
import { READY_LECTURES } from "./lectureIndex";

// The lecture list on the subject page for TDT4109. Kept apart from the lecture pages, so the subject page does not load them.
export function lecturePensum(): PensumGroup[] {
  const items = READY_LECTURES.map(lecture => ({
    id: lecture.key,
    code: lecture.key.toUpperCase(),
    title: lecture.title,
    path: `forelesninger/${lecture.key}`,
    themes: lectureThemeItems("tdt4109", lecture.key, `forelesninger/${lecture.key}`),
  }));
  return items.length ? [{ id: "forelesninger", title: "Forelesninger", items }] : [];
}
