// Referansekortet for TDT4160 (RISC-V Reference Card). PDF-en ligger ikke i repoet.
//
// REFERANSEKORT_URL er den offentlige lenken til en godkjent PDF. Den settes først når distribusjonsrettighetene er avklart.
// Så lenge den er null, og utviklingsserveren ikke har den lokale kopien, er knappen skjult på nettstedet.
export const REFERANSEKORT_URL: string | null = null;

// Den lokale kopien vises bare i utviklingsserveren (se vite.config.ts). Den publiseres aldri.
declare const __REFERANSEKORT_LOKAL__: boolean;
const LOKAL_URL = "/__referansekort-lokal.pdf";

export const REFERANSEKORT_LOKAL_URL: string | null = __REFERANSEKORT_LOKAL__ ? LOKAL_URL : null;

// Kilden som vises i dialogen. Den offentlige lenken har forrang.
export function referansekortKilde(): string | null {
  return REFERANSEKORT_URL ?? REFERANSEKORT_LOKAL_URL;
}

export const REFERANSEKORT_NAVN = "RISC-V Reference Card TDT4160";
