import { withTimeout } from "../media/privateStorage";
import type { PrivateNoteDraft, PrivateNoteText } from "./privateNoteDrafts";

/**
 * - pending: changed, will be saved in a moment
 * - retrying: the last save failed, a new attempt follows by itself
 * - denied: the session has expired, so nothing can be saved before a new sign-in
 * - conflict: the note was changed or deleted somewhere else. Nothing is overwritten.
 */
export type SaveState = "saved" | "pending" | "saving" | "retrying" | "denied" | "conflict";
export type SaverStatus = { state: SaveState; /** False when the unsaved text exists only in this tab. */ keptOnDevice: boolean };

type StoredNote = PrivateNoteText & { revision: number };
type SaverOptions = {
  note: StoredNote;
  /** Unsaved text from an earlier visit. It is saved at once if the note has not changed since. */
  draft?: PrivateNoteDraft | null;
  /** Saves over the given revision. Returns null, and changes nothing, when the note has another revision. */
  save: (text: PrivateNoteText, revision: number) => Promise<{ revision: number } | null>;
  read: () => Promise<StoredNote | null>;
  /** Keeps the unsaved text on the device, or removes it with null. Returns false when that is not possible. */
  keep: (draft: PrivateNoteDraft | null) => boolean;
  isDenied: (error: unknown) => boolean;
  delay?: number;
  retryDelays?: number[];
  timeout?: number;
};

const same = (a: PrivateNoteText, b: PrivateNoteText) => a.title === b.title && a.content === b.content;

/**
 * Saves one note while it is being written. Every change is first kept on the device and then sent, one request at a
 * time. It keeps trying after the editor has closed, until the text is saved or `stop` is called.
 */
export function createNoteSaver({ note, draft, save, read, keep, isDenied, delay = 800, retryDelays = [2000, 5000, 15000, 30000], timeout = 20000 }: SaverOptions) {
  let revision = note.revision;
  let saved: PrivateNoteText = { title: note.title, content: note.content };
  let text: PrivateNoteText = draft ? { title: draft.title, content: draft.content } : saved;
  // Text from requests without a clear answer. The server may have stored it even though the answer was lost.
  let uncertain: PrivateNoteText[] = draft ? [text] : [];
  let status: SaverStatus = { state: "saved", keptOnDevice: true };
  let timer: ReturnType<typeof setTimeout> | undefined;
  let running: Promise<void> | null = null;
  let failures = 0;
  let stopped = false;
  const listeners = new Set<() => void>();

  const set = (state: SaveState, keptOnDevice = status.keptOnDevice) => {
    if (state === status.state && keptOnDevice === status.keptOnDevice) return;
    status = { state, keptOnDevice };
    listeners.forEach(listener => listener());
  };
  const isDirty = () => !same(text, saved);
  const keepDraft = () => keep(isDirty() ? { ...text, revision } : null);
  const schedule = (ms: number) => {
    clearTimeout(timer);
    if (!stopped) timer = setTimeout(() => void flush(), ms);
  };
  const accept = (stored: PrivateNoteText, newRevision: number) => {
    revision = newRevision;
    saved = stored;
    uncertain = [];
    failures = 0;
    const kept = keepDraft();
    set(isDirty() ? "pending" : "saved", kept || !isDirty());
  };

  async function saveUntilDone() {
    while (isDirty() && !stopped && status.state !== "conflict") {
      const sending = text;
      set("saving");
      try {
        const result = await withTimeout(save(sending, revision), timeout, "Lagringen tok for lang tid.");
        if (stopped) return;
        if (result) { accept(sending, result.revision); continue; }
        const current = await withTimeout(read(), timeout, "Lagringen tok for lang tid.");
        if (stopped) return;
        // Our own save arrived although its answer was lost. Continue from there.
        if (current && [sending, ...uncertain].some(own => same(own, current))) {
          accept({ title: current.title, content: current.content }, current.revision);
          continue;
        }
        set("conflict");
      } catch (error) {
        if (stopped) return;
        console.error("Kunne ikke lagre det private notatet:", error);
        if (!uncertain.some(own => same(own, sending))) uncertain = [...uncertain, sending].slice(-5);
        set(isDenied(error) ? "denied" : "retrying");
        schedule(retryDelays[Math.min(failures, retryDelays.length - 1)]);
        failures += 1;
        return;
      }
    }
  }

  /** Saves now. Resolves to true when everything is saved. */
  async function flush(): Promise<boolean> {
    clearTimeout(timer);
    running ??= saveUntilDone().finally(() => { running = null; });
    await running;
    return !isDirty();
  }

  if (draft && isDirty()) {
    if (draft.revision === note.revision) { status = { state: "pending", keptOnDevice: true }; schedule(0); }
    else status = { state: "conflict", keptOnDevice: true };
  } else if (draft) keep(null);

  return {
    getStatus: () => status,
    getText: () => text,
    subscribe: (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    change(next: Partial<PrivateNoteText>) {
      const changed = { ...text, ...next };
      if (stopped || same(changed, text)) return;
      text = changed;
      const kept = keepDraft() || !isDirty();
      if (status.state === "conflict") return set("conflict", kept);
      if (!isDirty() && !running) { clearTimeout(timer); return set("saved", kept); }
      // While the server cannot be reached, the retry timer decides when to send. Typing does not restart it.
      if (status.state === "retrying" || status.state === "denied") return set(status.state, kept);
      set(running ? "saving" : "pending", kept);
      if (!running) schedule(delay);
    },
    flush,
    /** Ends this saver. Returns the text that is not saved, so another saver can take over. */
    stop(): PrivateNoteDraft | null {
      stopped = true;
      clearTimeout(timer);
      return isDirty() ? { ...text, revision } : null;
    },
  };
}
export type NoteSaver = ReturnType<typeof createNoteSaver>;
