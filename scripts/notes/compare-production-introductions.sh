#!/usr/bin/env bash
# Read-only comparison of topic introductions: the content store against production.
#
# Bruk:  scripts/notes/compare-production-introductions.sh <prosjekt-ref> <innholdslager> <utdatamappe utenfor repoet>
#
# The production query runs with `supabase db query --read-only` (production-export/introductions.sql). It reads
# topic ids, lengths and checksums only. The printout has counts and topic ids, never the text. Nothing is written
# to the database. The output folder holds the raw query result and must stay outside the repository.
set -euo pipefail

REF="${1:?Oppgi prosjekt-ref}"
STORE="${2:?Oppgi innholdslageret}"
OUT="${3:?Oppgi utdatamappe utenfor repoet}"

ROOT="$(cd "$(dirname "$0")" && pwd)"
case "$OUT" in
  "$(git -C "$ROOT" rev-parse --show-toplevel)"*)
    echo "Utdatamappen må ligge utenfor repoet." >&2; exit 1 ;;
esac

[ -d "$STORE" ] || { echo "Fant ikke innholdslageret: $STORE" >&2; exit 1; }
"$ROOT/publish-content.sh" --check "$STORE" > /dev/null

mkdir -p "$OUT"
chmod 700 "$OUT"
supabase db query --remote="$REF" --read-only --output-format json \
  -f "$ROOT/production-export/introductions.sql" > "$OUT/r-introductions.json"
chmod 600 "$OUT/r-introductions.json"

python3 - "$STORE" "$OUT/r-introductions.json" <<'PY'
import hashlib
import json
import os
import sys

store, result_path = sys.argv[1], sys.argv[2]

raw = open(result_path, encoding="utf-8").read()
data = json.loads(raw[raw.index("{"):])
production = {row["topic_id"]: row for row in data["rows"]}

topics = set()
with open(os.path.join(store, "structure/topics.tsv"), encoding="utf-8") as f:
    for line in f.read().splitlines()[1:]:
        if line:
            topics.add(line.split("\t", 1)[0])

stored = {}
path = os.path.join(store, "structure/topic_introductions.tsv")
if os.path.isfile(path):
    with open(path, encoding="utf-8") as f:
        for line in f.read().splitlines()[1:]:
            if not line:
                continue
            topic_id, rel = line.split("\t", 1)
            with open(os.path.join(store, rel), "rb") as g:
                stored[topic_id] = g.read().decode("utf-8")

counts = {"created": [], "updated": [], "unchanged": [], "refused": [], "missing topic": []}
for topic_id, text in sorted(stored.items()):
    if topic_id not in topics:
        counts["missing topic"].append(topic_id)
        continue
    prod = production.get(topic_id)
    prod_has = bool(prod and prod["has_row"])
    prod_chars = int(prod["chars"] or 0) if prod_has else 0
    if text == "":
        counts["refused" if prod_chars > 0 else "unchanged"].append(topic_id)
        continue
    digest = hashlib.md5(text.encode("utf-8")).hexdigest()
    if not prod_has:
        counts["created"].append(topic_id)
    elif prod["md5"] == digest:
        counts["unchanged"].append(topic_id)
    else:
        counts["updated"].append(topic_id)

in_production_only = sorted(t for t, row in production.items() if row["has_row"] and row["chars"] and t not in stored)

print(f"Lager: {len(stored)} introduksjoner. Produksjon: {sum(1 for r in production.values() if r['has_row'])} rader, "
      f"{sum(1 for r in production.values() if r['has_row'] and r['chars'])} med tekst.")
for label in ("created", "updated", "unchanged", "refused", "missing topic"):
    ids = counts[label]
    print(f"{label}: {len(ids)}" + (f" {' '.join(ids)}" if ids and label != "unchanged" else ""))
print(f"Produksjon har tekst som ikke står i lageret (beholdes): {len(in_production_only)}")
print("Ingenting er skrevet. Sammenligningen er skrivebeskyttet.")
PY
