import { useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext/AuthContext";

const key = (userId: string) => `teorem:recent-learning:${userId}`;
type RecentLearning = { subjectId: string; title: string; to: string };

export function readRecentLearning(userId?: string): RecentLearning | undefined {
  if (!userId) return;
  try {
    const value = JSON.parse(localStorage.getItem(key(userId)) ?? "null");
    if (value && typeof value.title === "string" && typeof value.subjectId === "string" &&
      typeof value.to === "string" && value.to.startsWith(`/fag/${encodeURIComponent(value.subjectId)}/`)) return value;
  } catch { /* The previous view is optional. */ }
}

export function useRememberLearning(subjectId?: string, title?: string | null) {
  const { user } = useContext(AuthContext);
  const { pathname, search } = useLocation();
  const userId = user?.id;
  useEffect(() => {
    if (!userId || !subjectId || !title) return;
    try {
      localStorage.setItem(key(userId), JSON.stringify({ subjectId, title, to: pathname + search }));
    } catch { /* Keep the learning view usable without browser storage. */ }
  }, [userId, subjectId, title, pathname, search]);
}
