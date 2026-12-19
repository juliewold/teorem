#!/usr/bin/env bash
# Eksporterer kursinnhold fra produksjon til en privat mappe, med skrivebeskyttede SELECT-spørringer.
#
# Bruk:  scripts/notes/export-production-content.sh <prosjekt-ref> <utdatamappe>
#
# Spørringene ligger i scripts/notes/production-export/. De kjøres med
# `supabase db query --read-only`, med den eksisterende CLI-innloggingen. Ingen data endres.
# Utdatamappen skal ligge utenfor repoet, fordi den inneholder kursinnhold.
set -euo pipefail

REF="${1:?Oppgi prosjekt-ref}"
OUT="${2:?Oppgi utdatamappe utenfor repoet}"

ROOT="$(cd "$(dirname "$0")/production-export" && pwd)"
case "$OUT" in
  "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"*)
    echo "Utdatamappen må ligge utenfor repoet." >&2; exit 1 ;;
esac

mkdir -p "$OUT"
chmod 700 "$OUT"
for name in topics subtopics folders notes links; do
  supabase db query --remote="$REF" --read-only --output-format json \
    -f "$ROOT/$name.sql" > "$OUT/r-$name.json"
  echo "eksportert $name"
done
chmod 600 "$OUT"/r-*.json
echo "Ferdig. Bygg lageret med scripts/notes/build-content-store.py $OUT <lagermappe>."
