// Beregningene i forelesning 2. Ren TypeScript uten avhengigheter, slik at formlene kan testes direkte (tests/tdt4160-forelesning-2.test.mjs).
// Alle tider er i sekunder, frekvenser i GHz og verdier som brøk der ikke annet er oppgitt.

// Klokkeperiode (sykeltid) i sekunder for en klokkefrekvens i GHz: periode = 1 / frekvens.
export function klokkeperiodeSekund(frekvensGhz: number): number {
  return 1 / (frekvensGhz * 1e9);
}

// «The Iron Law»: kjøretid = antall instruksjoner × CPI × klokkeperiode.
export function kjoretidSekund(antallInstruksjoner: number, cpi: number, frekvensGhz: number): number {
  return antallInstruksjoner * cpi * klokkeperiodeSekund(frekvensGhz);
}

// Vektet CPI: hver instruksjonstype bidrar med sin andel av instruksjonene ganger antall sykler den tar.
export function vektetCpi(typer: Array<{ andel: number; sykler: number }>): number {
  return typer.reduce((sum, type) => sum + type.andel * type.sykler, 0);
}

// Ytelsesforbedring som brøk (0,11 betyr 11 %).
// Når lavere tall er bedre (kjøretid, CPI), er forbedringen u / n − 1, der u er utgangspunktet og n er den nye verdien.
// Når høyere tall er bedre (gjennomstrømning), er forbedringen n / u − 1.
export function ytelsesforbedring(utgangspunkt: number, ny: number, lavereErBedre: boolean): number {
  return lavereErBedre ? utgangspunkt / ny - 1 : ny / utgangspunkt - 1;
}

// Amdahls lov: andelBerort er brøkdelen av den opprinnelige kjøretiden som forbedres (0 til 1).
// Forbedringsfaktoren s er hvor mange ganger raskere den delen blir.
export function amdahlSpeedup(andelBerort: number, forbedringsfaktor: number): number {
  return 1 / ((1 - andelBerort) + andelBerort / forbedringsfaktor);
}

// Ny kjøretid etter forbedringen: uberørt del + berørt del delt på forbedringsfaktoren.
export function amdahlNyTid(opprinneligTid: number, andelBerort: number, forbedringsfaktor: number): number {
  return opprinneligTid * (1 - andelBerort) + (opprinneligTid * andelBerort) / forbedringsfaktor;
}

// Antall bit i et heltall med fortegn (to's komplement) med n bit. Verdien må være innenfor området, ellers er den null.
export function tallOmfang(bits: number): { min: number; maks: number } {
  return { min: -(2 ** (bits - 1)), maks: 2 ** (bits - 1) - 1 };
}

// Gjør et heltall med fortegn om til n bit i to's komplement. Returnerer null hvis tallet ikke får plass.
export function tilTwosComplement(verdi: number, bits: number): string | null {
  const { min, maks } = tallOmfang(bits);
  if (!Number.isInteger(verdi) || verdi < min || verdi > maks) return null;
  const utenFortegn = verdi < 0 ? 2 ** bits + verdi : verdi;
  return utenFortegn.toString(2).padStart(bits, "0");
}

// Leser et bitmønster med n bit som to's komplement og returnerer verdien med fortegn.
export function fraTwosComplement(bitmonster: string): number {
  const bits = bitmonster.length;
  const utenFortegn = parseInt(bitmonster, 2);
  return bitmonster[0] === "1" ? utenFortegn - 2 ** bits : utenFortegn;
}

// Heksadesimal skrivemåte for et bitmønster: hvert heksasiffer er 4 bit.
export function bitsTilHex(bitmonster: string): string {
  const siffer = Math.ceil(bitmonster.length / 4);
  return parseInt(bitmonster, 2).toString(16).toUpperCase().padStart(siffer, "0");
}
