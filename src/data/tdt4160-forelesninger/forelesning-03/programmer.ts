// Små assemblyprogrammer som brukes i den stegvise kjøringen i forelesning 3. Hver linje er én 32-bit instruksjon,
// og linje n ligger på byteadresse 4·n. Hopp og grener bruker byteoffset, som i lysarkene.

export type Program = { id: string; tittel: string; forklaring: string; linjer: string[] };

export const PROGRAM_SUM: Program = {
  id: "sum",
  tittel: "Summer, lagre og hopp",
  forklaring: "Vi legger sammen to tall, lagrer summen i minnet, leser den tilbake og hopper over én instruksjon når verdiene er like.",
  linjer: [
    "addi x1, x0, 5",
    "addi x2, x0, 7",
    "add x3, x1, x2",
    "sw x3, 0(x0)",
    "lw x4, 0(x0)",
    "beq x3, x4, +8",
    "addi x5, x0, 99",
    "addi x6, x0, 1",
  ],
};

export const PROGRAM_KALL: Program = {
  id: "kall",
  tittel: "Funksjonskall og retur",
  forklaring: "Hovedprogrammet kaller funksjonen på adresse 16 med jal. Funksjonen legger til 1 og returnerer med jalr til returadressen i x1.",
  linjer: [
    "addi x10, x0, 3",
    "jal x1, +12",
    "addi x7, x0, 9",
    "beq x0, x0, +12",
    "addi x11, x10, 1",
    "jalr x0, 0(x1)",
  ],
};

export const PROGRAMMER: Program[] = [PROGRAM_SUM, PROGRAM_KALL];
