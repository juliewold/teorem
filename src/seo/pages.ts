import { subjects } from "../data/subjects.ts";

export const siteUrl = "https://teorem.no";
export const siteName = "Teorem";
export const homeDescription = "Forstå pensum i sivilingeniørfag ved NTNU med visuelle forklaringer, interaktive illustrasjoner og eksamensrettede oppgaver.";
export const catalogDescription = "Finn NTNU-fag på Teorem etter fagkode eller fagnavn, og se tilgjengelig studiemateriale og eksamensøving.";

type Subject = (typeof subjects)[number];

export interface PublicPage {
  path: string;
  title: string;
  heading: string;
  description: string;
  subject?: Subject;
}

export function publicPages(publishedIds: readonly string[]): PublicPage[] {
  return [
    {
      path: "/",
      title: "Teorem – læringsplattform for NTNU-studenter",
      heading: "Komplisert pensum. Enkelt forklart.",
      description: homeDescription,
    },
    {
      path: "/fag/",
      title: "NTNU-fag og studiemateriale | Teorem",
      heading: "Fag",
      description: catalogDescription,
    },
    ...subjects.filter(subject => publishedIds.includes(subject.id)).map(subject => ({
      path: `/fag/${subject.id}/`,
      title: `${subject.code} – ${subject.name} | Teorem`,
      heading: `${subject.code} – ${subject.name}`,
      description: `${subject.code} ved NTNU. ${subject.description}`,
      subject,
    })),
  ];
}

export function pageForPath(pages: readonly PublicPage[], pathname: string) {
  return pages.find(page => page.path === pathname || page.path === `${pathname}/`);
}
