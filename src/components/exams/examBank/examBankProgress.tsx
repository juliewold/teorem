import { Check } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { supabase } from "../../../lib/supabase";
import type { FlashcardLevel } from "../../../services/study/flashcardProgressService";
import { flashcardStatusFilterLabels } from "../../../services/study/flashcardProgressStats";
import "../../../components/flashcards/FlashcardPractice/FlashcardPractice.css";
import { examCardId, type ExamBankCard, type ExamProgress } from "./examBankData";

type ProgressState = {
  progress: ExamProgress;
  ready: boolean;
  error: string;
  saving: string | null;
  rate: (id: string, level: FlashcardLevel) => Promise<void>;
};

const empty = new Map();
const ProgressContext = createContext<ProgressState>({
  progress: empty, ready: false, error: "", saving: null, rate: async () => {},
});

export const useExamBankProgress = () => useContext(ProgressContext);

export function ExamBankProgressProvider({ children }: { children: ReactNode }) {
  const { user } = useContext(AuthContext);
  return <UserProgress key={user?.id} userId={user?.id}>{children}</UserProgress>;
}

function UserProgress({ userId, children }: { userId?: string; children: ReactNode }) {
  const [progress, setProgress] = useState<ExamProgress>(empty);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState<string | null>(null);
  const pending = useRef(false);

  useEffect(() => {
    if (!userId) return;
    let active = true;
    async function load() {
      try {
        const { data, error } = await supabase.from("exam_bank_progress")
          .select("card_id, level").eq("user_id", userId);
        if (!active) return;
        if (error) throw error;
        setProgress(new Map(data.map(row => [row.card_id, { level: row.level }])));
        setReady(true);
      } catch {
        if (active) setError("Kunne ikke hente mestring. Last inn siden på nytt for å prøve igjen.");
      }
    }
    void load();
    return () => { active = false; };
  }, [userId]);

  async function rate(id: string, level: FlashcardLevel) {
    if (!userId || !ready || pending.current) return;
    if (progress.get(id)?.level === level) return;
    const previousLevel = progress.get(id);
    pending.current = true;
    setSaving(id);
    setError("");
    setProgress(previous => new Map(previous).set(id, { level }));
    try {
      const { error } = await supabase.from("exam_bank_progress").upsert({
        user_id: userId,
        card_id: id,
        level,
        updated_at: new Date().toISOString(),
      }, { onConflict: "user_id,card_id" });
      if (error) throw error;
    } catch {
      setProgress(previous => {
        const restored = new Map(previous);
        if (previousLevel) restored.set(id, previousLevel);
        else restored.delete(id);
        return restored;
      });
      setError("Kunne ikke lagre mestring. Prøv igjen.");
    } finally {
      pending.current = false;
      setSaving(null);
    }
  }

  return <ProgressContext.Provider value={{ progress, ready, error, saving, rate }}>{children}</ProgressContext.Provider>;
}

const ratingLevels = ["red", "yellow", "green"] as const;

export function ExamBankRating({ card, toolbar = false }: { card: ExamBankCard; toolbar?: boolean }) {
  const { progress, ready, error, saving, rate } = useExamBankProgress();
  if (card.practice) return null;
  const id = examCardId(card);
  const current = progress.get(id)?.level;
  return (
    <div className="exam-bank-rating">
      {!toolbar && <p><strong>Hvor godt kan du denne oppgaven?</strong></p>}
      <div className="flashcard-rating" role="group" aria-label="Hvor godt kan du denne oppgaven?">
        {ratingLevels.map(level => (
          <button key={level} type="button"
            className={`flashcard-rating-button flashcard-rating-${level}${current === level ? " flashcard-rating-current" : ""}`}
            aria-pressed={current === level} disabled={!ready || saving !== null} onClick={() => void rate(id, level)}>
            {!toolbar && current === level && <Check size={15} aria-hidden="true" />}
            <span>{flashcardStatusFilterLabels[level]}</span>
          </button>
        ))}
      </div>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
