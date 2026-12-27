// Stores the built protected modules in the database. Local use only: the target must be a local Supabase stack.
// Usage: node scripts/content-protection/publish.mjs  (reads protected-build/ and ~/.teorem-pilot/service.env)
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const build = join(process.cwd(), "protected-build");
const manifest = JSON.parse(readFileSync(join(build, "manifest.json"), "utf8"));
const envFile = process.env.TEOREM_PILOT_ENV ?? join(homedir(), ".teorem-pilot", "service.env");
const env = Object.fromEntries(readFileSync(envFile, "utf8").split("\n").filter(line => line.includes("="))
  .map(line => line.split(/=(.*)/s).slice(0, 2)));

const url = new URL(env.SUPABASE_URL);
if (!["127.0.0.1", "localhost"].includes(url.hostname)) {
  throw new Error("Protected modules may only be published to a local stack in this phase.");
}
if (!readdirSync(build).length) throw new Error("protected-build/ is empty. Run the build first.");

async function upsert(row) {
  const response = await fetch(`${url.origin}/rest/v1/protected_modules?on_conflict=subject_id,feature_id,item_id,part`, {
    method: "POST",
    headers: {
      apikey: env.SERVICE_KEY,
      Authorization: `Bearer ${env.SERVICE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify(row),
  });
  if (!response.ok) throw new Error(`Publishing ${row.item_id} ${row.part || "module"} failed with HTTP ${response.status}.`);
}

// Each module is stored with its shared parts. A part is stored under its chunk name, with part set to that name.
for (const entry of manifest) {
  const source = readFileSync(join(build, entry.file), "utf8");
  const sha256 = createHash("sha256").update(source).digest("hex");
  if (sha256 !== entry.sha256) throw new Error(`${entry.file} changed after the build.`);
  const base = { subject_id: entry.subjectId, feature_id: entry.featureId, item_id: entry.itemId };
  await upsert({ ...base, part: "", source, source_sha256: sha256 });
  for (const part of entry.parts) {
    const partSource = readFileSync(join(build, part.file), "utf8");
    const partSha = createHash("sha256").update(partSource).digest("hex");
    if (partSha !== part.sha256) throw new Error(`${part.file} changed after the build.`);
    await upsert({ ...base, part: part.name, source: partSource, source_sha256: partSha });
  }
  console.log(`published ${entry.subjectId}/${entry.featureId}/${entry.itemId} (${source.length} bytes, ${entry.parts.length} shared parts)`);
}
