import { TemaDatafarer, TemaFarer, TemaKontrollfarer, TemaUnntak } from "./lec8";
import { OppsummeringF8 } from "./oppsummering";

// Temaene i forelesning 8, etter foreleserens inndeling: farer på samlebåndet (T5.1), datafarer og kontrollfarer (T5.1),
// og unntak og avbrudd (T5.2). ID-en er adressen (…/f8/1) og brukes også i progresjonen og for læringsmålene.
export const TEMA_81 = { id: 1, label: "5.1", title: "Farer på samlebåndet", C: TemaFarer };
export const TEMA_82 = { id: 2, label: "5.1", title: "Datafarer", C: TemaDatafarer };
export const TEMA_83 = { id: 3, label: "5.1", title: "Kontrollfarer", C: TemaKontrollfarer };
export const TEMA_84 = { id: 4, label: "5.2", title: "Unntak og avbrudd", C: TemaUnntak };

// Oppsummering som siste tema. Etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F8 = { id: 5, label: "", title: "Oppsummering", C: OppsummeringF8 };
