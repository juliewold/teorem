import { useEffect, useState } from "react";
import type { DefinedLecture, LectureContent } from "./defineLecture.ts";

type LoadResult = { lecture: DefinedLecture; content?: LectureContent; failed: boolean };
export type LectureContentState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; content: LectureContent };

// Loads the components of one lecture when its page opens. Only that lecture's code is downloaded.
export function useLectureContent(lecture: DefinedLecture): LectureContentState {
  const [result, setResult] = useState<LoadResult>();

  useEffect(() => {
    let active = true;
    lecture.loadContent().then(content => {
      const missing = lecture.topics.filter(topic => !content.topics[topic.id]);
      if (missing.length > 0) throw new Error(`Forelesning ${lecture.key} mangler innhold for tema ${missing[0].id}.`);
      if (active) setResult({ lecture, content, failed: false });
    }).catch(() => {
      if (active) setResult({ lecture, failed: true });
    });
    return () => { active = false; };
  }, [lecture]);

  // A result for another lecture is not shown, so a new lecture starts loading at once.
  if (!result || result.lecture !== lecture) return { status: "loading" };
  if (result.failed || !result.content) return { status: "error" };
  return { status: "ready", content: result.content };
}
