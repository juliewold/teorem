# Nytt fag

Teorem har tre nivåer av fagspesifikt innhold. Et fag tar bare de nivåene det trenger.
Strukturen og kravene til pensumgjennomganger står i [standarden for pensumgjennomganger](../standarder/pensumgjennomgang-standard.md).
Undervisningskomponentene er felles for alle fag, se [undervisningskomponenter](../standarder/undervisningskomponenter.md). Før opp fagets
eksamensform og tillatte hjelpemidler der før kunnskapsmerkene brukes.
Innhold som brukes flere steder i faget, følger [fagbibliotek](../standarder/fagbibliotek.md).
Farger, tekststørrelser, avstander og felles komponenter står i [designtokens og stiler](../standarder/design-tokens.md).

| Nivå | Innhold | Hva må gjøres i koden |
|---|---|---|
| 1 | Notater, PDF-er, videoer, flashcards, eksamener og temaer lagt inn i admin | Én linje i `src/subjects/registry.ts`. Resten gjøres i admin. |
| 2 | Pensumlæring med leksjoner (`src/subjects/<id>/lessons/`) | Leksjonsfiler etter at temaene finnes i databasen. |
| 3 | Egen forelesningsmodul med sider for forelesninger og temaer | Mappen `src/subjects/<id>/lectures/` og en fagmodul i `src/subjects/<id>/subject.ts` som peker på den. |

Felles kode (sidene, navigasjonen, fremdriften og eksamensbanken) er det samme for alle fag. Et nytt fag
skal ikke kreve endringer i den. Fagets egne figurer og simuleringer ligger i fagets mappe.

## Nivå 3: forelesningsmodul

1. Legg til faget i `src/subjects/registry.ts` med id, kode, navn og ikon.
2. Lag mappen `src/subjects/<id>/lectures/` med disse filene. TDT4160 er et godt utgangspunkt.

   | Fil | Innhold |
   |---|---|
   | `routes.ts` | `SUBJECT_ID`, `LECTURE_BASE` (`/fag/<id>/forelesninger`) og `SUBJECT_HREF`. |
   | `lectureIndex.ts` | Forelesningene: nummer, tittel og om de er `ready`. |
   | `forside-oppstart.tsx` | Forsiden, forelesningssidene og pensumoppsummeringen (`forelesninger/pensum`), som fagsiden alltid lenker til. Bruker `LectureTopicPage` og `LectureHomeHeader` fra `src/components/lecture/`. |
   | `lectureApp.tsx` | `export const lectureApp: LectureAppDefinition` med `lectureTitle`, `rootClassName` og `Page`. |
   | `pensum.ts` | `lecturePensum()`, som gir listen over forelesninger på fagsiden. Lastes uten forelesningssidene. |
   | `outline.ts` | `lectureOutline()`, som gir temaene per forelesning. Brukes bare av `npm run outlines`. |

3. Lag fagmodulen `src/subjects/<id>/subject.ts` med `settings: { lectureModule: true, ... }` og `lectures` med
   `app` (lectureApp) og `pensum` (pensum.ts), begge som dynamiske importer. Registrer modulen i
   `src/subjects/modules.ts`. Testen i `tests/subject-config.test.mjs` feiler hvis innstillingen, modulen og mappene
   ikke stemmer med hverandre.
4. Kjør `npm run outlines`, og deretter `npm run lint`, `npx tsc -b`, `npm test` og `npm run build`.

Sidene finner modulen etter mappen. Forelesningssidene lastes først når en forelesning åpnes, så fagets innhold
lastes ikke for andre fag. Ikke-innloggede får samme tilgangsregler som før: forelesningssider krever innlogging.

## Eksamen og kort som er bygget inn i appen

Har faget egne eksamenssett i koden, oppgis de i fagmodulen: `exams.bank` for en strukturert eksamensbank og
`exams.solutionPages` for sett skrevet som forelesningssider. `flashcards.learningCard` gir et eget kort for flashcards med
læringshjelp. Alle er funksjoner som laster innholdet ved behov. Typene står i `src/subjects/types.ts`.

## Dette skal du ikke gjøre

- Ikke importer fra et annet fags mappe. Det som trengs av begge, flyttes til `src/components/` eller `src/services/`.
- Ikke legg fagets innhold i felles sider, for eksempel `ForelesningerPage` eller `SubjectPage`.
- Ikke lag en egen kopi av forsiden eller forelesningssiden. Bruk den felles siden og gi den fagets innhold.
