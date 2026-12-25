import { LECTURE_OUTLINES } from "../../subjects/generated/lectureOutlines.ts";

// The shape of the pensum on a subject page. A lecture module (src/subjects/<id>/lectures/pensum.ts) and the
// curriculum units of a subject both produce these groups.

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

/** The themes of one lecture, from the generated outline, linked below the lecture's path. */
export function lectureThemeItems(subjectId: string, lectureKey: string, path: string): PensumTheme[] {
  return (LECTURE_OUTLINES[subjectId]?.[lectureKey] ?? []).map(theme => ({
    label: theme.label,
    title: theme.title,
    path: `${path}/${theme.id}`,
  }));
}
