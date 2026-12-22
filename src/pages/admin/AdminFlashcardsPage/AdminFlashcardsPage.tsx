import { Button } from "../../../components/ui/Button/Button";
import { useMemo } from "react";
import { ChevronDown, ChevronRight, Plus, Pencil, Trash2, Search } from "lucide-react";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { MathText } from "../../../components/common/MathText/MathText";
import { FlashcardExplanation } from "../../../components/flashcards/FlashcardExplanation/FlashcardExplanation";
import { useAdminFlashcards } from "../../../hooks/admin/useAdminFlashcards";
import { FlashcardEditModal } from "./FlashcardEditModal";
import "./AdminFlashcardsPage.css";

const renderCardPreview = (text: string) => {
  if (text.includes("```")) {
    return <FlashcardExplanation text={text} />;
  }
  return <MathText>{text}</MathText>;
};

export const AdminFlashcardsPage = () => {
  const {
    tree,
    isLoading,
    totalCount,
    searchQuery,
    setSearchQuery,
    expandedSubjects,
    expandedTopics,
    openAll,
    closeAll,
    toggleSubject,
    toggleTopic,
    modalOpen,
    editingFlashcard,
    form,
    updateForm,
    isSaving,
    deletingFlashcardId,
    errorMessage,
    successMessage,
    openModalForCreate,
    openModalForEdit,
    closeModal,
    handleSubmit,
    handleSaveAndNext,
    handleDelete,
    examTaskOptions,
    getTopicsForSubject,
    getSubtopicsForTopic,
    getFlashcardsInSubtopic,
  } = useAdminFlashcards();

  const topics = useMemo(() => getTopicsForSubject(form.subjectId), [getTopicsForSubject, form.subjectId]);
  const subtopics = useMemo(() => getSubtopicsForTopic(form.topicId, form.subjectId), [getSubtopicsForTopic, form.topicId, form.subjectId]);
  const siblingCards = useMemo(
    () => (editingFlashcard ? getFlashcardsInSubtopic(editingFlashcard.subtopicId) : []),
    [getFlashcardsInSubtopic, editingFlashcard],
  );

  return (
    <main className="page-container">
      <p className="page-label">Administrasjon</p>
      <h1>Administrer flashcards</h1>
      <p className="page-description">
        {isLoading ? "Laster..." : `${totalCount} flashcards totalt`}
      </p>

      <div className="admin-flashcards-toolbar">
        <div className="admin-flashcards-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="text"
            placeholder="Søk i spørsmål og svar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="admin-flashcards-toolbar-actions">
          <button type="button" className="admin-flashcards-text-btn" onClick={openAll}>Åpne alle</button>
          <button type="button" className="admin-flashcards-text-btn" onClick={closeAll}>Lukk alle</button>
          <Button onClick={() => openModalForCreate("")}>
            <Plus size={16} /> Opprett flashcard
          </Button>
        </div>
      </div>

      {errorMessage && <p className="admin-flashcards-toast admin-flashcards-toast-error">{errorMessage}</p>}
      {successMessage && <p className="admin-flashcards-toast admin-flashcards-toast-success">{successMessage}</p>}

      {isLoading ? (
        <LoadingPlaceholder label="Laster flashcards..." />
      ) : tree.length === 0 ? (
        <p className="admin-flashcards-empty">Ingen flashcards funnet.</p>
      ) : (
        <div className="admin-flashcards-tree">
          {tree.map((subjectNode) => {
            const subjectExpanded = expandedSubjects.has(subjectNode.subject.id);
            const subjectCardCount = subjectNode.topics.reduce(
              (sum, t) => sum + t.subtopics.reduce((s, st) => s + st.flashcards.length, 0) + t.directCards.length,
              0
            ) + subjectNode.wholeSubjectCards.length;

            return (
              <div key={subjectNode.subject.id} className="admin-flashcards-subject">
                <div className="admin-flashcards-subject-row">
                  <button
                    type="button"
                    className="admin-flashcards-subject-header"
                    onClick={() => toggleSubject(subjectNode.subject.id)}
                    aria-expanded={subjectExpanded}
                  >
                    <span className="admin-flashcards-chevron">
                      {subjectExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                    </span>
                    <span className="admin-flashcards-subject-name">
                      {subjectNode.subject.code} – {subjectNode.subject.name}
                    </span>
                    <span className="admin-flashcards-count">{subjectCardCount}</span>
                  </button>
                  <button
                    type="button"
                    className="admin-flashcards-inline-btn"
                    onClick={() => openModalForCreate(subjectNode.subject.id)}
                    title="Opprett flashcard i dette faget"
                    aria-label={`Opprett flashcard i ${subjectNode.subject.code}`}
                  >
                    <Plus size={14} />
                  </button>
                </div>

                {subjectExpanded && (
                  <div className="admin-flashcards-subject-content">
                    {subjectNode.wholeSubjectCards.length > 0 && (
                      <div className="admin-flashcards-whole-subject">
                        <p className="admin-flashcards-group-label">Hele faget</p>
                        <div className="admin-flashcards-card-list">
                          {subjectNode.wholeSubjectCards.map((card) => (
                            <FlashcardAdminItem
                              key={card.id}
                              card={card}
                              deletingId={deletingFlashcardId}
                              onEdit={openModalForEdit}
                              onDelete={handleDelete}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {subjectNode.topics.map((topicNode) => {
                      const topicExpanded = expandedTopics.has(topicNode.topic.id);
                      const topicCardCount = topicNode.subtopics.reduce(
                        (sum, st) => sum + st.flashcards.length, 0
                      ) + topicNode.directCards.length;

                      return (
                        <div key={topicNode.topic.id} className="admin-flashcards-topic">
                          <div className="admin-flashcards-topic-row">
                            <button
                              type="button"
                              className="admin-flashcards-topic-header"
                              onClick={() => toggleTopic(topicNode.topic.id)}
                              aria-expanded={topicExpanded}
                            >
                              <span className="admin-flashcards-chevron">
                                {topicExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                              </span>
                              <span className="admin-flashcards-topic-name">{topicNode.topic.name}</span>
                              <span className="admin-flashcards-count">{topicCardCount}</span>
                            </button>
                            <button
                              type="button"
                              className="admin-flashcards-inline-btn"
                              onClick={() => openModalForCreate(subjectNode.subject.id, topicNode.topic.id)}
                              title="Opprett flashcard i dette temaet"
                              aria-label={`Opprett flashcard i ${topicNode.topic.name}`}
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          {topicExpanded && (
                            <div className="admin-flashcards-topic-content">
                              {topicNode.subtopics.map((subtopicNode) => (
                                <div key={subtopicNode.subtopic.id} className="admin-flashcards-subtopic">
                                  <div className="admin-flashcards-subtopic-header">
                                    <span className="admin-flashcards-subtopic-name">{subtopicNode.subtopic.name}</span>
                                    <span className="admin-flashcards-count">{subtopicNode.flashcards.length}</span>
                                    <button
                                      type="button"
                                      className="admin-flashcards-inline-btn"
                                      onClick={() =>
                                        openModalForCreate(subjectNode.subject.id, topicNode.topic.id, subtopicNode.subtopic.id)
                                      }
                                      title="Opprett flashcard i dette undertemaet"
                                    >
                                      <Plus size={12} />
                                    </button>
                                  </div>
                                  {subtopicNode.flashcards.length > 0 && (
                                    <div className="admin-flashcards-card-list">
                                      {subtopicNode.flashcards.map((card) => (
                                        <FlashcardAdminItem
                                          key={card.id}
                                          card={card}
                                          deletingId={deletingFlashcardId}
                                          onEdit={openModalForEdit}
                                          onDelete={handleDelete}
                                        />
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}

                              {topicNode.directCards.length > 0 && (
                                <div className="admin-flashcards-card-list">
                                  {topicNode.directCards.map((card) => (
                                    <FlashcardAdminItem
                                      key={card.id}
                                      card={card}
                                      deletingId={deletingFlashcardId}
                                      onEdit={openModalForEdit}
                                      onDelete={handleDelete}
                                    />
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <FlashcardEditModal
        open={modalOpen}
        editingFlashcard={editingFlashcard}
        form={form}
        topics={topics}
        subtopics={subtopics}
        siblingCards={siblingCards}
        isSaving={isSaving}
        errorMessage={errorMessage}
        successMessage={successMessage}
        examTaskOptions={examTaskOptions}
        onClose={closeModal}
        onNavigate={openModalForEdit}
        onUpdateForm={updateForm}
        onSubmit={handleSubmit}
        onSaveAndNext={handleSaveAndNext}
      />
    </main>
  );
};

function FlashcardAdminItem({
  card,
  deletingId,
  onEdit,
  onDelete,
}: {
  card: import("../../../services/study/flashcardsService").DatabaseFlashcard;
  deletingId: string | null;
  onEdit: (card: import("../../../services/study/flashcardsService").DatabaseFlashcard) => void;
  onDelete: (card: import("../../../services/study/flashcardsService").DatabaseFlashcard) => void;
}) {
  return (
    <div className="admin-flashcards-card-item">
      <div className="admin-flashcards-card-content">
        <div className="admin-flashcards-card-question">
          {renderCardPreview(card.question)}
        </div>
        <div className="admin-flashcards-card-answer">
          {renderCardPreview(card.answer)}
        </div>
        <div className="admin-flashcards-card-meta">
          {card.examTask && <span className="admin-flashcards-meta-tag">{card.examTask}</span>}
          {card.multipleChoice && <span className="admin-flashcards-meta-tag">Flervalg</span>}
        </div>
      </div>
      <div className="admin-flashcards-card-actions">
        <button
          type="button"
          className="admin-flashcards-action-btn admin-flashcards-edit-btn"
          onClick={() => onEdit(card)}
          title="Rediger"
        >
          <Pencil size={14} />
        </button>
        <button
          type="button"
          className="admin-flashcards-action-btn admin-flashcards-delete-btn"
          onClick={() => onDelete(card)}
          disabled={deletingId === card.id}
          title="Slett"
        >
          {deletingId === card.id ? "..." : <Trash2 size={14} />}
        </button>
      </div>
    </div>
  );
}
