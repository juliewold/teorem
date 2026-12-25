// Typen for læringsmål. Hver forelesning har sine mål i sin egen mappe (laeringsmal.ts). Et mål har en kode, teksten,
// temaene det undervises i, kildene og hvilken kunnskap det krever. `kilder` viser hvor målet kommer fra. Kodene
// (H-1, I-4 …) er navnene på pensumnotatbøkene, og ØF er øvingsforelesningen.

export type Laeringsmal = {
  kode: string;
  tekst: string;
  temaer: number[];
  kilder: string[];
  kunnskap: "maa" | "slaa" | "grunn";
  merknad?: string;
};
