// The shared lecture module of a subject. A subject lists its lectures once, in reading order, and gets the lecture
// pages, the subject page's lecture list and the table of contents from that list. This file loads no components: the
// subject module imports it on every page, so the lecture pages are loaded only when a lecture page opens.
import type { ComponentType } from "react";
import type { DefinedLecture, LectureMeta } from "../../components/lecture/LectureDefinition/defineLecture.ts";
import { outlineTopics } from "../../components/lecture/LectureDefinition/defineLecture.ts";
import type { SidebarLecture } from "../../components/lecture/LectureSidebar/LectureSidebar";
import type { SubjectModule } from "../../subjects/types.ts";
import { subjects } from "../../subjects/registry.ts";
import { lectureThemeItems, type PensumGroup } from "./pensum.ts";

/** What a page under a lecture address receives from the shared lecture route. */
export type CoursePageProps = {
  /** The rest of the address after the lecture base, for example "f2/1". */
  path: string;
  subjectId: string;
  subjectCode: string;
  subjectHref: string;
  /** The address of the lecture, or of the lecture module for pages that are not a lecture. */
  base: string;
  /** The lectures shown in the sidebar. */
  lectures: readonly SidebarLecture[];
  /** The lecture of the page, for lecture pages. */
  lecture?: LectureMeta;
};

export type CoursePage = ComponentType<CoursePageProps>;

/** A lecture in the list. Lectures that define themselves also have loadContent (see DefinedLecture). */
export type CourseLecture = LectureMeta | DefinedLecture;

export type LectureCourseConfig = {
  subjectId: string;
  /** The lectures in reading order. Hidden lectures are kept here, but are neither listed nor open. */
  lectures: readonly CourseLecture[];
  /**
   * Pages under the lecture address, loaded when they are opened. A lecture key gives the page of a lecture that has not
   * defined itself yet. Other keys, such as "pensum", are pages of the subject that are not lectures.
   */
  pages?: Readonly<Record<string, () => Promise<{ default: CoursePage }>>>;
  /** Extra class on the page root, which the subject's styles use. */
  rootClass?: string;
};

export function isDefined(lecture: CourseLecture): lecture is DefinedLecture {
  return "loadContent" in lecture;
}

/** The lectures a student can open. Hidden and planned lectures are not open. */
export function openLectures(config: LectureCourseConfig): readonly CourseLecture[] {
  return config.lectures.filter(lecture => lecture.status === "ready");
}

/** The lectures listed on the subject page and the lecture home: everything except the hidden ones. */
export function listedLectures(config: LectureCourseConfig): readonly CourseLecture[] {
  return config.lectures.filter(lecture => lecture.status !== "hidden");
}

/** The address of the lecture module, the same for every subject: #/fag/<id>/forelesninger. */
export function coursePageBase(subjectId: string) {
  return `#/fag/${subjectId}/forelesninger`;
}

/** The code and name of the subject, from the course registry. */
export function subjectInfo(subjectId: string) {
  const subject = subjects.find(item => item.id === subjectId);
  return { code: subject?.code ?? subjectId.toUpperCase(), name: subject?.name ?? "" };
}

/** The pensum of the subject page: the open lectures with their themes. */
export function coursePensum(config: LectureCourseConfig): PensumGroup[] {
  const items = openLectures(config).map(lecture => {
    const path = `forelesninger/${lecture.key}`;
    return {
      id: lecture.key,
      code: lecture.key.toUpperCase(),
      title: lecture.title,
      path,
      themes: lecture.topics
        ? outlineTopics(lecture.topics).map(topic => ({ label: topic.label, title: topic.title, path: `${path}/${topic.id}` }))
        : lectureThemeItems(config.subjectId, lecture.key, path),
    };
  });
  return items.length ? [{ id: "forelesninger", title: "Forelesninger", items }] : [];
}

/** The subject module's lecture part, with its pages and pensum loaded on demand. */
export function lectureCourse(config: LectureCourseConfig): NonNullable<SubjectModule["lectures"]> {
  return {
    app: () => import("../../components/lecture/LectureCourse/LectureCourseApp.ts").then(module => module.courseLectureApp(config)),
    pensum: () => Promise.resolve(coursePensum(config)),
  };
}
