import { getNoteMetadataBySubject, type NoteMetadata } from "../notes/notesService";

/** Leaves out notes the reader has no access to, for example when notes are switched off for the subject. */
export function withReadableNotes<T extends { resources: { resourceType: string; resourceId: string }[] }>(topics: T[], notes: { id: string }[]): T[] {
  const readable = new Set(notes.map(note => note.id));
  return topics.map(topic => ({
    ...topic,
    resources: topic.resources.filter(resource => resource.resourceType !== "note" || readable.has(resource.resourceId)),
  }));
}

/** Share only overlapping reads; later visits must see fresh titles and resources. */
export function createStudyPlanNoteMetadataLoader(scope: string) {
  const pending = new Map<string, Promise<NoteMetadata[]>>();
  return (subjectId: string): Promise<NoteMetadata[]> => {
    if (!subjectId) return Promise.resolve([]);
    const key = JSON.stringify([scope, subjectId]);
    const existing = pending.get(key);
    if (existing) return existing;
    const request = getNoteMetadataBySubject(subjectId).finally(() => { pending.delete(key); });
    pending.set(key, request);
    return request;
  };
}
