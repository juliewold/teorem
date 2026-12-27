#!/usr/bin/env bash
# Verifies that a Cloudflare Access login gate answers in front of the site before any content is uploaded.
# Usage: scripts/cloudflare/verify-access-gate.sh https://teorem-staging.example.workers.dev
# The script only reads response headers. It never sends credentials.
set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "Usage: $0 <https-url>" >&2
  exit 2
fi

base="${1%/}"
case "$base" in
  https://*) ;;
  *) echo "FAIL: the URL must start with https://" >&2; exit 2 ;;
esac

# Several paths, because the gate must cover the whole hostname and not only the start page.
for path in / /fag/ /robots.txt /favicon.svg; do
  headers="$(curl -sS -o /dev/null -D - --max-time 20 "$base$path" | tr -d '\r')"
  status="$(printf '%s\n' "$headers" | awk 'NR==1 {print $2}')"

  if ! printf '%s\n' "$headers" | grep -qi '^www-authenticate: *cloudflare-access'; then
    echo "FAIL $path: no Cloudflare Access challenge (HTTP ${status:-none}). Do not deploy." >&2
    exit 1
  fi
  if [ "$status" != "302" ] && [ "$status" != "401" ] && [ "$status" != "403" ]; then
    echo "FAIL $path: unexpected HTTP $status for a protected path. Do not deploy." >&2
    exit 1
  fi
  echo "OK $path: HTTP $status with Cloudflare Access challenge"
done

echo "Access gate verified for $base"
