import type { PracticeQuestion, PracticeSection } from "../../../services/practice/practiceQuestionTypes";
import { f01Questions } from "./f01.ts";
import { f02Questions, f02Sections } from "./f02.ts";
import { f03Questions } from "./f03.ts";
import { f04Questions } from "./f04.ts";
import { f05Questions } from "./f05.ts";
import { f06Questions } from "./f06.ts";
import { f07Questions } from "./f07.ts";

// The practice tasks of TDT4109. Lectures 1 to 7 are in the bank so far. Each lecture has its own file, and new lectures are
// added here. The tasks are not shown to students yet: the practice feature stays unpublished (see subject.ts).
export const tdt4109Questions: PracticeQuestion[] = [
  ...f01Questions,
  ...f02Questions,
  ...f03Questions,
  ...f04Questions,
  ...f05Questions,
  ...f06Questions,
  ...f07Questions,
];

export const tdt4109Sections: PracticeSection[] = [
  ...f02Sections,
];
