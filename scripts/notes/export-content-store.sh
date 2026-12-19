#!/usr/bin/env bash
# Skriver innholdslageret fra en lokal Supabase-database: manifest, struktur, notes/*.html og notes/*.json.
# For produksjonsdata brukes scripts/notes/export-production-content.sh og build-content-store.py.
#
# Eksporten er kilden til innholdslageret etter at det er opprettet. Den skriver over filene i
# lageret, så lageret må være ryddig i git først. Endringene vises da som en vanlig git-diff, og
# committes etterpå. Eksporten sletter ingen filer.
#
# Lageret skrives fra databasen i NOTES_DB_CONTAINER. Standard er arbeidsmiljøet (teorem-workspace),
# der innholdet redigeres. Eksporten bruker postgres-brukeren i den lokale containeren og har ingen
# produksjonstilkobling. Testdata (subject tdt4100) hoppes over.
#
# Bruk: scripts/notes/export-content-store.sh <innholdslager>

set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "Bruk: scripts/notes/export-content-store.sh <innholdslager>" >&2
  exit 2
fi

STORE="$1"
CONTAINER="${NOTES_DB_CONTAINER:-supabase_db_teorem-workspace}"

[ -d "$STORE" ] || { echo "Fant ikke mappen: $STORE" >&2; exit 1; }
git -C "$STORE" rev-parse --git-dir >/dev/null 2>&1 || { echo "Innholdslageret må være et git-repo." >&2; exit 1; }
if [ -n "$(git -C "$STORE" status --porcelain)" ]; then
  echo "Innholdslageret har endringer som ikke er committet. Commit eller legg dem til side først." >&2
  exit 1
fi

psql_query() {
  docker exec "$CONTAINER" psql -U postgres -d postgres -X -At -F $'\t' -v ON_ERROR_STOP=1 -c "$1"
}

# Rows that exist in the last commit keep that commit's order, and new rows follow. Without this, the
# export would reorder the whole file and git would show noise instead of the real changes.
keep_committed_order() {
  local rel="$1" file="$STORE/$1"
  git -C "$STORE" cat-file -e "HEAD:$rel" 2>/dev/null || return 0
  git -C "$STORE" show "HEAD:$rel" > "$file.previous"
  python3 - "$file.previous" "$file" "$file.ordered" <<'PY'
import sys
old_path, new_path, out_path = sys.argv[1:4]
with open(old_path, encoding="utf-8") as f:
    old_rows = f.read().splitlines()[1:]
with open(new_path, encoding="utf-8") as f:
    new_lines = f.read().splitlines()
header, new_rows = new_lines[0], new_lines[1:]
position = {}
for index, line in enumerate(old_rows):
    position.setdefault(line.split("\t", 1)[0], index)
known = sorted((r for r in new_rows if r.split("\t", 1)[0] in position), key=lambda r: position[r.split("\t", 1)[0]])
fresh = [r for r in new_rows if r.split("\t", 1)[0] not in position]
with open(out_path, "w", encoding="utf-8") as f:
    f.write("\n".join([header] + known + fresh) + "\n")
PY
  mv "$file.ordered" "$file"
  rm -f "$file.previous"
}

mkdir -p "$STORE/notes" "$STORE/structure"

# --- Struktur ---------------------------------------------------------------------------------------
TOPICS="$STORE/structure/topics.tsv"
SUBTOPICS="$STORE/structure/subtopics.tsv"
FOLDERS="$STORE/structure/folders.tsv"
MANIFEST="$STORE/manifest.tsv"

{
  printf 'id\tsubject\tname\tsort_order\n'
  psql_query "select id, subject_id, name, sort_order from public.topics
              where subject_id <> 'tdt4100' order by subject_id, sort_order, name"
} > "$TOPICS"
keep_committed_order structure/topics.tsv

{
  printf 'id\ttopic_id\tname\tsort_order\n'
  psql_query "select s.id, s.topic_id, s.name, s.sort_order from public.subtopics s
              join public.topics t on t.id = s.topic_id
              where t.subject_id <> 'tdt4100' order by t.subject_id, t.sort_order, s.sort_order, s.name"
} > "$SUBTOPICS"
keep_committed_order structure/subtopics.tsv

{
  printf 'id\tsubject\tname\ttopic_id\tparent_id\tsort_order\tcolor_index\n'
  psql_query "select id, subject_id, name, coalesce(topic_id::text, ''), coalesce(parent_id::text, ''),
                     sort_order, color_index
              from public.note_folders where subject_id <> 'tdt4100'
              order by subject_id, sort_order, name"
} > "$FOLDERS"
keep_committed_order structure/folders.tsv

# --- Temaintroduksjoner ----------------------------------------------------------------------------
# Only introductions with text are exported. A topic without text has no row, so publishing leaves its
# stored introduction alone. Files are written byte for byte; psql adds one newline, which is removed.
INTRODUCTIONS="$STORE/structure/topic_introductions.tsv"
mkdir -p "$STORE/introductions"
printf 'topic_id\tfile\n' > "$INTRODUCTIONS"
psql_query "select ti.topic_id from public.topic_introductions ti
            join public.topics t on t.id = ti.topic_id
            where t.subject_id <> 'tdt4100' and ti.introduction <> ''
            order by t.subject_id, t.sort_order, t.name" |
  while read -r topic_id; do
    [ -n "$topic_id" ] || continue
    file="introductions/$topic_id.txt"
    docker exec "$CONTAINER" psql -U postgres -d postgres -X -At -v ON_ERROR_STOP=1 \
      -c "select introduction from public.topic_introductions where topic_id = '$topic_id'" |
      perl -0777 -pe 's/\n\z//' > "$STORE/$file"
    printf '%s\t%s\n' "$topic_id" "$file" >> "$INTRODUCTIONS"
    echo "introduksjon $topic_id -> $file"
  done
keep_committed_order structure/topic_introductions.tsv

# --- Notater ----------------------------------------------------------------------------------------
printf 'id\tsubject\tslug\ttitle\tdescription\tfile\tfolder_id\tsort_order\tlecture_key\ttheme_no\tsubtopic_id\tsubtopic_link_ids\tcontent_json_file\n' > "$MANIFEST"

# Feltene skilles med enhetsskilletegnet \x1f. Tab er et «whitespace»-skilletegn i read, og da ville
# tomme felt (for eksempel mappe uten mappe-ID) blitt slått sammen med naboen.
docker exec "$CONTAINER" psql -U postgres -d postgres -X -At -F $'\x1f' -v ON_ERROR_STOP=1 -c "
  select n.id, n.subject_id, n.slug, n.title, n.description,
         coalesce(n.folder_id::text, ''), n.sort_order, coalesce(n.lecture_key, ''),
         coalesce(n.theme_no::text, ''), coalesce(n.subtopic_id::text, ''),
         coalesce((select string_agg(ns.subtopic_id::text, ',' order by ns.subtopic_id)
                   from public.note_subtopics ns where ns.note_id = n.id), '')
  from public.notes n where n.subject_id <> 'tdt4100'
  order by n.subject_id, n.slug" |
  while IFS=$'\x1f' read -r id subject slug title description folder_id sort_order lecture_key theme_no subtopic_id subtopic_link_ids; do
    file="notes/$subject-$slug.html"
    # psql adds one newline after the value. Remove exactly that one, so the file has the stored bytes.
    docker exec "$CONTAINER" psql -U postgres -d postgres -X -At -v ON_ERROR_STOP=1 \
      -c "select content from public.notes where id = '$id'" |
      perl -0777 -pe 's/\n\z//' > "$STORE/$file"
    # The structured version (content_json) is written next to the HTML and referenced in the manifest,
    # so the store keeps both together. Notes without content_json leave the column empty.
    json_file=""
    json_text="$(docker exec "$CONTAINER" psql -U postgres -d postgres -X -At -v ON_ERROR_STOP=1 \
      -c "select coalesce(content_json::text, '') from public.notes where id = '$id'")"
    if [ -n "$json_text" ]; then
      json_file="notes/$subject-$slug.json"
      docker exec "$CONTAINER" psql -U postgres -d postgres -X -At -v ON_ERROR_STOP=1 \
        -c "select content_json::text from public.notes where id = '$id'" |
        perl -0777 -pe 's/\n\z//' > "$STORE/$json_file"
    fi
    printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n' \
      "$id" "$subject" "$slug" "$title" "$description" "$file" "$folder_id" "$sort_order" \
      "$lecture_key" "$theme_no" "$subtopic_id" "$subtopic_link_ids" "$json_file" >> "$MANIFEST"
    echo "$subject/$slug -> $file"
  done

# Bildene: referansene skrives som supabase-storage-adresser, og filer som lageret mangler hentes fra
# lagringsserveren i arbeidsmiljøet. Finnes en fil ikke der heller, stopper eksporten. Importer den til
# lageret først (scripts/notes/note-images.mjs import).
IMAGE_TOOL="$(cd "$(dirname "$0")" && pwd)/note-images.mjs"
node "$IMAGE_TOOL" normalize "$STORE"
node "$IMAGE_TOOL" pull "$STORE" "${NOTES_STORAGE_URL:-http://127.0.0.1:57331}" \
  "${NOTES_STORAGE_KEY:?Sett NOTES_STORAGE_KEY til tjenestenøkkelen for lagringsserveren i den lokale containeren.}"

keep_committed_order manifest.tsv
echo "Eksport ferdig:$(($(wc -l < "$MANIFEST") - 1)) notater, $(($(wc -l < "$TOPICS") - 1)) temaer," \
  "$(($(wc -l < "$SUBTOPICS") - 1)) undertemaer, $(($(wc -l < "$FOLDERS") - 1)) mapper i $STORE"
echo "Kjør publish-content.sh --check <innholdslager> før commit."
