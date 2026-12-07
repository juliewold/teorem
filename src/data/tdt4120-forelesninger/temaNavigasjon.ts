// Hjelpefunksjoner for temanavigasjonen i forelesningene. Ingen React-avhengigheter, så de kan testes direkte.
//
// Tema-ID er adressen: URL-en (…/f10/3), nummeringen og læringsmål og eksamenskort bruker den.
// Lesestatus og vurdering lagres under en progresjonsnøkkel. Den er normalt lik tema-ID, men et tema kan ha
// `progressId` når ID-en er endret etter at progresjon ble lagret. Da beholdes den gamle nøkkelen, og progresjonen
// blir liggende på samme innhold.

export type TemaRef = { id: number; progressId?: number };

// Posisjonen til temaet med gitt ID i listen. -1 betyr at ID-en ikke finnes (oversiktssiden vises da).
export function temaIndex(themes: ReadonlyArray<TemaRef>, id: number): number {
  return themes.findIndex(tema => tema.id === id);
}

// Nøkkelen progresjonen for temaet lagres under: den siste delen av item_id «tdt4120/<forelesning>/<nøkkel>».
export function progressKey(tema: TemaRef): string {
  return String(tema.progressId ?? tema.id);
}

// Visningsnummeret til et tema: plassen blant de nummererte temaene i rekkefølgen. Øving og eksamensrepetisjon har
// ingen nummer. Adressen og progresjonen bruker fortsatt tema-ID-en, så nummeret kan avvike fra ID-en.
export function temaNummer(themes: ReadonlyArray<TemaRef & { numbered?: boolean }>, tema: TemaRef): number {
  return themes.filter(item => item.numbered !== false).indexOf(tema) + 1;
}
