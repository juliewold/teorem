import { useEffect, useState } from "react";
import { getLectureAccess, listSubjectOffers, NO_LECTURE_ACCESS, type LectureAccess, type SubjectOffer } from "../services/content/contentAccess.ts";

// The access state of some lectures for the signed-in user. Empty until the server has answered.
export function useLectureAccess(subjectId: string, featureId: string, keys: string[]): LectureAccess {
  const keysKey = keys.join(",");
  const id = `${subjectId}/${featureId}/${keysKey}`;
  const [result, setResult] = useState<{ id: string; access: LectureAccess }>();

  useEffect(() => {
    let active = true;
    getLectureAccess(subjectId, featureId, keysKey ? keysKey.split(",") : [])
      .then(access => { if (active) setResult({ id, access }); })
      .catch(() => { if (active) setResult({ id, access: NO_LECTURE_ACCESS }); });
    return () => { active = false; };
  }, [id, subjectId, featureId, keysKey]);

  return result?.id === id ? result.access : NO_LECTURE_ACCESS;
}

// The published offers of a subject. Undefined until the server has answered; an empty list when it cannot.
export function useSubjectOffers(subjectId: string): SubjectOffer[] | undefined {
  const [result, setResult] = useState<{ subjectId: string; offers: SubjectOffer[] }>();

  useEffect(() => {
    let active = true;
    listSubjectOffers(subjectId)
      .then(offers => { if (active) setResult({ subjectId, offers }); })
      .catch(() => { if (active) setResult({ subjectId, offers: [] }); });
    return () => { active = false; };
  }, [subjectId]);

  return result?.subjectId === subjectId ? result.offers : undefined;
}
