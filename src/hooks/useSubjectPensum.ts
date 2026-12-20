import { useEffect, useMemo, useState } from "react";
import { COURSE_LECTURES } from "../data/tdt4120-forelesninger/lectureIndex";
import { LECTURE_GROUPS, SUPPORT_NOS } from "../data/tdt4120-forelesninger/forelesning-grupper";
import { VISIBLE_LECTURES } from "../data/tdt4160-forelesninger/lectureIndex";
import { subjectConfig } from "../services/subjects/subjectConfig";
import { hasStaticLectures } from "../services/subjects/subjectContent";
import { loadCurriculumWorkspace } from "../services/subjects/curriculumWorkspaceService";
import type { CurriculumUnit } from "../services/subjects/curriculumContent";
import { groupUnitsByPart } from "../components/subjects/CurriculumLayout/curriculumContext";
import { LECTURE_OUTLINES } from "../data/lectureOutlines";

export type PensumItem = {
  id: string;
  /** Short label, such as F1 or 01. */
  code?: string;
  title: string;
  /** Path below /fag/<subjectId>/, used with the subject's link helper. */
  path: string;
  /** Database topics that belong to this item, used to show resource progress. */
  topicIds?: string[];
  /** The teaching themes of a lecture, so the reader can go straight to one. */
  themes?: PensumTheme[];
};

export type PensumTheme = {
  /** Theme number or label, such as 3 or 1.2. Empty for themes without a number, such as the summary. */
  label: string;
  title: string;
  path: string;
};

export type PensumGroup = {
  id: string;
  title: string;
  /** Accent colour for the group, one of the lecture-group tokens. */
  color?: string;
  /** Supporting material that is not ordinary exam curriculum. Shown apart from the pensum. */
  supporting?: boolean;
  /** A short note next to the group title, such as why the material is supporting. */
  note?: string;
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

function lectureThemes(subjectId: string, lectureKey: string, path: string): PensumTheme[] {
  return (LECTURE_OUTLINES[subjectId]?.[lectureKey] ?? []).map(theme => ({
    label: theme.label,
    title: theme.title,
    path: `${path}/${theme.id}`,
  }));
}

function tdt4120Item(lecture: { no: string; title: string }): PensumItem {
  const path = `forelesninger/f${lecture.no}`;
  return { id: `f${lecture.no}`, code: LECTURE_LABEL(lecture.no), title: lecture.title, path, themes: lectureThemes("tdt4120", lecture.no, path) };
}

function tdt4120Groups(): PensumGroup[] {
  const ready = new Map(COURSE_LECTURES.filter(lecture => lecture.ready).map(lecture => [lecture.no, lecture]));
  const items = (numbers: readonly string[]) => numbers.flatMap(no => {
    const lecture = ready.get(no);
    return lecture ? [tdt4120Item(lecture)] : [];
  });
  // The supporting lectures 2a and 2b are not ordinary exam curriculum, so they get their own group after the pensum.
  const groups: PensumGroup[] = LECTURE_GROUPS.map(group => ({ id: group.name, title: group.name, color: group.color, items: items(group.nos) }));
  groups.push({ id: "stottelitteratur", title: "Støttelitteratur", supporting: true, note: "Ikke ordinært eksamenspensum", items: items(SUPPORT_NOS) });
  return groups.filter(group => group.items.length > 0);
}

function tdt4160Groups(): PensumGroup[] {
  const items = VISIBLE_LECTURES.filter(lecture => lecture.ready).map(lecture => ({
    id: lecture.key,
    code: lecture.key.toUpperCase(),
    title: lecture.title,
    path: `forelesninger/${lecture.key}`,
    themes: lectureThemes("tdt4160", lecture.key, `forelesninger/${lecture.key}`),
  }));
  if (!items.length) return [];
  // «Forstå faget» is an introduction recommended before the first lecture. It is not a lecture, so it is
  // listed apart from the pensum. The path is FORSTA_FAGET_KEY in tdt4160-forelesninger/forsta-faget, which is not
  // imported here because that module carries the whole page (tests/subject-page-links.test.mjs checks it).
  return [
    { id: "forelesninger", title: "Forelesninger", items },
    { id: "stottelitteratur", title: "Støttelitteratur", supporting: true, note: "Anbefalt før forelesning 1",
      items: [{ id: "forsta-faget", title: "Forstå faget", path: "forelesninger/forsta-faget" }] },
  ];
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
