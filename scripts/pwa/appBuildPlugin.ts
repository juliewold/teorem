import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Plugin } from "vite";

/**
 * The number of a build. The app compares its own with /version.json to see that a new version is deployed.
 *
 * In CI it is made from the commit and from what else goes into the build, so that GitHub Pages and Cloudflare give the
 * same deploy the same number. A new commit, a changed setting or a newly published subject gives a new one.
 */
export function createBuildId(inputs: unknown, commit = process.env.GITHUB_SHA, now = Date.now()) {
  if (!commit) return `local-${now.toString(36)}`;
  return `${commit.slice(0, 8)}-${createHash("sha256").update(JSON.stringify(inputs)).digest("hex").slice(0, 8)}`;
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
