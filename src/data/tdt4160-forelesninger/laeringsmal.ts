// Læringsmålene for forelesningene i TDT4160. Kodene er T-nummer fra læringsutbyttet.
// Ordlyden er en kort gjengivelse av innholdet i lysarkene. Den må sjekkes mot offisielt læringsutbytte før eksamen.
// `temaer` er temaene i forelesningen der målet undervises.
export type Laeringsmal = { kode: string; tekst: string; temaer: number[] };

export const LAERINGSMAL_FOR_FORELESNING: Record<string, Laeringsmal[]> = {
  "1": [
    {
      kode: "T1.1",
      tekst: "Kan beskrive de sju typene datamaskiner, de sju store ideene i datamaskinarkitektur og prefiksene for store størrelser (desimal og binær)",
      temaer: [1],
    },
    {
      kode: "T1.2",
      tekst: "Kan forklare hvordan programvare og maskinvare henger sammen: de fem hovedkomponentene, prinsippet om lagrede program og produksjonen av integrerte kretser",
      temaer: [2],
    },
  ],
};

export function laeringsmalForTema(lecNo: string, temaId: number): Laeringsmal[] {
  return (LAERINGSMAL_FOR_FORELESNING[lecNo] ?? []).filter(mal => mal.temaer.includes(temaId));
}
