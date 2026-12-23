# Publisering av kursinnhold

Fagnotater, mapper, temaer, undertemaer og temaintroduksjoner redigeres lokalt og publiseres med et skript. Ingen konto i appen kan
endre dem i produksjon, heller ikke en administrator.

> **Status:** Skrivesperren og publiseringsrollen er aktive i produksjon. Publisering til produksjon er ikke brukt ennå.
> Begynn med ett notat.

## Delene

| Del | Hvor |
|---|---|
| Innholdslager | Egen, privat mappe utenfor repositoryet, for eksempel `~/Teorem-innhold`, med eget Git-lager |
| Arbeidsmiljø | Lokal Supabase i `~/.teorem-workspace`, uten skrivesperre |
| Skript | `scripts/notes/` |
| Publisert innhold | `topics`, `topic_introductions`, `subtopics`, `note_folders`, `notes` og `note_subtopics` i Supabase |
| Logg | `content_publications`, én rad per endring |

Eksportert innhold og passord skal aldri inn i repositoryet.

## Innholdslageret

| Fil | Felt |
|---|---|
| `structure/topics.tsv` | id, subject, name, sort_order |
| `structure/topic_introductions.tsv` | topic_id, file (`introductions/<navn>.txt`, ren tekst, maks 3000 tegn) |
| `structure/subtopics.tsv` | id, topic_id, name, sort_order |
| `structure/folders.tsv` | id, subject, name, topic_id, parent_id, sort_order, color_index |
| `manifest.tsv` | id, subject, slug, title, description, file, folder_id, sort_order, lecture_key, theme_no, subtopic_id, subtopic_link_ids, content_json_file |
| `notes/*.html` | Innholdet i notatene, byte for byte som i databasen |
| `images/note-images/<sti>` | Bildene notatene bruker |

- `lecture_key` og `theme_no` settes sammen eller ikke i det hele tatt. Tomme verdier beholder det som er lagret.
- Uten `content_json_file` beholdes lagret `content_json`. Er HTML-en endret, må `content_json` også være oppdatert.
- Bilder skrives som `supabase-storage://note-images/<sti>`. `note-images.mjs normalize` retter eldre adresser.

## Hva publiseringen garanterer

- Den sletter aldri noe. Det som ikke står i lageret, blir stående.
- Tomt innhold kan ikke erstatte innhold som finnes.
- ID, slug og fag kan ikke endres på et notat som finnes, fordi fremdriften er knyttet til dem.
- Rekkefølgen beholdes, og fremdrift røres ikke.
- Alt skjer i én transaksjon. Hver rad blir `created`, `updated` eller `unchanged`.

## Arbeidsflyt

1. Start arbeidsmiljøet med `cd ~/.teorem-workspace && supabase start`, og kjør appen med adressen og nøkkelen derfra.
   Lageret lastes inn med `scripts/notes/publish-content.sh --workspace <lager>`.
2. Rediger i appen. Redigering er på når `VITE_COURSE_CONTENT_EDITABLE` ikke er `false`. Produksjonsbygget setter den til `false`.
3. Eksporter til lageret. Det må være rent i Git først:

   ```bash
   NOTES_STORAGE_KEY="$(docker exec supabase_storage_<prosjekt> printenv SERVICE_KEY)" \
     scripts/notes/export-content-store.sh <lager>
   ```

4. Se gjennom forskjellene, og lagre dem i Git.
5. Kontroller med `scripts/notes/publish-content.sh --check <lager>`.
6. Publiser til testmiljøet med `scripts/notes/publish-content.sh <lager>`, og se på resultatet i appen.

`create-local-publisher.sh` setter opp publiseringsrollen i et nytt lokalt miljø. `export-production-content.sh` og
`build-content-store.py` bygger lageret på nytt fra produksjon. De leser bare.

## Publisere til produksjon

Krever godkjenning og en ny [sikkerhetskopi](backup-and-restore.md). Skriptet bruker innloggingsrollen `teorem_publisher`, som bare kan
lese kursinnhold og kalle publiseringsfunksjonene. Passordet ligger i `~/.teorem-test/publisher-prod.env`.

Kjør alltid planen først. Den leser bare:

```bash
TEOREM_PRODUCTION_REF=<ref> TEOREM_PRODUCTION_CONFIRM=<ref> \
  NOTES_PROD_DB_HOST=<pooler-vert> NOTES_PROD_DB_PORT=5432 NOTES_PROD_SSLMODE=require \
  TEOREM_PRODUCTION_IMAGE_LIST=<fil med bildestier> \
  scripts/notes/publish-content.sh --check --production <lager>
```

Bildelisten er én sti per linje fra bøtten `note-images`, hentet med `supabase db query --remote=<ref> --read-only`. Planen stopper hvis
en slug er i bruk, fag eller slug ville endret seg, innhold ville blitt tomt, `content_json` er utdatert eller et bilde mangler.
Uten `--check` kjøres planen på nytt, og den skriver bare hvis alt er i orden.

`compare-production-introductions.sh` viser hva temaintroduksjonene ville endret, uten å skrive noe.

## Begrensninger

- Skriptet kan ikke laste opp bilder til produksjon.
- Sletting og avpublisering av enkeltnotater er ikke støttet.

## Tester

`npm test` kontrollerer lageret og skriptet. `python3 supabase/tests/run.py` prøver publiseringsfunksjonene og skrivesperren i en ekte database.
