import { FL_BASE } from "./routes.ts";

export const COURSE_LECTURES = [
  { no: "1", title: "Algoritmer og kompleksitet", route: FL_BASE + "/f1", ready: true },
  { no: "2a", supporting: true, title: "Datastrukturer", route: FL_BASE + "/f2a", ready: true },
  { no: "2b", supporting: true, title: "Problemer og reduksjoner", route: FL_BASE + "/f2b", ready: true },
  { no: "3", title: "Splitt og hersk", route: FL_BASE + "/f3", ready: true },
  { no: "4", title: "Rangering i lineær tid", route: FL_BASE + "/f4", ready: true },
  { no: "5", title: "Rotfaste trestrukturer", route: FL_BASE + "/f5", ready: true },
  { no: "6", title: "Dynamisk programmering", route: FL_BASE + "/f6", ready: true },
  { no: "7", title: "Grådighet", route: FL_BASE + "/f7", ready: true },
  { no: "8", title: "Traversering av grafer", route: FL_BASE + "/f8", ready: true },
  { no: "9", title: "Minimale spenntrær", route: FL_BASE + "/f9", ready: true },
  { no: "10", title: "Korteste vei fra én til alle", route: FL_BASE + "/f10", ready: true },
  { no: "11", title: "Korteste vei fra alle til alle", route: FL_BASE + "/f11", ready: true },
  { no: "12", title: "Maksimal flyt", route: FL_BASE + "/f12", ready: true },
  { no: "13", title: "NP-kompletthet", route: FL_BASE + "/f13", ready: true },
  { no: "14", title: "NP-komplette problemer", route: FL_BASE + "/f14", ready: true }
];

export const ORDINARY_LECTURES = COURSE_LECTURES.filter(lecture => lecture.ready && !("supporting" in lecture));
