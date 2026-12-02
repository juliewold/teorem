import { useEffect, useState } from "react";
import { getSubjectPublications } from "../services/subjects/subjectPublications";

export const useSubjectAvailability = (subjectIds: string[]) => {
  const key = [...new Set(subjectIds)].sort().join(",");
  const [state, setState] = useState<{ key: string; publications: Map<string, boolean> | null }>();

  useEffect(() => {
    if (!key) return;
    const request = new AbortController();
    void getSubjectPublications(key.split(","), request.signal).then(publications => {
      if (!request.signal.aborted) setState({ key, publications });
    }).catch(() => { if (!request.signal.aborted) setState({ key, publications: null }); });
    return () => request.abort();
  }, [key]);

  return {
    isChecked: !key || state?.key === key,
    isAvailable: (subjectId: string) => state?.key === key && state.publications?.get(subjectId) === true,
  };
};
