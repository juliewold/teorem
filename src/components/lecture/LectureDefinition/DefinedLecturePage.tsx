import * as React from "react";
import { LectureTopicPage } from "../LectureTopicPage/LectureTopicPage";
import { LectureOverviewHeader } from "../LectureOverview/LectureOverview";
import { LectureLoadError } from "../LectureLoadError/LectureLoadError";
import type { SidebarLecture } from "../LectureSidebar/LectureSidebar";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import { goalsForTopic, type DefinedLecture, type LectureContent } from "./defineLecture.ts";
import { useLectureContent } from "./useLectureContent.ts";
import { LectureStandardOverview } from "./LectureStandardOverview";
import { LectureLocked } from "../LectureLocked/LectureLocked";
import { LectureLayout } from "../LectureLayout/LectureLayout";
import { useLectureSidebarOpen } from "../LectureLayout/useLectureSidebarOpen";
import { LectureSidebar } from "../LectureSidebar/LectureSidebar";
import { useLocation } from "react-router-dom";

type Props = {
  lecture: DefinedLecture;
  subjectId: string;
  subjectCode: string;
  subjectHref: string;
  // The feature the lecture belongs to, for access decisions.
  featureId: string;
  // The address of the lecture. Topics get base + "/" + topic ID.
  base: string;
  lectures: readonly SidebarLecture[];
  theme: number;
};

// The page of a lecture that defines itself in its own folder. The layout, sidebar, progress and navigation are shared.
// The components of the lecture are downloaded when its page opens.
export function DefinedLecturePage(props: Props) {
  const state = useLectureContent(props.lecture);
  if (state.status === "loading") return <LoadingPlaceholder label="Laster forelesningen…" />;
  if (state.status === "error") return <LectureLoadError />;
  if (state.status === "locked") return <LockedLecture {...props} />;
  return <LoadedLecture {...props} content={state.content} />;
}

function LoadedLecture({ lecture, content, subjectId, subjectCode, subjectHref, base, lectures, theme }: Props & { content: LectureContent }) {
  const themes = React.useMemo(
    () => lecture.topics.map(topic => ({ id: topic.id, label: topic.label, title: topic.title, C: content.topics[topic.id] })),
    [lecture, content],
  );
  return (
    <LectureTopicPage
      subjectId={subjectId}
      subjectCode={subjectCode}
      subjectHref={subjectHref}
      lecture={{ key: lecture.key, heading: lecture.heading, title: lecture.title }}
      base={base}
      themes={themes}
      lectures={lectures}
      theme={theme}
      kicker={tema => (tema.label ? `${lecture.heading} · Tema ${tema.label}` : lecture.heading)}
      goals={tema => goalsForTopic(content, tema.id)}
      overview={() => (
        <>
          <LectureOverviewHeader kicker={lecture.heading} title={lecture.title} />
          {content.Overview ? <content.Overview /> : <LectureStandardOverview base={base} lecture={lecture} goals={content.goals ?? []} />}
        </>
      )}
    />
  );
}

// A locked lecture keeps the lecture layout, the lecture menu and the theme list, so the student can move on.
// Only the content of the page is replaced by the offer.
function LockedLecture({ lecture, subjectId, subjectCode, subjectHref, featureId, base, lectures }: Props) {
  const { search } = useLocation();
  const [sidebarOpen, toggleSidebar] = useLectureSidebarOpen();
  const sidebar = (
    <LectureSidebar subjectCode={subjectCode} lectures={lectures.map(item => ({ ...item, href: item.href + search }))}
      currentLectureKey={lecture.key} overviewHref={base}
      themes={lecture.topics.map(topic => ({ id: topic.id, title: topic.title, href: `${base}/${topic.id}` }))}
      activeThemeId={null} />
  );
  return (
    <LectureLayout backHref={subjectHref} backLabel="Fagsiden" sidebar={sidebar} sidebarOpen={sidebarOpen} onToggleSidebar={toggleSidebar}>
      <LectureLocked lecture={lecture} subjectId={subjectId} featureId={featureId} itemId={lecture.key} lectures={lectures}
        returnPath={`/${base}`} />
    </LectureLayout>
  );
}
