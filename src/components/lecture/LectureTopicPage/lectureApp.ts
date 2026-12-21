import type * as React from "react";

// Det et fag leverer til forelesningssiden: adressen, rotklassen og sidens innhold. Siden velger fag via
// lectureApp i fagets konfigurasjon, så den trenger ikke å kjenne innholdet til hvert fag.
export type LectureAppDefinition = {
  // Adressen til forelesningsmodulen, for eksempel /fag/tdt4160/forelesninger.
  base: string;
  // Tittelen på forelesningen i adressen, brukt til «Fortsett der du slapp».
  lectureTitle: (segment: string | undefined) => string | undefined;
  // Klassen på rotelementet. Stilene for forelesningene avhenger av den.
  rootClassName: (segment: string | undefined, lectureTitle: string | undefined) => string;
  // Innholdet under adressen. Path er resten av adressen etter base.
  Page: (props: { path: string }) => React.JSX.Element;
};
