// Regler for migrasjonene i supabase/migrations/ og for CI. Selve databasen bygges og testes av supabase/tests/run.py.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const DIR = "supabase/migrations";
const BASELINE = "20261222000000_baseline.sql";
const files = readdirSync(DIR).sort();
const read = (file) => readFileSync(file, "utf8");
const withoutComments = (sql) => sql.replace(/^\s*--.*$/gm, "");

test("hver migrasjon har et eget versjonsnummer på 14 siffer, og grunnskjemaet er først", () => {
  for (const file of files) assert.match(file, /^\d{14}_[a-z0-9_]+\.sql$/);
  const versions = files.map((file) => file.slice(0, 14));
  assert.equal(new Set(versions).size, versions.length);
  assert.equal(files[0], BASELINE);
});

test("grunnskjemaet er ikke endret", () => {
  const hash = createHash("sha256").update(read(`${DIR}/${BASELINE}`)).digest("hex");
  assert.equal(hash, "3d732ea97ca176f6afb9087b9d58f3b4e8152f18cdb74711f7436989ef8ead33", "Grunnskjemaet skal aldri redigeres. Lag en ny migrasjon.");
});

test("grunnskjemaet stopper før første endring når databasen er i bruk", () => {
  const statements = withoutComments(read(`${DIR}/${BASELINE}`)).trim();
  assert.match(statements, /^BEGIN;\s+DO \$\$\s+BEGIN\s+IF EXISTS \(SELECT 1 FROM pg_class/);
  assert.ok(statements.indexOf("RAISE EXCEPTION 'The baseline is only for an empty database") < statements.search(/ALTER|CREATE|GRANT/));
  assert.match(statements, /COMMIT;$/);
});

test("ingen kjørbar SQL bruker rollemedlemskap til CURRENT_USER, som krasjer Postgres", () => {
  const folders = [DIR, "supabase/tests/rules", "supabase/tests/behaviour"];
  for (const folder of folders) {
    for (const file of readdirSync(folder)) {
      assert.doesNotMatch(withoutComments(read(`${folder}/${file}`)), /\b(GRANT|REVOKE)\s+[\w", ]+\s+(TO|FROM)\s+(CURRENT_USER|CURRENT_ROLE|SESSION_USER)/i, file);
    }
  }
});

test("migrasjoner og testdata inneholder ingen kontoer, nøkler eller prosjektadresser", () => {
  for (const file of [...files.map((name) => `${DIR}/${name}`), "supabase/seed.sql"]) {
    assert.doesNotMatch(read(file), /[\w.]+@(?!example\.invalid)[\w-]+\.\w+|\b[a-z]{20}\.supabase\.co|eyJ[\w-]{10,}|sb_secret_|\bPASSWORD\s+'/i, file);
  }
});

test("CI kobler seg aldri til en ekstern database", () => {
  for (const file of readdirSync(".github/workflows")) {
    assert.doesNotMatch(read(`.github/workflows/${file}`), /--remote|--linked|--db-url|db push|supabase link|SUPABASE_ACCESS_TOKEN|SUPABASE_DB_PASSWORD|--compare-production/, file);
  }
});
