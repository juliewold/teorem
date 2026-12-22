import { useCallback, useContext } from "react";
import { AuthContext } from "../context/AuthContext/AuthContext";
import { getBookProgress, saveBookPage } from "../services/progress/bookProgressService";
import { useSavedData } from "./useSavedData";

const NO_PAGES: number[] = [];

export function useBookProgress(bookId: string) {
  const { user } = useContext(AuthContext);
  const userId = user?.id;
  const load = useCallback(() => getBookProgress(userId ?? "", bookId), [userId, bookId]);
  const { status, value, reload, save, saveFailed } = useSavedData(userId && bookId ? `${userId}|${bookId}` : null, load);
  const checkedPages = value ?? NO_PAGES;

  const togglePage = async (page: number) => {
    if (!userId) return;
    const isRead = checkedPages.includes(page);
    await save({
      field: String(page),
      value: !isRead,
      previous: isRead,
      apply: (pages, read) => read ? [...pages.filter(item => item !== page), page] : pages.filter(item => item !== page),
      save: read => saveBookPage(userId, bookId, page, read),
    });
  };

  return { checkedPages, togglePage, isLoading: status === "loading", loadFailed: status === "error", reload, saveFailed };
}
