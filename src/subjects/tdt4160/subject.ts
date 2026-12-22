import type { SubjectModule } from "../types";

// TDT4160 Datamaskiner. Read by src/subjects/registry.ts. Only dynamic imports here, so the course code is
// downloaded only when a page needs it.
export const tdt4160: SubjectModule = {
  settings: {
    lectureModule: true,
    exams: { lecturePageSets: true },
  },
  lectures: {
    app: () => import("../../data/tdt4160-forelesninger/lectureApp").then(module => module.lectureApp),
    pensum: () => import("../../data/tdt4160-forelesninger/pensum.ts").then(module => module.lecturePensum()),
  },
};
