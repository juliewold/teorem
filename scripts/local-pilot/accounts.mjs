// Creates the synthetic pilot accounts once. Passwords are random and written to a file outside the repository.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { randomBytes } from "node:crypto";

const pilotDir = process.env.TEOREM_PILOT_DIR ?? join(homedir(), ".teorem-pilot");
const env = Object.fromEntries(readFileSync(join(pilotDir, "service.env"), "utf8").split("\n").filter(Boolean)
  .map(line => line.split(/=(.*)/s).slice(0, 2)));
const accountsFile = join(pilotDir, "accounts.txt");
if (existsSync(accountsFile)) {
  console.log(`Accounts already exist. Their passwords are in ${accountsFile}.`);
  process.exit(0);
}

const accounts = [
  { username: "pilot-elev", role: "user", label: "elev uten kjøp" },
  { username: "pilot-betalt", role: "user", label: "elev med tilgang fra kjøp" },
  { username: "pilot-admin", role: "admin", label: "administrator" },
];
const lines = [];
for (const account of accounts) {
  const email = `${account.username}@example.invalid`;
  const password = randomBytes(12).toString("hex");
  const response = await fetch(`${env.SUPABASE_URL}/auth/v1/admin/users`, {
    method: "POST",
    headers: { apikey: env.SERVICE_KEY, Authorization: `Bearer ${env.SERVICE_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, email_confirm: true }),
  });
  const created = await response.json();
  if (!created.id) throw new Error(`Could not create ${account.username}: ${JSON.stringify(created)}`);
  execFileSync("psql", [env.DB_URL, "-X", "-q", "-v", "ON_ERROR_STOP=1", "-c",
    `UPDATE public.profiles SET username = '${account.username}', role = '${account.role}' WHERE id = '${created.id}';`]);
  lines.push(`${account.username} | ${account.label} | ${email} | ${password}`);
}
execFileSync("psql", [env.DB_URL, "-X", "-q", "-v", "ON_ERROR_STOP=1", "-c", `
  INSERT INTO public.content_access_grants (user_id, offer_id, source_type, source_id, status, note)
  SELECT p.id, 'tdt4109-f3-f12', 'manual', 'pilot', 'active', 'Lokal testtildeling'
  FROM public.profiles AS p WHERE p.username = 'pilot-betalt';`]);
writeFileSync(accountsFile, `Lokale testkontoer. Ikke ekte, og ikke fra produksjon.\n${lines.join("\n")}\n`);
chmodSync(accountsFile, 0o600);
console.log(`Accounts written to ${accountsFile}.`);
