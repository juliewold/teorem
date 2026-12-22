import type { SubjectModule } from "../types";

// TMA4240 Statistikk. Read by src/subjects/modules.ts. The lesson files are the pensum notes of the topic pages and the
// formula collection. Each one is its own chunk, downloaded only when it is needed.
export const tma4240: SubjectModule = {
  lessons: {
    "0f87ebbc-2345-47d7-8680-11d40d16d34f": () => import("./lessons/0f87ebbc-2345-47d7-8680-11d40d16d34f.ts"),
    "403369a8-e1e6-49e9-98d8-958df11e9a3e": () => import("./lessons/403369a8-e1e6-49e9-98d8-958df11e9a3e.ts"),
    "43900c7c-897c-45d3-b99d-44c755bda945": () => import("./lessons/43900c7c-897c-45d3-b99d-44c755bda945.ts"),
    "5288da2e-cee4-4241-9ba0-d8b2e56d8e9b": () => import("./lessons/5288da2e-cee4-4241-9ba0-d8b2e56d8e9b.ts"),
    "58e81f44-a248-4cc2-8eda-5e43fa335bac": () => import("./lessons/58e81f44-a248-4cc2-8eda-5e43fa335bac.ts"),
    "7103ce38-7dff-4aab-a220-40219eaf4fdb": () => import("./lessons/7103ce38-7dff-4aab-a220-40219eaf4fdb.ts"),
    "998f5ead-0534-41d2-953a-c694535ec22b": () => import("./lessons/998f5ead-0534-41d2-953a-c694535ec22b.ts"),
    "a2e58e76-a675-4dce-b7f5-c12315891e66": () => import("./lessons/a2e58e76-a675-4dce-b7f5-c12315891e66.ts"),
    "b58edd9e-9b6d-40a7-a4e3-a0b47ed63683": () => import("./lessons/b58edd9e-9b6d-40a7-a4e3-a0b47ed63683.ts"),
    "d514c38f-f79e-4023-8f39-59b20fc984e2": () => import("./lessons/d514c38f-f79e-4023-8f39-59b20fc984e2.ts"),
    "ecbc0608-01fe-465f-9141-3e01f8551849": () => import("./lessons/ecbc0608-01fe-465f-9141-3e01f8551849.ts"),
  },
};
