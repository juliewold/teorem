import { supabase } from "../../lib/supabase";

export async function getBookProgress(
  userId: string,
  bookId: string,
): Promise<number[]> {
  const { data, error } = await supabase
    .from("book_progress")
    .select("checked_pages")
    .eq("user_id", userId)
    .eq("book_id", bookId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return Array.isArray(data?.checked_pages)
    ? data.checked_pages.map(Number)
    : [];
}

/** Read pages for several books in one request, by book id. Books without a row have no read pages. */
export async function getBooksProgress(userId: string, bookIds: string[]): Promise<Record<string, number[]>> {
  const { data, error } = await supabase
    .from("book_progress")
    .select("book_id, checked_pages")
    .eq("user_id", userId)
    .in("book_id", bookIds);
  if (error) throw error;
  return Object.fromEntries((data ?? []).map(row =>
    [row.book_id, Array.isArray(row.checked_pages) ? row.checked_pages.map(Number) : []]));
}

const MAX_ATTEMPTS = 8;
const lastSave = new Map<string, Promise<void>>();

/**
 * Marks one page as read or unread. All pages of a book are stored in one list, so the stored list is read first and only
 * this page is changed. The update applies only if the end of the list is still the same. If another tab or device
 * changed it in the meantime, the list is read again.
 */
export function saveBookPage(userId: string, bookId: string, page: number, isRead: boolean): Promise<void> {
  // Pages of the same book are saved one after the other, so fast clicks never compete with each other for the list.
  const key = `${userId}|${bookId}`;
  const save = (lastSave.get(key) ?? Promise.resolve())
    .catch(() => undefined)
    .then(() => updateStoredPages(userId, bookId, page, isRead));
  lastSave.set(key, save);
  return save;
}

async function updateStoredPages(userId: string, bookId: string, page: number, isRead: boolean) {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const stored = await supabase
      .from("book_progress")
      .select("checked_pages")
      .eq("user_id", userId)
      .eq("book_id", bookId)
      .maybeSingle();
    if (stored.error) throw stored.error;

    if (!stored.data) {
      const { error } = await supabase.from("book_progress")
        .insert({ user_id: userId, book_id: bookId, checked_pages: isRead ? [page] : [] });
      if (!error) return;
      if (error.code !== "23505") throw error;
      continue;
    }

    const pages: unknown[] = Array.isArray(stored.data.checked_pages) ? stored.data.checked_pages : [];
    if (pages.some(item => Number(item) === page) === isRead) return;
    const next = isRead ? [...pages, page] : pages.filter(item => Number(item) !== page);

    let update = supabase.from("book_progress").update({ checked_pages: next })
      .eq("user_id", userId).eq("book_id", bookId)
      .is(`checked_pages->>${pages.length}`, null);
    if (pages.length) update = update.eq(`checked_pages->>${pages.length - 1}`, String(pages[pages.length - 1]));
    const { data, error } = await update.select("book_id").maybeSingle();
    if (error) throw error;
    if (data) return;
  }
  throw new Error("Fremdriften ble endret et annet sted samtidig.");
}
