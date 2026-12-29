// Koden i editoren lagres i nettleseren, per bruker og fag, så en delt maskin ikke viser koden til en annen konto.
// Lagring kan være slått av eller full. Da virker editoren som før, men koden huskes ikke.

type Lager = Pick<Storage, "getItem" | "setItem">;

export type StoredWork = { code: string; inputs: string };

export const workKey = (userId: string, subjectId: string, language: string) =>
  `teorem:code-editor:${userId}:${subjectId}:${language}`;

export function readWork(storage: Lager, key: string): StoredWork | null {
  try {
    const value = JSON.parse(storage.getItem(key) ?? "null") as Partial<StoredWork> | null;
    if (typeof value?.code !== "string") return null;
    return { code: value.code, inputs: typeof value.inputs === "string" ? value.inputs : "" };
  } catch {
    return null;
  }
}

export function writeWork(storage: Lager, key: string, work: StoredWork): boolean {
  try {
    storage.setItem(key, JSON.stringify(work));
    return true;
  } catch {
    return false;
  }
}
