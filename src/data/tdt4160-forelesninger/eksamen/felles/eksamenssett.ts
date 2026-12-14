import type { EksamensSett } from "./kort";

// Oversikten over eksamenssettene: dato, tid, oppgavetitler, poeng og forelesningene som underviser stoffet.
// Titlene og poengene er hentet fra oppgavesettene. Lenkene til forelesningene er vår vurdering av hvor stoffet undervises.

export type LenkeTilForelesning = { key: string; tekst: string };
export type OppgaveInfo = { nr: number; tittel: string; poeng: number; lenker: LenkeTilForelesning[] };
export type SettInfo = {
  sett: EksamensSett;
  key: string;
  eyebrow: string;
  tittel: string;
  dato: string;
  tid: string;
  hjelpemidler: string;
  oppgaver: OppgaveInfo[];
};

// Tittel på hver forelesning, slik den står i forelesningsoversikten.
const FORELESNING: Record<number, string> = {
  2: "Ytelse og instruksjoner 1",
  3: "Instruksjoner 2",
  4: "Enkeltsykelprosessor",
  5: "Aritmetisk-logisk enhet",
  6: "Flyttall og flersykelprosessor",
  7: "Samlebåndsprosessorer",
  8: "Datafarer, kontrollfarer, og avbrudd",
  9: "Høytytelsesprosessorer og minnehierarki",
  10: "Minneteknologi og bedre hurtigbuffer",
  11: "Virtuelt minne",
  12: "Multiprosessorer og akseleratorer",
};

export function forelesning(nr: number): LenkeTilForelesning {
  return { key: `f${nr}`, tekst: `Forelesning ${nr}, ${FORELESNING[nr]}` };
}

export const EKSAMENSBANK_KEY = "eksamen";
export const EKSAMEN_SETT_LISTE = ["K24", "H24", "K25", "H25", "K26"] as const satisfies readonly EksamensSett[];
const HJELPEMIDLER = "D: Ingen trykte eller håndskrevne hjelpemidler tillatt.";

export const SETT_INFO: Record<EksamensSett, SettInfo> = {
  K24: {
    sett: "K24", key: "eksamen-k24", eyebrow: "TDT4160 · Kontinuasjonseksamen 2024", tittel: "Eksamen K24",
    dato: "7. august 2024", tid: "09:00–13:00", hjelpemidler: HJELPEMIDLER,
    oppgaver: [
      { nr: 1, tittel: "RISC-V-instruksjoner", poeng: 15, lenker: [forelesning(2), forelesning(3)] },
      { nr: 2, tittel: "Digitalteknikk", poeng: 20, lenker: [forelesning(2), forelesning(10)] },
      { nr: 3, tittel: "Mikroarkitektur", poeng: 30, lenker: [forelesning(4), forelesning(6), forelesning(7), forelesning(8)] },
      { nr: 4, tittel: "Minnesystemer", poeng: 15, lenker: [forelesning(9), forelesning(10)] },
      { nr: 5, tittel: "Akseleratorer", poeng: 20, lenker: [forelesning(12)] },
    ],
  },
  H24: {
    sett: "H24", key: "eksamen-h24", eyebrow: "TDT4160 · Ordinær eksamen 2024", tittel: "Eksamen H24",
    dato: "11. desember 2024", tid: "09:00–13:00", hjelpemidler: HJELPEMIDLER,
    oppgaver: [
      { nr: 1, tittel: "Instruksjonssett", poeng: 17, lenker: [forelesning(2), forelesning(3)] },
      { nr: 2, tittel: "Enkeltsykelprosessor", poeng: 27, lenker: [forelesning(4)] },
      { nr: 3, tittel: "Flersykelprosessor", poeng: 13, lenker: [forelesning(6)] },
      { nr: 4, tittel: "Samlebåndsprosessor", poeng: 20, lenker: [forelesning(7), forelesning(8)] },
      { nr: 5, tittel: "Minnesystem", poeng: 23, lenker: [forelesning(9), forelesning(10), forelesning(11)] },
    ],
  },
  K25: {
    sett: "K25", key: "eksamen-k25", eyebrow: "TDT4160 · Kontinuasjonseksamen 2025", tittel: "Eksamen K25",
    dato: "6. august 2025", tid: "09:00–13:00", hjelpemidler: HJELPEMIDLER,
    oppgaver: [
      { nr: 1, tittel: "Instruksjonssett", poeng: 17, lenker: [forelesning(2), forelesning(3)] },
      { nr: 2, tittel: "Enkeltsykelprosessor", poeng: 24, lenker: [forelesning(4)] },
      { nr: 3, tittel: "Samlebåndsprosessor", poeng: 20, lenker: [forelesning(7), forelesning(8)] },
      { nr: 4, tittel: "Minnesystemet", poeng: 19, lenker: [forelesning(9), forelesning(10), forelesning(11)] },
      { nr: 5, tittel: "Parallelle datamaskiner", poeng: 20, lenker: [forelesning(12)] },
    ],
  },
  H25: {
    sett: "H25", key: "eksamen-h25", eyebrow: "TDT4160 · Ordinær eksamen 2025", tittel: "Eksamen H25",
    dato: "11. desember 2025", tid: "15:00–19:00", hjelpemidler: HJELPEMIDLER,
    oppgaver: [
      { nr: 1, tittel: "Instruksjonssett", poeng: 16, lenker: [forelesning(2), forelesning(3)] },
      { nr: 2, tittel: "Enkeltsykelprosessor", poeng: 16, lenker: [forelesning(4)] },
      { nr: 3, tittel: "Aritmetisk-logisk enhet", poeng: 7, lenker: [forelesning(5)] },
      { nr: 4, tittel: "Multiplikator", poeng: 8, lenker: [forelesning(5)] },
      { nr: 5, tittel: "Flyttall", poeng: 8, lenker: [forelesning(6)] },
      { nr: 6, tittel: "Samlebåndsprosessor", poeng: 16, lenker: [forelesning(7), forelesning(8)] },
      { nr: 7, tittel: "Hurtigbuffer og virtuelt minne", poeng: 19, lenker: [forelesning(9), forelesning(10), forelesning(11)] },
      { nr: 8, tittel: "Prosessorer med høyere ytelse og parallelle datamaskiner", poeng: 10, lenker: [forelesning(12)] },
    ],
  },
  K26: {
    sett: "K26", key: "eksamen-k26", eyebrow: "TDT4160 · Kontinuasjonseksamen 2026", tittel: "Eksamen K26",
    dato: "6. august 2026", tid: "09:00–13:00",
    hjelpemidler: "D: Ingen trykte eller håndskrevne hjelpemidler tillatt. Bestemt, enkel kalkulator tillatt.",
    oppgaver: [
      { nr: 1, tittel: "Maskinkode i RISC-V", poeng: 21, lenker: [forelesning(3)] },
      { nr: 2, tittel: "Enkeltsykelprosessor", poeng: 12, lenker: [forelesning(4)] },
      { nr: 3, tittel: "Flyttall", poeng: 16, lenker: [forelesning(6)] },
      { nr: 4, tittel: "Flersykelprosessor", poeng: 17, lenker: [forelesning(6)] },
      { nr: 5, tittel: "Assembly og samlebånd", poeng: 22, lenker: [forelesning(7), forelesning(8)] },
      { nr: 6, tittel: "Hurtigbuffer og minne", poeng: 12, lenker: [forelesning(9), forelesning(10)] },
    ],
  },
};
// Finner eksamenssettet som hører til en rute, for eksempel «eksamen-h25».
export function eksamenSettFraKey(key: string): EksamensSett | undefined {
  return EKSAMEN_SETT_LISTE.find(sett => SETT_INFO[sett].key === key);
}
