# Tester i Teorem

Denne mappen inneholder automatiske tester og manuelle nettleserharnesser. Oversikten under forteller hva som kjøres automatisk, hva som må kjøres for hånd, og hvor de ulike områdene er dekket. Nederst står hva hver harness brukes til.

## Kjøre testene

Kjør alltid med Node 22 og `npm ci` først.

| Kommando | Hva den kontrollerer | I CI |
| --- | --- | --- |
| `npm test` | Alle `tests/*.test.mjs` med Node-testrunneren | Ja |
| `npm run lint` | ESLint over prosjektet | Ja |
| `node tests/theme-light-regression.mjs` | Lysetema: CSS-filene mot `tests/theme-light-baseline.json` | Ja |
| `npx tsc -b` | TypeScript-typer | Ja |
| `npx vite build` | Produksjonsbygg | Ja |

CI-oppsettet er `.github/workflows/checks.yml`. Databasetestene ligger i `supabase/tests/` og kjøres av `.github/workflows/database.yml`.

## Hva filene er

| Type | Hvor | Hva det er |
| --- | --- | --- |
| `*.test.mjs` | `tests/` | Automatiske tester. Kjøres av `npm test`. Navnet begynner med området, for eksempel `tdt4160-…`, `exam-…` eller `note-…`. |
| `*.html` med `*.tsx` eller `*.mjs` | `tests/` | Manuelle nettleserharnesser. Start `npm run dev` og åpne `/tests/<navn>.html`. Kontrollene kjører i nettleseren, og resultatene vises på siden. Den bruker ikke produksjonsdata. |
| `fixtures/` | `tests/fixtures/` | Stubber og testdata som de automatiske testene bruker. |
| `theme-light-baseline.json` | `tests/` | Referansefingeravtrykk for lysetema. Oppdateres bare for de berørte filene, med `--update <fil>`, når en CSS-endring er visuelt kontrollert. |

Ny ren logikk får en `*.test.mjs`-fil med områdets navn først. En manuell visuell kontroll får en `.html`-harness ved siden av. Filene ligger fortsatt i én mappe: harnessene og testene bruker relative stier mot `src/`, og navnene er referert fra kildekode og dokumentasjon, så flytting til undermapper er ikke gjort.

## Hvor områdene er dekket

| Område | Automatiske tester | Manuelle harnesser |
| --- | --- | --- |
| Notater: redigering, mapper, rekkefølge, import | `note-*.test.mjs`, `note-folder-*.test.mjs` | `note-order.html`, `note-import.html`, `note-admin.html`, `folder-order.html`, `notes-sidebar.html` |
| Flashcards | `flashcard-*.test.mjs`, `runtime-flashcards.test.mjs`, `theory-flashcards.test.mjs` | `flashcard-drill-rating.html`, `flashcard-summary.html` |
| Felles tjenester: fremdriftsnøkler, profil og filopplasting | `shared-services.test.mjs` | — |
| Lange lister og telling | `paging.test.mjs`, `flashcard-count.test.mjs` | — |
| Fremdrift: lasting, lagring, feil, fag- og brukerbytte | `progress-safety.test.mjs`, `practice-saving.test.mjs` | — |
| Øving | `practice-*.test.mjs`, `runtime-answer-grading.test.mjs` | — |
| Eksamen | `exam-*.test.mjs` | — |
| TDT4160 (forelesninger, ekstraforelesninger, eksamen) | `tdt4160-*.test.mjs` | — |
| Forelesninger og algoritmebank | `lecture-*.test.mjs`, `algorithm-bank.test.mjs` | — |
| Fag, navigasjon og forside | `subject-*.test.mjs`, `unknown-routes.test.mjs`, `global-search.test.mjs` | — |
| Innhold og publisering | `content-publishing.test.mjs`, `course-content-*.test.mjs`, `topic-introduction-*.test.mjs`, `pensumgjennomgang-structure.test.mjs` | `topic-learning.html`, `curriculum-workspace.html` |
| Innlogging, konto og lagring | `auth-messages.test.mjs`, `google-sign-in-*.test.mjs`, `oauth-error-redirect.test.mjs`, `register-validation.test.mjs`, `account-*.test.mjs` | `account-deletion.html`, `private-storage.html` |
| Sikkerhetskopiering | — | `test_teorem_backup.py` (kjøres med Python) |
| Databasen: oppbygging, rettigheter og tilgang | `supabase/tests/run.py` (egen CI-jobb), `database-migrations.test.mjs` | `supabase/tests/account-deletion/run.py` |
| Design og tema | `theme-light-regression.mjs` (CI) | `dark-surfaces.html`, `theme-consistency.html`, `app-layout.html` |

## Manuelle harnesser

Start `npm run dev` og åpne `/tests/<navn>.html`. Alle bruker simulerte svar og skriver ingen ekte data. Se på lys og mørk modus, og på
390 px bredde. Utseendet godkjennes i den vanlige appen, ikke her.

| Harness | Hva du kontrollerer |
| --- | --- |
| `app-layout` | Hovednavigasjon, fagvalg, tema, mobilmeny med Tab og Escape, utlogging |
| `dark-surfaces`, `theme-consistency` | Kort, paneler og felt i begge temaer. «Kjør kontrasttester» måler kontrasten |
| `notes-overview`, `notes-sidebar`, `note-reading-preview` | Notatoversikt, sidepanel og lesevisning med innholdsliste |
| `note-editor-preview` | Autolagring, undertemaer, tabeller, angring og feil ved lagring |
| `note-import` | Import av HTML og DOCX med bilder og LaTeX. Bildene må ligge i filen. Word-ligninger avvises |
| `math-dialog`, `math-editing`, `callout-selection` | Formler og innholdsbokser i editoren. `callout-selection.html?manual` er for egen prøving |
| `folder-order`, `folder-order-unit`, `note-order`, `note-order-unit`, `note-order-drag`, `note-subfolders` | Rekkefølge og undermapper med mus og piltaster. `?role=user` viser elevens visning. `note-order.html?fail` gir feil ved lagring |
| `folder-admin`, `note-admin` | At bare administrator ser menyer og sortering |
| `topic-learning`, `curriculum-workspace`, `structured-content` | Temasider, pensumverktøy og innhold hentet fra notater |
| `concept-review`, `concept-review-actions`, `concept-content-egress` | Gjennomgang og endring av begreper, og hva som hentes fra databasen |
| `flashcard-drill-rating`, `flashcard-math`, `flashcard-summary` | Vurdering, formler og oppsummering i flashcards |
| `pdf-summary-navigation` | At innholdslisten i PDF-sammendraget bare flytter dialogen |
| `private-storage` | Signerte lenker til private filer |
| `account-deletion` | Dialogen for sletting av konto. Se [sletting av konto](../docs/drift/account-deletion.md) |

`concept-content-egress` må startes med `VITE_SUPABASE_URL=https://concept-tests.invalid VITE_SUPABASE_ANON_KEY=mock-key npm run dev`.
`account-deletion.integration.html` og `auth-flows.integration.mjs` krever et eget, lokalt Supabase-miljø.
