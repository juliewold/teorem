import { supabase } from "../../lib/supabase";
import { createNoteSaver, type NoteSaver } from "./privateNoteSaver";
import { readDraft, writeDraft } from "./privateNoteDrafts";
import { deletePrivateNote, getPrivateNote, isAccessError, savePrivateNote, type PrivateNote } from "./privateNotesService";

export type OpenNote = { note: PrivateNote; saver: NoteSaver };

// Notes opened in this tab. A note that is closed before it is saved stays here until it is.
const open = new Map<string, OpenNote>();
const unsaved = () => [...open.values()].filter(({ saver }) => saver.getStatus().state !== "saved");

if (typeof window !== "undefined") {
  window.addEventListener("beforeunload", event => { if (unsaved().length) event.preventDefault(); });
  window.addEventListener("online", () => unsaved().forEach(({ saver }) => void saver.flush()));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") unsaved().forEach(({ saver }) => void saver.flush());
  });
}

/** Opens a note with its saver. Unsaved text from this tab or an earlier visit is brought back. */
export async function openPrivateNote(userId: string, id: string): Promise<OpenNote | null> {
  const key = `${userId}:${id}`;
  const current = open.get(key);
  if (current && current.saver.getStatus().state !== "saved") return current;
  const note = await getPrivateNote(id);
  if (!note) return null;
  const saver = createNoteSaver({
    note,
    draft: readDraft(userId, id),
    save: async (text, revision) => {
      // Never send one person's text with another person's session.
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) throw error;
      if (session?.user.id !== userId) throw Object.assign(new Error("Ikke logget inn."), { code: "SIGNED_OUT" });
      return savePrivateNote(id, text, revision);
    },
    read: () => getPrivateNote(id),
    keep: draft => writeDraft(userId, id, draft),
    isDenied: isAccessError,
  });
  const opened = { note, saver };
  open.set(key, opened);
  return opened;
}

/** Gives notes that were just closed a moment to be saved, so that a list shows their new titles. */
export async function settleSaves() {
  const saves = unsaved().map(({ saver }) => saver.flush());
  if (saves.length) await Promise.race([Promise.all(saves), new Promise(resolve => setTimeout(resolve, 3000))]);
}

/** Drops the unsaved text on this device, after it has been stored another way or the note is deleted. */
export function forgetPrivateNote(userId: string, id: string) {
  open.get(`${userId}:${id}`)?.saver.stop();
  open.delete(`${userId}:${id}`);
  writeDraft(userId, id, null);
}

export async function removePrivateNote(userId: string, id: string) {
  await deletePrivateNote(id);
  forgetPrivateNote(userId, id);
}
