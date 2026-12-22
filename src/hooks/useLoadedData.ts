import { useCallback, useEffect, useState } from "react";

/** "idle" means there is nothing to load, such as when nobody is signed in. An error is never the same as empty data. */
export type LoadStatus = "idle" | "loading" | "ready" | "error";

type Loaded<T> = { key: string; failed: false; value: T } | { key: string; failed: true };

/**
 * Loads data that belongs to a key, such as a user and a subject. Data for another key is never returned, and a late
 * answer for an old key is ignored. The key must name everything `load` depends on, and `load` must be memoised.
 */
export function useLoadedData<T>(key: string | null, load: () => Promise<T>) {
  const [loaded, setLoaded] = useState<Loaded<T> | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (key === null) return;
    let current = true;
    load().then(value => {
      if (current) setLoaded({ key, failed: false, value });
    }).catch((error: unknown) => {
      console.error("Kunne ikke hente data:", error);
      if (current) setLoaded({ key, failed: true });
    });
    return () => { current = false; };
  }, [key, load, attempt]);

  const reload = useCallback(() => {
    setLoaded(null);
    setAttempt(value => value + 1);
  }, []);

  /** Changes the loaded data. Does nothing if the data has not loaded, or now belongs to another key. */
  const change = useCallback((update: (value: T) => T) => {
    setLoaded(current => current && !current.failed && current.key === key
      ? { ...current, value: update(current.value) } : current);
  }, [key]);

  const active = key !== null && loaded?.key === key ? loaded : null;
  const status: LoadStatus = key === null ? "idle" : !active ? "loading" : active.failed ? "error" : "ready";
  return { status, value: active && !active.failed ? active.value : undefined, reload, change };
}
