import { Tema81, Tema82, Tema83, Tema84, Tema85, Tema86 } from "./lec8";
import { OppsummeringF8 } from "./oppsummering";

// Temaene i forelesning 8. ID-en er adressen (…/f8/1) og brukes også i progresjonen og for læringsmålene.
// Tema 8.1–8.5 hører til T5.1 (farer og strategiene for å løse dem). Tema 8.6 hører til T5.2 (unntak og avbrudd).
export const TEMA_81 = { id: 1, label: "5.1", title: "Datafarer og avhengigheter", C: Tema81 };
export const TEMA_82 = { id: 2, label: "5.1", title: "Videresending", C: Tema82 };
export const TEMA_83 = { id: 3, label: "5.1", title: "Videresendingsenheten", C: Tema83 };
export const TEMA_84 = { id: 4, label: "5.1", title: "Stans og load-use", C: Tema84 };
export const TEMA_85 = { id: 5, label: "5.1", title: "Kontrollfarer og prediksjon", C: Tema85 };
export const TEMA_86 = { id: 6, label: "5.2", title: "Strukturfarer, unntak og avbrudd", C: Tema86 };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F8 = { id: 7, label: "", title: "Oppsummering", C: OppsummeringF8 };
