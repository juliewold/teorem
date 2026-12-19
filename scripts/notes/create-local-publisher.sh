#!/usr/bin/env bash
# Oppretter den lokale innloggingsrollen teorem_publisher, som er medlem av content_publisher.
# Det er rollen scripts/notes/publish-content.sh kobler til med. Ingen andre roller skriver til kursinnhold.
#
# Passordet lagres i $TEOREM_TEST_DIR/publisher.env (standard ~/.teorem-test), utenfor repoet, med
# filrettigheter 600. Det skrives aldri ut. Kjør skriptet på nytt for å sette passordet på nytt.
# Skriptet kjører bare mot den lokale Supabase-containeren. Containeren kan endres med NOTES_DB_CONTAINER.
#
# Bruk: scripts/notes/create-local-publisher.sh

set -euo pipefail

if [ "$#" -ne 0 ]; then
  echo "Bruk: scripts/notes/create-local-publisher.sh" >&2
  exit 2
fi

CONTAINER="${NOTES_DB_CONTAINER:-supabase_db_teorem-isolated-test}"
TEST_DIR="${TEOREM_TEST_DIR:-$HOME/.teorem-test}"
ENV_FILE="$TEST_DIR/publisher.env"

mkdir -p "$TEST_DIR"
if [ ! -f "$ENV_FILE" ]; then
  (umask 077 && printf 'TEOREM_PUBLISHER_PASSWORD=%s\n' "$(openssl rand -hex 24)" > "$ENV_FILE")
fi
chmod 600 "$ENV_FILE"
PASSWORD="$(sed -n 's/^TEOREM_PUBLISHER_PASSWORD=//p' "$ENV_FILE")"

docker exec -i "$CONTAINER" psql -U postgres -d postgres -X -q -v ON_ERROR_STOP=1 -v pw="$PASSWORD" <<'SQL'
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'teorem_publisher') THEN
    CREATE ROLE teorem_publisher LOGIN;
  END IF;
END
$$;
ALTER ROLE teorem_publisher WITH LOGIN PASSWORD :'pw';
GRANT content_publisher TO teorem_publisher;
SQL

echo "Lokal publiseringsrolle er klar: teorem_publisher (passord i $ENV_FILE)"
