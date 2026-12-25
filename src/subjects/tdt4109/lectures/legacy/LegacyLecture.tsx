// The lecture page of a TDT4109 lecture that has not defined itself yet (lectures 2 to 12). Its themes and overview are
// in innhold.ts, and its goals in laeringsmal.ts. The layout is shared. Removed when the last lecture is migrated.
import { LectureTopicPage } from "../../../../components/lecture/LectureTopicPage/LectureTopicPage";
import { LectureOverviewHeader } from "../../../../components/lecture/LectureOverview/LectureOverview";
import type { CoursePageProps } from "../../../../services/subjects/lectureCourse.ts";
import { CONTENT } from "../innhold";
import { laeringsmalForTema } from "../laeringsmal";

export default function LegacyLecture({ path, lecture, lectures, subjectId, subjectCode, subjectHref, base }: CoursePageProps) {
  if (!lecture) return null;
  const theme = Number(path.split("/").filter(Boolean)[1]) || 0;
  const { themes, Oversikt } = CONTENT[lecture.key];
  return (
    <LectureTopicPage
      subjectId={subjectId}
      subjectCode={subjectCode}
      subjectHref={subjectHref}
      lecture={lecture}
      base={base}
      themes={themes}
      lectures={lectures}
      theme={theme}
      kicker={tema => (tema.label ? `${lecture.heading} · Tema ${tema.label}` : lecture.heading)}
      goals={tema => laeringsmalForTema(lecture.key, tema.id).map(mal => ({ code: mal.kode, text: mal.tekst, note: mal.merknad }))}
      overview={() => (
        <>
          <LectureOverviewHeader kicker={lecture.heading} title={lecture.title} />
          <Oversikt />
        </>
      )}
    />
  );
}
