import { DEFINED_LECTURES } from "./course.ts";

// Forelesningene i TDT4109, i rekkefølgen de skal leses. `key` er adressen (…/f1).
// `ready` settes når innholdet er bygget og kontrollert. Bare ferdige forelesninger vises på fagsiden.
// En forelesning med egen definisjon i course.ts får tittel og status derfra.
export type LectureInfo = { key: string; heading: string; title: string; ready: boolean };

const TITLER = [
  "", // Forelesning 1 har sin egen definisjon, se course.ts.
  "Utskrift, inndata og første funksjoner",
  "Betingelser og logikk",
  "Løkker",
  "Funksjoner i dybden",
  "Lister, tupler, slicing og mutering",
  "Strenger",
  "NumPy, 2D-data og plotting",
  "Ordbøker, mengder og JSON",
  "Filer, unntak og requests",
  "Algoritmer, rekursjon og funksjon som parameter",
  "Fra problem til program",
];
const FERDIGE = new Set(["f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "f10", "f11", "f12"]);

export const COURSE_LECTURES: LectureInfo[] = TITLER.map((title, i) => {
  const key = `f${i + 1}`;
  const defined = DEFINED_LECTURES.find(lecture => lecture.key === key);
  if (defined) return { key, heading: defined.heading, title: defined.title, ready: defined.status === "ready" };
  return { key, heading: `Forelesning ${i + 1}`, title, ready: FERDIGE.has(key) };
});

export const READY_LECTURES: LectureInfo[] = COURSE_LECTURES.filter(lecture => lecture.ready);
