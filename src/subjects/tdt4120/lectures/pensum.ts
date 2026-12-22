import { lectureThemeItems, type PensumGroup, type PensumItem } from "../../../services/subjects/pensum";
import { COURSE_LECTURES } from "./lectureIndex";
import { LECTURE_GROUPS, SUPPORT_NOS } from "./forelesning-grupper";

// The lecture list on the subject page for TDT4120. Kept apart from the lecture pages, so the subject page does not load them.
const lectureItem = (lecture: { no: string; title: string }): PensumItem => {
  const path = `forelesninger/f${lecture.no}`;
  return { id: `f${lecture.no}`, code: `F${lecture.no}`, title: lecture.title, path, themes: lectureThemeItems("tdt4120", lecture.no, path) };
};

export function lecturePensum(): PensumGroup[] {
  const ready = new Map(COURSE_LECTURES.filter(lecture => lecture.ready).map(lecture => [lecture.no, lecture]));
  const items = (numbers: readonly string[]) => numbers.flatMap(no => {
    const lecture = ready.get(no);
    return lecture ? [lectureItem(lecture)] : [];
  });
  // The supporting lectures 2a and 2b are not ordinary exam curriculum, so they get their own group after the pensum.
  const groups: PensumGroup[] = LECTURE_GROUPS.map(group => ({ id: group.name, title: group.name, color: group.color, items: items(group.nos) }));
  groups.push({ id: "stottelitteratur", title: "Støttelitteratur", supporting: true, note: "Ikke ordinært eksamenspensum", items: items(SUPPORT_NOS) });
  return groups.filter(group => group.items.length > 0);
}
