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
      const byFile = new Map(chunks.map(chunk => [chunk.fileName, chunk]));

      // What the public site can reach from its own entry. Anything else is only needed by protected modules.
      const reachable = new Set<string>();
      const queue = publicChunks.filter(chunk => chunk.isEntry).map(chunk => chunk.fileName);
      while (queue.length) {
        const file = queue.pop() as string;
        if (reachable.has(file) || protectedFiles.has(file)) continue;
        reachable.add(file);
        const chunk = byFile.get(file);
        for (const next of [...(chunk?.imports ?? []), ...(chunk?.dynamicImports ?? [])]) queue.push(next);
      }
      // Shared code that only protected modules use. It is packaged with them and never written to the public output.
      const parts = new Set(chunks.filter(chunk => !protectedFiles.has(chunk.fileName) && !reachable.has(chunk.fileName))
        .map(chunk => chunk.fileName));

      for (const chunk of publicChunks) {
        if ([...chunk.imports, ...chunk.dynamicImports].some(file => protectedFiles.has(file) || parts.has(file))) {
          throw new Error(`Public chunk ${chunk.fileName} imports protected code.`);
        }
        for (const file of [...protectedFiles, ...parts]) {
          if (chunk.code.includes(file)) throw new Error(`Public chunk ${chunk.fileName} refers to ${file}.`);
        }
      }

      const publicCss = new Set(publicChunks.flatMap(chunk => [...(chunk.viteMetadata?.importedCss ?? [])]));
      for (const chunk of protectedChunks) {
        for (const css of chunk.viteMetadata?.importedCss ?? []) {
          if (!publicCss.has(css)) throw new Error(`Protected module ${chunk.name} has its own stylesheet ${css}. Move it into the module or share it publicly.`);
        }
      }

      const out = resolve(process.cwd(), PROTECTED_OUTPUT);
      mkdirSync(resolve(out, "parts"), { recursive: true });
      const written = new Set<string>();
      const manifest: Array<{
        subjectId: string; featureId: string; itemId: string; file: string; sha256: string;
        parts: Array<{ name: string; file: string; sha256: string }>;
      }> = [];

      for (const chunk of protectedChunks) {
        const [key, module] = entries.find(([key]) => entryName(key) === chunk.name) ?? [];
        if (!module) throw new Error(`No manifest entry for ${chunk.name}.`);
        if (!chunk.exports.includes("content")) throw new Error(`Protected module ${key} does not export content. Exports: ${JSON.stringify(chunk.exports)}`);

        // The parts this module needs, found by walking its imports through the non-public chunks.
        const needed = new Set<string>();
        const walk = [...chunk.imports, ...chunk.dynamicImports];
        while (walk.length) {
          const file = walk.pop() as string;
          if (!parts.has(file) || needed.has(file)) continue;
          needed.add(file);
          const next = byFile.get(file);
          for (const more of [...(next?.imports ?? []), ...(next?.dynamicImports ?? [])]) walk.push(more);
        }
        const moduleParts = [...needed].sort().map(file => {
          const part = byFile.get(file) as OutputChunk;
          const name = file.split("/").pop() as string;
          if (!written.has(name)) {
            writeFileSync(resolve(out, "parts", name), part.code);
            written.add(name);
          }
          return { name, file: `parts/${name}`, sha256: createHash("sha256").update(part.code).digest("hex") };
        });

        const file = `${chunk.name}.js`;
        writeFileSync(resolve(out, file), chunk.code);
        manifest.push({
          subjectId: module.subjectId,
          featureId: module.featureId,
          itemId: module.itemId,
          file,
          sha256: createHash("sha256").update(chunk.code).digest("hex"),
          parts: moduleParts,
        });
      }
      writeFileSync(resolve(out, "manifest.json"), JSON.stringify(manifest, null, 2));

      // Everything packaged above leaves the public output.
      for (const chunk of protectedChunks) delete bundle[chunk.fileName];
      for (const file of parts) delete bundle[file];
    },
  };
}
