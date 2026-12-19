#!/usr/bin/env bash
# Legger inn eller oppdaterer ett notat i den lokale testdatabasen fra en HTML-fil.
#
# Notatet finnes fra før når fag-id og slug stemmer. Da beholdes id-en, og tittel, beskrivelse og innhold oppdateres.
# Ellers lages et nytt notat. Etter innlasting sjekkes det at innholdet i databasen er identisk med filen (md5).
# Skriptet kjører bare mot den lokale Supabase-containeren. Containeren kan endres med NOTES_DB_CONTAINER.
#
# Bruk: scripts/notes/import-note.sh <fag-id> <slug> <tittel> <html-fil> [beskrivelse]

set -euo pipefail

if [ "$#" -lt 4 ] || [ "$#" -gt 5 ]; then
  echo "Bruk: scripts/notes/import-note.sh <fag-id> <slug> <tittel> <html-fil> [beskrivelse]" >&2
  exit 2
fi

SUBJECT="$1"
SLUG="$2"
TITLE="$3"
FILE="$4"
DESCRIPTION="${5:-}"
CONTAINER="${NOTES_DB_CONTAINER:-supabase_db_teorem-isolated-test}"

if [ ! -f "$FILE" ]; then
  echo "Fant ikke filen: $FILE" >&2
  exit 1
fi

# HTML-innholdet settes inn som dollar-sitert tekst. Stopper hvis innholdet inneholder skilletegnet.
if grep -q '\$body\$' "$FILE"; then
  echo "Filen inneholder skilletegnet \$body\$ og kan ikke settes inn." >&2
  exit 1
fi

EXPECTED_MD5="$(python3 -c 'import hashlib, sys; print(hashlib.md5(open(sys.argv[1], "rb").read()).hexdigest())' "$FILE")"

# Innholdet står mellom skilletegnene, slik at det lagres med nøyaktig de samme bytene som filen.
{
  echo "insert into public.notes (id, subject_id, slug, title, description, content, content_json, sort_order)"
  echo "values (coalesce((select id from public.notes where subject_id = :'subject' and slug = :'slug' limit 1), gen_random_uuid()),"
  printf '%s' "        :'subject', :'slug', :'title', :'description', \$body\$"
  cat "$FILE"
  printf '%s\n' '$body$, null, 0)'
  echo "on conflict (id) do update set content = excluded.content, title = excluded.title,"
  echo "  description = excluded.description, content_json = null;"
} | docker exec -i "$CONTAINER" psql -U postgres -d postgres -X -v ON_ERROR_STOP=1 \
      -v subject="$SUBJECT" -v slug="$SLUG" -v title="$TITLE" -v description="$DESCRIPTION" >/dev/null

STORED_MD5="$(docker exec "$CONTAINER" psql -U postgres -d postgres -X -At -v ON_ERROR_STOP=1 \
  -c "select md5(content) from public.notes where subject_id = '$SUBJECT' and slug = '$SLUG'")"

if [ "$STORED_MD5" != "$EXPECTED_MD5" ]; then
  echo "Innholdet i databasen stemmer ikke med $FILE ($STORED_MD5 mot $EXPECTED_MD5)." >&2
  exit 1
fi

echo "Lagret $SUBJECT/$SLUG fra $FILE (innholdet er identisk med filen)"
