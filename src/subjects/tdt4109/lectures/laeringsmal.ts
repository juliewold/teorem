// Læringsmålene for TDT4109. Emnet har ingen nummerert målliste, så Teorem har formulert målene ut fra pensumnotatbøkene,
// øvingsforelesningen og øvingene for 2026. `kilder` viser hvor målet kommer fra, og `temaer` hvor det undervises.
// Kodene (H-1, I-4 …) er navnene på notatbøkene i uke 35. ØF er øvingsforelesning.
export type Laeringsmal = {
  kode: string;
  tekst: string;
  temaer: number[];
  kilder: string[];
  kunnskap: "maa" | "slaa" | "grunn";
  merknad?: string;
};

export const LAERINGSMAL: Record<string, Laeringsmal[]> = {
  f1: [
    { kode: "1.1", tekst: "Forklare hvordan Python kjører et program linje for linje.", temaer: [1], kilder: ["I-6 og I-7", "I-8"], kunnskap: "maa" },
    { kode: "1.1", tekst: "Skille mellom verdien Python regner ut og det print viser.", temaer: [1], kilder: ["I-9 og I-10", "Øving 1"], kunnskap: "maa" },
    { kode: "1.1", tekst: "Skille mellom syntaksfeil, kjørefeil og logisk feil.", temaer: [1], kilder: ["ØF1", "I-6 og I-7"], kunnskap: "maa" },
    { kode: "1.2", tekst: "Kjenne igjen int, float, str og bool ut fra hvordan verdien er skrevet.", temaer: [2], kilder: ["H-0", "I-1 og I-2", "I-5"], kunnskap: "maa" },
    { kode: "1.2", tekst: "Skrive tall og tekst riktig, også vitenskapelig notasjon og tekst med anførselstegn.", temaer: [2], kilder: ["I-1 og I-2", "I-5", "Øving 1"], kunnskap: "maa" },
    { kode: "1.3", tekst: "Bruke +, -, *, /, //, % og **, og si hvilken type svaret får.", temaer: [3], kilder: ["I-1 og I-2", "I-3", "H-1 og H-2"], kunnskap: "maa" },
    { kode: "1.3", tekst: "Bruke // og % til å dele opp i hele grupper og rest.", temaer: [3], kilder: ["I-3", "Øving 1"], kunnskap: "maa" },
    { kode: "1.4", tekst: "Regne ut et sammensatt uttrykk i riktig rekkefølge for hånd.", temaer: [4], kilder: ["I-4", "ØF1", "Øving 1"], kunnskap: "maa" },
    { kode: "1.4", tekst: "Oversette et matematisk uttrykk til Python med riktige parenteser.", temaer: [4], kilder: ["I-4", "Øving 1"], kunnskap: "maa" },
    { kode: "1.5", tekst: "Forklare hva tilordning gjør, og følge hvordan variabler endrer verdi.", temaer: [5], kilder: ["I-6 og I-7", "I-8", "I-8b"], kunnskap: "maa" },
    { kode: "1.5", tekst: "Lage gyldige og beskrivende variabelnavn.", temaer: [5], kilder: ["I-6 og I-7"], kunnskap: "maa" },
    { kode: "1.6", tekst: "Forutsi hva operatorene gjør med tekst, tall og sannhetsverdier, og når de gir feil.", temaer: [6], kilder: ["H-1 og H-2", "ØF1"], kunnskap: "maa" },
    { kode: "1.7", tekst: "Gjøre om mellom typene med int, float, str og bool, også nøstet.", temaer: [7], kilder: ["H-1 og H-2", "ØF1", "Øving 1"], kunnskap: "maa" },
    { kode: "1.7", tekst: "Skille mellom int, som kutter, og round, som avrunder.", temaer: [7], kilder: ["Øving 1", "ØF1"], kunnskap: "slaa", merknad: "Reglene for round står i Python-dokumentasjonen." },
    { kode: "1.8", tekst: "Følge et kort program for hånd med en sporingstabell.", temaer: [8], kilder: ["I-8", "Tidligere eksamener"], kunnskap: "maa" },
  ],
};

export function laeringsmalForTema(lecKey: string, temaId: number): Laeringsmal[] {
  return (LAERINGSMAL[lecKey] ?? []).filter(mal => mal.temaer.includes(temaId));
}
