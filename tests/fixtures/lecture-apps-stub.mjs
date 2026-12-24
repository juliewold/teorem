// Stands in for services/subjects/lectureApps.ts. The test decides how the lecture module loads.
export const loadLectureApp = subjectId => globalThis.__loadLectureApp(subjectId);
