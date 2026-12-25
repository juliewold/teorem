import { defineLecture } from "../../../../components/lecture/LectureDefinition/defineLecture.ts";

// Forelesning 1 i TDT4109. Tittel og status står her. Temaene og oversikten ligger i temaer.ts og oversikt.tsx,
// og læringsmålene i laeringsmal.ts. Denne filen laster ingen komponenter.
export const LECTURE_F1 = defineLecture({
  key: "f1",
  heading: "Forelesning 1",
  title: "Verdier, typer og variabler",
  status: "ready",
});
