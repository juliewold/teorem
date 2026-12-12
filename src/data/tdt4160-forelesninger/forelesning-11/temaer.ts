import { Tema111, Tema112, Tema113, Tema114, Tema115 } from "./lec11";
import { OppsummeringF11 } from "./oppsummering";

// Temaene i forelesning 11. ID-en er adressen (…/f11/1) og brukes også i progresjonen og for læringsmålene.
// Alle temaene hører til T6.3, unntatt 11.5 som også dekker T6.1 om ytelse.
export const TEMA_111 = { id: 1, label: "6.3", title: "Virtuelle adresser og sider", C: Tema111 };
export const TEMA_112 = { id: 2, label: "6.3", title: "Sidetabellen og oversettelsen", C: Tema112 };
export const TEMA_113 = { id: 3, label: "6.3", title: "TLB: treff, bom og utkastelse", C: Tema113 };
export const TEMA_114 = { id: 4, label: "6.3", title: "Sidefeil og beskyttelse", C: Tema114 };
export const TEMA_115 = { id: 5, label: "6.3", title: "Ytelse, oppslag og virtuelle maskiner", C: Tema115 };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F11 = { id: 6, label: "", title: "Oppsummering", C: OppsummeringF11 };
