import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Plugin } from "vite";

/** One number per build. The app compares its own with /version.json to see that a new version is deployed. */
export function createBuildId(commit = process.env.GITHUB_SHA, now = Date.now()) {
  return `${commit ? commit.slice(0, 8) : "local"}-${now.toString(36)}`;
}

/** Writes dist/version.json and puts the build number into the service worker, so both change with every deploy. */
export function appBuild(buildId: string): Plugin {
  return {
    name: "teorem-app-build",
    apply: "build",
    async writeBundle({ dir }) {
      if (!dir) throw new Error("Missing output directory for the app build number.");
      const worker = join(dir, "sw.js");
      const source = await readFile(worker, "utf8");
      if (!source.includes('"__APP_BUILD__"')) throw new Error("Missing build marker in sw.js.");
      await writeFile(worker, source.replace('"__APP_BUILD__"', () => JSON.stringify(buildId)));
      await writeFile(join(dir, "version.json"), `${JSON.stringify({ build: buildId })}\n`);
    },
  };
}
