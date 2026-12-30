import type { JSX } from "react";

// A lecture as its folder defines it. The file that holds this (index.ts) loads no components, because the lecture list
// and the table of contents read it on the subject page. The components are loaded separately, by loadContent.

export type LectureTopic = {
  // The topic ID is the address (…/f1/1) and is used for progress. It never changes, and is never reused.
  id: number;
  // The learning-goal code, such as "1.1". Empty for topics without one, such as a summary.
  label: string;
  title: string;
};

// What the subject needs to list a lecture. Read without loading the content.
export type LectureMeta = {
  // The address in the URL, for example "f1".
  key: string;
  heading: string;
  title: string;
  // "ready" is shown and open. "planned" is listed as not yet available. "hidden" is neither listed nor open for students.
  status: "ready" | "planned" | "hidden";
  intro?: string;
  // The key that saved progress is stored under. Defaults to key. When a lecture's content is rebuilt, a new progressLectureKey keeps the
  // progress of the old topics in the database without showing it on the new topics. The old rows are not changed or deleted.
  progressLectureKey?: string;
  // The topics of a lecture that defines itself. Lectures that have not been migrated take them from the generated outline.
  topics?: LectureTopic[];
};

// A learning goal as the topic pages and the standard overview show it.
export type LectureGoalData = {
  code: string;
  text: string;
  topics: number[];
  note?: string;
};

// What the lecture's content file exports. Every topic needs a component under its ID.
export type LectureContent = {
  topics: Record<number, () => JSX.Element>;
  // Overview of the lecture. When it is left out, the standard overview is shown.
  Overview?: () => JSX.Element;
  goals?: LectureGoalData[];
};

export type DefinedLecture = LectureMeta & {
  topics: LectureTopic[];
  loadContent: () => Promise<LectureContent>;
};

// Checks what can be checked without loading the content: the topic IDs are unique. The content is checked when it loads.
export function defineLecture(lecture: DefinedLecture): DefinedLecture {
  const ids = lecture.topics.map(topic => topic.id);
  if (new Set(ids).size !== ids.length) throw new Error(`Forelesning ${lecture.key} har to temaer med samme ID.`);
  return lecture;
}

// The numbers of the table of contents: topics with a label are numbered in order, the others get no number.
export function outlineTopics(topics: LectureTopic[]) {
  let number = 0;
  return topics.map(topic => ({ id: topic.id, label: topic.label ? String(++number) : "", title: topic.title }));
}

// The goals one topic page shows.
export function goalsForTopic(content: LectureContent, topicId: number) {
  return (content.goals ?? []).filter(goal => goal.topics.includes(topicId)).map(goal => ({ code: goal.code, text: goal.text, note: goal.note }));
}
