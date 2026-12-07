// Hjelpefunksjoner for temanavigasjonen i forelesningene. Ingen React-avhengigheter, så de kan testes direkte.
//
// Tema-ID er adressen: URL-en (…/f10/3), og læringsmål og eksamenskort bruker den.
// Lesestatus og vurdering lagres under en progresjonsnøkkel. Den er normalt lik tema-ID, men et tema kan ha
// `progressId` når ID-en er endret etter at progresjon ble lagret. Da beholdes den gamle nøkkelen, og progresjonen
// blir liggende på samme innhold.
// Nummeret som vises (`nummer`) er normalt lik tema-ID. Et tema kan ha eget `nummer` når rekkefølgen i forelesningen
// er en annen enn ID-ene, slik at adressen kan være den samme mens nummereringen følger rekkefølgen.

export type TemaRef = { id: number; progressId?: number; nummer?: number };

// Posisjonen til temaet med gitt ID i listen. -1 betyr at ID-en ikke finnes (oversiktssiden vises da).
export function temaIndex(themes: ReadonlyArray<TemaRef>, id: number): number {
  return themes.findIndex(tema => tema.id === id);
}

// Nøkkelen progresjonen for temaet lagres under: den siste delen av item_id «tdt4120/<forelesning>/<nøkkel>».
export function progressKey(tema: TemaRef): string {
  return String(tema.progressId ?? tema.id);
}

// Nummeret som vises for temaet i navigasjon og overskrifter.
export function temaNummer(tema: TemaRef): number {
  return tema.nummer ?? tema.id;
}
