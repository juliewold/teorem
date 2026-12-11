// Forelesningene i TDT4160 i rekkefølgen i semesterplanen. `key` er adressen (…/f1, …/e1).
// Titlene for F12 og F13 er foreløpige. F13 er skjult til den skal vises igjen.
// `ready` er satt når innholdet er bygget og kontrollert. F1–F9 og E1–E2 er ferdige.
// `hidden` skjuler forelesningen fra forsiden, navigasjonen og direkte adresser for studenter, uten å slette innholdet.
// Fjern flagget for å vise forelesningen igjen.
export type LectureInfo = { key: string; heading: string; title: string; ready: boolean; hidden?: boolean };

const ENTRIES: Array<Omit<LectureInfo, "ready"> & { ready?: boolean }> = [
  { key: "f1", heading: "Forelesning 1", title: "Introduksjon og ytelse", ready: true },
  { key: "f2", heading: "Forelesning 2", title: "Ytelse og instruksjoner 1", ready: true },
  { key: "e1", heading: "Ekstraforelesning 1", title: "Kombinatorisk logikk", ready: true },
  { key: "f3", heading: "Forelesning 3", title: "Instruksjoner 2", ready: true },
  { key: "f4", heading: "Forelesning 4", title: "Enkeltsykelprosessor", ready: true },
  { key: "e2", heading: "Ekstraforelesning 2", title: "Sekvensiell logikk", ready: true },
  { key: "f5", heading: "Forelesning 5", title: "Aritmetisk-logisk enhet", ready: true },
  { key: "f6", heading: "Forelesning 6", title: "Flyttall og flersykelprosessor", ready: true },
  { key: "f7", heading: "Forelesning 7", title: "Samlebåndsprosessorer", ready: true },
  { key: "f8", heading: "Forelesning 8", title: "Datafarer, kontrollfarer, og avbrudd", ready: true },
  { key: "f9", heading: "Forelesning 9", title: "Høytytelsesprosessorer og minnehierarki", ready: true },
  { key: "f10", heading: "Forelesning 10", title: "Minneteknologi og bedre hurtigbuffer", ready: true },
  { key: "f11", heading: "Forelesning 11", title: "Virtuelt minne", ready: true },
  { key: "f12", heading: "Forelesning 12", title: "Multiprosessorer og akseleratorer", ready: true },
  { key: "f13", heading: "Forelesning 13", title: "Ønskereprise", ready: true, hidden: true },
];

export const COURSE_LECTURES: LectureInfo[] = ENTRIES.map(entry => ({ ready: false, ...entry }));

// Forelesningene som studenten ser. Skjulte forelesninger er med i COURSE_LECTURES, men ikke her.
export const VISIBLE_LECTURES: LectureInfo[] = COURSE_LECTURES.filter(lecture => !lecture.hidden);
