# Endringer i databasen

Slik lager, tester og kjører du en databaseendring. Alt databasen består av, ligger i `supabase/`.

| Mappe | Innhold |
| --- | --- |
| `supabase/migrations/` | Grunnskjemaet og alle senere migrasjoner. Kjøres i rekkefølge etter versjonsnummer. |
| `supabase/seed.sql` | Syntetiske testdata. Brukes bare i en ny, tom testdatabase. |
| `supabase/tests/` | Databasetestene og skriptet som bygger testdatabasen. |
| `supabase/functions/` | Edge Function `delete-account`. |
| `supabase/config.toml` | Supabase-konfigurasjonen for prosjektet. |

## Grunnskjemaet

`20261222000000_baseline.sql` er hele strukturen i produksjon per 22. desember 2026: tabeller, funksjoner, triggere,
indekser, rettigheter, RLS og Storage-regler. Filen har ingen rader fra produksjon, ingen kontoer og ingen passord.

- **Den skal aldri kjøres mot produksjon.** Produksjon har strukturen fra før. Filen begynner med en kontroll som
  stopper den i alle databaser som ikke er tomme, og hele filen er én transaksjon.
- **Den skal aldri redigeres.** En test stopper endringer i filen. Lag en ny migrasjon i stedet.
- Innloggingsrollen `teorem_publisher` er ikke med, fordi den har et passord. Den opprettes for hånd i et nytt miljø,
  se [publisering av innhold](content-publishing.md).

Grunnskjemaet står som kjørt i produksjon. Historikken ligger i `supabase_migrations.schema_migrations`.

Filene fra før grunnskjemaet (`database/history/`) er fjernet fra repositoryet, fordi alt i dem er med i grunnskjemaet. De finnes i
Git-historikken fram til commit `9f99b73b`.

## Lage en ny migrasjon

1. Lag en gren, og lag filen med `supabase migration new <kort_navn_på_engelsk>`. Kommandoen gir filen et eget
   versjonsnummer på 14 siffer. Bruk ett tema per fil.
2. Skriv endringen. Følg disse reglene:
   - Ingen kontoer, nøkler, passord eller undervisningsinnhold. Repositoriet er offentlig.
   - En ny tabell skal ha RLS på, egne regler og bare de rettighetene appen trenger. Nye tabeller får ingen
     rettigheter for `anon` og `authenticated` automatisk.
   - En ny tabell med bruker-ID skal inn i `account_deletion_targets()`. Ellers stopper sletting av kontoer.
   - Skriv rollenavnet i `GRANT <rolle> TO postgres`. Formen `TO CURRENT_USER` krasjer Postgres-versjonen Supabase bruker.
   - En endring som sletter eller skriver om data, skal beskrive hvordan den kan reverseres.
3. Legg til eller oppdater en test i `supabase/tests/`:
   - `rules/` for rettigheter og regler
   - `behaviour/` for funksjoner og triggere, i en transaksjon som rulles tilbake
   - `access/` for det en elev, en administrator og en uinnlogget faktisk får til gjennom API-et

## Teste

```bash
python3 supabase/tests/run.py
```

Kommandoen trenger Docker, Supabase CLI og `psql`, og bruker under ett minutt når tjenestene er lastet ned. Den bygger databasen fra bunnen i et eget
testprosjekt med egne porter, kjører alle testene og sletter testdatabasen etterpå. Andre lokale databaser blir ikke
berørt. Bruk `--keep` for å beholde testdatabasen og se nærmere på den.

CI kjører den samme kommandoen for hver pull request (`.github/workflows/database.yml`). CI har ingen tilgang til
produksjon, og skriptet nekter å lese produksjon når det kjøres i CI.

`supabase/tests/account-deletion/run.py` tester sletting av konto gjennom selve Edge Function. Den kjøres for hånd når
`supabase/functions/delete-account` eller slettingen i databasen endres.

## Kjøre i produksjon

Produksjon endres bare etter godkjenning, og først når pull requesten er merget og CI er grønn.

1. Ta en ny sikkerhetskopi, og kontroller den. Se [sikkerhetskopiering](backup-and-restore.md).
2. Se hva som blir kjørt: `supabase db push --remote=<ref> --dry-run`. Bare den nye filen skal stå der.
   Stopp hvis grunnskjemaet er på listen.
3. Kjør den nye migrasjonen: `supabase db push --remote=<ref>`.
4. Sammenlign strukturen med produksjon. Kommandoen leser bare:

   ```bash
   python3 supabase/tests/run.py --compare-production <ref>
   ```

5. Kontroller funksjonen på teorem.no.

Går noe galt, lag en ny migrasjon som retter feilen. Ikke rediger en migrasjon som er kjørt.
