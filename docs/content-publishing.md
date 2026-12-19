# Publisering av kursinnhold

Dette dokumentet beskriver hvordan kursinnhold (temaer, undertemaer, notatmapper og notater) redigeres, lagres og publiseres. Innholdet kildes fra et eget, privat lager utenfor repoet. Dokumentet beskriver verktøyene og rekkefølgen for utrulling. Det inneholder ikke innholdet selv.

## Mål

- Programkoden blir i dette repoet.
- Kursinnholdet har en egen, privat og versjonert kilde utenfor repoet.
- Supabase lagrer det publiserte innholdet.
- Publisering går gjennom en kontrollert prosess. Ingen app-konto kan endre eller slette publisert kursinnhold direkte, heller ikke en administrator. Dette gjelder når begrensningen er brukt, se [Utrulling](#utrulling).
- Redigering skjer i et lokalt arbeidsmiljø.
- Mapper, ID-er, notater, rekkefølge og brukerprogresjon bevares.

## Arkitektur

| Del | Hvor | Innhold |
|---|---|---|
| Programkode | dette repoet | komponenter, editor, publiseringsskript, migrasjoner |
| Innholdslager | en mappe utenfor repoet, for eksempel `~/Teorem-innhold`, eget git-repo uten remote | `manifest.tsv`, `structure/*.tsv`, `notes/*.html` og bilder |
| Arbeidsmiljø | eget lokalt Supabase-stack | redigering av notater, mapper, temaer og undertemaer |
| Testmiljø | eget lokalt Supabase-stack | publisert innhold, uten redigeringskontroller for administratorer |
| Publisert innhold | Supabase: `topics`, `subtopics`, `note_folders`, `notes`, `note_subtopics` | det appen leser |
| Publiseringslogg | Supabase: `content_publications` | én rad per endring, med revisjon og md5 |

Innholdslageret bruker samme notatformat som før: innholdet er HTML med de samme bytene som lagres i `notes.content`. Ingen ny renderer eller nytt notatformat er nødvendig.

## Dataene som publiseres

Hver rad har en id som ikke endres. Publisering oppdaterer rader med samme id og oppretter nye rader med nye id-er. Publisering sletter aldri temaer, undertemaer, mapper eller notater.

| Tabell | Felt i lageret | Merknad |
|---|---|---|
| `topics` | `structure/topics.tsv`: id, subject, name, sort_order | |
| `topic_introductions` | `structure/topic_introductions.tsv`: topic_id, file (`introductions/<navn>.txt`) | Valgfri fil. Teksten er ren tekst, maks 3000 tegn. Et tema uten rad beholder den lagrede introduksjonen. |
| `subtopics` | `structure/subtopics.tsv`: id, topic_id, name, sort_order | |
| `note_folders` | `structure/folders.tsv`: id, subject, name, topic_id, parent_id, sort_order, color_index | `sort_order` kan være tom (kolonnen tillater NULL). Mapper publiseres foreldre først. |
| `notes` | `manifest.tsv`: id, subject, slug, title, description, file, folder_id, sort_order, lecture_key, theme_no, subtopic_id, subtopic_link_ids, content_json_file | `subtopic_id` er primært undertema. `content` leses fra `file`, og `content_json` leses fra `content_json_file` når feltet er utfylt. Et notat uten `content_json_file` beholder det lagrede `content_json`. |
| `note_subtopics` | `manifest.tsv`: subtopic_link_ids | Ekstra koblinger. Publisering setter dem nøyaktig som lageret sier, og fjerner bare koblinger for det notatet det gjelder. |

`lecture_key` og `theme_no` er valgfrie metadata på et notat. De settes sammen eller ikke i det hele, og en tom verdi beholder den lagrede verdien. Ingen annen del av publiseringen er avhengig av dem.

### Bilder

Notater refererer til bilder i bøtten `note-images`, med adressen `supabase-storage://note-images/<sti>`. Filene ligger i lageret under `images/note-images/<sti>` og følger med i git. `scripts/notes/note-images.mjs` gjør tre ting:

- `normalize` skriver om absolutte adresser til samme bøtte til formatet over. Adressen peker da til samme fil i alle databaser.
- `check` feiler hvis en referert fil mangler, eller hvis en adresse fortsatt er absolutt. `--check` og publisering kjører denne først.
- `pull` og `push` henter og laster opp filer mot lagringsserveren i den lokale containeren. Eksporten henter filer som lageret mangler. Publiseringen laster opp filer som målet mangler, før databasen endres. Ingen fil overskrives eller slettes.

Opplastingen krever `NOTES_STORAGE_KEY` (tjenestenøkkelen i containeren), og den godtar bare lokale servere.

### Rekkefølge og triggeren

`notes` har triggeren `append_note_order`. Den setter `sort_order` ved innsetting, og igjen når `folder_id` eller `subject_id` endres. Uten korrigering ville publisering derfor endre rekkefølgen. `publish_course_note` setter derfor den lagrede rekkefølgen sist, og da overstyrer ikke triggeren den. Testen `database/tests/20261220_course_content_publisher_test.sql` kontrollerer dette.

## Produksjonsdata og sikkerhet

Innholdslageret kan bygges fra produksjon, slik at ID-er, slugger, mapper, rekkefølge, koblinger, `content` og `content_json` er identiske med produksjon.

1. **Eksport (kun lesing).** `scripts/notes/export-production-content.sh <prosjekt-ref> <utdatamappe>` kjører SELECT-spørringene i `scripts/notes/production-export/` med `supabase db query --read-only`. Utdatamappen må ligge utenfor repoet. Tekst leses som base64, slik at bytene bevares.
2. **Bygging.** `scripts/notes/build-content-store.py <utdatamappe> <lagermappe>` skriver lageret og sjekker md5 for både `content` og `content_json` mot databasen.
3. **Validering.** `scripts/notes/publish-content.sh --check <lagermappe>`.

Lageret skal ligge privat, utenfor repoet, med sikkerhetskopi. Eksporterte filer skal ikke committes i repoet.

### Hva publiseringen garanterer

- **Ingen sletting.** Publisering oppretter eller oppdaterer. Notater, mapper, temaer og undertemaer som ikke står i lageret, blir stående.
- **Ingen tap av innhold.** Et notat kan ikke få tomt `content` når det har innhold. Et manglende `content_json` beholder det lagrede feltet.
- **Slug og fag er låst.** Progresjon for notater og ressurser nøkles på slug, så en eksisterende ID kan ikke få ny slug eller nytt fag. Det gir en feil, og ingenting endres.
- **Ingen dubletter.** En ny ID med en slug som finnes fra før, avvises. Lageret avviser også to rader med samme fag og slug.
- **Rekkefølge.** `sort_order` settes etter innsetting, slik at triggeren `append_note_order` ikke endrer den.
- **Progresjon.** Publisering skriver aldri til `progress`, `flashcard_progress` eller `exam_bank_progress`.
- **Tomme notater.** Et tomt notat og en tom beskrivelse er gyldige, og de blir bevart.
- **Temaintroduksjoner.** En tom tekst sletter ikke en lagret introduksjon, og den oppretter ingen rad. En introduksjon kan være maks 3000 tegn. Et tema som ikke finnes, avvises.
- **Ingen direkte skriving.** `content_publisher` kan ikke skrive kurstabellene, temaintroduksjonene eller loggen direkte. Alt går gjennom funksjonene, som validerer og skriver én rad i loggen per kall (fra 20261223).

## Roller og rettigheter

| Rolle | Kan lese kursinnhold | Kan skrive kursinnhold | Kan kalle publiseringsfunksjonene |
|---|---|---|---|
| `anon` | ja, via RLS | nei | nei |
| `authenticated` (også admin) | ja, via RLS | nei, når 20261221 er brukt | nei |
| `content_publisher` (NOLOGIN) | ja, via RLS | nei, bare gjennom publiseringsfunksjonene (fra 20261223) | ja |
| `teorem_publisher` (innloggingsrolle, medlem av `content_publisher`) | ja, via RLS | nei, bare gjennom publiseringsfunksjonene (fra 20261223) | ja |

`content_publisher` er rollen som skriver til kursinnhold, og bare gjennom publiseringsfunksjonene. Funksjonene kjører med eierens rettigheter, og rollen har ingen direkte skrivetilgang på tabellene eller på loggen. Lokalt er `teorem_publisher` innloggingsrollen som skriptet bruker. Produksjon trenger en egen innloggingsrolle med egen hemmelighet, som ikke ligger i repoet.

Migrasjonene:

1. `database/migrations/20261219_revoke_anon_account_functions.sql`: fjerner EXECUTE fra `anon` på kontofunksjonene. Rollback: `database/rollbacks/20261219_revoke_anon_account_functions_rollback.sql`.
2. `database/migrations/20261220_course_content_publisher.sql`: rollen, valgfrie forelesnings- og temanøkler på notater, de publiseringsfunksjonene som trengs, og loggtabellen. Den fjerner ingen rettigheter for app-kontoer. Rollback: `database/rollbacks/20261220_course_content_publisher_rollback.sql`.
3. `database/migrations/20261221_restrict_course_content_writes.sql`: fjerner skrivetilgangen for `anon` og `authenticated` på de fem tabellene. Den brukes i produksjon først etter godkjenning. Se [Utrulling](#utrulling). Rollback: `database/rollbacks/20261221_restrict_course_content_writes_rollback.sql`.

4. `database/migrations/20261222_restrict_topic_introduction_writes.sql`: fjerner skrivetilgangen for `anon` og `authenticated` på `topic_introductions`. Rollback: `database/rollbacks/20261222_restrict_topic_introduction_writes_rollback.sql`. Den brukes i produksjon bare etter egen godkjenning.

5. `database/migrations/20261223_topic_introduction_publisher.sql`: publisering skjer bare gjennom funksjonene (`SECURITY DEFINER`, fast `search_path`), og `content_publisher` mister direkte skriv på kurstabellene, temaintroduksjonene og loggen. Den legger til `publish_course_topic_introduction` og `topic_introduction` i loggen. Rollback: `database/rollbacks/20261223_topic_introduction_publisher_rollback.sql`. Den stopper hvis temaintroduksjoner er publisert, slik at loggen ikke slettes. Den brukes i produksjon først etter egen godkjenning og sikkerhetskopi.

Rollbacken for migrasjon 2 fjerner publiseringsobjektene og kolonnene `lecture_key` og `theme_no`. Den gir ikke tilbake skrivetilgang. Kjør rollbacken for migrasjon 3 først, hvis begrensningen er brukt.

## Redigering i appen

Redigeringskontrollene vises for administratorer. Dette styres av flagget `VITE_COURSE_CONTENT_EDITABLE`:

- Standard er redigering på, slik at dagens oppførsel bevares.
- `VITE_COURSE_CONTENT_EDITABLE=false` ved bygging skjuler kontrollene. Produksjonsbygget i `.github/workflows/deploy.yml` setter dette hardkodet, ikke via en repo-variabel, så det ikke kan slås på ved en feil.

Flagget er bare en visning. Databasen er sikkerhetsgrensen. Se også [Utrulling](#utrulling).

- `src/config/courseContentEditing.ts`: flagget.
- `src/context/AuthContext`: `canEditCourseContent` er `isAdmin` og flagget.
- Brukt i: notatkort og notatmeny (`NoteMenu`), notatoversikt og mappeoversikt (`NotesPage`, `FolderPage`), notatsiden og PDF-sammendraget (`EditableNote`, `PdfViewerPage`), skrevet-løsning-panelet i eksamen (`ExamNotesPanel`), admin-notatskjermen (`AdminNotesPage`) og fagstrukturskjermen (`AdminSubjectStructurePage`).
- Ikke endret: kalenderen, konseptgjennomgangen og eksamenskoblinger (`exam_task_notes`). Disse tabellene er ikke begrenset.
- Begrenset av migrasjon 4 (`20261222`): temaintroduksjoner (`topic_introductions`). Administratorer kan ikke skrive direkte mot tabellen. Redigering skjer lokalt, og publisering av introduksjoner er ikke bygget ennå.

Fagstrukturskjermen brukes også til videoer, PDF-er og flashcards, fordi temaer og undertemaer er delt. Endringer i strukturen gjelder derfor også disse.

## Arbeidsmiljøet

Arbeidsmiljøet er et eget lokalt Supabase-stack med prosjekt-id `teorem-workspace`. Det har prod-skjemaet og publiseringsfundamentet, men ikke begrensningen fra migrasjon 3. Det er et lokalt stack med syntetiske testdata, og det skal aldri peke mot produksjon.

Oppsett og start:

```bash
cd ~/.teorem-workspace && supabase start
```

Appen bygges eller kjøres med arbeidsmiljøets URL og nøkkel. Redigering er på som standard:

```bash
VITE_SUPABASE_URL=http://127.0.0.1:<port> VITE_SUPABASE_ANON_KEY=<anon-nøkkel fra supabase start> \
  npx vite --port <dev-port> --strictPort --host 127.0.0.1
```

Innholdet lastes inn i arbeidsmiljøet fra innholdslageret. Det gjøres med samme validering som publisering, men med postgres-brukeren i den lokale containeren:

```bash
scripts/notes/publish-content.sh --workspace <lagermappe>
```

## Prosessen

1. **Rediger** i arbeidsmiljøet: opprett og endre notater, mapper, temaer og undertemaer i admin-skjermene og notatsidene.
2. **Eksporter** fra arbeidsmiljøet til innholdslageret. Lageret må være rent i git først:
   ```bash
   NOTES_STORAGE_KEY="$(docker exec supabase_storage_<prosjekt> printenv SERVICE_KEY)" \
     scripts/notes/export-content-store.sh <lagermappe>
   ```
   Eksporten skriver over manifestet og strukturen, men sletter ingen filer. Temaintroduksjoner skrives til `structure/topic_introductions.tsv` og `introductions/<tema-id>.txt`, bare for temaer med tekst. En fil som ikke står i tabellen, gir en advarsel ved kontroll og publiseres ikke. Endringene vises som en vanlig git-diff. Den henter bildefiler som lageret mangler, og stopper hvis en fil ikke finnes der heller.
3. **Commit** i innholdslageret.
4. **Sjekk** uten å røre databasen:
   ```bash
   scripts/notes/publish-content.sh --check <lagermappe>
   ```
5. **Publiser** til målmiljøet. Alt skjer i én transaksjon, og hver rad får `created`, `updated` eller `unchanged`:
   ```bash
   scripts/notes/publish-content.sh <lagermappe>
   ```
6. **Kontroller** i appen, og med `scripts/notes/check-access.py`.

Skriptet sletter ingenting. Et notat som ikke står i manifestet, endres ikke. Sletting og avpublisering må få en egen, godkjent prosess.

### Oppsett på en ny maskin

```bash
scripts/notes/create-local-publisher.sh
NOTES_DB_CONTAINER=<container> scripts/notes/export-content-store.sh <lagermappe>   # bare én gang, til et tomt lager
git -C <lagermappe> init -q -b main                                                 # hvis mappen ikke er et repo fra før
```

Passordet for `teorem_publisher` lages ved oppsett og lagres i `~/.teorem-test/publisher.env` med filrettigheter 600. Det er utenfor repoet.

### Sammenligning med produksjon (skrivebeskyttet)

Før en publisering kan du se hva temaintroduksjonene ville gjort i produksjon:

```bash
scripts/notes/compare-production-introductions.sh <prosjekt-ref> <innholdslager> <utdatamappe utenfor repoet>
```

Skriptet kjører `production-export/introductions.sql` med `supabase db query --read-only`. Det kontrollerer lageret først og skriver ut antall for `created`, `updated`, `unchanged` og `refused`, med tema-id-er. Det skriver aldri tekst, og det endrer ingen data. `refused` betyr at lageret har en tom tekst der produksjon har tekst; publisering ville stoppe der.

## Produksjonspublisering

Skriptet publiserer til produksjon bare med innloggingsrollen `teorem_publisher`, som er medlem av `content_publisher`. Rollen har lesetilgang på kursinnhold og EXECUTE på publiseringsfunksjonene. Den har ingen direkte skrivetilgang, ingen tilgang til progresjon eller profiler, og den er ikke superbruker eller `BYPASSRLS`. Den begrenses til fem samtidige forbindelser.

Passordet ligger i `~/.teorem-test/publisher-prod.env` med rettighet 600. Det er utenfor repoet og skrives aldri ut.

Kjør alltid planen først. Den er skrivebeskyttet:

```bash
TEOREM_PRODUCTION_REF=<prosjekt-ref> TEOREM_PRODUCTION_CONFIRM=<prosjekt-ref> \
  NOTES_PROD_DB_HOST=<pooler-vert> NOTES_PROD_DB_PORT=5432 NOTES_PROD_SSLMODE=require \
  TEOREM_PRODUCTION_IMAGE_LIST=<fil med bildestier> \
  scripts/notes/publish-content.sh --check --production <innholdslager>
```

Bildelisten er én sti per linje fra `storage.objects` i bøtten `note-images`. Den hentes skrivebeskyttet med `supabase db query --remote=<prosjekt-ref> --read-only`. Planen skriver ut antall per tabell og blokkerende funn, med id-er, aldri tekst. Den stopper hvis:

- en slug er i bruk av et annet notat-id,
- fag eller slug til et eksisterende notat ville endret seg,
- lageret har tomt innhold der produksjon har innhold,
- HTML er endret, mens `content_json` er den lagrede versjonen,
- et publisert notat refererer til et bilde som mangler i produksjonsbøtten,
- en tom introduksjon ville erstatte lagret tekst.

Publisering uten `--check` kjører planen på nytt, og skriver bare hvis planen er uten blokkerende funn. Den skriver i én transaksjon. `TEOREM_PRODUCTION_CONFIRM` må være lik prosjekt-ref, og innholdslageret må være committet.

## Utrulling

Migrasjonene og appen må rulles ut i denne rekkefølgen i produksjon. Hvert steg krever egen godkjenning.

1. **Migrasjon 1 (`20261219`) er allerede virksom i produksjon.** Den fjerner bare EXECUTE fra `anon` på kontofunksjonene.
2. **Migrasjon 2 (`20261220`) brukes i produksjon før appen.** Den er additiv. Den nye appen kaller `update_note_if_current`, og den finnes først etter migrasjon 2. Eldre app-versjon påvirkes ikke.
3. **Ny app rulles ut** med redigeringskontrollene slik de er.
4. **Migrasjon 3 (`20261221`) brukes i produksjon etter at den nye appen er ute og kontrollert.** Produksjonsbygget må samtidig settes med `VITE_COURSE_CONTENT_EDITABLE=false`. Før det fører migrasjon 3 til at administratorer ikke kan lagre notater i produksjon.

Migrasjon 5 (`20261223`) rulles ut i produksjon før første publisering av temaintroduksjoner. Den endrer ikke noe for app-kontoer, og produksjon har ingen innloggingsrolle for publisering ennå.

Migrasjon 3 og produksjonsbygget med `VITE_COURSE_CONTENT_EDITABLE=false` ligger i samme pull request. Migrasjon 3 er ikke brukt i produksjon. Den skal ikke brukes før pull requesten er godkjent og produksjonsbygget med flagget er ute.

## Tester

- `npm test`: `tests/content-publishing.test.mjs` tester valideringen av manifestet og strukturen (ID-er, mapper, løkker, undertemaer, publiseringsstopp), uten database.
- `database/tests/20261220_course_content_publisher_test.sql`: tester publiseringsfunksjonene, ID-bevaring, rekkefølgen mot triggeren, lenker og at publisering ikke sletter. Kjøres mot et stack der migrasjon 2 er brukt. Testen rulles tilbake:

  ```bash
  docker exec -i <container> psql -U postgres -d postgres -X -v ON_ERROR_STOP=1 -f - < database/tests/20261220_course_content_publisher_test.sql
  ```

- `tests/course-content-write-lock.test.mjs`: kontrollerer at produksjonsbygget setter flagget til `false`, at redigering er på som standard lokalt, og at migrasjon 3 og rollbacken dekker de fem tabellene.
- `database/tests/20261221_restrict_course_content_writes_test.sql`: tester rettighetene for `anon`, `authenticated` og `content_publisher` (etter 20261223 har `content_publisher` ingen direkte skriving), og at administratorer ikke kan skrive via REST. Kjøres bare mot et stack der migrasjon 3 skal være brukt, aldri mot arbeidsmiljøet.
- `tests/topic-introduction-write-lock.test.mjs`: kontrollerer migrasjon 4, rollbacken og at temasiden bare tilbyr redigering når flagget er på.
- `database/tests/20261223_topic_introduction_publisher_test.sql`: tester at publiseringsrollen ikke kan skrive direkte, at funksjonene kjører med eierens rettigheter, at temaintroduksjoner publiseres som opprettet, uendret, oppdatert, og at en tom tekst ikke sletter. Den tester også at hver publisering gir én rad i loggen med innloggingsrollen. Kjøres bare mot et stack der migrasjon 5 skal være brukt.
- `tests/topic-introduction-publisher.test.mjs`: kontrollerer migrasjon 5, rollbacken og publiseringsskriptet for temaintroduksjoner.
- `tests/content-publishing.test.mjs` inneholder valideringen av `structure/topic_introductions.tsv`.
- `scripts/notes/compare-production-introductions.sh`: testet manuelt mot et lite lager og en fast CLI-respons, med `created`, `updated`, `unchanged` og `refused`. Ingen produksjonsdata er brukt i testen.
- `database/tests/20261222_restrict_topic_introduction_writes_test.sql`: tester at `anon` og `authenticated` ikke kan skrive `topic_introductions`, og at lesing fungerer. Kjøres bare mot et stack der migrasjon 4 skal være brukt.
- `scripts/notes/check-access.py`: viser tilgangene i det lokale stacket. Skrivetilgangen for `anon` og `authenticated` er først begrenset etter migrasjon 3, så resultatet for skriving forventes først da.

## Åpne punkter

0. **Bilder i produksjonsbøtten.** Publisering av et notat som refererer til et bilde som ikke finnes i produksjonsbøtten `note-images`, stopper i planen. Bildene lastes ikke opp fra denne maskinen, fordi lagringsserveren må være lokal. Gamle bilder skal ikke lastes opp uten egen godkjenning.

1. **Bildefiler.** Et nytt lager må få bildene importert med `note-images.mjs import <lager> <mappe>` før publisering kan stoppe ved manglende filer.
2. **Produksjonsrader.** Temaer, undertemaer og mapper i produksjon er ikke kontrollert av denne endringen. Det må gjøres med godkjent lesetilgang før eksport.
3. **Sletting og avpublisering.** Ikke støttet av skriptet. Den må få egen prosess med godkjenning.
4. **Tilgang per kurs.** Alt innhold har `subject_id`, men det finnes ingen tilgangstabell ennå. Lesepolicyene er uendret.
5. **Videostruktur.** Fagstrukturskjermen deler temaer med videoadministrasjonen. Endringer der må gjøres i arbeidsmiljøet fremover.
