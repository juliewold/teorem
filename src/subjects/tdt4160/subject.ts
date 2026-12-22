import type { SubjectModule } from "../types";

// TDT4160 Datamaskiner. Read by src/subjects/registry.ts. Only dynamic imports here, so the course code is
// downloaded only when a page needs it.
export const tdt4160: SubjectModule = {
  settings: {
    lectureModule: true,
  },
  exams: {
    solutionPages: () => import("./exams/felles/solutionSets").then(module => module.solutionPages()),
  },
  lectures: {
    app: () => import("./lectures/lectureApp").then(module => module.lectureApp),
    pensum: () => import("./lectures/pensum.ts").then(module => module.lecturePensum()),
  },
};
