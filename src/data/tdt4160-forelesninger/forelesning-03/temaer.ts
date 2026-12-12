import { Tema31, Tema32, Tema33, Tema34 } from "./lec3";
import { OppsummeringF3 } from "./oppsummering";

// Temaene i forelesning 3. ID-en er adressen (…/f3/1) og brukes også i progresjonen og for læringsmålene.
// Etikettene er de offisielle kodene for læringsmålene (T2.1, T2.3, T2.4). Tema 2.1 er delt i to sider.
export const TEMA_31 = { id: 1, label: "2.1", title: "Koding og formater", C: Tema31 };
export const TEMA_32 = { id: 2, label: "2.1", title: "Beslutninger og kontrollflyt", C: Tema32 };
export const TEMA_33 = { id: 3, label: "2.3", title: "Funksjonskall og stakk", C: Tema33 };
export const TEMA_34 = { id: 4, label: "2.4", title: "Tekst, store konstanter og oppstart", C: Tema34 };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F3 = { id: 5, label: "", title: "Oppsummering", C: OppsummeringF3 };
