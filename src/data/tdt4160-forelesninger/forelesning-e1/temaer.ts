import { TemaBinaer, TemaBusser, TemaBoolsk, TemaPorter } from "./e1";
import { OppsummeringE1 } from "./oppsummering";

// Temaene i ekstraforelesning 1. ID-en er adressen (…/e1/1) og brukes også i progresjonen og for læringsmålene.
// Etikettene er de offisielle kodene for læringsmålene (T2.2 og T3.2).
export const TEMA_E1_1 = { id: 1, label: "2.2", title: "Binær addisjon og overflyt", C: TemaBinaer };
export const TEMA_E1_2 = { id: 2, label: "3.2", title: "Logiske porter og sannhetstabeller", C: TemaPorter };
export const TEMA_E1_3 = { id: 3, label: "3.2", title: "Boolsk algebra og sum av produkter", C: TemaBoolsk };
export const TEMA_E1_4 = { id: 4, label: "3.2", title: "Multiplekser, dekoder og busser", C: TemaBusser };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_E1 = { id: 5, label: "", title: "Oppsummering", C: OppsummeringE1 };
