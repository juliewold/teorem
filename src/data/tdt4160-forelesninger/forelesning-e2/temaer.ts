import { TemaMinne, TemaRegistre, TemaTilstand, TemaVipper } from "./e2";
import { OppsummeringE2 } from "./oppsummering";

// Temaene i ekstraforelesning 2. ID-en er adressen (…/e2/1) og brukes også i progresjonen og for læringsmålene.
// Etiketten er den offisielle koden for læringsmålet (T4.2).
export const TEMA_E2_1 = { id: 1, label: "4.2", title: "SR-lås, D-lås og klokke", C: TemaMinne };
export const TEMA_E2_2 = { id: 2, label: "4.2", title: "D-vippe og kritisk sti", C: TemaVipper };
export const TEMA_E2_3 = { id: 3, label: "4.2", title: "Registre og registerfiler", C: TemaRegistre };
export const TEMA_E2_4 = { id: 4, label: "4.2", title: "Tilstandsmaskiner", C: TemaTilstand };

// Oppsummering som siste tema. ID-en følger de andre temaene, og etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_E2 = { id: 5, label: "", title: "Oppsummering", C: OppsummeringE2 };
