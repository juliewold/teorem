import { LectureGoalList, LectureOverviewIntro, LectureOverviewSection, LectureOverviewSections } from "../LectureOverview/LectureOverview";
import type { DefinedLecture, LectureGoalData } from "./defineLecture.ts";
import "./LectureStandardOverview.css";

// The overview a lecture gets when it has none of its own: an introduction, the topics and the learning goals.
export function LectureStandardOverview({ base, lecture, goals }: { base: string; lecture: DefinedLecture; goals: LectureGoalData[] }) {
  return (
    <>
      {lecture.intro && <LectureOverviewIntro><p>{lecture.intro}</p></LectureOverviewIntro>}
      <LectureOverviewSections>
        <LectureOverviewSection title="Temaer" meta={`${lecture.topics.length} tema`}>
          <ol className="lec-ov-topics">
            {lecture.topics.map(topic => (
              <li key={topic.id}><a href={`${base}/${topic.id}`}>{topic.label ? `${topic.label} ` : ""}{topic.title}</a></li>
            ))}
          </ol>
        </LectureOverviewSection>
        {goals.length > 0 && (
          <LectureOverviewSection title="Læringsmål" meta={goals.length === 1 ? "1 mål" : `${goals.length} mål`}>
            <LectureGoalList goals={goals.map(goal => ({
              code: goal.code,
              text: goal.text,
              note: goal.note,
              links: goal.topics.map(id => ({ href: `${base}/${id}`, label: lecture.topics.find(topic => topic.id === id)?.title ?? "" })),
            }))} />
          </LectureOverviewSection>
        )}
      </LectureOverviewSections>
    </>
  );
}
