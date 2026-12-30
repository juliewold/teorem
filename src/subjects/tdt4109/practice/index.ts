import type { PracticeQuestion, PracticeSection } from "../../../services/practice/practiceQuestionTypes";
import { f01Questions } from "./f01.ts";
import { f02Questions, f02Sections } from "./f02.ts";
import { f03Questions } from "./f03.ts";
import { f04Questions } from "./f04.ts";
import { f05Questions } from "./f05.ts";
import { f06Questions } from "./f06.ts";
import { f07Questions } from "./f07.ts";
import { f08Questions, f08Sections } from "./f08.ts";
import { f09Questions, f09Sections } from "./f09.ts";
import { f10Questions, f10Sections } from "./f10.ts";
import { f11Questions, f11Sections } from "./f11.ts";
import { f12Questions, f12Sections } from "./f12.ts";
import { f13Questions } from "./f13.ts";
import { f14Questions } from "./f14.ts";
import { f15Questions, f15Sections } from "./f15.ts";

// The practice tasks of TDT4109. Lectures 1 to 15 are in the bank so far. Each lecture has its own file, and new lectures are
// added here. The tasks are not shown to students yet: the practice feature stays unpublished (see subject.ts).
export const tdt4109Questions: PracticeQuestion[] = [
  ...f01Questions,
  ...f02Questions,
  ...f03Questions,
  ...f04Questions,
  ...f05Questions,
  ...f06Questions,
  ...f07Questions,
  ...f08Questions,
  ...f09Questions,
  ...f10Questions,
  ...f11Questions,
  ...f12Questions,
  ...f13Questions,
  ...f14Questions,
  ...f15Questions,
];

export const tdt4109Sections: PracticeSection[] = [
  ...f02Sections,
  ...f08Sections,
  ...f09Sections,
  ...f10Sections,
  ...f11Sections,
  ...f12Sections,
  ...f15Sections,
];
