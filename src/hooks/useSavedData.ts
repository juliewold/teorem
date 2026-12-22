import { useCallback, useState } from "react";
import { createLatestWriter } from "../services/progress/latestWriter";
import { useLoadedData } from "./useLoadedData";

type Change<T, V> = {
  /** Names the single value that changes, such as a page or a rating. Changes to different fields do not affect each other. */
  field: string;
  value: V;
  previous: V;
  apply: (data: T, value: V) => T;
  save: (value: V) => Promise<void>;
};

/**
 * User data that is shown at once and saved in the background. Nothing can be saved before the stored data has loaded,
 * and a failed save only puts back the one value it belongs to.
 */
export function useSavedData<T>(key: string | null, load: () => Promise<T>) {
  const { status, value, reload, change } = useLoadedData(key, load);
  const [write] = useState(createLatestWriter);
  const [failedKey, setFailedKey] = useState<string | null>(null);

  const save = useCallback(async <V>({ field, value: next, previous, apply, save: store }: Change<T, V>) => {
    if (key === null || status !== "ready") return;
    setFailedKey(null);
    change(data => apply(data, next));
    const result = await write(`${key}|${field}`, next, previous, store);
    if (!result?.error) return;
    console.error("Kunne ikke lagre:", result.error);
    change(data => apply(data, result.saved));
    setFailedKey(key);
  }, [change, key, status, write]);

  return { status, value, reload, save, saveFailed: failedKey !== null && failedKey === key };
}
