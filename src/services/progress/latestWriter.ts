export type WriteResult<V> = { saved: V; error?: unknown };

/**
 * Saves single values, one request at a time per field. If the value changes while a save is running, the newest value
 * is saved afterwards, so the last choice is always the one that ends up stored.
 * Returns null when a running save takes over the new value.
 */
export function createLatestWriter() {
  const running = new Map<string, { wanted: unknown }>();

  return async function write<V>(field: string, value: V, saved: V, save: (value: V) => Promise<void>): Promise<WriteResult<V> | null> {
    const active = running.get(field);
    if (active) {
      active.wanted = value;
      return null;
    }
    const entry: { wanted: unknown } = { wanted: value };
    running.set(field, entry);
    let confirmed = saved;
    try {
      while (entry.wanted !== confirmed) {
        const next = entry.wanted as V;
        try {
          await save(next);
          confirmed = next;
        } catch (error) {
          // A newer choice gets its own attempt. Otherwise the caller goes back to the stored value.
          if (entry.wanted === next) return { saved: confirmed, error };
        }
      }
      return { saved: confirmed };
    } finally {
      running.delete(field);
    }
  };
}
