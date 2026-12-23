// Text that has not reached the server yet, kept in this browser. It is removed as soon as it is saved.
export type PrivateNoteText = { title: string; content: string };
export type PrivateNoteDraft = PrivateNoteText & { /** The revision the text was written on top of. */ revision: number };

const prefix = (userId: string) => `studienotater-privat-notat:${userId}:`;

export function readDraft(userId: string, noteId: string): PrivateNoteDraft | null {
  try {
    const draft = JSON.parse(localStorage.getItem(prefix(userId) + noteId) ?? "null");
    return draft && typeof draft.title === "string" && typeof draft.content === "string" && Number.isInteger(draft.revision) ? draft : null;
  } catch { return null; }
}

/** Returns false when the browser cannot store the text, for example because its storage is full. */
export function writeDraft(userId: string, noteId: string, draft: PrivateNoteDraft | null): boolean {
  try {
    if (draft) localStorage.setItem(prefix(userId) + noteId, JSON.stringify(draft));
    else localStorage.removeItem(prefix(userId) + noteId);
    return true;
  } catch { return false; }
}

export function noteIdsWithDrafts(userId: string): Set<string> {
  try {
    return new Set(Object.keys(localStorage).filter(key => key.startsWith(prefix(userId))).map(key => key.slice(prefix(userId).length)));
  } catch { return new Set(); }
}

/** Used when the account is deleted. */
export function removeDrafts(userId: string) {
  noteIdsWithDrafts(userId).forEach(id => writeDraft(userId, id, null));
}
