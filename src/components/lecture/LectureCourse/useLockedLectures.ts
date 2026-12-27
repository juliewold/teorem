import { useEffect, useState } from "react";
import { getLockedLectures } from "../../../services/content/contentAccess.ts";

// The lectures of a feature that the signed-in user may not read yet. Empty until the answer is known.
export function useLockedLectures(subjectId: string, featureId: string, keys: string[]): Set<string> {
  const keysKey = keys.join(",");
  const [result, setResult] = useState<{ id: string; locked: Set<string> }>();
  const id = `${subjectId}/${featureId}/${keysKey}`;

  useEffect(() => {
    let active = true;
    getLockedLectures(subjectId, featureId, keysKey ? keysKey.split(",") : [])
      .then(locked => { if (active) setResult({ id, locked }); })
      .catch(() => { if (active) setResult({ id, locked: new Set() }); });
    return () => { active = false; };
  }, [id, subjectId, featureId, keysKey]);

  return result?.id === id ? result.locked : new Set<string>();
}
