// Pure calculation of progress in the study plan. A reading item that names a book chapter is done when all pages of
// the chapter are read. The same rule is used for the item itself, its topic and the whole plan.
import type { DatabaseBook } from "./booksService";

/** Read pages for each book, by the book's slug. */
export type ReadPages = Readonly<Record<string, readonly number[]>>;

/** Rounded, but 0 % and 100 % are kept for nothing done and everything done. */
export function progressPercentage(completed: number, total: number) {
  if (total === 0 || completed === 0) return 0;
  if (completed >= total) return 100;
  return Math.min(99, Math.max(1, Math.round((completed / total) * 100)));
}

export function summarizeProgress(done: readonly boolean[]) {
  const completed = done.filter(Boolean).length;
  return { completed, total: done.length, percentage: progressPercentage(completed, done.length) };
}

/** Progress for the chapter with this title, in any of the subject's books. Null if no chapter has the title. */
export function bookChapterProgress(books: readonly DatabaseBook[], readPages: ReadPages, title: string) {
  for (const book of books) {
    const chapter = book.chapters.find(item => item.title === title);
    if (!chapter) continue;
    const totalPages = Math.max(0, chapter.endPage - chapter.startPage + 1);
    const read = new Set((readPages[book.slug] ?? []).filter(page => page >= chapter.startPage && page <= chapter.endPage)).size;
    return { book, chapter, readPages: read, totalPages, progress: progressPercentage(read, totalPages) };
  }
  return null;
}
