import type { FormulaBookStatus, Lesson, LessonBlock } from "../../components/lesson/types";
import { subjectModule } from "../../subjects/modules";

// The lesson files are listed by each subject module (src/subjects/<id>/subject.ts). Each lesson is its own chunk,
// loaded only when a topic page or the formula collection needs it.
const lessonLoaders = (subjectId: string) => subjectModule(subjectId)?.lessons;

export function hasLesson(subjectId: string, unitId: string): boolean {
  const loaders = lessonLoaders(subjectId);
  return loaders !== undefined && Object.hasOwn(loaders, unitId);
}

export async function loadLesson(subjectId: string, unitId: string): Promise<Lesson | undefined> {
  const loaders = lessonLoaders(subjectId);
  const load = loaders && Object.hasOwn(loaders, unitId) ? loaders[unitId] : undefined;
  return load ? (await load()).lesson : undefined;
}

export async function loadSubjectLessons(subjectId: string): Promise<Lesson[]> {
  const loaders = Object.values(lessonLoaders(subjectId) ?? {});
  return Promise.all(loaders.map(async load => (await load()).lesson));
}

export type LessonFormula = { key: string; latex: string; name: string; caption?: string; book?: FormulaBookStatus; sectionId: string; sectionTitle: string };

/** Named formulas in reading order, including those inside boxes and examples. */
export function lessonFormulas(lesson: Lesson): LessonFormula[] {
  const result: LessonFormula[] = [];
  const visit = (blocks: LessonBlock[], sectionId: string, sectionTitle: string) => {
    for (const block of blocks) {
      if (block.type === "formula" && block.name) result.push({
        key: block.latex.replace(/\s+/g, ""), latex: block.latex, name: block.name, caption: block.caption, book: block.book, sectionId, sectionTitle,
      });
      if (block.type === "box" || block.type === "example") visit(block.blocks, sectionId, sectionTitle);
    }
  };
  lesson.sections.forEach(section => visit(section.blocks, section.id, section.title));
  return result;
}
