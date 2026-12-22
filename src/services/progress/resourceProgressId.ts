/**
 * The ids that a user's progress for study resources is stored under in the database. They must never change: a new
 * format would hide progress that is already saved. A note is identified by its slug and a video by its YouTube id.
 */
export const pdfProgressId = (subjectId: string | undefined, pdfId: string) => `pdf-${subjectId}-database-${pdfId}`;
export const noteProgressId = (subjectId: string | undefined, slug: string) => `note-${subjectId}-database-${slug}`;
export const videoProgressId = (subjectId: string | undefined, youtubeId: string) => `video-${subjectId}-database-${youtubeId}`;
