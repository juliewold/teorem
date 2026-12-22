import type { SubjectModule } from "../types";

// TDT4120 Algoritmer og datastrukturer. Read by src/subjects/registry.ts. Only dynamic imports here, so the course
// code is downloaded only when a page needs it.
export const tdt4120: SubjectModule = {
  settings: {
    staticLectures: true,
    lectureModule: true,
    drillFlashcards: true,
    hideEmptyTopics: true,
    learningAids: { slugPrefix: "runtime-" },
    algorithmBankSegment: "alg",
    inactiveFlashcards: () => import("./flashcards/tdt4120StudyPlan.ts").then(module => module.inactiveTdt4120CardIds),
    flashcardStudy: () => import("./flashcards/tdt4120StudyPlan.ts").then(module => module.tdt4120StudyInfo),
  },
  lectures: {
    app: () => import("./lectures/lectureApp").then(module => module.lectureApp),
    pensum: () => import("./lectures/pensum.ts").then(module => module.lecturePensum()),
  },
  curriculum: () => import("./curriculum.ts").then(module => module.tdt4120Curriculum),
  exams: {
    bank: () => import("./exams/examSetAccess").then(module => module.examBank),
  },
  flashcards: {
    learningCard: () => import("./flashcards/Tdt4120LearningCard"),
  },
  lessons: {
    "01": () => import("./lessons/01.ts"),
    "02a": () => import("./lessons/02a.ts"),
    "02b": () => import("./lessons/02b.ts"),
    "03": () => import("./lessons/03.ts"),
    "04": () => import("./lessons/04.ts"),
    "05": () => import("./lessons/05.ts"),
    "06": () => import("./lessons/06.ts"),
    "07": () => import("./lessons/07.ts"),
    "08": () => import("./lessons/08.ts"),
    "09": () => import("./lessons/09.ts"),
    "10": () => import("./lessons/10.ts"),
  },
};
