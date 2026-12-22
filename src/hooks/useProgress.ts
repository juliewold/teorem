import { useCallback, useContext, useMemo } from "react";
import { AuthContext } from "../context/AuthContext/AuthContext";
import { getAllProgress, type Progress, type ProgressItem } from "../services/progress/progressService";
import { useLoadedData } from "./useLoadedData";

const NO_ITEMS: ProgressItem[] = [];
const UNREAD: Progress = { completed: false, rating: 0 };

/** All saved progress for the signed-in user. Check `progressFailed` before showing a missing item as not started. */
export const useProgress = () => {
  const { user } = useContext(AuthContext);
  const userId = user?.id;
  const load = useCallback(() => getAllProgress(userId ?? ""), [userId]);
  const { status, value, reload } = useLoadedData(userId ?? null, load);
  const progressItems = value ?? NO_ITEMS;

  const byKey = useMemo(
    () => new Map(progressItems.map(item => [`${item.itemType}|${item.itemId}`, item])),
    [progressItems],
  );
  const getProgress = useCallback(
    (itemId: string, itemType = "resource"): Progress => byKey.get(`${itemType}|${itemId}`) ?? UNREAD,
    [byKey],
  );

  return {
    progressItems,
    isLoadingProgress: status === "loading",
    progressFailed: status === "error",
    reloadProgress: reload,
    getProgress,
  };
};
