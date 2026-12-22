import { Tema101, Tema102, Tema103, Tema104, Tema105, Tema106, Tema107 } from "./lec10";
import { OppsummeringF10 } from "./oppsummering";

// Temaene i forelesning 10. ID-en er adressen (…/f10/1) og brukes også i progresjonen og for læringsmålene.
// Tema 10.1 hører til T6.2 (minneteknologier). Temaene 10.2–10.7 hører til T6.1 (hurtigbuffer og aksesstid).
export const TEMA_101 = { id: 1, label: "6.2", title: "Minneteknologier", C: Tema101 };
export const TEMA_102 = { id: 2, label: "6.1", title: "Adresser og linjer", C: Tema102 };
export const TEMA_103 = { id: 3, label: "6.1", title: "Direktetilordnet hurtigbuffer", C: Tema103 };
export const TEMA_104 = { id: 4, label: "6.1", title: "Assosiativitet, LRU og bommer", C: Tema104 };
export const TEMA_105 = { id: 5, label: "6.1", title: "Skriving og samlebåndet", C: Tema105 };
export const TEMA_106 = { id: 6, label: "6.1", title: "Aksesstid, CPI og flere nivåer", C: Tema106 };
export const TEMA_107 = { id: 7, label: "6.1", title: "Lokalitet og blokkering", C: Tema107 };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F10 = { id: 8, label: "", title: "Oppsummering", C: OppsummeringF10 };
