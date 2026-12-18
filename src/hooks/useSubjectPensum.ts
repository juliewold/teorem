import { useEffect, useMemo, useState } from "react";
import { COURSE_LECTURES } from "../data/tdt4120-forelesninger/lectureIndex";
import { LECTURE_GROUPS, SUPPORT_NOS } from "../data/tdt4120-forelesninger/forelesning-grupper";
import { VISIBLE_LECTURES } from "../data/tdt4160-forelesninger/lectureIndex";
import { subjectConfig } from "../services/subjects/subjectConfig";
import { hasStaticLectures } from "../services/subjects/subjectContent";
import { loadCurriculumWorkspace } from "../services/subjects/curriculumWorkspaceService";
import type { CurriculumUnit } from "../services/subjects/curriculumContent";
import { groupUnitsByPart } from "../components/subjects/CurriculumLayout/curriculumContext";

export type PensumItem = {
  id: string;
  /** Short label, such as F1 or 01. */
  code?: string;
  title: string;
  /** Path below /fag/<subjectId>/, used with the subject's link helper. */
  path: string;
  /** Database topics that belong to this item, used to show resource progress. */
  topicIds?: string[];
};

export type PensumGroup = {
  id: string;
  title: string;
  /** Accent colour for the group, one of the lecture-group tokens. */
  color?: string;
  items: PensumItem[];
};

export type PensumStructure = {
  groups: PensumGroup[];
  /** Path below /fag/<subjectId>/ for the full structure view. */
  allPath: string;
  /** Whether the reader can mark items as reviewed. Only curriculum units can be marked. */
  trackable: boolean;
  loading: boolean;
  error: boolean;
};

const LECTURE_LABEL = (no: string) => `F${no}`;

function tdt4120Groups(): PensumGroup[] {
  const ready = new Map(COURSE_LECTURES.filter(lecture => lecture.ready).map(lecture => [lecture.no, lecture]));
  return LECTURE_GROUPS.map(group => {
    // The supporting lectures 2a and 2b belong to the first group, as in the lecture overview.
    const numbers = group.name === "Grunnleggende" ? [...group.nos, ...SUPPORT_NOS] : group.nos;
    const items = numbers.flatMap(no => {
      const lecture = ready.get(no);
      return lecture ? [{ id: `f${no}`, code: LECTURE_LABEL(no), title: lecture.title, path: `forelesninger/f${no}` }] : [];
    });
    return { id: group.name, title: group.name, color: group.color, items };
  }).filter(group => group.items.length > 0);
}

function tdt4160Groups(): PensumGroup[] {
  const items = VISIBLE_LECTURES.filter(lecture => lecture.ready).map(lecture => ({
    id: lecture.key,
    code: lecture.key.toUpperCase(),
    title: lecture.title,
    path: `forelesninger/${lecture.key}`,
  }));
  return items.length ? [{ id: "forelesninger", title: "Forelesninger", items }] : [];
}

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
 * The pensum structure of a subject: lectures for the courses with a lecture module,
 * otherwise the curriculum units (database topics grouped by part). Units are only loaded when enabled,
 * so the structure is not fetched for users who may not see it.
 */
export function useSubjectPensum(subjectId: string, enabled: boolean): PensumStructure {
  const lectureApp = subjectConfig(subjectId).lectureApp;
  const mode = hasStaticLectures(subjectId) ? "tdt4120" : lectureApp === "tdt4160" ? "tdt4160" : "units";
  const [units, setUnits] = useState<CurriculumUnit[]>();
  const [error, setError] = useState(false);

  useEffect(() => {
    if (mode !== "units" || !enabled) return;
    let cancelled = false;
    loadCurriculumWorkspace(subjectId)
      .then(workspace => { if (!cancelled) setUnits(workspace.units); })
      .catch(loadError => {
        console.error("Kunne ikke hente pensumstrukturen:", loadError);
        if (!cancelled) setError(true);
      });
    return () => { cancelled = true; };
  }, [enabled, mode, subjectId]);

  return useMemo<PensumStructure>(() => {
    if (mode === "tdt4120") return { groups: tdt4120Groups(), allPath: "forelesninger", trackable: false, loading: false, error: false };
    if (mode === "tdt4160") return { groups: tdt4160Groups(), allPath: "forelesninger", trackable: false, loading: false, error: false };
    return {
      groups: units ? unitGroups(units) : [],
      allPath: "tema",
      trackable: true,
      loading: enabled && !units && !error,
      error,
    };
  }, [enabled, error, mode, units]);
}
