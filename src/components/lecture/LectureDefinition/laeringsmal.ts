// Typen for læringsmål i en forelesning. Hver forelesning har sine mål i sin egen mappe (laeringsmal.ts). Et mål har en kode,
// teksten, temaene det undervises i, kildene og hvilken kunnskap det krever. `kilder` viser hvor målet kommer fra.
// Typen er felles for alle fag, slik at ingen fag importerer fra et annet fags mappe.

export type Laeringsmal = {
  kode: string;
  tekst: string;
  temaer: number[];
  kilder: string[];
  kunnskap: "maa" | "slaa" | "grunn";
  merknad?: string;
};
