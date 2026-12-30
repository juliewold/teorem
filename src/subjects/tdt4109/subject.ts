import type { SubjectModule } from "../types";
import { lectureCourse } from "../../services/subjects/lectureCourse.ts";
import { LECTURES, PAGES } from "./lectures/lectureList.ts";
import { SUBJECT_ID } from "./lectures/routes.ts";
import { PYTHON_DOK } from "./lectures/shared/pythonDocs.ts";

// TDT4109 Informasjonsteknologi, grunnkurs. Read by src/subjects/modules.ts. Only dynamic imports of the course code
// here, so the course code and its stylesheet are downloaded only when a lecture page needs them. The lectures are
// listed in lectureList.ts.
export const tdt4109: SubjectModule = {
  settings: {
    lectureModule: true,
    codeEditor: { language: "python" },
    practiceQuestions: true,
    practiceTopicGroups: [
      { title: "Forelesning 1: Program, verdier og sporing", topics: ["1.1 Kjør et program linje for linje", "1.2 Variabler og minnet", "1.3 Følg koden for hånd", "1.4 Datamaskinen og tallene"] },
      { title: "Forelesning 2: Typer, operatorer og konvertering", topics: ["2.1 Verdier og typer", "2.2 Regneoperatorene", "2.3 Rekkefølgen i et uttrykk", "2.4 Når typer møtes", "2.5 Gjør tall og tekst om", "2.8 Sett verdier inn i tekst", "2.9 Bestem hvordan tall vises", "2.10 Eksamensnivå: typer og konvertering"] },
      { title: "Forelesning 3: Boolske uttrykk", topics: ["3.1 Sammenlign med ==, < og >=", "3.2 and og or: begge eller én", "3.3 not og rekkefølgen", "3.4 Verdier som ikke er True eller False", "3.5 Eksamensformat: True, False eller Error"] },
      { title: "Forelesning 4: Valg", topics: ["4.1 Velg med if og else", "4.2 Flere muligheter med elif", "4.3 Valg inni valg", "4.4 Oppgaver med valg"] },
      { title: "Forelesning 5: Løkker", topics: ["5.1 Gjenta med while", "5.2 Gå gjennom verdier med for", "5.3 Rekker av tall med range", "5.4 Samle opp et svar", "5.5 Fortsett til noe skjer", "5.6 Avbryt en løkke", "5.7 Løkker i løkker", "5.8 Løkker du bør kjenne igjen"] },
      { title: "Forelesning 6: Funksjoner", topics: ["6.1 Bruk ferdige funksjoner", "6.2 Lag dine egne funksjoner", "6.3 return og print", "6.5 Lokale variabler", "6.6 Globale variabler", "6.7 Returner flere verdier", "6.8 Standardverdier og navngitte argumenter", "6.9 Når slutter funksjonen?", "6.10 Funksjoner som bruker hverandre", "6.12 Fra krav til funksjon"] },
      { title: "Forelesning 7: Tekst", topics: ["7.1 Hent ett tegn", "7.2 Tekst er en rekke tegn", "7.3 Sammenlign tekst", "7.4 Linjeskift, spesialtegn og mønstre", "7.5 Metodene gir en ny tekst", "7.6 Let i en tekst, og klipp", "7.7 Sjekk hva teksten inneholder", "7.8 Bygg en ny tekst tegn for tegn", "7.10 Del en tekst med split", "7.11 Sett sammen med join", "7.13 Eksamensnivå: indeksering"] },
      { title: "Forelesning 8: Lister", topics: ["8.1 Lag lister og hent verdier", "8.2 Endre en liste", "8.3 Metodene, og hva de gir tilbake", "8.4 Gå gjennom en liste", "8.5 Hent et utdrag med slicing", "8.6 To navn på samme liste", "8.7 Lister som argumenter", "8.8 Fjern verdier uten å hoppe over noen", "8.9 Tupler", "8.10 Oppgaver med lister"] },
      { title: "Forelesning 9: Rutenett", topics: ["9.1 Lister som inneholder lister", "9.2 Rutenett: rad og kolonne", "9.3 To løkker over et rutenett", "9.4 Søk og tell i et rutenett", "9.5 Oppgaver med rutenett"] },
      { title: "Forelesning 10: Ordbøker og mengder", topics: ["10.1 Fra nøkkel til verdi", "10.2 Sett inn, endre og fjern", "10.3 Når nøkkelen kan mangle", "10.4 Gå gjennom en ordbok", "10.5 Nøstede data", "10.6 Grupper og bygg ordbøker", "10.7 Mengder", "10.8 Felles, ulikt og alt til sammen", "10.9 Velg riktig samling", "10.10 Oppgaver med ordbøker og mengder"] },
      { title: "Forelesning 11: Filer, unntak og JSON", topics: ["11.1 Les en fil", "11.2 Linje for linje", "11.3 Fra linjer til data", "11.4 Skriv til en fil", "11.5 Når noe går galt: try og except", "11.6 Fang riktig feil", "11.7 Unntak i løkker", "11.8 Si fra selv med raise", "11.9 Filer med feil i", "11.10 JSON er tekst", "11.11 JSON i filer", "11.16 Oppgaver med filer, JSON og unntak"] },
      { title: "Forelesning 12: Algoritmer og rekursjon", topics: ["12.1 Hva er en algoritme?", "12.2 Søk: se på alle eller halver", "12.3 Sorter ved å bytte plass", "12.5 Rekursjon som gir et svar", "12.6 Skriv en rekursiv funksjon", "12.7 Når rekursjonen går galt", "12.8 Kall som deler seg", "12.9 Rekursjon eller løkke?", "12.10 En funksjon er en verdi", "12.11 Funksjon som parameter", "12.12 Undersøk en funksjon punkt for punkt", "12.13 lambda og key", "12.14 Oppgaver med algoritmer og rekursjon"] },
      { title: "Forelesning 13: NumPy og grafer", topics: ["13.1 Array eller liste?", "13.2 Lag arrays", "13.3 Regn på mange tall samtidig", "13.4 Fast lengde og fast type", "13.5 Endre formen", "13.7 Tilfeldige trekninger med krav", "13.8 Tegn grafer", "13.9 Søyler, kaker og histogram"] },
      { title: "Forelesning 14: Testing, Git og KI", topics: ["14.1 Test og finn feilen", "14.2 Grensetilfeller", "14.3 Kontroller uten å kjøre koden", "14.4 Objekter og metoder", "14.5 Ta vare på koden med Git", "14.6 KI som hjelpemiddel"] },
      { title: "Forelesning 15: Fra oppgave til program", topics: ["15.1 Les oppgaveteksten", "15.2 Løs et eksempel for hånd", "15.3 Skriv funksjonen i små steg", "15.4 Kjenn igjen mønsteret", "15.5 Del opp et større problem", "15.6 Forstå et felles datasett", "15.7 Slå opp, regn og tell", "15.8 Endre dataene riktig", "15.9 Samle og finn den beste", "15.11 Når du står fast"] },
    ],
    practiceAids: {
      heading: "Python-dokumentasjonen",
      intro: "Det som står i dokumentasjonen for Python 3.10.7, kan du slå opp på eksamen. Øv deg på å finne det her. Lenkene åpnes i en ny fane.",
      links: [
        { title: "Library Reference", description: "Hver funksjon og metode med argumenter og det den gir tilbake", href: PYTHON_DOK.libraryReference },
        { title: "Tutorial", description: "Forklarer ideen bak med korte eksempler", href: PYTHON_DOK.tutorial },
        { title: "General Index", description: "Alle navnene i alfabetisk rekkefølge", href: PYTHON_DOK.generalIndex },
        { title: "Search", description: "Søk etter et navn i hele dokumentasjonen", href: PYTHON_DOK.search },
      ],
    },
  },
  lectures: lectureCourse({
    subjectId: SUBJECT_ID,
    rootClass: "itgk",
    lectures: LECTURES,
    pages: PAGES,
    styles: () => import("./lectures/tdt4109.css"),
  }),
};
