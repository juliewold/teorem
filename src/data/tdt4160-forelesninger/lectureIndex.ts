// Forelesningene i TDT4160 (F1–F13). `ready` er satt når forelesningen er bygget og kontrollert.
// Bare F1 er bygget. Titlene for F2–F13 settes når lysarkene for dem er lest.
export type LectureInfo = { no: string; title: string; ready: boolean };

const TITLES: Record<string, string> = { "1": "Introduksjon" };

export const COURSE_LECTURES: LectureInfo[] = Array.from({ length: 13 }, (_, i) => {
  const no = String(i + 1);
  return { no, title: TITLES[no] ?? "Kommer senere", ready: no in TITLES };
});
