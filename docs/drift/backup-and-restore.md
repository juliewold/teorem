# Sikkerhetskopiering og gjenoppretting

Hele Teorem kopieres til én kryptert fil på Mac-en. Filen inneholder alt som trengs for å bygge systemet opp igjen, bortsett fra hemmelighetene i listen nederst.

## Hva som er beskyttet

| Del | Supabase sin daglige kopi | Vår egen kopi |
| --- | --- | --- |
| Databasen: kontoer, passord-hasher, fremdrift, notater, private notater, begreper | Ja, hver natt, 7 dager tilbake | Ja |
| Tilgangsregler, funksjoner og triggere | Ja | Ja, også de som ligger på `auth` og `storage` |
| Migrasjonshistorikken: hvilke migrasjoner som er kjørt | Ja | Ja, i `history-schema.sql` og `history-data.sql` |
| Filene i `pdfs`, `note-images` og `private-notes` | **Nei.** Bare filnavnene ligger i databasen | Ja |
| Innholdslageret `~/Teorem-innhold` | Nei | Ja, med full Git-historikk |
| Koden | Nei, men den ligger på GitHub | Ja, med full Git-historikk |
| Innstillinger for innlogging og API | Nei | Ja, uten hemmeligheter |

Slettes Supabase-prosjektet, slettes også Supabase sine egne kopier.

## Ta en kopi

Ta en kopi **hver uke**, og alltid **før en migrasjon, en publisering eller en opplasting av mange filer**. Supabase CLI må være logget inn.

```sh
python3 scripts/backup/teorem_backup.py backup
```

Det tar omtrent to minutter. Produksjon blir bare lest. Kommandoen skriver rett inn i en kryptert fil (AES-256), så det blir aldri liggende en lesbar kopi på disken. Den kontrollerer deretter

- at hver tabell har like mange rader som databasen, og at ingen tabell med rader er utelatt. Unntaket er tabellene Supabase sine egne tjenester fyller selv
- at hver fil i Storage finnes, har riktig størrelse og riktig sjekksum (MD5 fra Storage)
- at begge Git-lagrene kan leses, og at alt er lagret i Git

En kopi som ikke består, heter `UFULLSTENDIG-…` og regnes ikke med. Kopier eldre enn 35 dager slettes når en ny er ferdig. Personvernerklæringen beskriver dette. Endres grensen eller rutinen, må teksten der også endres.

Grensen gjelder bare kopier som dette skriptet har laget i kopimappen. Kopier på en ekstern disk og eldre kopier fra før rutinen må slettes for hånd. Personvernerklæringen sier at noen eldre kopier beholdes lenger. Fjern den setningen først når de er slettet.

```sh
python3 scripts/backup/teorem_backup.py list
```

viser kopiene, og sier fra når den nyeste er over åtte dager gammel.

```sh
python3 scripts/backup/teorem_backup.py verify
```

åpner den nyeste kopien og kontrollerer hver fil. Gjør dette én gang i måneden, og på hver kopi som er flyttet til et annet sted.

### Første gang på en maskin

```sh
python3 scripts/backup/teorem_backup.py init --ref <prosjektreferanse>
```

Dette lager innstillingene i `~/.teorem-backup` og en krypteringsnøkkel med navnet `teorem-backup` i nøkkelringen.

**Lagre nøkkelen i en passordbehandler som ikke bare finnes på denne Mac-en.** Uten nøkkelen kan ingen kopi åpnes. Denne kommandoen kopierer nøkkelen til utklippstavlen uten å vise den:

```sh
security find-generic-password -s teorem-backup -w | tr -d '\n' | pbcopy
```

1. Lag et nytt element i passordbehandleren med navnet «Teorem sikkerhetskopi», og lim inn nøkkelen som passord.
2. Tøm utklippstavlen med `pbcopy < /dev/null`.
3. Prøv nøkkelen: dobbeltklikk på en kopi i Finder, og lim inn nøkkelen fra passordbehandleren. Åpnes den, er nøkkelen riktig lagret. Løs ut volumet etterpå.

Ikke lagre nøkkelen i GitHub, i et notat i klartekst eller på samme disk som kopiene.

### Kopi utenfor Mac-en

> **Gjenstår per 22. desember 2026:** Ingen kopi er lagt utenfor Mac-en ennå, og det er ikke bekreftet at nøkkelen ligger i
> en passordbehandler. Går Mac-en tapt, finnes bare Supabase sin daglige kopi av databasen, og den har ikke filene i Storage.
> Fjern denne merknaden når både kopien og nøkkelen er lagret og prøvd.

En kopi på samme disk hjelper ikke hvis Mac-en blir borte eller ødelagt. Kopier derfor den nyeste filen til en ekstern disk etter hver sikkerhetskopi. Filen er allerede kryptert.

1. Koble til disken. Åpne mappen `Teorem-sikkerhetskopier` i hjemmemappen.
2. Dra den nyeste `teorem-….sparseimage` **og** filen med samme navn og endelsen `.sha256` til disken.
3. Kontroller kopien på disken. Skriv `python3 scripts/backup/teorem_backup.py verify `, og dra `.sparseimage`-filen fra disken inn i Terminal-vinduet før du trykker Enter.
4. Løs ut disken, og oppbevar den et annet sted enn Mac-en.
5. Slett kopier på disken som er eldre enn 35 dager, men behold alltid den nyeste som er kontrollert.

## Gjenopprette

Velg minste inngrep som løser problemet. Ta alltid en ny kopi av dagens tilstand først, også når den er skadet.

| Hendelse | Gjør dette |
| --- | --- |
| Noen filer er borte fra Storage | Åpne kopien, og last opp de aktuelle filene med samme navn i Supabase |
| Noen rader er slettet eller endret | Gjenopprett kopien lokalt, hent ut radene, og legg bare dem tilbake etter en gjennomgang |
| Hele databasen er ødelagt | Supabase: Database → Backups → Restore. Siden er nede så lenge. Alt etter kopien går tapt |
| Prosjektet er borte | Nytt prosjekt, se under |
| Innholdslageret er borte | `git clone <kopi>/git/content.bundle ~/Teorem-innhold` |
| Koden eller GitHub-kontoen er borte | `git clone -b main <kopi>/git/repo.bundle teorem` |

Åpne en kopi med `teorem_backup.py open`. Kommandoen skriver ut mappen. Lukk den etterpå med `hdiutil detach <mappe>`. På en annen Mac åpnes filen ved å dobbeltklikke på den og skrive inn nøkkelen.

Kontoer som ble slettet etter at kopien ble tatt, kommer tilbake ved en gjenoppretting. De må slettes på nytt. Alle innlogginger bør også avsluttes etter en gjenoppretting.

### Hele systemet i et nytt Supabase-prosjekt

1. Opprett et prosjekt i samme region (Stockholm) med samme hovedversjon av Postgres.
2. Kjør disse filene i **én** transaksjon, i denne rekkefølgen. `restore_test.py` gjør det samme:
   `roles.sql`, [`before_restore.sql`](../../scripts/backup/before_restore.sql), `schema.sql`, `set session_replication_role = replica`, `data.sql`, `set session_replication_role = origin`, `set search_path = public`, `managed.sql`, `history-schema.sql` og `history-data.sql`.
   Mangler de to siste, er kopien tatt før historikken ble registrert i produksjon. Kjør da `supabase migration repair 20261222000000 --status applied --remote=<ref for det nye prosjektet>` etterpå. Ellers tror Supabase CLI at ingen migrasjoner er kjørt.
   **Hopp aldri over `before_restore.sql`.** Nye prosjekter gir uinnloggede brukere rettigheter automatisk, og systemet blir da mer åpent enn originalen.
3. Last opp filene fra `storage/` med innholdstypen og cache-tiden i `objects.json`. Radene finnes allerede, så opplastingen må tillate overskriving.
4. Kjør [`new_project_address.sql`](../../scripts/backup/new_project_address.sql). Eldre notater inneholder adressen til det gamle prosjektet, og bildene vises ikke uten dette steget.
5. Sett innstillingene fra `config/config.toml`, og legg inn hemmelighetene i listen under.
6. Publiser Edge Function `delete-account` fra koden.
7. Kjør `python3 supabase/tests/run.py --compare-production <ref for det nye prosjektet>`. Kommandoen leser bare, og viser om struktur og rettigheter er like grunnskjemaet og migrasjonene i repoet.
8. Bytt `VITE_SUPABASE_URL` og `VITE_SUPABASE_ANON_KEY` på GitHub, og kjør deploy.

### Hemmeligheter og innstillinger som ikke er med i kopien

Disse må finnes i en passordbehandler eller lages på nytt:

- krypteringsnøkkelen `teorem-backup`
- innlogging til Supabase, GitHub, Google Cloud, e-posttjenesten og domeneleverandøren
- databasepassordet, og passordet til rollen `teorem_publisher`
- SMTP-passordet og klienthemmeligheten for Google, se [e-postoppsett](auth-smtp-setup.md) og [Google-innlogging](auth-google-oauth-setup.md)
- hemmelighetene til `delete-account`: `ACCOUNT_DELETION_ENABLED` og `ACCOUNT_DELETION_ORIGINS`
- på GitHub: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` og variabelen `VITE_ACCOUNT_DELETION_ENABLED`
- DNS-oppsettet og GitHub Pages-innstillingen for domenet

## Teste gjenopprettingen

Gjør dette to ganger i året, og etter store endringer i databasen. Testen bruker et eget, tomt lokalt miljø og kan ikke kjøres mot noe annet enn `127.0.0.1`.

1. Lag en egen mappe med `supabase init`. Bruk en egen `project_id` og egne porter, slå av e-post, og start den med `supabase start`. Innloggings- og Storage-tjenestene må være minst like nye som i produksjon. Ellers mangler det kolonner. Versjonene kan settes i `supabase/.temp/gotrue-version` og `storage-version`.
2. Kjør testen. Den gjenoppretter alt, eksporterer på nytt og sammenligner hver rad, regel og fil:

   ```sh
   python3 scripts/backup/restore_test.py <åpnet kopi> <mappen med testmiljøet>
   ```

3. Slett miljøet med `supabase stop --no-backup`. Det inneholder ekte brukerdata.

### Resultat 22. desember 2026

**Bekreftet med ekte data, lokalt**

- 8 690 rader, 766 filer (468 MB) og alle tilgangsregler var like etter gjenoppretting. Database og filer tok under ett minutt.
- Fingeravtrykket av rettigheter og regler var likt i produksjon og i den gjenopprettede basen.
- Appen ble bygget fra koden i kopien og brukt mot den gjenopprettede basen: innlogging med en eksisterende adminkonto og en ny testkonto, fag, flashcards, notater, bilder og adminsider. Uinnloggede fikk ikke lese brukerdata eller filer.
- Innholdslageret fra kopien var identisk med mappen.
- Skadet fil, feil nøkkel, endret innhold og et testmiljø som ikke var tomt, ble avvist.

**Simulert**

- Overgang til ny prosjektadresse er testet på den lokale basen, ikke i et ekte nytt prosjekt.
- Innlogging med eksisterende konto ble gjort med en engangslenke. Passord-hashene er like, men ingen ekte passord er prøvd.

**Ikke testet**

- Supabase sin egen gjenoppretting. Den kan bare kjøres mot produksjon eller et betalt, nytt prosjekt.
- Et nytt prosjekt hos Supabase, med Google-innlogging, e-post, Edge Function og domene.
- Gjenoppretting på en annen Mac.

## Hvor mye kan gå tapt

| | Database | Filer i Storage | Innholdslager |
| --- | --- | --- | --- |
| Uten egne kopier | inntil 24 timer | alt som slettes, er borte | alt etter siste manuelle kopi |
| Med ukentlig kopi | inntil 24 timer (Supabase), inntil 7 dager hvis prosjektet er borte | inntil 7 dager | inntil 7 dager |
| Med PITR i tillegg | inntil 2 minutter | uendret | uendret |

### PITR

Med Point-in-Time Recovery kan databasen settes tilbake til et bestemt tidspunkt. Det koster omtrent 100 USD i måneden for 7 dager, 200 for 14 og 400 for 28. Tjenesten krever også minst Small som maskinstørrelse, omtrent 15 USD mot 10 for Micro. Samlet regning med Pro går da fra omtrent 25 til 130 USD i måneden. PITR er ikke omfattet av forbrukstaket. Kilder: [sikkerhetskopier](https://supabase.com/docs/guides/platform/backups) og [pris på PITR](https://supabase.com/docs/guides/platform/manage-your-usage/point-in-time-recovery), lest 22. desember 2026.

**Anbefaling: ikke nå.** PITR beskytter ikke filene, og få brukere lagrer noe hver dag. Vurder det på nytt når Teorem tar betalt, eller når mange bruker siden daglig i en eksamensperiode.
