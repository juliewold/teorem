import { Tema121, Tema122, Tema123, Tema124, Tema125, Tema126 } from "./lec12";
import { OppsummeringF12 } from "./oppsummering";

// Temaene i forelesning 12. ID-en er adressen (…/f12/1) og brukes også i progresjonen og for læringsmålene.
// Alle temaene hører til T7. Tema 12.6 (Roofline) dekker både T7.1 og T7.3, og merkes derfor med begge.
export const TEMA_121 = { id: 1, label: "7.1", title: "Parallellitet og Flynns taksonomi", C: Tema121 };
export const TEMA_122 = { id: 2, label: "7.1", title: "Amdahls lov og skalering", C: Tema122 };
export const TEMA_123 = { id: 3, label: "7.2", title: "Multiprosessorer og synkronisering", C: Tema123 };
export const TEMA_124 = { id: 4, label: "7.2", title: "Cachekoherens og konsistens", C: Tema124 };
export const TEMA_125 = { id: 5, label: "7.3", title: "CPU, GPU og akseleratorer", C: Tema125 };
export const TEMA_126 = { id: 6, label: "7.1", title: "Roofline og operasjonsintensitet", C: Tema126 };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F12 = { id: 7, label: "", title: "Oppsummering", C: OppsummeringF12 };
