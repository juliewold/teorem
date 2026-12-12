import { Tema61, Tema62, Tema63, Tema64, Tema65, Tema66 } from "./lec6";
import { OppsummeringF6 } from "./oppsummering";

// Temaene i forelesning 6. ID-en er adressen (…/f6/1) og brukes også i progresjonen og for læringsmålene.
// Temaene 6.1 til 6.3 hører til T3.3 (flyttall). 6.4 og 6.5 hører til T4.1 (flersykelprosessor), og 6.6 til T4.2 (kritisk sti).
export const TEMA_61 = { id: 1, label: "3.3", title: "Hvorfor flyttall, og hvordan et tall lagres", C: Tema61 };
export const TEMA_62 = { id: 2, label: "3.3", title: "IEEE 754, bias og spesialverdier", C: Tema62 };
export const TEMA_63 = { id: 3, label: "3.3", title: "Regning med flyttall", C: Tema63 };
export const TEMA_64 = { id: 4, label: "4.1", title: "Flersykelprosessoren", C: Tema64 };
export const TEMA_65 = { id: 5, label: "4.1", title: "Kontrollordet og tilstandsmaskinen", C: Tema65 };
export const TEMA_66 = { id: 6, label: "4.2", title: "Ytelse, CPI og kritisk sti", C: Tema66 };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F6 = { id: 7, label: "", title: "Oppsummering", C: OppsummeringF6 };
