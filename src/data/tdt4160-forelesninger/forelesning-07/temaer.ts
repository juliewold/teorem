import { Tema71, Tema72, Tema73, Tema74, Tema75, Tema76 } from "./lec7";
import { OppsummeringF7 } from "./oppsummering";

// Temaene i forelesning 7. ID-en er adressen (…/f7/1) og brukes også i progresjonen og for læringsmålene.
// Alle temaene hører til T5.1 (samlebåndsprosessor med 5 steg). Farer og strategier er en del av T5.1, men bare oversikten står her.
export const TEMA_71 = { id: 1, label: "5.1", title: "Samlebånd og ytelse", C: Tema71 };
export const TEMA_72 = { id: 2, label: "5.1", title: "De fem stegene og samlebåndsregistrene", C: Tema72 };
export const TEMA_73 = { id: 3, label: "5.1", title: "Tidsdiagrammet: oppstart og tømming", C: Tema73 };
export const TEMA_74 = { id: 4, label: "5.1", title: "Kontrollsignaler gjennom samlebåndet", C: Tema74 };
export const TEMA_75 = { id: 5, label: "5.1", title: "Klokkeperiode, CPI og speedup", C: Tema75 };
export const TEMA_76 = { id: 6, label: "5.1", title: "Avhengigheter og farer", C: Tema76 };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F7 = { id: 7, label: "", title: "Oppsummering", C: OppsummeringF7 };
