import { Tema41, Tema42, Tema43, Tema44 } from "./lec4";
import { OppsummeringF4 } from "./oppsummering";

// Temaene i forelesning 4. ID-en er adressen (…/f4/1) og brukes også i progresjonen og for læringsmålene.
// Etikettene er de offisielle kodene for læringsmålene (T3.1). Alle fire temaene hører til T3.1.
export const TEMA_41 = { id: 1, label: "3.1", title: "Komponentene", C: Tema41 };
export const TEMA_42 = { id: 2, label: "3.1", title: "Datastien steg for steg", C: Tema42 };
export const TEMA_43 = { id: 3, label: "3.1", title: "Kontrollenheten og kontrollord", C: Tema43 };
export const TEMA_44 = { id: 4, label: "3.1", title: "Eksamensoppgaver og utvidelse", C: Tema44 };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F4 = { id: 5, label: "", title: "Oppsummering", C: OppsummeringF4 };
