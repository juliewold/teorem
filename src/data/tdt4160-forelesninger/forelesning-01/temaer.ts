import { Tema11, Tema12 } from "./lec1";
import { OppsummeringF1 } from "./oppsummering";

// Temaene i forelesning 1. ID-en er adressen (…/f1/1) og brukes også i progresjonen.
export const TEMA_1 = { id: 1, label: "1.1", title: "Datamaskintyper og de sju store ideene", C: Tema11 };
export const TEMA_2 = { id: 2, label: "1.2", title: "Under overflaten", C: Tema12 };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F1 = { id: 3, label: "", title: "Oppsummering", C: OppsummeringF1 };
