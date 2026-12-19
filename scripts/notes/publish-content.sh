#!/usr/bin/env bash
# Publiserer kursinnhold fra et privat, versjonert innholdslager til en Supabase-database.
#
# Innholdslageret ligger utenfor repoet og er et eget git-repo. Det har:
#   manifest.tsv               ett notat per rad, med id, mappe, rekkefølge, forelesning og tema
#   notes/*.html               innholdet, akkurat slik det skal lagres i notes.content
#   structure/topics.tsv       temaer (topics)
#   structure/subtopics.tsv    undertemaer (subtopics), med tema
#   structure/folders.tsv      mapper (note_folders), med tema, foreldermappe, rekkefølge og farge
#   structure/topic_introductions.tsv  valgfri: temaintroduksjon per tema, med en tekstfil (introductions/*.txt)
#
# Alle rader har id-er. Publisering oppdaterer rader med samme id og lager nye rader med nye id-er.
# Den sletter ingen temaer, undertemaer, mapper eller notater. Koblingene mellom et notat og dets
# undertemaer settes akkurat som lageret sier.
#
# Publisering går bare via rollen teorem_publisher (medlem av content_publisher), og bare mot databasen
# i NOTES_DB_CONTAINER. Alt skjer i én transaksjon. Hver rad logges i content_publications med revisjonen.
#
# Bruk:
#   scripts/notes/publish-content.sh --check <innholdslager>   validerer bare. Rører ikke databasen.
#   scripts/notes/publish-content.sh <innholdslager>           validerer og publiserer.
#
# Publisering krever at innholdslageret er committet, slik at hver publisering kan knyttes til en revisjon.
# Skriptet har ingen produksjonstilkobling. Containeren velges med NOTES_DB_CONTAINER.

set -euo pipefail

usage() {
  echo "Bruk: scripts/notes/publish-content.sh [--check] [--production] <innholdslager>" >&2
  exit 2
}

MODE=publish
TARGET=test
while [ "${1:-}" = "--check" ] || [ "${1:-}" = "--workspace" ] || [ "${1:-}" = "--production" ]; do
  case "$1" in
    --check) MODE=check ;;
    --workspace) TARGET=workspace ;;
    --production) TARGET=production ;;
  esac
  shift
done
[ "$#" -eq 1 ] || usage
STORE="$1"

# Målet er enten testmiljøet (publisering med rollen teorem_publisher) eller arbeidsmiljøet (--workspace).
# Arbeidsmiljøet er lokalt og skal ha samme innhold som lageret, så det lastes inn med postgres-brukeren.
# Ingen av dem er produksjon.
if [ "$TARGET" = "workspace" ]; then
  CONTAINER="${NOTES_DB_CONTAINER:-supabase_db_teorem-workspace}"
else
  CONTAINER="${NOTES_DB_CONTAINER:-supabase_db_teorem-isolated-test}"
fi
# NOTES_DB_NAME velger database i containeren. Standard er postgres. Tester bruker en egen kopi.
DB_NAME="${NOTES_DB_NAME:-postgres}"
TEST_DIR="${TEOREM_TEST_DIR:-$HOME/.teorem-test}"
ENV_FILE="$TEST_DIR/publisher.env"

fail() {
  echo "$*" >&2
  exit 1
}

[ -d "$STORE" ] || fail "Fant ikke innholdslageret: $STORE"

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
SQL="$WORK/publish.sql"

REVISION="unversioned"
if git -C "$STORE" rev-parse --git-dir >/dev/null 2>&1; then
  REVISION="$(git -C "$STORE" rev-parse --short=12 HEAD 2>/dev/null || echo unversioned)"
fi

if [ "$MODE" = "publish" ]; then
  git -C "$STORE" rev-parse --git-dir >/dev/null 2>&1 || fail "Innholdslageret må være et git-repo, slik at publiseringen kan knyttes til en revisjon."
  if [ -n "$(git -C "$STORE" status --porcelain)" ]; then
    fail "Innholdslageret har endringer som ikke er committet. Commit først, og publiser deretter."
  fi
fi

# Bildene må finnes i lageret og være skrevet som supabase-storage-referanser før databasen endres.
IMAGE_TOOL="$(cd "$(dirname "$0")" && pwd)/note-images.mjs"
node "$IMAGE_TOOL" check "$STORE" || fail "Bildene i lageret er ikke klare. Databasen er ikke endret."

python3 - "$STORE" "$REVISION" "$SQL" <<'PY'
import hashlib
import json
import os
import re
import sys

store, revision, sql_path = sys.argv[1], sys.argv[2], sys.argv[3]
UUID = re.compile(r"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$")
SUBJECT = re.compile(r"^[a-z][a-z0-9-]*$")
SLUG = re.compile(r"^[a-z0-9][a-z0-9-]*$")
LECTURE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]*$")
INT = re.compile(r"^-?[0-9]{1,9}$")
FILE = re.compile(r"^notes/[a-z0-9][a-z0-9._-]*\.html$")
JSON_FILE = re.compile(r"^notes/[a-z0-9][a-z0-9._-]*\.json$")
REVISION_OK = re.compile(r"^[0-9a-f]{7,40}$|^unversioned$")
FORBIDDEN = "$teorem_"

MANIFEST_HEADER = ["id", "subject", "slug", "title", "description", "file", "folder_id", "sort_order",
                   "lecture_key", "theme_no", "subtopic_id", "subtopic_link_ids", "content_json_file"]
TOPIC_HEADER = ["id", "subject", "name", "sort_order"]
SUBTOPIC_HEADER = ["id", "topic_id", "name", "sort_order"]
FOLDER_HEADER = ["id", "subject", "name", "topic_id", "parent_id", "sort_order", "color_index"]
INTRODUCTION_HEADER = ["topic_id", "file"]
INTRODUCTION_FILE = re.compile(r"^introductions/[a-z0-9][a-z0-9._-]*\.txt$")
INTRODUCTION_MAX = 3000


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def read_table(relative, header, required_optional=()):
    path = os.path.join(store, relative)
    if not os.path.isfile(path):
        fail(f"Fant ikke {relative}")
    raw = open(path, "rb").read()
    try:
        text = raw.decode("utf-8")
    except UnicodeDecodeError:
        fail(f"{relative} må være UTF-8")
    if "\r" in text:
        fail(f"{relative} må bruke LF-linjeskift, ikke CRLF")
    if "\x00" in text:
        fail(f"{relative} inneholder NUL-tegn")
    lines = text.split("\n")
    if lines and lines[-1] == "":
        lines.pop()
    if not lines or lines[0] != "\t".join(header):
        fail(f"Første linje i {relative} må være: " + "<TAB>".join(header))
    rows = []
    for number, line in enumerate(lines[1:], start=2):
        fields = line.split("\t")
        if len(fields) != len(header):
            fail(f"{relative} linje {number}: forventet {len(header)} felt, fant {len(fields)}")
        rows.append((number, dict(zip(header, fields))))
    return rows


def check_text(where, label, value, allow_empty=False):
    if value == "" and not allow_empty:
        fail(f"{where}: {label} er tom")
    if value != value.strip():
        fail(f"{where}: {label} har mellomrom i begynnelsen eller slutten")
    if "\x00" in value:
        fail(f"{where}: {label} inneholder NUL-tegn")
    if FORBIDDEN in value:
        fail(f"{where}: {label} inneholder skilletegnet {FORBIDDEN} og kan ikke publiseres")


def check_uuid(where, label, value, allow_empty=False):
    if value == "":
        if allow_empty:
            return None
        fail(f"{where}: {label} er tom")
    if not UUID.match(value):
        fail(f"{where}: {label} er ikke en gyldig id: {value!r}")
    return value


def check_int(where, label, value):
    if not INT.match(value):
        fail(f"{where}: {label} må være et heltall, fant {value!r}")
    return int(value)


if not REVISION_OK.match(revision):
    fail(f"Ugyldig revisjon: {revision}")

# --- Structure -------------------------------------------------------------------------------------
topics = {}
for number, row in read_table("structure/topics.tsv", TOPIC_HEADER):
    where = f"structure/topics.tsv linje {number}"
    topic_id = check_uuid(where, "id", row["id"])
    if not SUBJECT.match(row["subject"]):
        fail(f"{where}: ugyldig subject {row['subject']!r}")
    check_text(where, "name", row["name"])
    if topic_id in topics:
        fail(f"{where}: id {topic_id} står to ganger")
    topics[topic_id] = {"subject": row["subject"], "name": row["name"],
                        "sort_order": check_int(where, "sort_order", row["sort_order"])}

subtopics = {}
for number, row in read_table("structure/subtopics.tsv", SUBTOPIC_HEADER):
    where = f"structure/subtopics.tsv linje {number}"
    subtopic_id = check_uuid(where, "id", row["id"])
    topic_id = check_uuid(where, "topic_id", row["topic_id"])
    if topic_id not in topics:
        fail(f"{where}: tema {topic_id} finnes ikke i structure/topics.tsv")
    check_text(where, "name", row["name"])
    if subtopic_id in subtopics:
        fail(f"{where}: id {subtopic_id} står to ganger")
    subtopics[subtopic_id] = {"topic_id": topic_id, "name": row["name"],
                              "sort_order": check_int(where, "sort_order", row["sort_order"])}

folders = {}
for number, row in read_table("structure/folders.tsv", FOLDER_HEADER):
    where = f"structure/folders.tsv linje {number}"
    folder_id = check_uuid(where, "id", row["id"])
    if not SUBJECT.match(row["subject"]):
        fail(f"{where}: ugyldig subject {row['subject']!r}")
    check_text(where, "name", row["name"])
    topic_id = check_uuid(where, "topic_id", row["topic_id"], allow_empty=True)
    if topic_id is not None and topic_id not in topics:
        fail(f"{where}: tema {topic_id} finnes ikke i structure/topics.tsv")
    if folder_id in folders:
        fail(f"{where}: id {folder_id} står to ganger")
    folders[folder_id] = {"subject": row["subject"], "name": row["name"], "topic_id": topic_id,
                          "parent_id": check_uuid(where, "parent_id", row["parent_id"], allow_empty=True),
                          # A folder without an order is valid (note_folders.sort_order is nullable).
                          "sort_order": None if row["sort_order"] == "" else check_int(where, "sort_order", row["sort_order"]),
                          "color_index": check_int(where, "color_index", row["color_index"])}
for folder_id, folder in folders.items():
    if folder["parent_id"] is not None and folder["parent_id"] not in folders:
        fail(f"structure/folders.tsv: forelderen {folder['parent_id']} finnes ikke")

# Parents must come before children in the publish order. A cycle is refused.
ordered_folders, placed = [], set()
pending = dict(folders)
while pending:
    progress = [fid for fid, f in pending.items() if f["parent_id"] is None or f["parent_id"] in placed]
    if not progress:
        fail("structure/folders.tsv: mapper peker i en løkke")
    for fid in sorted(progress, key=lambda x: (folders[x]["sort_order"] is None, folders[x]["sort_order"] or 0, x)):
        ordered_folders.append(fid)
        placed.add(fid)
        del pending[fid]

# --- Notes -----------------------------------------------------------------------------------------
notes = []
seen_ids, seen_keys, seen_files, seen_lecture = set(), set(), set(), set()
# Introductions are optional. A topic without a row keeps its stored introduction.
introductions = {}
seen_introduction_files = set()
if os.path.isfile(os.path.join(store, "structure/topic_introductions.tsv")):
    for number, row in read_table("structure/topic_introductions.tsv", INTRODUCTION_HEADER):
        where = f"structure/topic_introductions.tsv linje {number}"
        topic_id = check_uuid(where, "topic_id", row["topic_id"])
        if topic_id not in topics:
            fail(f"{where}: tema {topic_id} finnes ikke i structure/topics.tsv")
        if topic_id in introductions:
            fail(f"{where}: tema {topic_id} har flere introduksjoner")
        if not INTRODUCTION_FILE.match(row["file"]):
            fail(f"{where}: ugyldig filnavn {row['file']!r}, forventet introductions/<navn>.txt")
        path = os.path.join(store, row["file"])
        if not os.path.isfile(path):
            fail(f"{where}: fant ikke {row['file']}")
        raw = open(path, "rb").read()
        try:
            text = raw.decode("utf-8")
        except UnicodeDecodeError:
            fail(f"{row['file']} må være UTF-8")
        if "\r" in text:
            fail(f"{row['file']} må bruke LF-linjeskift, ikke CRLF")
        if "\x00" in text:
            fail(f"{row['file']} inneholder NUL-tegn")
        if len(text) > INTRODUCTION_MAX:
            fail(f"{where}: introduksjonen er lengre enn {INTRODUCTION_MAX} tegn")
        # Introduction text is free text: leading and trailing spaces are kept. Only the publish separator and NUL are refused.
        if FORBIDDEN in text:
            fail(f"{where}: introduksjonen inneholder skilletegnet {FORBIDDEN} og kan ikke publiseres")
        introductions[topic_id] = text
        seen_introduction_files.add(f"introductions/{os.path.basename(row['file'])}")

for number, row in read_table("manifest.tsv", MANIFEST_HEADER):
    where = f"manifest.tsv linje {number}"
    note_id = check_uuid(where, "id", row["id"])
    subject, slug = row["subject"], row["slug"]
    if not SUBJECT.match(subject):
        fail(f"{where}: ugyldig subject {subject!r}")
    if not SLUG.match(slug):
        fail(f"{where}: ugyldig slug {slug!r}")
    check_text(where, "title", row["title"])
    check_text(where, "description", row["description"], allow_empty=True)
    file_name = row["file"]
    if not FILE.match(file_name):
        fail(f"{where}: file må ligge i notes/ og hete *.html, fant {file_name!r}")
    folder_id = check_uuid(where, "folder_id", row["folder_id"], allow_empty=True)
    if folder_id is not None and folder_id not in folders:
        fail(f"{where}: mappen {folder_id} finnes ikke i structure/folders.tsv")
    sort_order = check_int(where, "sort_order", row["sort_order"])
    lecture_key = row["lecture_key"] or None
    theme_no_text = row["theme_no"]
    if (lecture_key is None) != (theme_no_text == ""):
        fail(f"{where}: lecture_key og theme_no må være utfylt sammen, eller begge tomme")
    theme_no = None
    if lecture_key is not None:
        if not LECTURE.match(lecture_key):
            fail(f"{where}: ugyldig lecture_key {lecture_key!r}")
        theme_no = check_int(where, "theme_no", theme_no_text)
        if theme_no < 1:
            fail(f"{where}: theme_no må være større enn 0")
        if (subject, lecture_key, theme_no) in seen_lecture:
            fail(f"{where}: {subject} forelesning {lecture_key} tema {theme_no} brukes av to notater")
        seen_lecture.add((subject, lecture_key, theme_no))
    # subtopic_id is the primary subtopic (notes.subtopic_id). subtopic_link_ids are the extra links
    # in note_subtopics. The two are independent, but both must refer to subtopics in the store.
    primary_subtopic = check_uuid(where, "subtopic_id", row["subtopic_id"], allow_empty=True)
    if primary_subtopic is not None and primary_subtopic not in subtopics:
        fail(f"{where}: undertemaet {primary_subtopic} finnes ikke i structure/subtopics.tsv")
    subtopic_ids = []
    if row["subtopic_link_ids"]:
        for part in row["subtopic_link_ids"].split(","):
            subtopic_id = check_uuid(where, "subtopic_link_ids", part)
            if subtopic_id not in subtopics:
                fail(f"{where}: undertemaet {subtopic_id} finnes ikke i structure/subtopics.tsv")
            if subtopic_id in subtopic_ids:
                fail(f"{where}: undertemaet {subtopic_id} står to ganger")
            subtopic_ids.append(subtopic_id)
    if note_id in seen_ids:
        fail(f"{where}: id {note_id} står to ganger")
    if (subject, slug) in seen_keys:
        fail(f"{where}: {subject}/{slug} står to ganger")
    if file_name in seen_files:
        fail(f"{where}: {file_name} brukes av to notater")
    seen_ids.add(note_id)
    seen_keys.add((subject, slug))
    seen_files.add(file_name)

    path = os.path.join(store, file_name)
    if not os.path.isfile(path) or os.path.islink(path):
        fail(f"{where}: fant ikke filen {file_name}")
    body_bytes = open(path, "rb").read()
    # An empty note is valid: the store keeps it, and publishing it leaves its content empty.
    try:
        body = body_bytes.decode("utf-8")
    except UnicodeDecodeError:
        fail(f"{file_name} må være UTF-8")
    if "\x00" in body:
        fail(f"{file_name}: innholdet inneholder NUL-tegn")
    if FORBIDDEN in body:
        fail(f"{file_name}: innholdet inneholder skilletegnet {FORBIDDEN} og kan ikke publiseres")
    json_file = row["content_json_file"]
    json_text, json_md5 = None, None
    if json_file:
        if not JSON_FILE.match(json_file):
            fail(f"{where}: content_json_file må ligge i notes/ og hete *.json, fant {json_file!r}")
        json_path = os.path.join(store, json_file)
        if not os.path.isfile(json_path) or os.path.islink(json_path):
            fail(f"{where}: fant ikke filen {json_file}")
        if json_file in seen_files:
            fail(f"{where}: {json_file} brukes av to notater")
        seen_files.add(json_file)
        json_bytes = open(json_path, "rb").read()
        try:
            json_text = json_bytes.decode("utf-8")
            json.loads(json_text)
        except (UnicodeDecodeError, ValueError):
            fail(f"{json_file} må være gyldig UTF-8-JSON")
        if FORBIDDEN in json_text:
            fail(f"{json_file}: innholdet inneholder skilletegnet {FORBIDDEN} og kan ikke publiseres")
        json_md5 = hashlib.md5(json_bytes).hexdigest()
    notes.append({"id": note_id, "subject": subject, "slug": slug, "title": row["title"],
                  "description": row["description"], "body": body,
                  "md5": hashlib.md5(body_bytes).hexdigest(), "folder_id": folder_id,
                  "json_text": json_text, "json_md5": json_md5,
                  "sort_order": sort_order, "lecture_key": lecture_key, "theme_no": theme_no,
                  "subtopic_id": primary_subtopic, "subtopic_ids": subtopic_ids, "where": where})

if os.path.isdir(os.path.join(store, "introductions")):
    for name in sorted(os.listdir(os.path.join(store, "introductions"))):
        if name.endswith(".txt") and f"introductions/{name}" not in seen_introduction_files:
            print(f"Advarsel: introductions/{name} står ikke i structure/topic_introductions.tsv og publiseres ikke", file=sys.stderr)

present = {f"notes/{name}" for name in os.listdir(os.path.join(store, "notes")) if name.endswith((".html", ".json"))}
for orphan in sorted(present - seen_files):
    print(f"Advarsel: {orphan} står ikke i manifest.tsv og publiseres ikke", file=sys.stderr)

print(f"Gyldig innholdslager: {len(topics)} temaer, {len(subtopics)} undertemaer, {len(folders)} mapper, "
      f"{len(notes)} notater, revisjon {revision}")

# --- SQL -------------------------------------------------------------------------------------------
def lit(value):
    return "NULL" if value is None else "'" + value.replace("'", "''") + "'"


def dollar(value):
    return f"$teorem_v${value}$teorem_v$"


def uuid_lit(value):
    return "NULL" if value is None else f"'{value}'::uuid"


with open(sql_path, "w", encoding="utf-8") as out:
    for topic_id, t in topics.items():
        out.write(f"select 'topic {topic_id}: ' || public.publish_course_topic('{topic_id}'::uuid, "
                  f"{lit(t['subject'])}, {dollar(t['name'])}, {t['sort_order']}, {lit(revision)});\n")
    for topic_id, text in introductions.items():
        out.write(f"select 'introduction {topic_id}: ' || public.publish_course_topic_introduction('{topic_id}'::uuid, "
                  f"{dollar(text)}, {lit(revision)});\n")
    for subtopic_id, s in subtopics.items():
        out.write(f"select 'subtopic {subtopic_id}: ' || public.publish_course_subtopic('{subtopic_id}'::uuid, "
                  f"'{s['topic_id']}'::uuid, {dollar(s['name'])}, {s['sort_order']}, {lit(revision)});\n")
    for folder_id in ordered_folders:
        f = folders[folder_id]
        out.write(f"select 'folder {folder_id}: ' || public.publish_course_folder('{folder_id}'::uuid, "
                  f"{lit(f['subject'])}, {dollar(f['name'])}, {uuid_lit(f['topic_id'])}, "
                  f"{uuid_lit(f['parent_id'])}, {'NULL' if f['sort_order'] is None else f['sort_order']}, {f['color_index']}, {lit(revision)});\n")
    for n in notes:
        digest = n["md5"]
        out.write(f"select 'note {n['subject']}/{n['slug']}: ' || public.publish_course_note("
                  f"'{n['id']}'::uuid, {lit(n['subject'])}, {lit(n['slug'])}, {dollar(n['title'])}, "
                  f"{dollar(n['description'])}, {dollar(n['body'])}, {lit(digest)}, "
                  f"{dollar(n['json_text']) if n['json_text'] is not None else 'NULL'}, {lit(n['json_md5'])}, {uuid_lit(n['folder_id'])}, "
                  f"{n['sort_order']}, {lit(n['lecture_key'])}, "
                  f"{'NULL' if n['theme_no'] is None else n['theme_no']}, {uuid_lit(n['subtopic_id'])}, {lit(revision)});\n")
    for n in notes:
        ids = ",".join(f"'{s}'" for s in n["subtopic_ids"])
        array = f"ARRAY[{ids}]::uuid[]" if ids else "'{}'::uuid[]"
        out.write(f"select 'links {n['subject']}/{n['slug']}: ' || public.publish_course_note_subtopics("
                  f"'{n['id']}'::uuid, {array}, {lit(revision)});\n")
PY

# --- Produksjon -------------------------------------------------------------------------------------
# Produksjon publiseres bare med kontoen teorem_publisher (medlem av content_publisher), etter en
# skrivebeskyttet plan. Planen må være uten blokkerende funn før noe skrives. Alle nødvendige
# verdier må settes eksplisitt, og prosjekt-ref må bekreftes to ganger. Bildene lastes ikke opp hit:
# en publisering som trenger et bilde som mangler i produksjonsbøtten, stopper i planen.
production_settings() {
  [ -n "${TEOREM_PRODUCTION_REF:-}" ] || fail "Sett TEOREM_PRODUCTION_REF til prosjekt-ref for produksjon. Ingenting er endret."
  [ "${TEOREM_PRODUCTION_CONFIRM:-}" = "$TEOREM_PRODUCTION_REF" ] \
    || fail "Produksjon krever TEOREM_PRODUCTION_CONFIRM med samme prosjekt-ref. Ingenting er endret."
  [ -n "${NOTES_PROD_DB_HOST:-}" ] || fail "Sett NOTES_PROD_DB_HOST til databasens adresse. Ingenting er endret."
  [ -f "${TEOREM_PRODUCTION_IMAGE_LIST:-}" ] \
    || fail "Sett TEOREM_PRODUCTION_IMAGE_LIST til en fil med bildestiene i produksjonsbøtten. Ingenting er endret."
  PROD_USER="${TEOREM_PRODUCTION_USER:-teorem_publisher.$TEOREM_PRODUCTION_REF}"
  PROD_PORT="${NOTES_PROD_DB_PORT:-5432}"
  PROD_SSL="${NOTES_PROD_SSLMODE:-require}"
  PROD_ENV="${TEOREM_PRODUCTION_ENV:-$HOME/.teorem-test/publisher-prod.env}"
  [ -f "$PROD_ENV" ] || fail "Mangler $PROD_ENV. Opprett publiseringskontoen først. Ingenting er endret."
  PROD_PASSWORD="$(sed -n 's/^TEOREM_PUBLISHER_PASSWORD=//p' "$PROD_ENV")"
  [ -n "$PROD_PASSWORD" ] || fail "Fant ikke passordet i $PROD_ENV. Ingenting er endret."
}

# Runs one read-only query. The session is set to read only before the query. The password comes from an
# environment variable, so it is not in the process list.
prod_query_to() {
  PGPASSWORD="$PROD_PASSWORD" psql "host=$NOTES_PROD_DB_HOST port=$PROD_PORT user=$PROD_USER dbname=$DB_NAME sslmode=$PROD_SSL" \
    -X -q -At -F $'\t' -v ON_ERROR_STOP=1 -c "set default_transaction_read_only = on" -c "$1" > "$2" \
    || fail "Kunne ikke lese produksjon. Ingenting er endret."
}

production_run() {
  production_settings
  PLAN_DIR="$WORK/prod"
  mkdir -p "$PLAN_DIR"
  prod_query_to "select id, subject_id, name, sort_order from public.topics order by id" "$PLAN_DIR/p-topics.tsv"
  prod_query_to "select id, topic_id, name, sort_order from public.subtopics order by id" "$PLAN_DIR/p-subtopics.tsv"
  prod_query_to "select id, subject_id, name, coalesce(topic_id::text,''), coalesce(parent_id::text,''), coalesce(sort_order::text,''), coalesce(color_index::text,'') from public.note_folders order by id" "$PLAN_DIR/p-folders.tsv"
  prod_query_to "select id, subject_id, slug, md5(coalesce(title,'')), md5(coalesce(description,'')), md5(coalesce(content,'')), length(coalesce(content,'')), coalesce(content_json::text,''), coalesce(folder_id::text,''), coalesce(sort_order::text,''), coalesce(lecture_key,''), coalesce(theme_no::text,''), coalesce(subtopic_id::text,'') from public.notes order by id" "$PLAN_DIR/p-notes.tsv"
  prod_query_to "select note_id, subtopic_id from public.note_subtopics order by note_id, subtopic_id" "$PLAN_DIR/p-links.tsv"
  prod_query_to "select topic_id, md5(coalesce(introduction,'')), length(coalesce(introduction,'')) from public.topic_introductions order by topic_id" "$PLAN_DIR/p-intros.tsv"

  PLAN="$(cd "$(dirname "$0")" && pwd)/production-plan.py"
  python3 "$PLAN" "$STORE" "$PLAN_DIR" "$TEOREM_PRODUCTION_IMAGE_LIST" \
    || fail "Produksjonsplanen har blokkerende funn. Ingenting er publisert."

  if [ "$MODE" = "check" ]; then
    echo "Skrivebeskyttet plan fullført. Produksjonsdatabasen er ikke rørt."
    exit 0
  fi

  PGPASSWORD="$PROD_PASSWORD" psql "host=$NOTES_PROD_DB_HOST port=$PROD_PORT user=$PROD_USER dbname=$DB_NAME sslmode=$PROD_SSL" \
    -X -At -1 -v ON_ERROR_STOP=1 < "$SQL" > /dev/null \
    || fail "Publiseringen til produksjon feilet. Transaksjonen er rullet tilbake."
  echo "Publisering til produksjon ferdig fra innholdslageret (revisjon $REVISION)."
  exit 0
}

if [ "$TARGET" = "production" ]; then
  production_run
fi

if [ "$MODE" = "check" ]; then
  echo "Sjekk fullført. Databasen er ikke rørt."
  exit 0
fi

# Bildefilene lastes opp til lagringsserveren før databasen endres. Opplasting overskriver ingenting.
[ -n "${NOTES_STORAGE_KEY:-}" ] || fail "Sett NOTES_STORAGE_KEY til tjenestenøkkelen for lagringsserveren i den lokale containeren."
node "$IMAGE_TOOL" push "$STORE" "${NOTES_STORAGE_URL:-http://127.0.0.1:57331}" "$NOTES_STORAGE_KEY" \
  || fail "Bildene kunne ikke lastes opp. Databasen er ikke endret."

if [ "$TARGET" = "workspace" ]; then
  docker exec -i "$CONTAINER" psql -U postgres -d "$DB_NAME" -X -At -1 -v ON_ERROR_STOP=1 < "$SQL"
  echo "Innholdslageret er lastet inn i arbeidsmiljøet (revisjon $REVISION)."
  exit 0
fi

[ -f "$ENV_FILE" ] || fail "Mangler $ENV_FILE. Kjør scripts/notes/create-local-publisher.sh først."
PASSWORD="$(sed -n 's/^TEOREM_PUBLISHER_PASSWORD=//p' "$ENV_FILE")"
[ -n "$PASSWORD" ] || fail "Fant passordet i $ENV_FILE"

# Rollen teorem_publisher er den eneste som skriver til kursinnhold. Transaksjonen er én enkelt -1.
docker exec -i -e PGPASSWORD="$PASSWORD" "$CONTAINER" psql -h 127.0.0.1 -U teorem_publisher -d "$DB_NAME" \
  -X -At -1 -v ON_ERROR_STOP=1 < "$SQL"

echo "Publisering ferdig fra innholdslageret (revisjon $REVISION)."
