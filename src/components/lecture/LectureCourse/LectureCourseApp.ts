// The lecture pages of a subject, shared by every subject that lists its lectures with lectureCourse(). Each page loader
// becomes a lazy component once, here, so the page is downloaded the first time it is opened.
import * as React from "react";
import type { LectureAppDefinition } from "../LectureTopicPage/lectureApp";
import { openLectures, type LectureCourseConfig } from "../../../services/subjects/lectureCourse.ts";
import { CourseRoute } from "./CourseRoute";

export function courseLectureApp(config: LectureCourseConfig): LectureAppDefinition {
  const pages = Object.fromEntries(Object.entries(config.pages ?? {}).map(([key, load]) => [key, React.lazy(load)]));
  return {
    lectureTitle: segment => openLectures(config).find(lecture => lecture.key === segment)?.title,
    rootClassName: segment => ["fl-root", config.rootClass, segment ? `fl-lec-${segment}` : undefined].filter(Boolean).join(" "),
    Page: ({ path }) => React.createElement(CourseRoute, { config, pages, path }),
  };
}
