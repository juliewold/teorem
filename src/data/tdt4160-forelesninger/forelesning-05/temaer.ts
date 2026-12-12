import { Tema51, Tema52, Tema53, Tema54, Tema55, Tema56 } from "./lec5";
import { OppsummeringF5 } from "./oppsummering";

// Temaene i forelesning 5. ID-en er adressen (…/f5/1) og brukes også i progresjonen og for læringsmålene.
// Alle temaene hører til T3.3 (aritmetisk-logisk enhet).
export const TEMA_51 = { id: 1, label: "3.3", title: "ALU-en og enkle operasjoner", C: Tema51 };
export const TEMA_52 = { id: 2, label: "3.3", title: "Addisjon og bærtall", C: Tema52 };
export const TEMA_53 = { id: 3, label: "3.3", title: "Subtraksjon, overflyt og nulldeteksjon", C: Tema53 };
export const TEMA_54 = { id: 4, label: "3.3", title: "ALU-kontroll og 32-bit ALU", C: Tema54 };
export const TEMA_55 = { id: 5, label: "3.3", title: "Multiplikasjon, divisjon og SIMD", C: Tema55 };
export const TEMA_56 = { id: 6, label: "3.3", title: "Fixed point og flyttall", C: Tema56 };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F5 = { id: 7, label: "", title: "Oppsummering", C: OppsummeringF5 };
