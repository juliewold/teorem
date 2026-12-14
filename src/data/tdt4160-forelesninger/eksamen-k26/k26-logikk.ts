// Beregninger for løsningene i K26-eksamen i TDT4160. Funksjonene regner ut de tallene løsningene viser,
// slik at teksten og figurene ikke kan avvike fra hverandre. Testene ligger i tests/tdt4160-eksamen-k26.test.mjs.

// Binær streng med fast lengde, for eksempel 8 bit for 0xFF.
export function tilBinaer(verdi: number, bit: number): string {
  return verdi.toString(2).padStart(bit, "0");
}

// Gjør om et 32-bit ord, gitt som heltall, til 32 tegn med 0 og 1.
export function ordTilBits(ord: number): string {
  return (ord >>> 0).toString(2).padStart(32, "0");
}

// Leser bitfeltet fra bit `fra` (høyeste) til bit `til` (laveste), begge med i feltet, slik referansekortet skriver det.
export function felt(bits: string, fra: number, til: number): string {
  const start = 31 - fra;
  return bits.slice(start, start + (fra - til + 1));
}

// Tolker en binær streng som usignert tall.
export function usignert(bits: string): number {
  return parseInt(bits, 2);
}

// Tolker en binær streng som signert tall i to's komplement.
export function signert(bits: string): number {
  const verdi = usignert(bits);
  return bits[0] === "1" ? verdi - 2 ** bits.length : verdi;
}

// Felt i et I-format-ord (addi, ori, lw, ...): imm[31:20], rs1[19:15], funct3[14:12], rd[11:7], opcode[6:0].
export function dekodIFormat(ord: number) {
  const bits = ordTilBits(ord);
  return {
    bits,
    opcode: felt(bits, 6, 0),
    rd: felt(bits, 11, 7),
    funct3: felt(bits, 14, 12),
    rs1: felt(bits, 19, 15),
    imm: felt(bits, 31, 20),
    immDesimal: signert(felt(bits, 31, 20)),
    rs1Nummer: usignert(felt(bits, 19, 15)),
    rdNummer: usignert(felt(bits, 11, 7)),
  };
}

// Bygger et R-format-ord av feltene, i rekkefølgen funct7, rs2, rs1, funct3, rd, opcode.
export function bygRFormat(f: { funct7: string; rs2: string; rs1: string; funct3: string; rd: string; opcode: string }): string {
  const bits = f.funct7 + f.rs2 + f.rs1 + f.funct3 + f.rd + f.opcode;
  if (bits.length !== 32) throw new Error(`R-format må være 32 bit, fikk ${bits.length}`);
  return bits;
}

// Dekoder et IEEE 754 single precision-ord: fortegn, eksponent (8 bit), fraksjon (23 bit).
export function dekodFlyttall(ord: number) {
  const bits = ordTilBits(ord);
  const s = bits[0];
  const eksponentBits = bits.slice(1, 9);
  const fraksjonBits = bits.slice(9);
  const eksponent = usignert(eksponentBits);
  const fraksjon = [...fraksjonBits].reduce((sum, b, i) => sum + (b === "1" ? 2 ** -(i + 1) : 0), 0);
  const verdi = (s === "1" ? -1 : 1) * (1 + fraksjon) * 2 ** (eksponent - 127);
  return { s, eksponentBits, fraksjonBits, eksponent, fraksjon, verdi };
}

// Koder et positivt desimaltall som IEEE 754 single precision, for normaliserte tall med endelig binær representasjon.
export function kodFlyttall(verdi: number): { bits: string; hex: string } {
  if (verdi <= 0) throw new Error("Denne koderen tar bare positive tall");
  const eksponent = Math.floor(Math.log2(verdi));
  const mantisse = verdi / 2 ** eksponent - 1;
  let fraksjonBits = "";
  let rest = mantisse;
  for (let i = 0; i < 23; i++) {
    rest *= 2;
    if (rest >= 1) {
      fraksjonBits += "1";
      rest -= 1;
    } else {
      fraksjonBits += "0";
    }
  }
  const bits = "0" + tilBinaer(eksponent + 127, 8) + fraksjonBits;
  const hex = "0x" + parseInt(bits, 2).toString(16).toUpperCase().padStart(8, "0");
  return { bits, hex };
}

// Den lenkede listen i oppgave 5. Hver node har offset til neste node på adresse +0 og dataverdi på adresse +4.
// Løkken legger dataverdien til x8, flytter x5 med offset, og fortsetter så lenge offset ≠ 0.
export function lenketListeSum(minne: Record<number, number>, start: number) {
  let x5 = start;
  let x8 = 0;
  const besokte: { adresse: number; offset: number; data: number }[] = [];
  for (let iterasjon = 0; iterasjon < 100; iterasjon++) {
    const offset = minne[x5];
    const data = minne[x5 + 4];
    besokte.push({ adresse: x5, offset, data });
    x8 += data;
    x5 += offset;
    if (offset === 0) break;
  }
  return { x8, besokte };
}

// Minneinnholdet i oppgave 5. Hver verdi er lagt inn på riktig byteadresse.
export const K26_MINNE: Record<number, number> = {
  0x10000000: 12, 0x10000004: 16,
  0x10000008: 15, 0x1000000c: 16,
  0x10000010: 14, 0x10000014: 24,
  0x10000018: 5, 0x1000001c: 12,
  0x10000020: 4, 0x10000024: 256,
  0x10000028: 0, 0x1000002c: 8,
};

// Samlebåndsberegningen i oppgave 5.3 og 5.5.
// fyll: sykler før første iterasjon (IF, ID, EX og WB for den første lw-instruksjonen).
// iterasjonSykler: sykler for én iterasjon av løkka uten hoppstraff, inkludert stall.
// hoppstraff: sykler som går tapt per hopp som tas. taken: antall hopp som tas.
// siste: sykler for den siste instruksjonen etter løkka.
// Total tid = iterasjoner · sykler per iterasjon + hopp som tas · hoppstraff + tømming etter siste iterasjon.
// Tømming er 5 sykler: bne går ferdig gjennom ID, EX, MEM og WB (4 sykler), og andi får WB i den siste (1 sykel).
export function samlebaandSykler(opts: { iterasjoner: number; iterasjonSykler: number; hoppstraff: number; taken: number; tomgang: number }): number {
  return opts.iterasjoner * opts.iterasjonSykler + opts.taken * opts.hoppstraff + opts.tomgang;
}

export const SAMLEBAAND_BASIS = { iterasjoner: 4, iterasjonSykler: 6, hoppstraff: 2, taken: 3, tomgang: 5 } as const;

// Ytelsesforbedring: gammel tid delt på ny tid, minus 1, i prosent.
export function ytelsesforbedring(gammel: number, ny: number): number {
  return (gammel / ny - 1) * 100;
}

// Gjennomsnittlig minneaksesstid i to nivåer med hurtigbuffer og et hovedminne.
// Latensene regnes kumulativt: en L2-treff koster L1-oppslag og L2-latens, og en minnetreff koster alle tre.
export function amat(opts: { l1Latens: number; l1Treff: number; l2Latens: number; l2Treff: number; minneLatens: number }): number {
  const l1Miss = 1 - opts.l1Treff;
  const l2Miss = 1 - opts.l2Treff;
  return opts.l1Latens + l1Miss * (opts.l2Latens + l2Miss * opts.minneLatens);
}

// Kapasitet i hurtigbuffer, gitt antall offset-bit, indeks-bit og antall veier (sett-assosiativitet).
export function hurtigbufferKapasitet(opts: { offsetBit: number; indeksBit: number; veier: number }) {
  const blokkBytes = 2 ** opts.offsetBit;
  const sett = 2 ** opts.indeksBit;
  const bytes = sett * opts.veier * blokkBytes;
  return { blokkBytes, sett, bytes, kiB: bytes / 1024 };
}
