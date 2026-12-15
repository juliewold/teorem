// Flashcards for TDT4160 (Datamaskiner). Kildene er læringsmålene for 2026, forelesningene F1–F12 (E1 og E2 der de støtter F4–F8),
// læreboken og tidligere eksamensoppgaver med løsningsforslag (H24, K25, H25, K26). Kortene lagres i databasen med
// scripts/tdt4160-flashcard-seed.mjs, som lager database/migrations/20261215_tdt4160_flashcard_renewal.sql.
//
// Feltene:
//   topic / subtopic  navnene på tema og undertema i databasen. Manglende undertemaer opprettes av migrasjonen.
//   distractors       tre feil svar. Gir flervalg i øvingen når kortet har dem. Brukes bare når svaret er kort.
//   figureKey         nøkkel i figurregistryet (FlashcardPlot). Figuren vises på spørsmåls- og svarsiden.
//
// Skriv matematikk med $…$. Punktlister skrives med «- » og linjeskift. Hvert mellomsteg i explanation står på egen linje.
// Kortene inneholder ikke regneoppgaver eller utledninger. Dem finnes i oppgavebanken.

import { tdt4160CardsYtelse } from "./tdt4160CardsYtelse.ts";
import { tdt4160CardsInstruksjonssett } from "./tdt4160CardsInstruksjonssett.ts";
import { tdt4160CardsEnkeltsykel } from "./tdt4160CardsEnkeltsykel.ts";
import { tdt4160CardsFlersykel } from "./tdt4160CardsFlersykel.ts";
import { tdt4160CardsSamleband } from "./tdt4160CardsSamleband.ts";
import { tdt4160CardsMinne } from "./tdt4160CardsMinne.ts";
import { tdt4160CardsParallell } from "./tdt4160CardsParallell.ts";
import { tdt4160CardsFigur } from "./tdt4160CardsFigur.ts";

export type TdtCard = {
  slug: string;
  topic: string;
  subtopic: string;
  question: string;
  answer: string;
  explanation?: string;
  distractors?: string[];
  figureKey?: string;
};

export const tdt4160Cards: TdtCard[] = [
  ...tdt4160CardsYtelse,
  ...tdt4160CardsInstruksjonssett,
  ...tdt4160CardsEnkeltsykel,
  ...tdt4160CardsFlersykel,
  ...tdt4160CardsSamleband,
  ...tdt4160CardsMinne,
  ...tdt4160CardsParallell,
  ...tdt4160CardsFigur,
];
