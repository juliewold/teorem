// The route under a subject's lecture address: a lecture that defines itself, a page of the subject, or the lecture home. The layout and the address rules are the same for every subject.
import * as React from "react";
import { DefinedLecturePage } from "../LectureDefinition/DefinedLecturePage";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import {
  coursePageBase, isDefined, openLectures, subjectInfo,
  type CoursePage, type LectureCourseConfig,
} from "../../../services/subjects/lectureCourse.ts";
import { CourseHome } from "./LectureCourseHome";
import { getFeatureForPath } from "../../../subjects/features";
import { useLectureAccess } from "../../../hooks/useContentAccess";

export function CourseRoute({ config, pages, path }: { config: LectureCourseConfig; pages: Readonly<Record<string, React.LazyExoticComponent<CoursePage>>>; path: string }) {
  const [key, tema] = path.split("/").filter(Boolean);
  const subject = subjectInfo(config.subjectId);
  const subjectHref = `#/fag/${config.subjectId}`;
  const moduleBase = coursePageBase(config.subjectId);
  const lecture = config.lectures.find(item => item.key === key);
  const openKeys = openLectures(config).map(item => item.key);
  const featureId = getFeatureForPath(config.subjectId, `forelesninger/${key ?? ""}`) ?? "curriculum";
  const access = useLectureAccess(config.subjectId, featureId, openKeys);
  const sidebar = openLectures(config).map(item => ({
    key: item.key, heading: item.heading, title: item.title, href: `${moduleBase}/${item.key}`,
    locked: access.locked.has(item.key), free: access.free.has(item.key),
  }));
  const fallback = <LoadingPlaceholder label="Laster forelesningen" />;

  let body: React.ReactNode;
  if (lecture && lecture.status === "ready" && isDefined(lecture)) {
    body = (
      <DefinedLecturePage
        lecture={lecture}
        subjectId={config.subjectId}
        subjectCode={subject.code}
        subjectHref={subjectHref}
        featureId={featureId}
        base={`${moduleBase}/${lecture.key}`}
        lectures={sidebar}
        theme={Number(tema) || 0}
      />
    );
  } else if (!lecture && key && pages[key]) {
    const Page = pages[key];
    body = (
      <React.Suspense fallback={fallback}>
        <Page path={path} subjectId={config.subjectId} subjectCode={subject.code} subjectHref={subjectHref} base={moduleBase} lectures={sidebar} />
      </React.Suspense>
    );
  } else {
    body = <CourseHome config={config} access={access} />;
  }
  return <div className="wrap"><main>{body}</main></div>;
}
