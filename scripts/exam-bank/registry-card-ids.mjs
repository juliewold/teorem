// Lists the exam bank card ids of the TDT4120 subject registry, the same cards the app shows.
// Use it to keep exam_bank_card_subjects in step with the registry (see database/README.md).
//
//   node scripts/exam-bank/registry-card-ids.mjs          JSON array of ids
//   node scripts/exam-bank/registry-card-ids.mjs --sql    VALUES rows for exam_bank_card_subjects
//
// Needs no database and no Supabase settings: the registry is bundled with placeholder values.
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const registry = join(root, "src/data/tdt4120-forelesninger/registry.ts");
const subjectId = "tdt4120";
const marker = "CARD_IDS ";

const dir = await mkdtemp(join(tmpdir(), "exam-bank-ids-"));
try {
  const entry = join(dir, "entry.ts");
  await writeFile(entry, [
    `import { getExamCards } from ${JSON.stringify(registry)};`,
    `const ids = (getExamCards() as { id: string }[]).map((card) => card.id);`,
    `console.log(${JSON.stringify(marker)} + JSON.stringify(ids));`,
  ].join("\n"));

  await build({
    root,
    logLevel: "error",
    configFile: false,
    define: {
      "import.meta.env.VITE_SUPABASE_URL": JSON.stringify("https://example.invalid"),
      "import.meta.env.VITE_SUPABASE_ANON_KEY": JSON.stringify("placeholder"),
      "import.meta.env.VITE_API_URL": JSON.stringify("https://example.invalid"),
    },
    build: {
      ssr: entry,
      outDir: join(dir, "out"),
      emptyOutDir: true,
      minify: false,
      rollupOptions: { output: { entryFileNames: "entry.mjs" } },
    },
    ssr: { noExternal: true },
  });

  const { execFileSync } = await import("node:child_process");
  const output = execFileSync(process.execPath, [join(dir, "out", "entry.mjs")], { encoding: "utf8" });
  const line = output.split("\n").find((l) => l.startsWith(marker));
  if (!line) throw new Error("registry did not print card ids");
  const ids = [...new Set(JSON.parse(line.slice(marker.length)))].sort();

  if (process.argv.includes("--sql")) {
    console.log(ids.map((id) => `  ('${id}', '${subjectId}')`).join(",\n"));
  } else {
    console.log(JSON.stringify(ids, null, 2));
  }
} finally {
  await rm(dir, { recursive: true, force: true });
}
