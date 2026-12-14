import { TemaDatafarer, TemaFarer, TemaKontrollfarer, TemaUnntak } from "./lec8";
import { OppsummeringF8 } from "./oppsummering";

// Temaene i forelesning 8, etter foreleserens inndeling: farer på samlebåndet og datafarer (T5.1),
// kontrollfarer (T5.1), og unntak og avbrudd (T5.2). ID-en er adressen (…/f8/1).
// Progresjonen fra den gamle inndelingen lagres under de gamle nøklene, slik at lest status og vurdering består:
// «Datafarer og avhengigheter» (1) er nå tema 1, «Videresending» (2) er nå tema 2 «Datafarer»,
// «Kontrollfarer og prediksjon» (5) er nå tema 3, «Strukturfarer, unntak og avbrudd» (6) er nå tema 4,
// og oppsummeringen (7) er nå tema 5.
export const TEMA_81 = { id: 1, progressId: 1, label: "5.1", title: "Farer på samlebåndet", C: TemaFarer };
export const TEMA_82 = { id: 2, progressId: 2, label: "5.1", title: "Datafarer", C: TemaDatafarer };
export const TEMA_83 = { id: 3, progressId: 5, label: "5.1", title: "Kontrollfarer", C: TemaKontrollfarer };
export const TEMA_84 = { id: 4, progressId: 6, label: "5.2", title: "Unntak og avbrudd", C: TemaUnntak };

// Oppsummering som siste tema. Etiketten er tom fordi oppsummeringen ikke har læringsmålkode.
export const TEMA_OPP_F8 = { id: 5, progressId: 7, label: "", title: "Oppsummering", C: OppsummeringF8 };
