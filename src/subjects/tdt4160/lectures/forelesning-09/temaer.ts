import { Tema91, Tema92, Tema93, Tema94, Tema95, Tema96 } from "./lec9";
import { OppsummeringF9 } from "./oppsummering";

// Temaene i forelesning 9. ID-en er adressen (…/f9/1) og brukes også i progresjonen og for læringsmålene.
// Tema 9.1–9.5 hører til T5.2 og T5.3 (prosessorer med høyere ytelse). Tema 9.6 hører til T6.1 (minnehierarki).
export const TEMA_91 = { id: 1, label: "5.3", title: "Parallellitet i tid og i rom", C: Tema91 };
export const TEMA_92 = { id: 2, label: "5.3", title: "Avhengigheter og register renaming", C: Tema92 };
export const TEMA_93 = { id: 3, label: "5.2", title: "Ut-av-rekkefølge med ROB og issue buffer", C: Tema93 };
export const TEMA_94 = { id: 4, label: "5.2", title: "Spekulasjon og presise unntak", C: Tema94 };
export const TEMA_95 = { id: 5, label: "5.3", title: "Ytelse: CPI, IPC og speedup", C: Tema95 };
export const TEMA_96 = { id: 6, label: "6.1", title: "Lokalitet og minnehierarki", C: Tema96 };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F9 = { id: 7, label: "", title: "Oppsummering", C: OppsummeringF9 };
