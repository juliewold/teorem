// Læringsmålene for TDT4109. Emnet har ingen nummerert målliste, så Teorem har formulert målene ut fra pensumnotatbøkene,
// øvingsforelesningen og øvingene for 2026. `kilder` viser hvor målet kommer fra, og `temaer` hvor det undervises.
// Kodene (H-1, I-4 …) er navnene på pensumnotatbøkene. ØF er øvingsforelesning.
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
  f2: [
    { kode: "2.1", tekst: "Skrive ut flere verdier på en linje, og forklare forskjellen på komma og pluss.", temaer: [1], kilder: ["I-9 og I-10", "Øving 1"], kunnskap: "maa" },
    { kode: "2.1", tekst: "Styre mellomrom og linjeskift med sep, end og \\n.", temaer: [1], kilder: ["I-9 og I-10", "Øving 1"], kunnskap: "slaa", merknad: "Du må forstå koden når du ser den." },
    { kode: "2.2", tekst: "Lese inn verdier med input, ta vare på dem og gjøre dem om til riktig type.", temaer: [2], kilder: ["I-9 og I-10", "ØF1", "Øving 1"], kunnskap: "maa" },
    { kode: "2.2", tekst: "Dele et program i innlesing, utregning og utskrift.", temaer: [2], kilder: ["Øving 1", "ØF1"], kunnskap: "maa" },
    { kode: "2.3", tekst: "Sette variabler og uttrykk inn i tekst med f-strenger.", temaer: [3], kilder: ["I-11", "ØF2", "Øving 1"], kunnskap: "maa" },
    { kode: "2.4", tekst: "Vise tall med et bestemt antall desimaler, og forklare hvorfor verdien ikke endres.", temaer: [4], kilder: ["I-11", "ØF2", "Øving 1"], kunnskap: "maa" },
    { kode: "2.4", tekst: "Forstå formatkoder for bredde, justering, prosent og tusenskille.", temaer: [4], kilder: ["I-11", "ØF2"], kunnskap: "slaa", merknad: "Kodene kan slås opp på eksamen." },
    { kode: "2.5", tekst: "Kalle ferdige funksjoner med riktige argumenter, og bruke returverdien videre.", temaer: [5], kilder: ["H-4", "ØF1"], kunnskap: "maa" },
    { kode: "2.5", tekst: "Importere en modul og bruke funksjoner og verdier fra den.", temaer: [5], kilder: ["H-4", "ØF2"], kunnskap: "maa" },
    { kode: "2.6", tekst: "Lage egne funksjoner med parametre og return.", temaer: [6], kilder: ["H-4", "H-5"], kunnskap: "maa" },
    { kode: "2.6", tekst: "Skille mellom å definere og å kalle en funksjon, og mellom parameter og argument.", temaer: [6], kilder: ["H-4", "H-6"], kunnskap: "maa" },
    { kode: "2.7", tekst: "Forklare forskjellen på return og print, og hva None betyr.", temaer: [7], kilder: ["H-5"], kunnskap: "maa" },
    { kode: "2.8", tekst: "Følge rekkefølgen når funksjoner kaller hverandre.", temaer: [8], kilder: ["H-6", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "2.8", tekst: "Forklare at variabler i en funksjon er lokale.", temaer: [8], kilder: ["H-6"], kunnskap: "maa", merknad: "Forelesning 5 går grundigere inn på dette." },
    { kode: "2.9", tekst: "Lese, rette og skrive korte programmer med egne funksjoner.", temaer: [9], kilder: ["Tidligere eksamener", "ØF1", "Øving 1"], kunnskap: "maa" },
  ],
  f3: [
    { kode: "3.1", tekst: "Bruke de seks sammenligningsoperatorene, og skille mellom = og ==.", temaer: [1], kilder: ["G-1", "Øving 2"], kunnskap: "maa" },
    { kode: "3.1", tekst: "Avgjøre når en sammenligning gir True, False eller feil.", temaer: [1], kilder: ["G-1", "G-4", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "3.2", tekst: "Styre hvilke linjer som kjøres med if, else og innrykk.", temaer: [2], kilder: ["G-5", "ØF2", "Øving 2"], kunnskap: "maa" },
    { kode: "3.3", tekst: "Lage en if-elif-else-kjede med riktig rekkefølge.", temaer: [3], kilder: ["G-6", "Øving 2"], kunnskap: "maa" },
    { kode: "3.3", tekst: "Velge mellom elif og en ny if.", temaer: [3, 8], kilder: ["G-6", "G-9"], kunnskap: "maa" },
    { kode: "3.4", tekst: "Regne ut uttrykk med and, or og not i riktig rekkefølge.", temaer: [4], kilder: ["G-7 og G-8", "Øving 2"], kunnskap: "maa" },
    { kode: "3.4", tekst: "Forklare når Python lar være å regne ut høyre side.", temaer: [4], kilder: ["C-8"], kunnskap: "maa" },
    { kode: "3.4", tekst: "Skrive om en betingelse uten å endre meningen.", temaer: [4], kilder: ["G-9"], kunnskap: "grunn" },
    { kode: "3.5", tekst: "Følge og skrive nøstede betingelser.", temaer: [5], kilder: ["G-5", "Øving 2"], kunnskap: "maa" },
    { kode: "3.5", tekst: "Bruke betingelser i funksjoner, slik at alle tilfeller får en returverdi.", temaer: [5], kilder: ["G-6", "ØF2"], kunnskap: "maa" },
    { kode: "3.6", tekst: "Hente ut ett tegn med positiv eller negativ indeks, og se når det gir feil.", temaer: [6], kilder: ["G-2 og G-3", "Tidligere eksamener"], kunnskap: "maa", merknad: "Mer om tekst kommer i forelesning 7." },
    { kode: "3.7", tekst: "Sammenligne tekster, også når store og små bokstaver er blandet.", temaer: [7], kilder: ["G-2 og G-3", "Øving 2"], kunnskap: "maa" },
    { kode: "3.7", tekst: "Forklare rekkefølgen til tegn, og bruke ord og chr.", temaer: [7], kilder: ["G-2 og G-3"], kunnskap: "slaa", merknad: "Rekkefølgen må du kunne, men ikke numrene." },
    { kode: "3.8", tekst: "Oversette krav med ord til betingelser, og prøve grenseverdiene.", temaer: [8], kilder: ["Øving 2", "ØF2"], kunnskap: "maa" },
    { kode: "3.8", tekst: "Trekke tilfeldige verdier med random.", temaer: [8], kilder: ["G-10"], kunnskap: "slaa" },
    { kode: "3.9", tekst: "Vurdere om en ferdig if-kjede gir riktig svar i alle tilfeller.", temaer: [9], kilder: ["Tidligere eksamener", "G-6"], kunnskap: "maa" },
  ],
  f4: [
    { kode: "4.1", tekst: "Oppdatere en variabel ut fra verdien den har, også med +=, -= og *=.", temaer: [1], kilder: ["F-1", "Øving 3"], kunnskap: "maa" },
    { kode: "4.2", tekst: "Skrive en while-løkke, og forklare når betingelsen sjekkes.", temaer: [2], kilder: ["F-1", "ØF uke 37", "Øving 3"], kunnskap: "maa" },
    { kode: "4.2", tekst: "Avgjøre om en løkke får null runder, stopper eller fortsetter for alltid.", temaer: [2], kilder: ["F-1", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "4.3", tekst: "Gå gjennom tegnene i en tekst og verdiene i en liste med for.", temaer: [3], kilder: ["F-2", "ØF uke 37"], kunnskap: "maa" },
    { kode: "4.3", tekst: "Bruke innrykk til å styre hva som skjer i hver runde og hva som skjer etterpå.", temaer: [3], kilder: ["F-2", "Øving 3"], kunnskap: "maa" },
    { kode: "4.4", tekst: "Finne verdiene range gir med start, grense og steg, også nedover.", temaer: [4], kilder: ["F-2", "H-8", "Øving 3"], kunnskap: "maa" },
    { kode: "4.4", tekst: "Gå gjennom plassene i en tekst og sammenligne naboer uten å gå utenfor.", temaer: [4, 10], kilder: ["F-4", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "4.5", tekst: "Summere, telle, gange sammen og bygge tekst i en løkke.", temaer: [5], kilder: ["F-2", "F-4", "Øving 3"], kunnskap: "maa" },
    { kode: "4.5", tekst: "Finne største eller minste verdi, også når verdiene må oppfylle et krav.", temaer: [5], kilder: ["F-4", "F-6"], kunnskap: "maa" },
    { kode: "4.6", tekst: "Lese inndata til brukeren gir en sluttverdi eller et gyldig svar.", temaer: [6], kilder: ["F-1", "ØF uke 37", "Øving 3"], kunnskap: "maa" },
    { kode: "4.6", tekst: "Velge mellom for og while, og begrunne valget.", temaer: [6], kilder: ["F-2", "F-4"], kunnskap: "maa" },
    { kode: "4.7", tekst: "Avslutte en løkke med break eller return når svaret er funnet.", temaer: [7], kilder: ["F-6", "ØF uke 37"], kunnskap: "maa" },
    { kode: "4.7", tekst: "Avgjøre om noe gjelder alle verdier eller minst én.", temaer: [7], kilder: ["F-6", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "4.7", tekst: "Forklare hva continue gjør.", temaer: [7], kilder: ["F-6"], kunnskap: "slaa", merknad: "Du må forstå koden når du ser den." },
    { kode: "4.8", tekst: "Følge og skrive nøstede løkker, og plassere startverdiene riktig.", temaer: [8], kilder: ["F-4", "Øving 3"], kunnskap: "maa" },
    { kode: "4.9", tekst: "Ta et heltall fra hverandre med % og //.", temaer: [9], kilder: ["Øving 3", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "4.9", tekst: "Kjenne igjen løkker for tallrekker, faktorer og primtall.", temaer: [9], kilder: ["F-4", "F-6", "Øving 3"], kunnskap: "grunn" },
    { kode: "4.10", tekst: "Følge, fullføre og rette ferdige løkker, og skrive en funksjon med løkke fra en beskrivelse.", temaer: [10], kilder: ["Tidligere eksamener", "Øving 3"], kunnskap: "maa" },
  ],
  f5: [
    { kode: "5.1", tekst: "Forklare hvilke variabler som er lokale, og følge et program der samme navn brukes flere steder.", temaer: [1], kilder: ["F-10", "H-6", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "5.2", tekst: "Lese en global variabel i en funksjon, og forklare hvorfor en tilordning ikke endrer den.", temaer: [2], kilder: ["F-10"], kunnskap: "maa" },
    { kode: "5.2", tekst: "Forklare hva global gjør, og hvorfor argumenter og return vanligvis er bedre.", temaer: [2], kilder: ["F-10", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "5.3", tekst: "Returnere flere verdier og pakke dem ut.", temaer: [3], kilder: ["F-10", "ØF uke 40", "Øving 4"], kunnskap: "maa" },
    { kode: "5.3", tekst: "Bytte om verdiene til to variabler.", temaer: [3], kilder: ["Øving 4"], kunnskap: "maa" },
    { kode: "5.4", tekst: "Lage parametre med standardverdi, og kalle med navngitte argumenter.", temaer: [4], kilder: ["H-4", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "5.4", tekst: "Finne hvilken parameter hvert argument havner i.", temaer: [4], kilder: ["H-4"], kunnskap: "maa" },
    { kode: "5.5", tekst: "Plassere return riktig i løkker og betingelser.", temaer: [5], kilder: ["H-5", "Øving 4", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "5.5", tekst: "Forklare når en funksjon gir None.", temaer: [5], kilder: ["H-5"], kunnskap: "maa" },
    { kode: "5.6", tekst: "Bruke en funksjon inne i en annen, og følge kallene.", temaer: [6], kilder: ["H-6", "Øving 4", "ØF uke 40"], kunnskap: "maa" },
    { kode: "5.6", tekst: "Forklare hvordan Euklids metode finner største felles faktor.", temaer: [6], kilder: ["Øving 4"], kunnskap: "grunn" },
    { kode: "5.7", tekst: "Dele en oppgavetekst i funksjoner med tydelig inn og ut.", temaer: [7], kilder: ["H-6", "Øving 4", "ØF uke 40"], kunnskap: "maa" },
    { kode: "5.7", tekst: "Forklare en funksjon med en dokstreng.", temaer: [7], kilder: ["H-6"], kunnskap: "slaa" },
    { kode: "5.8", tekst: "Velge testverdier som avslører feil, og finne feilen.", temaer: [8], kilder: ["Øving 4", "Tidligere eksamener"], kunnskap: "maa" },
    { kode: "5.9", tekst: "Lese, fullføre og skrive programmer med flere funksjoner.", temaer: [9], kilder: ["Tidligere eksamener", "Øving 4"], kunnskap: "maa" },
  ],
};

export function laeringsmalForTema(lecKey: string, temaId: number): Laeringsmal[] {
  return (LAERINGSMAL[lecKey] ?? []).filter(mal => mal.temaer.includes(temaId));
}
