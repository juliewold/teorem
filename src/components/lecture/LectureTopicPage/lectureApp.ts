import type * as React from "react";

// Det et fag leverer til forelesningssiden: tittel, rotklasse og sidens innhold. Siden finner modulen etter
// fagmodulen i src/subjects/<fag>/subject.ts (see services/subjects/lectureApps.ts), så den trenger ikke å kjenne innholdet
// til hvert fag. Adressen er alltid /fag/<fag>/forelesninger.
export type LectureAppDefinition = {
  // Tittelen på forelesningen i adressen, brukt til «Fortsett der du slapp».
  lectureTitle: (segment: string | undefined) => string | undefined;
  // Klassen på rotelementet. Stilene for forelesningene avhenger av den.
  rootClassName: (segment: string | undefined, lectureTitle: string | undefined) => string;
  // Innholdet under adressen. Path er resten av adressen etter base.
  Page: (props: { path: string }) => React.JSX.Element;
};
