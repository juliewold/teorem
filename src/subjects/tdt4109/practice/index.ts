import type { PracticeQuestion, PracticeSection } from "../../../services/practice/practiceQuestionTypes";
import { f01Questions } from "./f01.ts";
import { f02Questions, f02Sections } from "./f02.ts";
import { f03Questions } from "./f03.ts";

// The practice tasks of TDT4109. Lectures 1 to 3 are the pilot. Each lecture has its own file, and new lectures are
// added here. The tasks are not shown to students yet: the practice feature stays unpublished (see subject.ts).
export const tdt4109Questions: PracticeQuestion[] = [
  ...f01Questions,
  ...f02Questions,
  ...f03Questions,
];

export const tdt4109Sections: PracticeSection[] = [
  ...f02Sections,
];
