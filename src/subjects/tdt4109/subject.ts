import type { SubjectModule } from "../types";

// TDT4109 Informasjonsteknologi, grunnkurs. Read by src/subjects/modules.ts. Only dynamic imports here, so the course
// code is downloaded only when a page needs it.
export const tdt4109: SubjectModule = {
  settings: {
    lectureModule: true,
  },
  lectures: {
    app: () => import("./lectures/lectureApp").then(module => module.lectureApp),
    pensum: () => import("./lectures/pensum.ts").then(module => module.lecturePensum()),
  },
};
