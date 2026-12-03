import { useEffect, useState } from "react";
import { getFeaturePublications } from "../services/subjects/subjectPublications";

export function useFeaturePublications(subjectId: string, attempt = 0) {
  const [result, setResult] = useState<{ subjectId: string; attempt: number; rows: Map<string, boolean> | null }>();
  useEffect(() => {
    if (!subjectId) return;
    const request = new AbortController();
    const finish = (rows: Map<string, boolean> | null) => {
      if (!request.signal.aborted) setResult({ subjectId, attempt, rows });
    };
    void getFeaturePublications(subjectId, request.signal).then(finish, () => finish(null));
    return () => request.abort();
  }, [subjectId, attempt]);
  return result?.subjectId === subjectId && result.attempt === attempt ? result.rows : undefined;
}
