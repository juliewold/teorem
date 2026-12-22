import { Tema13, Tema14, Tema21, Tema22 } from "./lec2";
import { OppsummeringF2 } from "./oppsummering";

// Temaene i forelesning 2. ID-en er adressen (…/f2/1) og brukes også i progresjonen og for læringsmålene.
// Etikettene er de offisielle kodene for læringsmålene (T1.3, T1.4, T2.1, T2.2).
export const TEMA_13 = { id: 1, label: "1.3", title: "Ytelse", C: Tema13 };
export const TEMA_14 = { id: 2, label: "1.4", title: "Parallelle datamaskiner og Amdahls lov", C: Tema14 };
export const TEMA_21 = { id: 3, label: "2.1", title: "Instruksjonssett og RISC-V", C: Tema21 };
export const TEMA_22 = { id: 4, label: "2.2", title: "Heltall og logiske operasjoner", C: Tema22 };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F2 = { id: 5, label: "", title: "Oppsummering", C: OppsummeringF2 };
