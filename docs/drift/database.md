# Databasen

Hva delene av databasen gjør, og hvem som har tilgang. Hele strukturen ligger i `supabase/migrations/`. Slik endrer du den:
[nye migrasjoner](database-migrations.md).

Row Level Security (RLS) avgjør hva hver bruker kan lese og endre. Bryterne i appen skjuler bare kontroller. Administrator er
`profiles.role = 'admin'`, og en trigger hindrer at noen gir seg selv rollen.

## Hvem kan lese faginnhold

Et fag har en bryter for hele faget (`subject_publications`) og én per funksjon (`subject_feature_publications`). Begge styres under
**Administrer fag**. En elev kan lese innholdet når begge er på. Administrator leser alt. Uinnloggede leser ingen notater, eksamener
eller filer.

| Innhold | Funksjonen som må være på |
| --- | --- |
| `notes`, `note_folders`, `concept_suggestions` | `notes` |
| `pdfs` | `pdfs` |
| `exams`, `exam_task_notes` og lagrede eksamenssett (`set:<navn>`) | `exams` |
| `exam_sets` og eksamensbanken | `exam_bank` |
| `flashcards` | `flashcards` |
| `videos` | `videos` |
| `books`, `book_chapters`, `book_chapter_tasks`, `study_topics`, `study_topic_items`, `study_topic_resources` | `study` |
| `upcoming_exams` | Bare at faget er publisert |

- Tabeller, Storage og eksamensfunksjonene bruker de samme hjelpefunksjonene i skjemaet `study_access`, som ikke er tilgjengelig i API-et.
- `topics`, `subtopics`, `concepts` og `concept_subtopics` brukes på tvers av fag og følger ikke bryterne.
- `calendar_events` og koblingene i `note_subtopics` kan leses uten innlogging. Kalenderen er delt etter en egen beslutning.
- Forelesninger, simuleringer og oppgavetekster som ligger i koden, er **offentlige filer**. Innlogging skjuler dem bare i appen.
- Skal innhold koste penger, må tilgangen kontrolleres med egne rettigheter i databasen, ikke med publiseringsbryterne.

## Hvem kan skrive

- **Fagnotater, mapper, temaer og temaintroduksjoner** kan ingen skrive fra appen, heller ikke administrator. De endres bare gjennom
  [publisering](content-publishing.md).
- Annet faginnhold kan bare administrator endre.
- Brukere kan bare lese og endre egne rader i persontabellene.
- `anon` har ingen skriverettigheter. Nye tabeller får ingen rettigheter automatisk.

## Filer i Storage

Bøttene `pdfs`, `note-images` og `private-notes` er private. Appen lager lenker som varer i fem minutter. Den som får en slik lenke,
kan åpne filen til den går ut.

- En elev kan lese en fil når en rad i et publisert fag viser til den. Filer uten referanse kan bare administrator lese.
- Bare administrator kan laste opp, endre og slette i `pdfs` og `note-images`.
- Bilder i notater lagres som `supabase-storage://note-images/<sti>`. Eldre notater har hele adressen, og appen håndterer begge.

## Notater og mapper

- `sort_order` bestemmer rekkefølgen, med ID som avgjørelse ved likhet. Nye og flyttede notater havner sist. `reorder_notes` og
  `reorder_note_folders` lagrer en hel rekkefølge samlet.
- `parent_id` gir undermapper. En trigger hindrer løkker og mapper på tvers av fag.
- `delete_note_folder` flytter innholdet ett nivå opp før mappen slettes.
- `exam_task_notes` kobler én deloppgave til ett løsningsnotat i samme fag. Slettes eksamenen, beholdes notatet.
- `flashcards.note_id` viser hvilket notat et kort kommer fra. Slettes notatet, beholdes kortet.

## Private notater

`private_note_folders` og `private_notes` er administratorens egne notater på `/mine-notater` og `/fag/<fag-id>/mine-notater`.
De er skilt fra fagnotatene i `notes`.

- **Tilgang:** Bare eieren, og bare så lenge eieren er administrator. En annen administrator ser ingenting.
- **Struktur:** En mappe uten `parent_id` er et fag. Står det en fag-ID i `subject_id`, hører den til et fag i appen, og hver bruker
  har høyst én per fag. Et notat uten `folder_id` er ikke sortert ennå. Tabellene har ingen fremmednøkkel til hverandre, fordi
  kontoslettingen avviser ukjente koblinger. Triggere kontrollerer koblingene.
- **Lagring:** `revision` øker når teksten endres. Appen lagrer bare over revisjonen teksten bygger på, så to faner kan ikke
  overskrive hverandre.
- **Bilder:** Bøtten `private-notes`, med stien `<bruker-id>/<uuid>.<type>`.

## Begreper

Begreper skrives og endres for hånd. Navnet skal være en term som står i kilden, og etablerte engelske termer beholdes. ID og slug
endres ikke, fordi notater og adresser viser til dem. Et begrep som notater bruker, kan ikke slettes. `concept_suggestions` får ingen
nye rader, men administrator kan fortsatt behandle de som finnes.

## Eksamensbanken

Fasit og løsninger ligger bare i databasen og hentes med `check_exam_bank_answer` og `get_exam_bank_solution`. Et levert forsøk kan
alltid avsluttes, også når funksjonen er slått av.

Hvert kort må ha en rad i `exam_bank_card_subjects`. Uten den kan bare administrator se kortet. Nye kort legges i
`src/subjects/tdt4120/lectures/registry.ts`. Kjør så `node scripts/exam-bank/registry-card-ids.mjs --sql`, og legg radene i en ny migrasjon.

## Lagrede eksamenssett

Sett med flere svarfelt, delpoeng og kode ligger i databasen, med referansen `set:<navn>`. Appen får oppgavene når eksamen startes,
og fasit og løsninger først når eleven har et levert forsøk og ingen pågående. Regelen ligger i databasen og gjelder også direkte
API-kall og administratorer. Kode rettes ikke automatisk. Eleven vurderer den selv mot kriteriene i settet.

Innholdet skrives som JSON **utenfor repoet**, fordi alt i repoet er offentlig. `python3 scripts/exam-sets/exam_set_sql.py <sett.json>`
kontrollerer settet og skriver SQL-en som legger det inn. Formatet er beskrevet i `src/components/exams/examSet/examSetModel.ts`.
Bruk bare tekst du har rett til å publisere.
