# Database

## Account deletion

See [ACCOUNT_DELETION.md](ACCOUNT_DELETION.md) for the personal-data inventory,
schema preflight, Edge Function configuration, manual migration order and
retention limitations. `20261101_account_deletion.sql` is not applied
automatically and must not be installed before reviewing production dependencies.

The application currently uses Supabase for persistent data storage.

Database changes that are required by application features are documented here
until database migrations are introduced.

## Concept suggestions

Automatic concept extraction uses the `concept_suggestions` table to store
concepts suggested from note content.

Each suggestion contains:

- `id` – unique identifier
- `note_id` – note the suggestion belongs to
- `name` – suggested concept name
- `type` – suggested concept type
- `short_definition` – suggested short definition
- `status` – `pending`, `accepted`, or `rejected`
- `created_at` – creation timestamp

The `type` value is either:

- `definition`
- `theorem`
- `formula`
- `method`

The following columns were added for automatic concept extraction:

```sql
alter table concept_suggestions
add column type text,
add column short_definition text;

alter table concept_suggestions
add constraint concept_suggestions_type_check
check (
  type is null
  or type in ('definition', 'theorem', 'formula', 'method')
);

```

The columns are nullable so existing concept suggestions remain valid.


## AI structure completion

Apply `migrations/20261012_complete_subject_structure.sql` in Supabase **before**
deploying the updated frontend. It adds one SECURITY INVOKER RPC and does not
change existing tables, rows or RLS policies. Verify the deployed schema has the
existing `topics`, `subtopics`, `notes`, `note_subtopics` columns/FKs and default
IDs used by the REST services. The authenticated admin must already have the
appropriate SELECT/INSERT/UPDATE rights through RLS; this migration does not
grant those rights or bypass RLS. Do not weaken policies to make generation work.

Django receives existing topic/subtopic IDs and names, plus all nonempty notes
as context. Only notes with neither a primary subtopic nor a note_subtopics link
are eligible for placement. Protected notes still provide content for completing
missing academic structure. Folders are preserved and do not determine academic
subtopic placement. Unknown IDs, wrong parents and omitted eligible notes reject
the plan. The LLM is instructed to reuse semantically matching structure; exact
normalized names are also reused deterministically at save time. Semantic
synonym matching remains a model judgment.

`complete_subject_structure` saves the plan in one PostgreSQL transaction. It
serializes AI completions per subject, reuses current IDs/names, appends new rows
without renaming/reordering old rows, and locks eligible notes before checking
primary/manual links again. Notes placed during the AI request are skipped.
New placements update notes.subtopic_id and insert note_subtopics together.
Existing manual placements, including legacy inconsistencies, are left untouched.
Repeated plans reuse the same structure. No rollback via destructive REST deletes
is used. A database error rolls back the entire structure step. If a network
response is lost, the outcome is unknown; the UI says so rather than claiming
nothing was saved. There is no non-atomic fallback when the RPC is unavailable.

The existing concept extraction/save step is separate. Its failure reports the
confirmed structure result; it does not roll that result back. Concept generation
continues to preserve existing content and manual links.

Tests use a disposable local PostgreSQL schema, not the deployed Supabase schema.
`tests/subject-structure.sql` validates reuse, retries, both note linkage fields,
manual placements, RLS, scope checks and transaction rollback. The deployment
migration has not been applied automatically to a live database.

### Placement quality

The structure call now proposes only the topic tree. Its noteIds are ignored.
Before returning any plan, Django classifies each eligible note independently
against the proposed paths and all existing paths, including existing subtopics
omitted from the proposal. The server attaches the note ID; the classifier never
chooses or copies one. Title and full cleaned content travel together; there is
no excerpt truncation. HTML layout is removed while paragraph/headings, code,
LaTeX attributes and image alternative text are retained.

Each choice requires an exact source quote and a reason. An unknown/uncertain
choice, evidence belonging to another note, or a truncated response rejects the
request before any structure RPC. This guards identity and grounding, but a
valid quote is not a proof of semantic correctness. The model still makes the
academic judgment. The added calls cost time proportional to eligible notes.
Existing protected placements are not reclassified or changed, and the database
transaction/permission behavior is unchanged.

## Flashcard source notes

Apply `migrations/20261012_flashcard_source_note.sql` in Supabase before deploying
note-generated flashcard saving. It adds nullable `flashcards.note_id` with a
foreign key and index. Existing rows are not backfilled or reclassified; deleting
a note preserves its cards and clears their source reference. Existing RLS is
unchanged. This migration is not automatically applied to the live database.

Generation uses the full note content (including LaTeX) before a separate call
classifies the resulting cards against all subject topic/subtopic paths. Existing
note placements do not enter either prompt. Users can correct the proposed path
in the preview; uncertain classifications require a choice before saving. Source
quotes and duplicate checks are safeguards, not proof of academic correctness.

## Folder order and colors

Apply `migrations/20261013_note_folder_order.sql` in Supabase before deploying
this frontend. It adds nullable `sort_order` and `color_index`, preserving the
sidebar's existing five-color sequence by creation order. New folders append
after explicitly ordered folders and get a color from the same palette.
Renaming, deleting or moving another folder does not change a folder's color.
The invoker RPC saves one complete subject order atomically, validates IDs and
honors existing RLS. No grants on tables or policies are changed. Sorting controls
use the same admin permission as existing folder editing. Existing notes and
folder membership are untouched. This migration was tested locally, not applied
to the live Supabase database.

## Shared folder administration

Apply `migrations/20261013_note_folder_admin.sql` after the folder-order migration.
The role source matches the app: `profiles.role = 'admin'` for `auth.uid()`.
Restrictive INSERT/UPDATE/DELETE policies deny normal/anonymous clients even if
legacy permissive policies exist. The reorder RPC explicitly checks admin status.
SELECT policies, table grants, note contents, membership, colors and order remain
unchanged. Service-role/database-owner maintenance retains its normal RLS bypass.

Because profile roles authorize these operations, a trigger prevents API clients
from assigning themselves admin privileges or reassigning profile IDs; normal
profile fields remain editable under existing policies. Trusted database/service
provisioning and existing admins can still manage roles. No existing profile rows
are modified. Tests run on a disposable local database; the migration has **not**
been applied automatically in Supabase. Until it is applied, UI hiding alone does
not protect the deployed database.

## Shared subject-note permissions

Manually apply `migrations/20261013_shared_note_admin.sql` **after**
`20261013_note_folder_admin.sql` (and its folder-order prerequisite). It reuses
that migration's protected `profiles.role` admin check. Both `notes` and
`note_subtopics` receive restrictive INSERT/UPDATE/DELETE policies, so legacy
permissive/ALL policies cannot authorize reader writes. This includes moving a
note by changing folder/subject/primary subtopic, and altering secondary links.
The existing structure RPC runs as invoker and therefore also obeys these rules.
All rows in these tables are shared subject data; no personal notebook feature
or ownership column is present in this application.

No SELECT policies, table grants, favorites/progress policies or existing rows
are modified. Readers retain their current read access and personal study state.
Normal admin writes remain allowed subject to existing SELECT/restrictive rules.
Privileged service-role/database-owner maintenance retains its standard bypass.
The new migration is tested locally and is **not applied to live Supabase**;
the UI change alone does not protect the database until it is applied.

### Removing legacy note_subtopics write policies

`migrations/20261217_note_subtopics_drop_public_policies.sql` drops three
legacy PERMISSIVE write policies on `note_subtopics` that Supabase Security
Advisor reports as "RLS Policy Always True": `Allow public insert access to
note_subtopics`, `Allow public update access to note_subtopics` and `Allow public
delete access to note_subtopics`. These policies are not defined in this
repository. Their names come from the production advisor.

The migration compares the complete `note_subtopics` policy set with the state
verified in production with `pg_policies` on 2026-12-17: policy names, PERMISSIVE
or RESTRICTIVE type, command, roles, and the `USING` (`qual`) and `WITH CHECK`
(`with_check`) expressions. Any extra policy, missing policy or mismatch aborts
the transaction before anything is dropped. After the drops it checks that
exactly seven policies remain. It does not change SELECT policies
(`Allow public read access to note_subtopics` is kept), table grants, `notes`
policies or the `profiles` role protection.

Rollback: `rollbacks/20261217_note_subtopics_drop_public_policies_rollback.sql`
recreates the three legacy policies exactly as they were in production. It
restores the advisor finding but no data, since the migration changes no rows.
Use it only if the migration itself causes a regression that cannot be fixed
forward.

Read-only check of table grants before and after applying (anon and
authenticated, with PUBLIC shown separately):

```sql
SELECT c.relname AS table_name,
       CASE WHEN a.grantee = 0 THEN 'PUBLIC' ELSE r.rolname END AS grantee,
       a.privilege_type,
       a.is_grantable
FROM pg_catalog.pg_class c
JOIN pg_catalog.pg_namespace n ON n.oid = c.relnamespace
CROSS JOIN LATERAL aclexplode(coalesce(c.relacl, acldefault('r', c.relowner))) a
LEFT JOIN pg_catalog.pg_roles r ON r.oid = a.grantee
WHERE n.nspname = 'public'
  AND c.relname = 'note_subtopics'
  AND (a.grantee = 0 OR r.rolname IN ('anon', 'authenticated'))
ORDER BY 1, 2, 3;
```

Test: `tests/note-subtopics-public-policies.sql`, run only in an empty disposable
database. It checks anonymous users and readers before and after the migration,
role escalation through `profiles`, administrator writes and reads. The test
creates no Supabase fixtures.

```sh
psql -v ON_ERROR_STOP=1 -d <tom-testdatabase> -f tests/note-subtopics-public-policies.sql
```

## Function EXECUTE grants

`migrations/20261217_revoke_anon_function_execute.sql` removes EXECUTE from `anon`
and `PUBLIC` on trigger functions (`handle_new_user`, `protect_profile_admin_role`,
`guard_concept_review_delete`, `validate_exam_task_note`,
`validate_note_folder_parent`, `append_note_order`) and on the admin RPCs
(`delete_note_folder`, `reorder_notes`, `reorder_note_folders`,
`complete_subject_structure`). Signed-in users keep EXECUTE on the admin RPCs; the
function bodies still check the admin role. `username_available(text)` stays
callable by `anon` because the registration page calls it before sign-in.
`can_manage_note_folders()` stays callable by `anon` because RLS guard policies
evaluate it for anonymous requests. The migration also sets `search_path = ''` on
`set_calendar_event_updated_at()`, which is not tracked in this repository. Check
its production definition before merging.

Rollback: `rollbacks/20261217_revoke_anon_function_execute_rollback.sql` restores
the grants the Security Advisor listed before the migration.

Test: `tests/security/function-execute-grants.sql`, run after
`tests/security/setup_local.sh` against the local Supabase stack.

## Legacy storage policies

`migrations/20261217_drop_legacy_storage_policies.sql` removes four PERMISSIVE
policies on `storage.objects` that are not defined in this repository:
`Enable read access for all users` and `Public can view images 6bl3n7_0` (SELECT to
`public`), `Enable insert for authenticated users only` and `Authenticated users can
upload images 6bl3n7_0` (INSERT to `authenticated`). Both buckets are private and the
restrictive `study_files_*_guard` policies already block anonymous reads and
non-admin writes, so the migration changes no access that the guards allow today. It
removes the policies that would open the buckets if a guard were dropped.

The app reads files through signed URLs created by the signed-in caller, which
`study_files_registered_read` allows. Admin uploads use `study_files_admin_insert`.

The pre-check requires the 13 current policies to match production, verified on
2026-12-17 with a count and md5 over name, type, command, roles, USING and WITH CHECK.
Rollback: `rollbacks/20261217_drop_legacy_storage_policies_rollback.sql`.

Test: `tests/security/storage-legacy-policies.sql` and the signed-URL checks in
`tests/security/access_matrix.py`.

## Table grants for anon and authenticated

`migrations/20261217_revoke_table_grants.sql` removes privileges that PostgREST never
uses from `anon` and `authenticated` on every public table: TRUNCATE, REFERENCES,
TRIGGER and MAINTAIN. It also removes INSERT, UPDATE and DELETE from `anon`, because
no policy allows anonymous writes. The three `*_backup_20260910` tables lose all
privileges for both roles. Default privileges for tables created by `postgres` stop
granting those privileges to `anon`, and the unused ones to `authenticated`.

Row access is unchanged. RLS still decides what `authenticated` users see and change,
and `authenticated` keeps SELECT, INSERT, UPDATE and DELETE. `anon` keeps SELECT, which
the public catalog pages use.

The migration first copies the exact `anon` and `authenticated` privileges on public
tables into `security_backup.grant_snapshot_20261217`. The schema is not exposed by
PostgREST, and neither API role has privileges on it. The snapshot is kept for audit.

Rollback: `rollbacks/20261217_revoke_table_grants_rollback.sql` restores the snapshot
exactly and resets the default privileges. It was checked locally: the grant fingerprint
after rollback matches the fingerprint before the migration.

Test: `tests/security/table-grants.sql`, run after `tests/security/setup_local.sh`.

## Persistent note ordering

Manually apply `migrations/20261013_note_order.sql` after the folder-order,
folder-admin and shared-note-admin migrations. It adds `notes.sort_order` and
initializes existing rows once by title/ID within subject + folder (including
NULL/unfiled). Subsequent reads/navigation use only the saved position, with ID
as a deterministic tie-breaker, never title, topic or creation time.
New or moved notes append to the destination group via an invoker trigger.
Concurrent appends can share a position; ID breaks the tie until the next reorder.

`reorder_notes` requires the protected admin role, validates a complete list from
one subject/folder, and commits the whole permutation atomically. RLS continues
to reject normal users' direct writes. Stale/incomplete/foreign IDs fail; a partial
RLS update rolls back. No contents, favorites, read states or folder memberships
are changed by sorting. Existing saved positions survive migration reruns.

The common navigation helper flattens stored folder order, each folder's saved
note order, then unfiled notes. Sidebar and Previous/Next use that same helper.
Empty folders contribute no notes. Unknown/inaccessible folder references use the
sidebar's existing unfiled fallback. Sorting controls are disabled during title
search so a filtered list cannot overwrite a full group's order.

The migration is tested in a disposable local database and has **not** been run
on the live Supabase database. Apply it before deploying these frontend changes.

## Nested note folders (undermapper)

Apply `migrations/20261110_note_subfolders.sql` in Supabase **before** deploying the
updated frontend. It requires `20261013_note_folder_order.sql` and
`20261013_note_folder_admin.sql` to be applied already.

What it does:

- Adds `note_folders.parent_id` (nullable, FK to `note_folders.id`, `ON DELETE RESTRICT`).
  Existing folders get `NULL`, so they stay top-level with the same notes and order.
- Adds the trigger `validate_note_folder_parent`: a folder cannot be its own parent,
  cannot be moved into one of its own subfolders, and must have a parent in the same
  subject. A folder's `subject_id` cannot change after creation, so a subfolder can never
  end up in a different subject from its parent. The trigger applies to every writer.
- Adds the RPC `delete_note_folder(p_folder_id)`: in one transaction it moves direct
  subfolders and notes up one level (to the parent folder, or to the top level), then
  deletes the folder. No content is deleted. Admin only, through the existing RLS.
  Each move is counted and checked. If RLS blocks any move, the call raises and rolls
  back, so the folder is kept. A missing folder raises instead of reporting success.
- Replaces `reorder_note_folders(text, uuid[])` with the same signature. Drag sorting
  now covers top-level folders only, which matches the top-level list it sends.

It does not change existing rows beyond the new `parent_id` column, and it does not
change RLS policies or grants other than the new function grants.

Verify on a disposable database only (never on Supabase with existing data):

```sh
psql -v ON_ERROR_STOP=1 -d <empty-test-db> -f tests/note-subfolders.sql
psql -v ON_ERROR_STOP=1 -d <another-empty-test-db> -f tests/note-subfolders-rls.sql
```

Both scripts create the Supabase roles `anon` and `authenticated` when they are missing.
`note-subfolders.sql` runs the migration twice and checks cycle and cross-subject
rejection, reader RLS, content moving up on delete, a missing folder, and root-only reordering.
`note-subfolders-rls.sql` uses the repo's real folder and shared-note migrations with
production-style note policies. It covers notes created by another user, a subject change
on folders with and without children, and a delete that must roll back when the admin's
notes UPDATE policy is missing. Each prints a `... tests passed` line.

Note: the notes SELECT policy must let admins see all notes in a folder, or the
delete's count check cannot see them. Production policies have not been inspected from
here; check them before applying.

Manual check after applying: as an admin, open a top-level folder, create a subfolder
from the card menu, move it, and delete it. The confirmation shows what will move.

## Exam task solutions

`migrations/20261117_exam_task_notes.sql` adds `exam_task_notes`, which links one
exam sub-task (`exam_id`, `task_label`, for example `1a`) to one written solution
note (`note_id`). `note_id` is unique, so a note answers one sub-task. A trigger
requires the note and the exam to belong to the same subject. Signed-in users can
read the links, and only admins can write them, the same as notes and note folders.

The migration adds one table and changes no existing rows. Apply it in Supabase
**before** deploying the exam pages. Until it is applied, the PDF tabs still work,
but the «Mine skrevne løsninger» tab shows an error for links. Check that
`exams.id` and `notes.id` are `uuid` before applying it. If they are not, the
transaction fails and rolls back.

Deleting an exam or a note removes only its link row. The note content and the
notes in Notater are kept. Unlinking a sub-task deletes only the link.

## Manual subject publication

`migrations/20261202_subject_publications.sql` was applied to the production
Supabase project on 2 December 2026. Do not rerun it against production.
For a fresh database, apply it after the existing administrator-role migration
(`20261013_note_folder_admin.sql`), which supplies
`public.can_manage_note_folders()`.

The migration creates only `public.subject_publications`. Its public rows contain
`subject_id` and `is_published`. RLS permits authenticated administrators to
insert or update statuses. Catalogue readers have SELECT only through the
anonymous role, and ordinary signed-in users cannot write statuses. The
migration does not seed status rows or modify learning resources, storage
permissions, or user data.

Manage statuses in Teorem under **Administrer fag**. The first visit as an
administrator fills any missing statuses based on legacy availability and
leaves previously saved choices intact. Unpublishing changes only the status
row. It does not remove subject selections or progress. Publication governs
catalogue and in-app routes, while existing API and storage permissions remain
in place. Paid access will require server-side entitlement checks and moving
protected material out of public browser bundles.

Run `psql -d <disposable-database> -f tests/subject-publications.sql` from the
repository root with the Supabase roles present. The fixture checks public
reads, administrator writes, and rejection of non-administrator writes.

## Publiseringsstatus per fagfunksjon

`20261203_subject_feature_publications.sql` forutsetter
`20261202_subject_publications.sql` og den eksisterende adminfunksjonen
`public.can_manage_note_folders()`. Migreringen oppretter
`public.subject_feature_publications` med nøkkel på fag og funksjon. Anonyme og
innloggede kan lese status, og bare administratorer kan sette den. Migreringen
tar et engangsgrunnlag fra funksjonene med innhold og fra statiske funksjoner
som allerede har materiale. Manglende status betyr «Under utvikling».
Etterpå bestemmer bryteren status uavhengig av innholdsmengden.

Migreringen skriver bare til den nye tabellen. Den endrer verken rader, tilganger
eller regler for eksisterende tabeller, inkludert fagstatus, innhold, flashcards,
brukerprofiler, fagvalg, favoritter og progresjon. Fagstatus og funksjonsstatus er
uavhengige. Det ordinære fagområdet og fagets undersider krever at begge nivåer
er åpne, med administratorunntak og gjeldende krav om innlogging.

### Produksjonsgrunnlag kontrollert 3. desember 2026

Fagstatus ble lest fra produksjons-API-et. Samletellingene fra de åtte
innholdstabellene ble sjekket i Supabase SQL Editor med `SELECT`, både som
databaseeier og med en vanlig autentisert brukeridentitet i en skrivebeskyttet
transaksjon. Tellingene samsvarte for alle fag. Produksjon har adminfunksjonen,
og statustabellen ble opprettet i produksjon 3. desember 2026.

| Fag | Hel fagstatus | Funksjoner med publisert startstatus |
| --- | --- | --- |
| EXPH0300 | Under utvikling | — |
| IT1901 | Under utvikling | Pensumgjennomgang, Notater, Forelesningsnotater |
| TDT4100 | Under utvikling | — |
| TDT4109 | Under utvikling | — |
| TDT4120 | Publisert | Pensumgjennomgang, Notater, Videoer, Flashcards, Algoritmebanken, Eksamensbanken |
| TDT4140 | Under utvikling | — |
| TDT4145 | Under utvikling | — |
| TDT4160 | Publisert | Pensumgjennomgang, Notater, Flashcards, Studieplan og bøker |
| TDT4180 | Under utvikling | Forelesningsnotater |
| TDT4186 | Under utvikling | — |
| TMA4240 | Publisert | Pensumgjennomgang, Notater, Forelesningsnotater, Videoer, Flashcards, Tidligere eksamener |
| TMA4400 | Publisert | Forelesningsnotater |
| TMA4412 | Publisert | Pensumgjennomgang, Notater, Forelesningsnotater, Videoer, Oppgaver, Tidligere eksamener, Studieplan og bøker |
| TMA4422 | Publisert | Forelesningsnotater, Tidligere eksamener |
| TTM4100 | Under utvikling | — |
| TTT4203 | Publisert | Forelesningsnotater |

IT1901 og TDT4180 beholder hele faget stengt for vanlige brukere. De får
startstatus for eksisterende materiale slik at en senere fagpublisering bruker
samme innholdsgrunnlag. Studieplan og bøker, Algoritmebanken og Eksamensbanken
får egne kort der det er relevant. Eksisterende innhold der var tilgjengelig
via undersider tidligere.

Ved produksjonskjøringen samsvarte radantall og kontrollsummer før og etter
for 28 eksisterende tabeller. Alle 16 fag beholdt fagstatusen, og de 31
publiserte funksjonsradene samsvarte med matrisen. Ikke kjør migreringen på nytt
i produksjon. Kjør SQL-regresjonstesten i en tom lokal database med
`psql -d <tom-lokal-database> -f tests/subject-feature-publications.sql`.

### Lokal forhåndsvisning

For manuell forhåndsvisning, bruk ekte Supabase-innhold med vanlig innlogging
via en lokal proxy som tillater innholdslesing og signering av eksisterende
filer, og sperrer innholdsskriving til produksjon. Legg testendringer av
publiseringsstatus i lokal lagring. Hold proxy, lokale testdata og
forhåndsvisningskonfigurasjon utenfor produksjonsbygget. Bruk disponibel
testdatabase til automatiske tester som trenger skrivetilgang.

### Ressurser som kan hentes utenom fagrutene

| Ressurs | Tilgang med dagens regler |
| --- | --- |
| Statiske forelesninger, simuleringer, pensumoppsummeringer, Algoritmebanken, Eksamensbanken og Oppgaver | JavaScript og andre offentlige byggeartefakter kan hentes direkte uten innlogging. |
| Databaseinnhold | Notater, forelesningsnotater, videoer, flashcards, eksamener, studieplaner, bøker, temaer og tilknyttede data følger eksisterende Supabase-grants og RLS. Statusbryterne sperrer fagrutene. Direkte API-lesing og andre innganger, som globale samlesider, søk, begreper og progresjonsvisning, følger dagens tilgang til radene. |
| PDF-er, eksamensfiler og bilder fra Supabase Storage | Bøttene `pdfs` og `note-images` er private. Signerte lenker får bare brukere med lesetilgang til fila etter [studiefilregelen](#studiefiler-i-storage). Signerte lenker kan brukes fram til utløp. |
| Eksterne videoer, bilder og dokumenter | Direkte tilgang avgjøres av tjenesten som eier ressursen, også etter at funksjonen er skjult på Teorem. |

Serverstyrt publiseringskontroll for disse ressursene hører til den separate oppgaven før betaling.

## Studiefiler i Storage

Migrasjonen `20261229_study_object_read_access.sql` erstatter den tidligere regelen der alle
innloggede brukere kunne lese alle filer i `pdfs` og `note-images`. Lesetilgang følger nå
publiseringsmodellen i appen. Skriving er uendret: bare administrator kan laste opp, endre og slette.

Regelen for en fil:

| Fil | Eies av | Krav for elev |
| --- | --- | --- |
| Forelesningsnotat (`pdfs.file_path`) | `pdfs.subject_id` | Faget publisert og funksjonen `pdfs` publisert |
| Eksamensfil, løsning og iPad-løsning (`exams.*_file_path`) | `exams.subject_id` | Faget publisert og funksjonen `exams` publisert |
| Flashcard-bilde (`flashcards.question_image_path`, `answer_image_path`) | `flashcards.subject_id` | Faget publisert og funksjonen `flashcards` publisert |
| Bilde i notat (referert i `notes.content` eller `notes.content_json`) | `notes.subject_id` | Faget publisert (notatbilder følger faget, fordi notattekst vises på flere sider) |
| Fil uten referanse | ingen | Bare administrator |

Bilder som ingen rad refererer til (for eksempel slettede notater) kan bare leses av administrator. Preflight-skriptet viser disse som «orphan».

Administrator kan lese alle filer, også for upubliserte fag. Anonyme innlogginger får ingen filtilgang.
Funksjonene ligger i skjemaet `study_access`, som ikke er eksponert i Data API.
Ved betaling skal tilgangen utvides i `study_access.can_read_study_object` med en egen
rettighetstabell. Publiseringsstatus skal ikke brukes som betalingsvilkår.

### Produksjonskjøring (utført 2026-12-21)

Migrasjonene `20261229` og `20261230` er utrullet til produksjon 2026-12-21. Etter utrulling finnes
`study_files_read_published`, og `study_files_registered_read` er borte. Preflight gir samme tall som før
utrulling: 428 notatbilder og 162 PDF-er er lesbare for elever. 2 PDF-er under upubliserte fag er ikke lesbare for elever.
De 174 urefererte notatbildene beholdes, og de er bare lesbare for administrator. Ingenting er slettet.

Steg for en eventuell ny kjøring:


1. Kjør `tests/security/study-object-access-preflight.sql` i SQL-editoren som `postgres`. Skriptet
   endrer ingenting og viser hvilke filer elever mister tilgang til, og om noen fag mangler
   publiseringsrad.
2. Vurder listen. Filer under upubliserte fag og funksjoner skal ikke være synlige for elever.
3. Kjør migrasjonen én gang, og kjør deretter `tests/security/study_storage_access.py` mot en isolert
   lokal stack. Testen oppretter syntetiske brukere og filer, og fjerner dem til slutt.
4. Ved regresjon: `database/rollbacks/20261229_study_object_read_access_rollback.sql` gjenoppretter
   den gamle, åpne regelen. Den brukes bare hvis feilen ikke kan rettes framover.

### Anonym lesetilgang

| Tabell | Tilgang for anonym | Begrunnelse |
| --- | --- | --- |
| `calendar_events` | Lesbar | Delt fagkalender uten eier-kolonne. Beslutning fra 2026-12-17. |
| `note_subtopics` | Lesbar (`note_id`, `subtopic_id`) | Kun UUID-koblinger uten innhold. Ingen notattekst er lesbar for anonym. Beholdes inntil det er kontrollert hvilke offentlige sider som bruker den; da kan leseretten innskrenkes til innloggede. |
| `notes`, `note_folders`, `exam_task_notes`, `concept_suggestions` | Ingen rader | Krever innlogging. |
| Brukerdata (`profiles`, `progress`, `favorites`, `flashcard_progress`, eksamensøvinger m.fl.) | Ingen tilgang | Fjernet i `20261217_revoke_anon_personal_reads`. |

Endre denne tabellen når en av beslutningene endres.


## Innholdstabeller og eksamens-RPC-er

Migrasjonen `20261231_study_content_read_access.sql` bruker samme publiseringsmodell som Storage på
lesing av innholdstabeller. Før migrasjonen kunne alle innloggede brukere lese notater, eksamener,
flashcards, PDF-rader, videoer, bøker og studieplaner for alle fag, også upubliserte.

| Tabell | Krav for elev |
| --- | --- |
| `notes`, `note_folders`, `upcoming_exams`, `concept_suggestions` (via `notes`) | Faget publisert |
| `exams`, `exam_task_notes` (via `exams`) | Faget publisert og funksjonen `exams` publisert |
| `exam_sets` (eksamensbanken) | Faget publisert og funksjonen `exam_bank` publisert |
| `pdfs` | Faget publisert og funksjonen `pdfs` publisert |
| `flashcards` | Faget publisert og funksjonen `flashcards` publisert |
| `videos` | Faget publisert og funksjonen `videos` publisert |
| `books`, `book_chapters`, `book_chapter_tasks`, `study_topics`, `study_topic_items`, `study_topic_resources` | Faget publisert og funksjonen `study` publisert |

Eksamens-RPC-ene `start_exam_attempt`, `get_exam_attempt`, `list_exam_attempts`, `save_exam_answer` og
`set_exam_self_assessment` krever at funksjonen for eksamensreferansen er publisert. Referansen `bank:…`
gir funksjonen `exam_bank`, og `db:…` gir `exams`. `submit_exam_attempt` er ikke begrenset, slik at en elev
alltid kan avslutte et forsøk som allerede er startet. Den setter bare status og `is_correct` på elevens egne
svar, og returnerer ingen fasit. Administrator leser alt.

Helperne ligger i `study_access`, som ikke er eksponert i Data API, og har ingen EXECUTE for `anon`.
Storage, tabeller og RPC-er bruker samme helpere: `study_access.can_read_subject`, `can_read_feature`,
`can_read_exam_ref`, `can_read_exam_attempt` og `can_read_bank_card`.

### Eksamensbanken: fag per kort

Hvert kort i eksamensbanken har en rad i `public.exam_bank_card_subjects`, som gir kortets fag.
Kilden er `getExamCards()` i `src/data/tdt4120-forelesninger/registry.ts`: de 387 kortene i registeret er
de samme som i `exam_bank_keys`. Radene legges ikke inn etter regel som «alle bankkort er TDT4120», men
kort for kort.

- `check_exam_bank_answer` og `get_exam_bank_solution` krever at funksjonen `exam_bank` er publisert for
  kortets fag. Fasit og løsning returneres ikke ellers.
- Et kort uten rad kan bare administrator se. Det er bevisst: et nytt kort skal ikke være åpent før fag er satt.
- Nye kort: legg dem til i registeret, kjør `node scripts/exam-bank/registry-card-ids.mjs --sql` og legg
  radene inn i en ny migrasjon. Migrasjonen `20261231` stopper hvis et kort i `exam_bank_keys` mangler fag,
  eller hvis et settkort hører til et annet fag enn settet.

### Utrulling og verifisering (2026-12-21)

- Utrullet til produksjon: `20261229` og `20261230` fra PR #297, deretter `20261231`.
- Etter `20261231`: 387 rader i `exam_bank_card_subjects`, RLS på, ingen rettigheter for `anon` eller
  `authenticated`. Helperne er ikke eksekverbare for `anon`. Kall-gatene er bekreftet i funksjonsdefinisjonene.
- Politikk-fingeravtrykket er `153|4e2dfa72ed4086b3763a12ee942c2566`, det samme som lokal baseline.
- Eksamensforsøk: 0 rader i `exam_attempts`, så ingen forsøk ble berørt. Progresjon er uendret
  (360 rader i `progress`, 380 i `flashcard_progress`). Ingen av migrasjonene endrer disse tabellene.
- Konsekvens for elever, målt skrivebeskyttet før utrulling: bare rader under upubliserte fag mister tilgang.
  Notater: 5 (`it1901`). Notatmapper: 2 (`it1901`). PDF-er: 2 (`it1901`, `tdt4180`). Kommende eksamener: 2
  (`it1901`, `tdt4109`). Ingen rader under publiserte fag mister tilgang. Alle 387 bankkort tilhører `tdt4120`,
  der `exam_bank` er publisert.

### Tester

- `tests/security/content_read_access.py`: 116 av 116 på den isolerte stacken. Dekker tabeller for elev,
  administrator og anonym, eksamensforsøk og bankkort. Rollback gir feil i testen.
- `tests/security/access_matrix.py`: 150 av 150.
- `tests/security/study_storage_access.py`: 63 av 63.
- Testene kjøres bare mot en isolert lokal stack, med `SECURITY_TEST_DB_URL` satt til den lokale databasen.
- Lokal baseline: `tests/security/setup_local.sh` har `20261231` i migrasjonslisten og
  `EXPECTED_FP` lik produksjonsverdien.

### Gjenskaping av baselinen (status 2026-12-21)

Baselinen er **ikke** gjenskapt fra tomt Supabase-grunnlag. Det ble verifisert slik:

- Repoet har 55 migrasjoner. Oppsettskriptet `tests/security/setup_local.sh` kjørte 27 av dem, og 20261101 er nå lagt til.
- Fra tomt grunnlag uten fixture feiler første migrasjon, `20261012_complete_subject_structure`, fordi `topics` mangler.
  Grunnskjemaet fra før 2026-10-12 finnes ikke i repoet.
- Med `tests/security/production-shape.sql` stopper kjeden i `20261220_course_content_publisher`, fordi `notes.content`
  mangler i fixturen. Fixturen er et syntetisk øyeblikksbilde og dekker ikke alle kolonner.
- Det som er verifisert: den lokale stacken som bygges med fixture og migrasjoner til og med 20261231 har samme
  politikk-fingeravtrykk som produksjon (`153|4e2dfa72…`). Det er tilstanden testene bruker. Den er ikke bygget
  fra tomt.
- Tiltak (egen fase): utvide fixturen til et fullt grunnskjema, eller hente grunnskjemaet fra produksjon som
  skjemaeksport, og sørge for at alle migrasjoner er med i kjeden.

`setup_local.sh` kjører `supabase db reset --local` mot prosjektet som `SUPABASE_PROJECT_ID` peker på. Skriptet
nekter `studienotater`, som er det lokale utviklingsprosjektet. Kjør det bare mot et eget testprosjekt.

### Åpne punkter

- **Grants er ikke identiske med produksjon.** `tests/security/state-fingerprint.sql` viser forskjeller i
  tabell- og funksjonsrettigheter. Den lokale Supabase-oppsettet gir `service_role` eksplisitte rettigheter, og
  lokalt finnes noen tabellrettigheter som produksjon ikke har (blant annet `account_deletion_log`,
  `subject_publications` og `subject_feature_publications` for `authenticated`). Politikkene, som bestemmer
  tilgang, er identiske. Rettighetene skal ryddes i egen sak.
- **Legacy-politikk i Storage.** Produksjon har `Admins can delete pdf files` (bare administrator, `pdfs`).
  Den ble beholdt av `20261217` og finnes ikke i repositoriets migrasjoner. Den er overflødig med
  `study_files_admin_delete`, og den er ikke i den lokale baselinen.
- **Publiseringsrolle.** `content_publisher_read` på `notes` og `note_folders` gjelder rollen `content_publisher`
  for publisering, ikke elever. Den er bevisst.
- **Statisk innhold er offentlig gjennom frontend-bundelen.** Dette gjelder hele `dist/`-bundelen, som inneholder
  innholdet i `src/data` for TDT4120 og TDT4160: forelesninger, notater, simuleringer, øvingsoppgaver og teksten i
  eksamensbankkortene. Alternativene i kortene er bare tekst, uten riktig/galt-merking. Riktige svar og løsninger
  hentes bare via RPC. Bilder i `public/tdt4160/` (eksamensfigurer, 26 filer) og `public/` ligger som statiske filer
  uten innlogging. Arkitekturendringen for dette tas i neste fase.
- **Katalogtabeller er åpne etter design.** `topics`, `subtopics`, `concepts` og `concept_subtopics` brukes på tvers
  av fag og er ikke knyttet til publisering.
- **Submit og finish er ikke gatet.** Det er bevisst; se over.
