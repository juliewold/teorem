import { supabase } from "../../../lib/supabase";

// Fasit og løsningsforslag for eksamensbanken ligger i databasen, ikke i klientkoden.
// Riktig svar får du først når du har svart. Løsningsforslaget hentes når det vises.

export type BankCheck = { correct: boolean; correctChoices: number[] };

export type BankSolution = {
  steps?: unknown[];
  thinking?: string[];
  traps?: { t: string; why: string }[];
  answer?: string;
  vis?: unknown;
  fig?: unknown;
};

const solutions = new Map<string, Promise<BankSolution>>();

export async function checkBankAnswer(cardId: string, choices: number[]): Promise<BankCheck> {
  const { data, error } = await supabase.rpc("check_exam_bank_answer", { p_card_id: cardId, p_choices: choices });
  if (error?.message?.includes("innlevering")) throw new Error("Svaret vises først etter innlevering.");
  if (error || !data) throw new Error("Kunne ikke sjekke svaret. Prøv igjen.");
  return {
    correct: data.correct === true,
    correctChoices: Array.isArray(data.correctChoices) ? data.correctChoices : [],
  };
}

export function getBankSolution(cardId: string): Promise<BankSolution> {
  const cached = solutions.get(cardId);
  if (cached) return cached;
  const pending = loadBankSolution(cardId);
  pending.catch(() => solutions.delete(cardId));
  solutions.set(cardId, pending);
  return pending;
}

async function loadBankSolution(cardId: string): Promise<BankSolution> {
  const { data, error } = await supabase.rpc("get_exam_bank_solution", { p_card_id: cardId });
  if (error || !data) throw new Error("Løsningsforslaget kunne ikke lastes.");
  return data as BankSolution;
}
