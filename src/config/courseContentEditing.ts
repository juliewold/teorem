// Redigeringskontrollene vises for administratorer med mindre VITE_COURSE_CONTENT_EDITABLE=false er satt ved bygging.
// Standard er redigering på, slik at dagens oppførsel bevares.
//
// Produksjonsbygget setter VITE_COURSE_CONTENT_EDITABLE=false. Databasen er den egentlige sikkerhetsgrensen;
// dette flagget skjuler bare kontrollene. Se docs/drift/content-publishing.md.
export const COURSE_CONTENT_EDITABLE = import.meta.env?.VITE_COURSE_CONTENT_EDITABLE !== "false";
