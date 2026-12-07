import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { MathText } from "../../../components/common/MathText/MathText";
import { FlashcardExplanation } from "../../../components/flashcards/FlashcardExplanation/FlashcardExplanation";
import { FlashcardImageField } from "./FlashcardImageField";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import type { FlashcardFormState } from "../../../hooks/admin/useAdminFlashcards";
import type { DatabaseSubtopic, DatabaseTopic } from "../../../services/subjects/subjectStructureService";
import { subjects } from "../../../data/subjects";

import "./FlashcardEditModal.css";

type Props = {
  open: boolean;
  editingFlashcard: DatabaseFlashcard | null;
  form: FlashcardFormState;
  topics: DatabaseTopic[];
  subtopics: DatabaseSubtopic[];
  isSaving: boolean;
  errorMessage: string;
  successMessage: string;
  examTaskOptions: string[];
  onClose: () => void;
  onUpdateForm: (updates: Partial<FlashcardFormState>) => void;
  onSubmit: (event: React.SyntheticEvent<HTMLFormElement>) => void;
  onSaveAndNext: () => void;
};

// File objects serialise to {} in JSON, so compare selected files by name instead.
const formSnapshot = (form: FlashcardFormState) =>
  JSON.stringify({
    ...form,
    questionImageFile: form.questionImageFile?.name ?? null,
    answerImageFile: form.answerImageFile?.name ?? null,
  });

const renderPreviewText = (text: string) => {
  if (text.includes("```")) {
    return <FlashcardExplanation text={text} />;
  }
  return <MathText>{text}</MathText>;
};

export const FlashcardEditModal = ({
  open,
  editingFlashcard,
  form,
  topics,
  subtopics,
  isSaving,
  errorMessage,
  successMessage,
  examTaskOptions,
  onClose,
  onUpdateForm,
  onSubmit,
  onSaveAndNext,
}: Props) => {
  const backdropRef = useRef<HTMLDivElement>(null);

  // The modal stays mounted between openings, so the baseline is captured per
  // editing session (opened card, or a new card) instead of once on mount.
  const sessionKey = open ? (editingFlashcard?.id ?? "new") : null;
  const [baseline, setBaseline] = useState<{ key: string | null; snapshot: string }>({
    key: null,
    snapshot: "",
  });
  if (baseline.key !== sessionKey) {
    setBaseline({ key: sessionKey, snapshot: formSnapshot(form) });
  }
  const hasChanges = sessionKey !== null && formSnapshot(form) !== baseline.snapshot;

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSaving) {
        if (hasChanges) {
          if (window.confirm("Du har ulagrede endringer. Vil du lukke vinduet?")) {
            onClose();
          }
        } else {
          onClose();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, isSaving, hasChanges, onClose]);

  if (!open) return null;

  const subject = subjects.find((s) => s.id === form.subjectId);
  const isEditing = Boolean(editingFlashcard);

  return (
    <div
      ref={backdropRef}
      className="flashcard-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === backdropRef.current && !isSaving) {
          if (hasChanges) {
            if (window.confirm("Du har ulagrede endringer. Vil du lukke vinduet?")) {
              onClose();
            }
          } else {
            onClose();
          }
        }
      }}
    >
      <div className="flashcard-modal" role="dialog" aria-modal="true" aria-labelledby="flashcard-modal-title">
        <div className="flashcard-modal-header">
          <div>
            <p className="flashcard-modal-label">
              {isEditing ? "Rediger flashcard" : "Nytt flashcard"}
            </p>
            <h2 id="flashcard-modal-title">
              {isEditing ? "Rediger flashcard" : "Opprett flashcard"}
            </h2>
          </div>
          <button
            type="button"
            className="flashcard-modal-close"
            aria-label="Lukk"
            disabled={isSaving}
            onClick={() => {
              if (hasChanges) {
                if (window.confirm("Du har ulagrede endringer. Vil du lukke vinduet?")) {
                  onClose();
                }
              } else {
                onClose();
              }
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div className="flashcard-modal-body">
          <form className="flashcard-modal-form" onSubmit={onSubmit}>
            <label htmlFor="flashcard-subject">Fag</label>
            <select
              id="flashcard-subject"
              value={form.subjectId}
              onChange={(e) => onUpdateForm({ subjectId: e.target.value, topicId: "", subtopicId: "" })}
              disabled={isEditing}
              required
            >
              <option value="">Velg fag</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.code} – {s.name}</option>
              ))}
            </select>

            <label htmlFor="flashcard-topic">Tema</label>
            <select
              id="flashcard-topic"
              value={form.topicId}
              onChange={(e) => onUpdateForm({ topicId: e.target.value, subtopicId: "" })}
              disabled={!form.subjectId || topics.length === 0}
              required
            >
              <option value="">{topics.length === 0 ? "Laster..." : "Velg tema"}</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>

            <label htmlFor="flashcard-subtopic">Undertema</label>
            <select
              id="flashcard-subtopic"
              value={form.subtopicId}
              onChange={(e) => onUpdateForm({ subtopicId: e.target.value })}
              disabled={!form.topicId || subtopics.length === 0}
              required
            >
              <option value="">{subtopics.length === 0 ? "Laster..." : "Velg undertema"}</option>
              {subtopics.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>

            <label htmlFor="flashcard-question">Spørsmål</label>
            <textarea
              id="flashcard-question"
              value={form.question}
              onChange={(e) => onUpdateForm({ question: e.target.value })}
              rows={4}
              required
            />

            <label htmlFor="flashcard-answer">Svar</label>
            <textarea
              id="flashcard-answer"
              value={form.answer}
              onChange={(e) => onUpdateForm({ answer: e.target.value })}
              rows={4}
              required
            />

            <label className="flashcard-modal-checkbox">
              <input
                type="checkbox"
                checked={form.isMultipleChoice}
                onChange={(e) => onUpdateForm({ isMultipleChoice: e.target.checked })}
              />
              Flervalgskort (fire svaralternativer i øvingen)
            </label>

            {form.isMultipleChoice &&
              form.distractors.map((distractor, index) => (
                <div key={index} className="flashcard-modal-distractor">
                  <label htmlFor={`flashcard-distractor-${index}`}>Feilsvar {index + 1}</label>
                  <input
                    id={`flashcard-distractor-${index}`}
                    type="text"
                    value={distractor}
                    onChange={(e) =>
                      onUpdateForm({
                        distractors: form.distractors.map((d, i) => (i === index ? e.target.value : d)),
                      })
                    }
                    maxLength={300}
                    required
                  />
                </div>
              ))}

            <label htmlFor="flashcard-explanation">Forklaring av løsningen (valgfri)</label>
            <textarea
              id="flashcard-explanation"
              value={form.explanation}
              onChange={(e) => onUpdateForm({ explanation: e.target.value })}
              rows={5}
              placeholder="Skriv hvert steg på egen linje. Kode skrives mellom linjer med tre backticks."
            />

            <label htmlFor="flashcard-exam-task">Eksamensoppgave (valgfri)</label>
            <input
              id="flashcard-exam-task"
              type="text"
              list="flashcard-exam-task-options"
              value={form.examTask}
              onChange={(e) => onUpdateForm({ examTask: e.target.value })}
              placeholder="Eksamen aug 2026 · 5a"
              maxLength={80}
            />
            <datalist id="flashcard-exam-task-options">
              {examTaskOptions.map((option) => (
                <option key={option} value={option} />
              ))}
            </datalist>

            <FlashcardImageField
              id="flashcard-question-image"
              label="Bilde til spørsmålet (valgfritt)"
              savedPath={form.questionImagePath}
              pendingFile={form.questionImageFile}
              onFileChange={(file) => onUpdateForm({ questionImageFile: file })}
              onClear={() => onUpdateForm({ questionImagePath: null, questionImageFile: null })}
            />

            <FlashcardImageField
              id="flashcard-answer-image"
              label="Bilde til svaret (valgfritt)"
              savedPath={form.answerImagePath}
              pendingFile={form.answerImageFile}
              onFileChange={(file) => onUpdateForm({ answerImageFile: file })}
              onClear={() => onUpdateForm({ answerImagePath: null, answerImageFile: null })}
            />

            {errorMessage && (
              <p className="flashcard-modal-message flashcard-modal-error">{errorMessage}</p>
            )}
            {successMessage && (
              <p className="flashcard-modal-message flashcard-modal-success">{successMessage}</p>
            )}

            <div className="flashcard-modal-actions">
              <button type="button" className="flashcard-modal-cancel" disabled={isSaving} onClick={() => {
                if (hasChanges) {
                  if (window.confirm("Du har ulagrede endringer. Vil du lukke vinduet?")) onClose();
                } else {
                  onClose();
                }
              }}>
                Avbryt
              </button>
              <button type="submit" className="flashcard-modal-submit" disabled={isSaving}>
                {isSaving ? "Lagrer..." : isEditing ? "Lagre endringer" : "Opprett flashcard"}
              </button>
              {isEditing && (
                <button type="button" className="flashcard-modal-submit" disabled={isSaving} onClick={onSaveAndNext}>
                  {isSaving ? "Lagrer..." : "Lagre og neste"}
                </button>
              )}
            </div>
          </form>

          <div className="flashcard-modal-preview">
            <p className="flashcard-modal-preview-label">Forhåndsvisning</p>
            <div className="flashcard-modal-preview-card">
              <p className="flashcard-modal-preview-tag">{subject ? `${subject.code} – ${subject.name}` : "Fag"}</p>
              <h3>Spørsmål</h3>
              <div className="flashcard-modal-preview-content">
                {form.question.trim() ? renderPreviewText(form.question) : <em>Spørsmålet vises her.</em>}
              </div>
              <h3>Svar</h3>
              <div className="flashcard-modal-preview-content">
                {form.answer.trim() ? renderPreviewText(form.answer) : <em>Svaret vises her.</em>}
              </div>
              {form.explanation.trim() && (
                <>
                  <h3>Forklaring</h3>
                  <div className="flashcard-modal-preview-content">
                    {renderPreviewText(form.explanation)}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
