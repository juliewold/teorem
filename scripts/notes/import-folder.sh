#!/usr/bin/env bash
# Migrerer alle notatene i en mappe utenfor repoet. Mappen har en manifest.tsv med én rad per notat:
#
#   subject<TAB>slug<TAB>title<TAB>description<TAB>file
#
# Alle felt må være utfylt, og file er et filnavn i samme mappe. Skriptet kan kjøres flere ganger:
# et notat som finnes fra før oppdateres til samme innhold, og det lages ingen duplikater.
# Skriptet kjører bare mot den lokale testdatabasen (se import-note.sh).
#
# Bruk: scripts/notes/import-folder.sh <migreringsmappe>

set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "Bruk: scripts/notes/import-folder.sh <migreringsmappe>" >&2
  exit 2
fi

DIR="$1"
MANIFEST="$DIR/manifest.tsv"
HERE="$(cd "$(dirname "$0")" && pwd)"

if [ ! -f "$MANIFEST" ]; then
  echo "Fant ikke $MANIFEST" >&2
  exit 1
fi

count=0
tail -n +2 "$MANIFEST" | while IFS=$'\t' read -r subject slug title description file; do
  if [ -z "${subject:-}" ] || [ -z "${slug:-}" ] || [ -z "${title:-}" ] || [ -z "${description:-}" ] || [ -z "${file:-}" ]; then
    echo "Ufullstendig rad i $MANIFEST: $subject $slug" >&2
    exit 1
  fi
  "$HERE/import-note.sh" "$subject" "$slug" "$title" "$DIR/$file" "$description"
done
echo "Migrering ferdig fra $DIR"
