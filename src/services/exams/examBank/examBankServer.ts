import { supabase } from "../../../lib/supabase";

// Fasit og løsningsforslag for eksamensbanken ligger i databasen, ikke i klientkoden.
// Riktig svar får du først når du har svart. Løsningsforslaget hentes når det vises.

export type BankCheck = { correct: boolean; correctChoices: number[] };

export type BankSolution = {
  note?: string;
  steps?: unknown[];
  /** Ferdig Python-kode, for oppgaver der studenten skal skrive et program. */
  code?: string;
  thinking?: string[];
  traps?: { t: string; why: string }[];
  answer?: string;
  vis?: unknown;
  fig?: unknown;
};

export async function checkBankAnswer(cardId: string, choices: number[]): Promise<BankCheck> {
  const { data, error } = await supabase.rpc("check_exam_bank_answer", { p_card_id: cardId, p_choices: choices });
  if (error?.message?.includes("innlevering")) throw new Error("Svaret vises først etter innlevering.");
  if (error || !data) throw new Error("Kunne ikke sjekke svaret. Prøv igjen.");
  return {
    correct: data.correct === true,
    correctChoices: Array.isArray(data.correctChoices) ? data.correctChoices : [],
  };
}

// Ingen klientcache: hver visning spør serveren, som avgjør om oppgaven er låst av en pågående simulering.
// En cache her kunne vist fasit etter at simuleringen startet, og etter utlogging og innlogging.
export async function getBankSolution(cardId: string): Promise<BankSolution> {
  return loadBankSolution(cardId);
}

async function loadBankSolution(cardId: string): Promise<BankSolution> {
  const { data, error } = await supabase.rpc("get_exam_bank_solution", { p_card_id: cardId });
  if (error?.message?.includes("innlevering")) throw new Error("Løsningsforslaget vises først etter innlevering.");
  if (error || !data) throw new Error("Løsningsforslaget kunne ikke lastes.");
  return data as BankSolution;
}
