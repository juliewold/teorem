import { useEffect, useState } from "react";

import {
  getSubjectContentCounts,
  type SubjectContentCounts,
} from "../services/subjects/subjectContentCountService";

type LoadedCounts = {
  subjectId: string;
  counts: SubjectContentCounts;
};

// Returns null while loading or after a failed check. Callers treat null as "unknown".
export const useSubjectContentCounts = (subjectId: string | undefined, refreshKey = 0) => {
  const [loaded, setLoaded] = useState<LoadedCounts | null>(null);

  useEffect(() => {
    if (!subjectId) {
      return;
    }

    let isCurrent = true;

    const loadCounts = async () => {
      try {
        const counts = await getSubjectContentCounts(subjectId);

        if (isCurrent) {
          setLoaded({ subjectId, counts });
        }
      } catch (error) {
        console.error("Kunne ikke sjekke innholdet i faget:", error);

        if (isCurrent) {
          setLoaded(null);
        }
      }
    };

    loadCounts();

    return () => {
      isCurrent = false;
    };
  }, [subjectId, refreshKey]);

  return loaded && loaded.subjectId === subjectId ? loaded.counts : null;
};
