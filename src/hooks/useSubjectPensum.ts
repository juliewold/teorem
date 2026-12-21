import { useEffect, useMemo, useState } from "react";
import { loadLecturePensum } from "../services/subjects/lectureApps";
import { hasLectureModule } from "../services/subjects/subjectContent";
import { loadCurriculumWorkspace } from "../services/subjects/curriculumWorkspaceService";
import type { CurriculumUnit } from "../services/subjects/curriculumContent";
import type { PensumGroup } from "../services/subjects/pensum";
import { groupUnitsByPart } from "../components/subjects/CurriculumLayout/curriculumContext";

export type { PensumGroup, PensumItem, PensumTheme } from "../services/subjects/pensum";

export type PensumStructure = {
  groups: PensumGroup[];
  /** Path below /fag/<subjectId>/ for the full structure view. */
  allPath: string;
  /** Whether the reader can mark items as reviewed. Only curriculum units can be marked. */
  trackable: boolean;
  loading: boolean;
  error: boolean;
};

function unitGroups(units: CurriculumUnit[]): PensumGroup[] {
  return groupUnitsByPart(units).map((part, index) => ({
    id: `part-${index}`,
    title: part.name ?? "Temaer",
    items: part.units.map(unit => ({
      id: unit.id,
      code: unit.number || undefined,
      title: unit.title,
      path: `tema/pensum/${unit.id}`,
      topicIds: unit.topicIds,
    })),
  }));
}

/**
 * The pensum structure of a subject: the lecture list of a subject with a lecture module (its own pensum.ts),
 * otherwise the curriculum units (database topics grouped by part). Units are only loaded when enabled,
 * so the structure is not fetched for users who may not see it.
 */
export function useSubjectPensum(subjectId: string, enabled: boolean): PensumStructure {
  const lectures = hasLectureModule(subjectId);
  const [lecturePensum, setLecturePensum] = useState<{ subjectId: string; groups: PensumGroup[] }>();
  const [units, setUnits] = useState<CurriculumUnit[]>();
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!lectures) return;
    let cancelled = false;
    loadLecturePensum(subjectId)
      .then(groups => { if (!cancelled) setLecturePensum({ subjectId, groups: groups ?? [] }); })
      .catch(loadError => {
        console.error("Kunne ikke hente forelesningslisten:", loadError);
        if (!cancelled) setError(true);
      });
    return () => { cancelled = true; };
  }, [lectures, subjectId]);

  useEffect(() => {
    if (lectures || !enabled) return;
    let cancelled = false;
    loadCurriculumWorkspace(subjectId)
      .then(workspace => { if (!cancelled) setUnits(workspace.units); })
      .catch(loadError => {
        console.error("Kunne ikke hente pensumstrukturen:", loadError);
        if (!cancelled) setError(true);
      });
    return () => { cancelled = true; };
  }, [enabled, lectures, subjectId]);

  return useMemo<PensumStructure>(() => {
    if (lectures) {
      const loaded = lecturePensum?.subjectId === subjectId;
      return {
        groups: loaded ? lecturePensum.groups : [],
        allPath: "forelesninger",
        trackable: false,
        loading: !loaded && !error,
        error,
      };
    }
    return {
      groups: units ? unitGroups(units) : [],
      allPath: "tema",
      trackable: true,
      loading: enabled && !units && !error,
      error,
    };
  }, [enabled, error, lecturePensum, lectures, subjectId, units]);
}
