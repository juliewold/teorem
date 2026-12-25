// Det en forelesning sier om seg selv i sin egen mappe: adressen, tittelen og status. Filen skal ikke importere komponenter.
// Forelesningslisten, pensumlisten og fagsiden laster denne filen, men ikke innholdet i forelesningen.
export type LectureMeta = {
  // Adressen i URL-en, for eksempel "f1".
  key: string;
  heading: string;
  title: string;
  status: "ready" | "planned";
};

export function defineLecture(lecture: LectureMeta): LectureMeta {
  return lecture;
}
