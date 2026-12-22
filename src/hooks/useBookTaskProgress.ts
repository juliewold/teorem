import { useCallback, useContext } from "react";
import { AuthContext } from "../context/AuthContext/AuthContext";
import { getCompletedBookTaskIds, setBookTaskCompleted } from "../services/study/booksService";
import { useSavedData } from "./useSavedData";

const NO_TASKS: string[] = [];

export function useBookTaskProgress() {
  const { user } = useContext(AuthContext);
  const userId = user?.id;
  const load = useCallback(() => getCompletedBookTaskIds(userId ?? ""), [userId]);
  const { status, value, reload, save, saveFailed } = useSavedData(userId ?? null, load);
  const completedTaskIds = value ?? NO_TASKS;

  const toggleTask = async (taskId: string) => {
    if (!userId) return;
    const isCompleted = completedTaskIds.includes(taskId);
    await save({
      field: taskId,
      value: !isCompleted,
      previous: isCompleted,
      apply: (ids, completed) => completed ? [...ids.filter(id => id !== taskId), taskId] : ids.filter(id => id !== taskId),
      save: completed => setBookTaskCompleted(userId, taskId, completed),
    });
  };

  return { completedTaskIds, toggleTask, isLoading: status === "loading", loadFailed: status === "error", reload, saveFailed };
}
