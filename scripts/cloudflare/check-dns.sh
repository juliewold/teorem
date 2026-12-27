#!/usr/bin/env bash
# Compares live public DNS record sets with a baseline file, so e-mail records can be checked before and after a cutover.
# Baseline format, one record per line (written by hand or from a zone export):
#   <name> <TYPE> <value>      e.g.  teorem.no MX 10 mx.zoho.eu.
# Lines starting with # are ignored. Several lines with the same name and type form one set, compared without order.
# Usage: scripts/cloudflare/check-dns.sh <baseline-file> [resolver]
# Keep the baseline outside the repository if it contains anything private. The script only reads it.
set -euo pipefail

if [ "$#" -lt 1 ]; then
  echo "Usage: $0 <baseline-file> [resolver]" >&2
  exit 2
fi
baseline="$1"
resolver="${2:-}"
[ -f "$baseline" ] || { echo "Missing baseline file: $baseline" >&2; exit 2; }

dig_args=(+short)
[ -n "$resolver" ] && dig_args+=("@$resolver")

# Unique name/type pairs, in the order they first appear.
pairs="$(awk '$0 !~ /^[[:space:]]*(#|$)/ {print $1, $2}' "$baseline" | awk '!seen[$0]++')"

failures=0
while read -r name type; do
  [ -n "$name" ] || continue
  wanted="$(awk -v n="$name" -v t="$type" '$1 == n && $2 == t {$1=""; $2=""; sub(/^  /, ""); print}' "$baseline" | sort)"
  live="$(dig "${dig_args[@]}" "$type" "$name" | sed 's/[[:space:]]*$//' | sed '/^$/d' | sort)"
  if [ "$wanted" = "$live" ]; then
    echo "OK    $name $type"
  else
    echo "DIFF  $name $type" >&2
    failures=$((failures + 1))
  fi
done <<< "$pairs"

if [ "$failures" -gt 0 ]; then
  echo "$failures record set(s) differ from the baseline." >&2
  exit 1
fi
echo "All baseline record sets match."
