import { subjects } from "../subjects/registry.ts";

export const siteUrl = "https://teorem.no";
export const siteName = "Teorem";
export const homeDescription = "Forstå pensum i sivilingeniørfag ved NTNU med visuelle forklaringer, interaktive illustrasjoner og eksamensrettede oppgaver.";
export const catalogDescription = "Finn NTNU-fag på Teorem etter fagkode eller fagnavn, og se tilgjengelig studiemateriale og eksamensøving.";

type Subject = (typeof subjects)[number];

export interface PublicPage {
  path: string;
  title: string;
  heading: string;
  introduction: string;
  description: string;
  subject?: Subject;
}

export function publicPages(publishedIds: readonly string[]): PublicPage[] {
  return [
    {
      path: "/",
      title: "Teorem – studiemateriale og eksamensøving for NTNU-fag",
      heading: "Komplisert pensum. Enkelt forklart.",
      introduction: homeDescription,
      description: "Forbered deg til eksamen i NTNU-fag med Teorem. Utforsk algoritmer med simuleringer, løs oppgaver i diskret matematikk eller repeter statistikk med flashcards.",
    },
    {
      path: "/fag/",
      title: "Fagkatalog – finn ditt NTNU-fag | Teorem",
      heading: "Fag",
      introduction: catalogDescription,
      description: "Søk etter fagkode eller fagnavn i Teorems katalog for NTNU-studenter. Finn fagsiden din og se hvilket studiemateriale som er tilgjengelig til eksamen.",
    },
    ...subjects.filter(subject => publishedIds.includes(subject.id)).map(subject => ({
      path: `/fag/${subject.id}/`,
      title: `${subject.seoTitle} | Teorem`,
      heading: `${subject.code} – ${subject.name}`,
      introduction: subject.description,
      description: subject.seoDescription,
      subject,
    })),
  ];
}

export function pageForPath(pages: readonly PublicPage[], pathname: string) {
  return pages.find(page => page.path === pathname || page.path === `${pathname}/`);
}
