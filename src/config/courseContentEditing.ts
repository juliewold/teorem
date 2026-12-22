// Redigeringskontrollene vises for administratorer med mindre VITE_COURSE_CONTENT_EDITABLE=false er satt ved bygging.
// Standard er redigering på, slik at dagens oppførsel bevares.
//
// Når migrasjonen som begrenser skrivetilgangen i produksjon er brukt (database/history/migrations/20261221_*),
// skal produksjonsbygget settes med VITE_COURSE_CONTENT_EDITABLE=false. Databasen er den egentlige
// sikkerhetsgrensen; dette flagget skjuler bare kontrollene. Se docs/drift/content-publishing.md.
export const COURSE_CONTENT_EDITABLE = import.meta.env?.VITE_COURSE_CONTENT_EDITABLE !== "false";
