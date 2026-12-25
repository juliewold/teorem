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

Forelesningsmodulen er felles: forsiden, forelesningssidene, temanavigasjonen, pensumlisten, innholdsfortegnelsen og
fremdriften kommer fra `src/components/lecture/` og `src/services/subjects/lectureCourse.ts`. Faget gir bare sine
forelesninger.

1. Legg til faget i `src/subjects/registry.ts` med id, kode, navn og ikon. Navn og kode brukes på forsiden av modulen.
2. Lag mappen `src/subjects/<id>/lectures/` med disse filene. TDT4109 er referansefaget.

   | Fil | Innhold |
   |---|---|
   | `lectureList.ts` | `LECTURES`: alle forelesningene i leserekkefølge. `PAGES`: sider under forelesningsadressen som ikke er forelesninger, for eksempel pensumoppsummeringen. |
   | `forelesning-NN/index.ts` | Nøkkel, overskrift, tittel, status (`ready`, `planned` eller `hidden`), ingress og temaer med ID, etikett og tittel. Laster ingen komponenter. |
   | `forelesning-NN/content.tsx` | Komponent for hvert tema, samme ID som i `index.ts`. Valgfri egen oversikt. Lastes når forelesningen åpnes. |
   | `forelesning-NN/laeringsmal.ts` | Læringsmålene for forelesningen, med kode, tekst, tema, kilde og kunnskapstype. Typen `Laeringsmal` ligger i `lectures/shared/laeringsmal.ts`. |
   | `forelesning-NN/…` | Temainnhold, figurer, simuleringer og eksempler, importert fra `content.tsx`. |

   Forelesningssiden viser etiketten fra `index.ts`, for eksempel `1.2`. Pensumlisten og innholdsfortegnelsen nummererer temaene
   1, 2, 3 … ut fra rekkefølgen i `index.ts`, og oppsummeringen har ingen nummer. Fag med egen `outline.ts`, som TDT4120 og
   TDT4160, bruker `npm run outlines`.

3. Lag fagmodulen `src/subjects/<id>/subject.ts`:

   ```ts
   import type { SubjectModule } from "../types";
   import { lectureCourse } from "../../services/subjects/lectureCourse.ts";
   import { LECTURES, PAGES } from "./lectures/lectureList.ts";

   export const tdt4xyz: SubjectModule = {
     settings: { lectureModule: true },
     lectures: lectureCourse({
       subjectId: "tdt4xyz",
       lectures: LECTURES,
       pages: PAGES,
       // Faget egne stilark. De lastes sammen med forelesningssidene, og må være importert her,
       // ellers vises kodeblokker, tabeller og illustrasjoner uten stil.
       styles: () => import("./lectures/tdt4xyz.css"),
     }),
   };
   ```

   Registrer modulen i `src/subjects/modules.ts`. `rootClass` gir rotelementet en klasse som fagets stiler kan bruke.
4. Kjør `npm run lint`, `npx tsc -b`, `npm test` og `npm run build`. For nye sider og endret utseende: se [visuell verifisering](../standarder/design-tokens.md#visuell-verifisering-ved-ombygging).

Et lite eksempel, med én forelesning og ett tema, står i [forelesningsdefinisjon](../standarder/forelesningsdefinisjon.md).

Hver forelesning får sin egen status: `ready` vises og kan åpnes, `planned` vises som ikke tilgjengelig ennå, og
`hidden` vises ikke for studenter og kan ikke åpnes. Ved `hidden` er både listen, pensumet og adressen skjult.

Forelesningssidene lastes først når en forelesning åpnes, så fagets innhold lastes ikke for andre fag. Ikke-innloggede
får samme tilgangsregler som før: forelesningssider krever innlogging.

TDT4120 og TDT4160 bruker fortsatt egne forsider, `lectureApp` og `pensum.ts`. De migreres senere, ett fag om gangen.

## Eksamen og kort som er bygget inn i appen

Har faget egne eksamenssett i koden, oppgis de i fagmodulen: `exams.bank` for en strukturert eksamensbank og
`exams.solutionPages` for sett skrevet som forelesningssider. `flashcards.learningCard` gir et eget kort for flashcards med
læringshjelp. Alle er funksjoner som laster innholdet ved behov. Typene står i `src/subjects/types.ts`.

## Dette skal du ikke gjøre

- Ikke importer fra et annet fags mappe. Det som trengs av begge, flyttes til `src/components/` eller `src/services/`.
- Ikke legg fagets innhold i felles sider, for eksempel `ForelesningerPage` eller `SubjectPage`.
- Ikke lag en egen kopi av forsiden, forelesningssiden eller pensumlisten. Bruk `lectureCourse()` og gi den fagets forelesninger.
- Ikke skriv fagets navn, kode eller tittel flere steder. Navn og kode står i `registry.ts`, tittelen i forelesningens `index.ts`.
