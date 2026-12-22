import { useEffect, useRef, useState, type SyntheticEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { FIGURE_KEYS, FlashcardPlot } from "../../../components/flashcards/FlashcardPlot/FlashcardPlot";
import { FlashcardImageField } from "./FlashcardImageField";
import { FlashcardMarkdownField } from "./FlashcardMarkdownField";
import { FlashcardEditorPreview } from "./FlashcardEditorPreview";
import type { DatabaseFlashcard } from "../../../services/study/flashcardsService";
import type { FlashcardFormState } from "../../../hooks/admin/useAdminFlashcards";
import type { DatabaseSubtopic, DatabaseTopic } from "../../../services/subjects/subjectStructureService";
import { subjects } from "../../../subjects/registry";

import "./FlashcardEditModal.css";

const FORM_ID = "flashcard-editor-form";
const UNSAVED_TO_CLOSE = "Du har ulagrede endringer. Vil du lukke vinduet?";
const UNSAVED_TO_SWITCH = "Du har ulagrede endringer. Vil du bytte flashcard uten å lagre?";

type Props = {
  open: boolean;
  editingFlashcard: DatabaseFlashcard | null;
  form: FlashcardFormState;
  topics: DatabaseTopic[];
  subtopics: DatabaseSubtopic[];
  /** Cards in the same subtopic, in list order. Used for previous and next. */
  siblingCards: DatabaseFlashcard[];
  isSaving: boolean;
  errorMessage: string;
  successMessage: string;
  examTaskOptions: string[];
  onClose: () => void;
  onNavigate: (flashcard: DatabaseFlashcard) => void;
  onUpdateForm: (updates: Partial<FlashcardFormState>) => void;
  onSubmit: (event: SyntheticEvent<HTMLFormElement>) => void;
  onSaveAndNext: () => void;
};

/** Everything the author can change, so unsaved changes can be detected. Files compare by name. */
const formSnapshot = (form: FlashcardFormState) =>
  JSON.stringify({
    ...form,
    questionImageFile: form.questionImageFile?.name ?? null,
    answerImageFile: form.answerImageFile?.name ?? null,
  });

export const FlashcardEditModal = ({
  open,
  editingFlashcard,
  form,
  topics,
  subtopics,
  siblingCards,
  isSaving,
  errorMessage,
  successMessage,
  examTaskOptions,
  onClose,
  onNavigate,
  onUpdateForm,
  onSubmit,
  onSaveAndNext,
}: Props) => {
  const backdropRef = useRef<HTMLDivElement>(null);

  // The modal stays mounted between openings, so the baseline is captured per editing session
  // (the opened card, or a new card) rather than once on mount.
  const sessionKey = open ? (editingFlashcard?.id ?? "new") : null;
  const [baseline, setBaseline] = useState<{ key: string | null; snapshot: string }>({
    key: null,
    snapshot: "",
  });
  if (baseline.key !== sessionKey) {
    setBaseline({ key: sessionKey, snapshot: formSnapshot(form) });
  }
  const hasChanges = sessionKey !== null && formSnapshot(form) !== baseline.snapshot;

  const hasExtras = Boolean(
    form.examTask ||
      form.questionImagePath ||
      form.answerImagePath ||
      form.questionImageFile ||
      form.answerImageFile,
  );

  // Which collapsible sections are open. Reset for each editing session.
  const [folds, setFolds] = useState<{ key: string | null; explanation: boolean; figure: boolean; extras: boolean }>({
    key: null,
    explanation: false,
    figure: false,
    extras: false,
  });
  if (folds.key !== sessionKey) {
    setFolds({ key: sessionKey, explanation: Boolean(form.explanation.trim()), figure: Boolean(form.figureKey), extras: hasExtras });
  }

  const discardAllowed = (message: string) => !hasChanges || window.confirm(message);

  const requestClose = () => {
    if (isSaving) return;
    if (discardAllowed(UNSAVED_TO_CLOSE)) onClose();
  };

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (!isSaving && (!hasChanges || window.confirm(UNSAVED_TO_CLOSE))) onClose();
      } else if (event.key === "Enter" && (event.ctrlKey || event.metaKey) && !isSaving) {
        event.preventDefault();
        (document.getElementById(FORM_ID) as HTMLFormElement | null)?.requestSubmit();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, isSaving, hasChanges, onClose]);

  if (!open) return null;

  const isEditing = Boolean(editingFlashcard);
  const currentIndex = editingFlashcard
    ? siblingCards.findIndex((card) => card.id === editingFlashcard.id)
    : -1;
  const previousCard = currentIndex > 0 ? siblingCards[currentIndex - 1] : null;
  const nextCard = currentIndex >= 0 && currentIndex < siblingCards.length - 1 ? siblingCards[currentIndex + 1] : null;

  const goTo = (card: DatabaseFlashcard) => {
    if (isSaving) return;
    if (discardAllowed(UNSAVED_TO_SWITCH)) onNavigate(card);
  };

  const subject = subjects.find((s) => s.id === form.subjectId);
  const topicName = topics.find((t) => t.id === form.topicId)?.name ?? "";
  const subtopicName = subtopics.find((s) => s.id === form.subtopicId)?.name ?? "";
  const breadcrumb = [subject ? `${subject.code} – ${subject.name}` : "", topicName, subtopicName];

  const openExtras = () => {
    setFolds((current) => ({ ...current, extras: true }));
    requestAnimationFrame(() => {
      document.getElementById("flashcard-question-image")?.scrollIntoView({ block: "center" });
    });
  };

  return (
    <div
      ref={backdropRef}
      className="fc-backdrop"
      onMouseDown={(event) => {
        if (event.target === backdropRef.current) requestClose();
      }}
    >
      <div className="fc-modal" role="dialog" aria-modal="true" aria-labelledby="flashcard-modal-title">
        <header className="fc-modal-header">
          <div className="fc-modal-title">
            <p className="fc-eyebrow">{isEditing ? "Rediger flashcard" : "Nytt flashcard"}</p>
            <h2 id="flashcard-modal-title" className="fc-title">
              {breadcrumb.filter(Boolean).join(" · ") || "Velg fag, tema og undertema"}
            </h2>
          </div>

          {isEditing && (
            <nav className="fc-nav" aria-label="Flashcards i samme undertema">
              <button
                type="button"
                className="fc-icon-btn"
                aria-label="Forrige flashcard"
                title="Forrige flashcard"
                disabled={!previousCard || isSaving}
                onClick={() => previousCard && goTo(previousCard)}
              >
                <ChevronLeft size={18} />
              </button>
              <span className="fc-nav-count">
                {currentIndex >= 0 ? `${currentIndex + 1} av ${siblingCards.length}` : ""}
              </span>
              <button
                type="button"
                className="fc-icon-btn"
                aria-label="Neste flashcard"
                title="Neste flashcard"
                disabled={!nextCard || isSaving}
                onClick={() => nextCard && goTo(nextCard)}
              >
                <ChevronRight size={18} />
              </button>
            </nav>
          )}

          <button
            type="button"
            className="fc-icon-btn"
            aria-label="Lukk"
            title="Lukk"
            disabled={isSaving}
            onClick={requestClose}
          >
            <X size={18} />
          </button>
        </header>

        <div className="fc-modal-body">
          <form
            key={sessionKey ?? "closed"}
            id={FORM_ID}
            className="fc-editor"
            onSubmit={onSubmit}
          >
            <p className="fc-legend">Felt merket «Valgfri» kan stå tomme. Øvrige felt må fylles ut.</p>

            <section className="fc-section" aria-label="Plassering">
              <div className="fc-placement">
                <div className="fc-field">
                  <label htmlFor="flashcard-subject">Fag <span className="fc-required" aria-hidden="true">*</span></label>
                  <select
                    id="flashcard-subject"
                    className="fc-control"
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
                </div>

                <div className="fc-field">
                  <label htmlFor="flashcard-topic">Tema <span className="fc-required" aria-hidden="true">*</span></label>
                  <select
                    id="flashcard-topic"
                    className="fc-control"
                    value={form.topicId}
                    onChange={(e) => onUpdateForm({ topicId: e.target.value, subtopicId: "" })}
                    disabled={!form.subjectId || topics.length === 0}
                    required
                  >
                    <option value="">{topics.length === 0 ? "Laster…" : "Velg tema"}</option>
                    {topics.map((t) => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>

                <div className="fc-field">
                  <label htmlFor="flashcard-subtopic">Undertema <span className="fc-required" aria-hidden="true">*</span></label>
                  <select
                    id="flashcard-subtopic"
                    className="fc-control"
                    value={form.subtopicId}
                    onChange={(e) => onUpdateForm({ subtopicId: e.target.value })}
                    disabled={!form.topicId || subtopics.length === 0}
                    required
                  >
                    <option value="">{subtopics.length === 0 ? "Laster…" : "Velg undertema"}</option>
                    {subtopics.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            <section className="fc-section" aria-label="Spørsmål">
              <FlashcardMarkdownField
                id="flashcard-question"
                label="Spørsmål"
                value={form.question}
                onChange={(question) => onUpdateForm({ question })}
                required
                rows={3}
                placeholder="Skriv spørsmålet. Formler skrives med $…$ eller $$…$$."
                hint="Fet: **tekst** · Kursiv: *tekst* · Liste: start linjen med - eller 1."
                onRequestImage={openExtras}
              />
            </section>

            <section className="fc-section" aria-label="Svar">
              <FlashcardMarkdownField
                id="flashcard-answer"
                label={form.isMultipleChoice ? "Riktig svar" : "Svar"}
                value={form.answer}
                onChange={(answer) => onUpdateForm({ answer })}
                required
                rows={3}
                placeholder="Skriv svaret, eller fasiten for oppgaven."
                hint="Fet: **tekst** · Kursiv: *tekst* · Liste: start linjen med - eller 1."
                aside={
                  <label className="fc-switch">
                    <input
                      type="checkbox"
                      checked={form.isMultipleChoice}
                      onChange={(e) => onUpdateForm({ isMultipleChoice: e.target.checked })}
                    />
                    <span className="fc-switch-track" aria-hidden="true" />
                    <span>Flervalgskort</span>
                  </label>
                }
              />

              {form.isMultipleChoice && (
                <div className="fc-distractors">
                  <p className="fc-subhead">
                    Feilsvar <span className="fc-hint-inline">– vises sammen med riktig svar i øvingen</span>
                  </p>
                  {form.distractors.map((distractor, index) => (
                    <FlashcardMarkdownField
                      key={index}
                      id={`flashcard-distractor-${index}`}
                      label={`Feilsvar ${index + 1}`}
                      hideLabel
                      compact
                      rows={1}
                      required
                      value={distractor}
                      placeholder={`Feilsvar ${index + 1}`}
                      onChange={(value) =>
                        onUpdateForm({
                          distractors: form.distractors.map((d, i) => (i === index ? value : d)),
                        })
                      }
                    />
                  ))}
                </div>
              )}
            </section>

            <details
              className="fc-fold"
              open={folds.explanation}
              onToggle={(event) => {
                const isOpen = event.currentTarget.open;
                setFolds((current) => ({ ...current, explanation: isOpen }));
              }}
            >
              <summary>
                <span>Forklaring</span>
                <span className="fc-tag">Valgfri</span>
              </summary>
              <div className="fc-fold-body">
                <FlashcardMarkdownField
                  id="flashcard-explanation"
                  label="Forklaring av løsningen"
                  hideLabel
                  value={form.explanation}
                  onChange={(explanation) => onUpdateForm({ explanation })}
                  rows={4}
                  placeholder="Skriv hvert steg på egen linje. Kode skrives mellom linjer med tre backticks."
                />
              </div>
            </details>

            <details
              className="fc-fold"
              open={folds.figure}
              onToggle={(event) => {
                const isOpen = event.currentTarget.open;
                setFolds((current) => ({ ...current, figure: isOpen }));
              }}
            >
              <summary>
                <span>Figur</span>
                <span className="fc-tag">Valgfri</span>
              </summary>
              <div className="fc-fold-body">
                <div className="fc-field">
                  <label htmlFor="flashcard-figure">Innebygd figur</label>
                  <select
                    id="flashcard-figure"
                    className="fc-control"
                    value={form.figureKey ?? ""}
                    onChange={(e) => onUpdateForm({ figureKey: e.target.value || null })}
                  >
                    <option value="">Ingen figur</option>
                    {FIGURE_KEYS.map((key) => (
                      <option key={key} value={key}>{key}</option>
                    ))}
                  </select>
                </div>
                {form.figureKey && (
                  <button type="button" className="fc-secondary" onClick={() => onUpdateForm({ figureKey: null })}>
                    Fjern figur
                  </button>
                )}
                <p className="fc-hint">Forhåndsvisning av figuren slik studenten ser den:</p>
                <FlashcardPlot figureKey={form.figureKey} />
              </div>
            </details>

            <details
              className="fc-fold"
              open={folds.extras}
              onToggle={(event) => {
                const isOpen = event.currentTarget.open;
                setFolds((current) => ({ ...current, extras: isOpen }));
              }}
            >
              <summary>
                <span>Eksamen og bilder</span>
                <span className="fc-tag">Valgfri</span>
              </summary>
              <div className="fc-fold-body fc-extras">
                <div className="fc-field">
                  <label htmlFor="flashcard-exam-task">Eksamensoppgave</label>
                  <input
                    id="flashcard-exam-task"
                    className="fc-control"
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
                </div>

                <FlashcardImageField
                  id="flashcard-question-image"
                  label="Bilde til spørsmålet"
                  savedPath={form.questionImagePath}
                  pendingFile={form.questionImageFile}
                  onFileChange={(file) => onUpdateForm({ questionImageFile: file })}
                  onClear={() => onUpdateForm({ questionImagePath: null, questionImageFile: null })}
                />

                <FlashcardImageField
                  id="flashcard-answer-image"
                  label="Bilde til svaret"
                  savedPath={form.answerImagePath}
                  pendingFile={form.answerImageFile}
                  onFileChange={(file) => onUpdateForm({ answerImageFile: file })}
                  onClear={() => onUpdateForm({ answerImagePath: null, answerImageFile: null })}
                />
              </div>
            </details>
          </form>

          <aside className="fc-preview" aria-label="Forhåndsvisning">
            <FlashcardEditorPreview
              key={sessionKey ?? "closed"}
              form={form}
              breadcrumb={breadcrumb}
            />
          </aside>
        </div>

        <footer className="fc-modal-footer">
          <div className="fc-status" aria-live="polite">
            {errorMessage ? (
              <p className="fc-status-error" role="alert">{errorMessage}</p>
            ) : successMessage ? (
              <p className="fc-status-success">{successMessage}</p>
            ) : hasChanges ? (
              <p className="fc-status-changes">Ulagrede endringer</p>
            ) : (
              <p className="fc-status-muted">Ctrl/⌘ + Enter lagrer</p>
            )}
          </div>

          <div className="fc-actions">
            <button type="button" className="fc-btn fc-btn-ghost" disabled={isSaving} onClick={requestClose}>
              Avbryt
            </button>
            {isEditing && (
              <button
                type="button"
                className="fc-btn fc-btn-secondary"
                disabled={isSaving}
                onClick={onSaveAndNext}
              >
                {isSaving ? "Lagrer…" : "Lagre og neste"}
              </button>
            )}
            <button type="submit" form={FORM_ID} className="fc-btn fc-btn-primary" disabled={isSaving}>
              {isSaving ? "Lagrer…" : isEditing ? "Lagre" : "Opprett"}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
