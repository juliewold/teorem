// The themes of each TDT4109 lecture for the subject page. Used by scripts/generate-lecture-outlines.mjs only,
// so the app never loads this file. The themes come from CONTENT in innhold.ts, which the lecture pages use as well.

type Theme = { id: number; label: string; title: string };
type OutlineContext = { load: (path: string) => Promise<Record<string, unknown>> };

export async function lectureOutline({ load }: OutlineContext) {
  const { CONTENT } = await load("tdt4109/lectures/innhold.ts") as { CONTENT: Record<string, { themes: Theme[] }> };
  return Object.fromEntries(Object.entries(CONTENT).map(([key, { themes }]) => {
    let number = 0;
    return [key, themes.map(theme => ({ id: theme.id, label: theme.label ? String(++number) : "", title: theme.title }))];
  }));
}
