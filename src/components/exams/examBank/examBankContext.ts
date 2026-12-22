import { createContext, useContext } from "react";
import type { FlashcardLevel } from "../../../services/study/flashcardProgressService";
import type { ExamProgress } from "../../../services/exams/examBank/examBankModel";

// The exam bank progress of the signed-in user. The provider is in examBankProgress.tsx. The context and hook are
// here, so that file exports only components (react-refresh rule).
export type ExamBankProgressState = {
  progress: ExamProgress;
  ready: boolean;
  error: string;
  saving: string | null;
  rate: (id: string, level: FlashcardLevel) => Promise<void>;
};

export const emptyExamProgress: ExamProgress = new Map();

export const ExamBankProgressContext = createContext<ExamBankProgressState>({
  progress: emptyExamProgress, ready: false, error: "", saving: null, rate: async () => {},
});

export const useExamBankProgress = () => useContext(ExamBankProgressContext);
