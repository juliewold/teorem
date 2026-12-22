# Databasehistorikk

Migrasjonene, tilbakerullingene og testene fra før grunnskjemaet ble laget 22. desember 2026. Alt i `migrations/` er
allerede en del av `supabase/migrations/20261222000000_baseline.sql`.

**Ikke kjør eller endre filene.** De bygger ikke databasen alene, og de mangler blant annet 30 av tabellene.
Filene i `migrations/` og `rollbacks/` er uendret. Stiene i kommentarene deres viser derfor hvor filene lå før:
`database/migrations/`, `database/rollbacks/`, `database/tests/` og `tests/security/`.

Nye endringer: [slik lager du en migrasjon](../../docs/drift/database-migrations.md).
