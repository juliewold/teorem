// Saves practice data in the background, one write at a time and in order. A write that fails stays first in the queue
// and stops the ones behind it, so an unfinished session is never deleted before its result is stored.
// Every write replaces or deletes whole rows, so running one twice is safe.

type Write = () => PromiseLike<{ error: { message: string } | null }>;
type QueuedWrite = { key: string; userId: string; write: Write };

export type PracticeSaveStatus = "saved" | "saving" | "failed";

let queue: QueuedWrite[] = [];
let sending: QueuedWrite | null = null;
let running: Promise<void> | null = null;
let activeUserId: string | null = null;
let status: PracticeSaveStatus = "saved";
const listeners = new Set<() => void>();

// Writes belong to the account that made them. Those of another account wait until it signs in again.
const nextWrite = () => queue.find(item => item.userId === activeUserId);
export const hasUnsavedPracticeWrites = () => nextWrite() !== undefined;

const warnBeforeLeaving = (event: BeforeUnloadEvent) => event.preventDefault();
const retryWhenOnline = () => { void retryPracticeWrites(); };

function setStatus(next: PracticeSaveStatus) {
  if (status === next) return;
  status = next;
  if (typeof window !== "undefined") {
    if (next === "saved") {
      window.removeEventListener("beforeunload", warnBeforeLeaving);
      window.removeEventListener("online", retryWhenOnline);
    } else if (next === "failed") {
      window.addEventListener("beforeunload", warnBeforeLeaving);
      window.addEventListener("online", retryWhenOnline);
    }
  }
  listeners.forEach(listener => listener());
}

/** Needs at least one waiting write: it clears `running` itself when the queue is empty or a write fails. */
async function run() {
  for (let next = nextWrite(); next; next = nextWrite()) {
    sending = next;
    setStatus("saving");
    let failure: unknown;
    try {
      failure = (await next.write()).error;
    } catch (error) {
      failure = error;
    }
    sending = null;
    if (failure) {
      console.error("Kunne ikke lagre øvingsdata:", failure);
      break;
    }
    const done = next;
    queue = queue.filter(item => item !== done);
  }
  running = null;
  setStatus(hasUnsavedPracticeWrites() ? "failed" : "saved");
}

/** Tries everything that is not saved yet. */
export function retryPracticeWrites(): Promise<void> {
  if (!hasUnsavedPracticeWrites()) return Promise.resolve();
  running ??= run();
  return running;
}

/** Queues a write. It replaces an older one with the same key, unless that one is already being sent. */
export function enqueuePracticeWrite(key: string, userId: string, write: Write) {
  queue = queue.filter(item => item === sending || item.key !== key || item.userId !== userId);
  queue.push({ key, userId, write });
  void retryPracticeWrites();
}

/** Drops queued writes that a following delete makes unnecessary. */
export function dropPracticeWrites(keyPrefix: string, userId: string) {
  queue = queue.filter(item => item === sending || !item.key.startsWith(keyPrefix) || item.userId !== userId);
}

export function setPracticeWriteUser(userId: string | null) {
  activeUserId = userId;
  if (!running) setStatus(hasUnsavedPracticeWrites() ? "failed" : "saved");
}

export const getPracticeSaveStatus = () => status;
export function subscribeToPracticeSaveStatus(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
