// The themes of each TDT4160 lecture for the subject page. Used by scripts/generate-lecture-outlines.mjs only,
// so the app never loads this file.
//
// The lecture page lists the themes of each lecture in its CONTENT map, which is not exported. The order is read
// from that map, and the themes themselves from the forelesning-*/temaer.ts files.

type Theme = { id: number; label?: string; title: string };

type OutlineContext = {
  /** Loads a module of src/data through Vite. */
  load: (path: string) => Promise<Record<string, unknown>>;
  /** Reads a text file of src/data. */
  read: (path: string) => Promise<string>;
};

export async function lectureOutline({ load, read }: OutlineContext) {
  const home = await read("tdt4160-forelesninger/forside-oppstart.tsx");
  const themesByName: Record<string, Theme> = {};
  for (const match of home.matchAll(/from "\.\/(forelesning-[\w-]+)\/temaer"/g)) {
    Object.assign(themesByName, await load(`tdt4160-forelesninger/${match[1]}/temaer.ts`));
  }
  const contentBlock = home.match(/const CONTENT[^=]*= \{([\s\S]*?)\n\};/)?.[1];
  if (!contentBlock) throw new Error("Could not find the CONTENT map in the TDT4160 lecture page.");
  return Object.fromEntries([...contentBlock.matchAll(/^\s*(\w+): \{ themes: \[([^\]]*)\]/gm)].map(([, key, names]) => [
    key,
    numberInOrder(names.split(",").map(name => name.trim()).filter(Boolean).map(name => {
      const theme = themesByName[name];
      if (!theme) throw new Error(`Theme ${name} in TDT4160 ${key} was not found.`);
      return theme;
    })),
  ]));
}

// TDT4160 themes carry the learning-goal code as label (several themes can share 5.1), so the outline numbers
// them in order instead, as in TDT4120. Themes without a label, such as the summary, get no number.
function numberInOrder(themes: Theme[]) {
  let number = 0;
  return themes.map(theme => ({ id: theme.id, label: theme.label ? String(++number) : "", title: theme.title }));
}
