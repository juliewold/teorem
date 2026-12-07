import type { ReactNode } from "react";
import { countFlashcardLevels } from "../../../services/study/flashcardProgressStats";
import type { FlashcardLevel } from "../../../services/study/flashcardProgressService";

export type ExamBankCard = {
  id: string;
  lecture: string | number;
  theme: string | number;
  oppg: string | number;
  year: number;
  term: string;
  title: ReactNode;
  practice?: boolean;
  support?: boolean;
  ovNo?: string;
  source?: { finalQuestionId?: string };
};

export type ExamCardEntry = ExamBankCard & { card: ExamBankCard };
export type ExamBankLecture = {
  no: string | number;
  title: string;
  themes: { id: string | number; title: string }[];
};

export const levels = ["unrated", "red", "yellow", "green"] as const;
export type ExamLevel = typeof levels[number];
export type ExamProgress = ReadonlyMap<string, { level: FlashcardLevel }>;

const collator = new Intl.Collator("nb", { numeric: true });

export function examMonth(card: ExamBankCard) {
  if (/august/i.test(card.term)) return 8;
  if (/november/i.test(card.term)) return 11;
  return 12;
}

export function examCardId(card: ExamBankCard) {
  // Same question in two lectures, and a separate question recorded with the wrong number.
  // Verified against the original 2024 August and December papers.
  if (card.id === "e24a-ab") return "e24a-18";
  // Forelesning 9 lagret Kruskal-oppgaven under e24d-5, som også er forelesning 5 sin oppgave 5. Kortet heter nå e24d-1.
  // Den gamle nøkkelen beholdes, så tidligere fremdrift for den samme oppgaven blir stående.
  if (card.id === "e24d-5" && String(card.lecture) === "9") return "e24d-1";
  return card.id;
}

export function examQuestionNumber(card: ExamBankCard) {
  if (examCardId(card) === "e24d-1") return "1";
  if (card.id === "e19n-5") return String(card.oppg);
  const part = card.id.match(/^e\d{2}[a-z]-(\d+[a-z])$/i);
  if (part) return part[1];
  if (card.id === "e17d-c") return "2c";
  if (card.id === "e23d-8") return "8b";
  if (card.id === "e23d-9") return "9b";
  return String(card.oppg);
}

export function uniqueCards(cards: ExamCardEntry[]) {
  return [...new Map(cards.map(card => [card.id, card])).values()];
}

export function countExamLevels(cards: ExamCardEntry[], progress: ExamProgress) {
  return countFlashcardLevels(uniqueCards(cards), progress);
}

export function isOrdinaryExamCard(card: Pick<ExamBankCard, "support">): boolean {
  return !card.support;
}

export function buildExamBank(rawCards: ExamBankCard[], rawLectures: Record<string, ExamBankLecture>) {
  const entries: ExamCardEntry[] = rawCards.map(card => ({
    ...card,
    card,
    id: examCardId(card),
    oppg: examQuestionNumber(card),
  }));
  const cards = entries.filter(card => !card.practice && isOrdinaryExamCard(card));
  const all = uniqueCards(cards);
  const byId = new Map(uniqueCards(entries).map(card => [card.id, card]));
  const lectures = Object.entries(rawLectures).sort(([a], [b]) => collator.compare(a, b)).map(([id, lecture]) => {
    const lectureCards = uniqueCards(cards.filter(card => String(card.lecture) === id));
    return {
      ...lecture,
      id,
      title: lecture.title.replace(/ \((?:ordinært eksamenspensum|støttestoff)\)$/, ""),
      support: lecture.title.endsWith("(støttestoff)"),
      cards: lectureCards,
      themes: lecture.themes.map(theme => ({
        ...theme,
        cards: lectureCards.filter(card => String(card.theme) === String(theme.id)),
      })),
    };
  }).filter(lecture => !lecture.support);
  const sets = new Map<string, { id: string; year: number; month: number; cards: ExamCardEntry[] }>();
  for (const card of all) {
    const month = examMonth(card);
    const id = `${card.year}-${month}`;
    const set = sets.get(id) ?? { id, year: card.year, month, cards: [] };
    set.cards.push(card);
    sets.set(id, set);
  }
  const ordinaryIds = new Set(all.map(card => card.id));
  const excludedSets = new Set(entries
    .filter(card => !card.practice && !isOrdinaryExamCard(card) && !ordinaryIds.has(card.id))
    .map(card => `${card.year}-${examMonth(card)}`));
  const exams = [...sets.values()].sort((a, b) => b.year - a.year || b.month - a.month).map(set => {
    const numbers = new Set(set.cards.map(card => Number.parseInt(String(card.oppg), 10)).filter(Number.isFinite));
    const ordered = set.cards.sort((a, b) => collator.compare(String(a.oppg), String(b.oppg)));
    const end = ordered.at(-1);
    const finalId = set.cards.find(card => card.source?.finalQuestionId)?.source?.finalQuestionId;
    const hasGaps = Math.max(0, ...numbers) > numbers.size;
    const complete = !hasGaps && numbers.size === ordered.length && !!finalId && end?.id === finalId;
    return {
      ...set,
      type: set.month === 8 ? "Kontinuasjonseksamen" : "Ordinær eksamen",
      coverage: excludedSets.has(set.id) ? "curriculum" : complete ? "complete" : hasGaps || finalId ? "partial" : "unknown",
      cards: ordered,
    };
  });
  const originalRanks = new Map(exams.flatMap(set => set.cards).map((card, index) => [card.id, index]));
  return { all, byId, lectures, exams, originalRanks };
}
