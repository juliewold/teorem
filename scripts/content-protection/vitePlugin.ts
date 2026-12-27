// Build step for protected lecture modules. Each module is built as its own entry. The entry is removed from dist and
// written to protected-build/, from where publish.mjs stores it in the database. The build refuses any layout where a
// public file would contain or import protected code.
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import type { OutputBundle, OutputChunk } from "rolldown";
import { PROTECTED_MODULES } from "../../src/services/content/protectedManifest.ts";

export const PROTECTED_OUTPUT = "protected-build";
const ENTRY_PREFIX = "protected-";

export function entryName(key: string) {
  return ENTRY_PREFIX + key.replace(/[^a-z0-9]+/gi, "-");
}

export function protectedModules(): Plugin {
  const entries = Object.entries(PROTECTED_MODULES);
  return {
    name: "teorem-protected-modules",
    apply: "build",
    config() {
      const input: Record<string, string> = { main: resolve(process.cwd(), "index.html") };
      for (const [key, module] of entries) input[entryName(key)] = resolve(process.cwd(), module.entry);
      return { build: { rollupOptions: { input, preserveEntrySignatures: "exports-only" } } };
    },
    generateBundle(_options, bundle: OutputBundle) {
      const chunks = Object.values(bundle).filter((file): file is OutputChunk => file.type === "chunk");
      const protectedChunks = chunks.filter(chunk => chunk.isEntry && chunk.name.startsWith(ENTRY_PREFIX));
      if (protectedChunks.length !== entries.length) {
        throw new Error(`Expected ${entries.length} protected entries in the build, found ${protectedChunks.length}.`);
      }
      const protectedFiles = new Set(protectedChunks.map(chunk => chunk.fileName));
      const publicChunks = chunks.filter(chunk => !protectedFiles.has(chunk.fileName));

      // Every public file must be reachable from the public entry without passing through a protected module. A chunk that
      // only protected modules use would otherwise be served to everyone.
      const byFile = new Map(chunks.map(chunk => [chunk.fileName, chunk]));
      const reachable = new Set<string>();
      const queue = [...publicChunks.filter(chunk => chunk.name === "main").map(chunk => chunk.fileName)];
      while (queue.length) {
        const file = queue.pop() as string;
        if (reachable.has(file) || protectedFiles.has(file)) continue;
        reachable.add(file);
        const chunk = byFile.get(file);
        for (const next of [...(chunk?.imports ?? []), ...(chunk?.dynamicImports ?? [])]) queue.push(next);
      }
      for (const chunk of publicChunks) {
        if (chunk.dynamicImports.some(file => protectedFiles.has(file)) || chunk.imports.some(file => protectedFiles.has(file))) {
          throw new Error(`Public chunk ${chunk.fileName} imports a protected module.`);
        }
        for (const file of protectedFiles) {
          if (chunk.code.includes(file)) throw new Error(`Public chunk ${chunk.fileName} refers to ${file}.`);
        }
        if (!reachable.has(chunk.fileName)) {
          throw new Error(`Chunk ${chunk.fileName} is only used by protected modules and would be served publicly.`);
        }
      }

      const publicCss = new Set(publicChunks.flatMap(chunk => [...(chunk.viteMetadata?.importedCss ?? [])]));
      for (const chunk of protectedChunks) {
        for (const css of chunk.viteMetadata?.importedCss ?? []) {
          if (!publicCss.has(css)) throw new Error(`Protected module ${chunk.name} has its own stylesheet ${css}. Move it into the module or share it publicly.`);
        }
      }

      mkdirSync(resolve(process.cwd(), PROTECTED_OUTPUT), { recursive: true });
      const manifest: Array<{ subjectId: string; featureId: string; itemId: string; file: string; sha256: string }> = [];
      for (const chunk of protectedChunks) {
        const [key, module] = entries.find(([key]) => entryName(key) === chunk.name) ?? [];
        if (!module) throw new Error(`No manifest entry for ${chunk.name}.`);
        if (!chunk.exports.includes("content")) throw new Error(`Protected module ${key} does not export content. Exports: ${JSON.stringify(chunk.exports)}`);
        const file = `${chunk.name}.js`;
        writeFileSync(resolve(process.cwd(), PROTECTED_OUTPUT, file), chunk.code);
        manifest.push({
          subjectId: module.subjectId,
          featureId: module.featureId,
          itemId: module.itemId,
          file,
          sha256: createHash("sha256").update(chunk.code).digest("hex"),
        });
        delete bundle[chunk.fileName];
      }
      writeFileSync(resolve(process.cwd(), PROTECTED_OUTPUT, "manifest.json"), JSON.stringify(manifest, null, 2));
    },
  };
}
