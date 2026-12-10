// Læringsmålene for TDT4160 i forelesningene. Ordlyden er den offisielle fra læringsutbyttedokumentet for TDT4160 2026.
// Kodene er T-nummer. Hvert punkt står som eget mål, og de samme punktene vises i temaene.
// `temaer` er temaene i forelesningen der målet undervises.
export type Laeringsmal = { kode: string; tekst: string; temaer: number[] };

export const LAERINGSMAL_FOR_FORELESNING: Record<string, Laeringsmal[]> = {
  f1: [
    { kode: "T1.1", tekst: "Studenten kjenner til de 7 datamaskintypene og deres viktigste egenskaper.", temaer: [1] },
    { kode: "T1.1", tekst: "Studenten kjenner til de 7 store ideene i datamaskinarkitektur.", temaer: [1] },
    { kode: "T1.1", tekst: "Studenten kan beskrive størrelser med rett prefiks (for eksempel GB og GiB).", temaer: [1] },
    { kode: "T1.2", tekst: "Studenten kjenner rollen til applikasjonsprogramvare og systemprogramvare, herunder operativsystemet og kompilatoren.", temaer: [2] },
    { kode: "T1.2", tekst: "Studenten kan beskrive de fem hovedkomponentene i en datamaskin.", temaer: [2] },
    { kode: "T1.2", tekst: "Studenten kan forklare prinsippet om lagrede program.", temaer: [2] },
    { kode: "T1.2", tekst: "Studenten kan gjengi produksjonsprosessen for integrerte kretser.", temaer: [2] },
  ],
};

export function laeringsmalForTema(lecKey: string, temaId: number): Laeringsmal[] {
  return (LAERINGSMAL_FOR_FORELESNING[lecKey] ?? []).filter(mal => mal.temaer.includes(temaId));
}
