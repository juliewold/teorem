#!/usr/bin/env bash
# Eksporterer notatene fra den lokale testdatabasen til en mappe, én HTML-fil per notat.
# Brukes til sikkerhetskopi og til tester av innholdet (se tests/lecture-notes-content.test.mjs).
#
# Skriptet kjører bare mot den lokale Supabase-containeren. Det har ingen produksjonstilkobling.
# Containeren kan endres med NOTES_DB_CONTAINER.
#
# Bruk: scripts/notes/export-notes.sh <utmappe>

set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "Bruk: scripts/notes/export-notes.sh <utmappe>" >&2
  exit 2
fi

OUT="$1"
CONTAINER="${NOTES_DB_CONTAINER:-supabase_db_teorem-isolated-test}"

mkdir -p "$OUT"

psql_query() {
  docker exec "$CONTAINER" psql -U postgres -d postgres -X -At -v ON_ERROR_STOP=1 -c "$1"
}

psql_query "select subject_id || '|' || slug from public.notes order by subject_id, slug" |
  while IFS='|' read -r subject slug; do
    target="$OUT/$subject-$slug.html"
    # psql adds one newline after the value. Remove exactly that one, so the file has the stored bytes.
    psql_query "select content from public.notes where subject_id = '$subject' and slug = '$slug'" | perl -0777 -pe 's/\n\z//' > "$target"
    echo "$subject/$slug -> $target"
  done
