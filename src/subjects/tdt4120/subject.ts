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
    inactiveFlashcards: () => import("../../data/flashcards/tdt4120StudyPlan.ts").then(module => module.inactiveTdt4120CardIds),
    flashcardStudy: () => import("../../data/flashcards/tdt4120StudyPlan.ts").then(module => module.tdt4120StudyInfo),
    exams: { bank: true },
  },
  lectures: {
    app: () => import("../../data/tdt4120-forelesninger/lectureApp").then(module => module.lectureApp),
    pensum: () => import("../../data/tdt4120-forelesninger/pensum.ts").then(module => module.lecturePensum()),
  },
};
