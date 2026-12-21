// The themes of each TDT4120 lecture for the subject page. Used by scripts/generate-lecture-outlines.mjs only,
// so the app never loads this file.
import { getLectures } from "./registry";

type RegistryTheme = { id: number; nummer?: number | string; numbered?: boolean; title: string };

export function lectureOutline(): Record<string, { id: number; label: string; title: string }[]> {
  // TDT4120 shows the theme number (nummer, otherwise the ID). Themes with numbered: false have no number.
  const lectures = getLectures() as Record<string, { themes?: RegistryTheme[] }>;
  return Object.fromEntries(Object.entries(lectures).map(([no, lecture]) => [
    no,
    (lecture.themes ?? []).map(theme => ({
      id: theme.id,
      label: theme.numbered === false ? "" : String(theme.nummer ?? theme.id),
      title: theme.title,
    })),
  ]));
}
