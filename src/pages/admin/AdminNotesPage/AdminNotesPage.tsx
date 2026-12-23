import { Alert } from "../../../components/ui/Alert/Alert";
import { Button } from "../../../components/ui/Button/Button";
import { buttonClass } from "../../../components/ui/Button/buttonClass";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import "./AdminNotesPage.css";

import { NoteEditor } from "../../../components/notes/NoteEditor/NoteEditor";
import { subjects } from "../../../subjects/registry";
import { useAdminNotes } from "../../../hooks/admin/useAdminNotes";
import { COURSE_CONTENT_EDITABLE } from "../../../config/courseContentEditing";

export const AdminNotesPage = () => {
  const {
    subjectId,
    topicId,
    subtopicId,

    title,
    setTitle,

    description,
    setDescription,

    content,
    setContent,

    availableTopics,
    availableSubtopics,

    editingNote,

    uploadedNotes,

    isLoadingNotes,
    isLoadingStructure,
    isSaving,

    deletingNoteId,

    errorMessage,
    successMessage,

    handleSubjectChange,
    handleTopicChange,
    setSubtopicId,

    handleSubmit,
    handleEdit,
    cancelEdit,
    handleDelete,
  } = useAdminNotes();

  const getSubjectLabel = (noteSubjectId: string) => {
    const subject = subjects.find(
      (currentSubject) => currentSubject.id === noteSubjectId,
    );

    return subject
      ? `${subject.code} – ${subject.name}`
      : noteSubjectId.toUpperCase();
  };

  return (
    <main className="page-container">
      <p className="page-label">Administrasjon</p>

      <h1>Administrer notater</h1>

      <p className="page-description">
        {COURSE_CONTENT_EDITABLE
          ? "Opprett, rediger og slett notater på nettsiden."
          : "Se publiserte notater. Kursinnhold er skrivebeskyttet på nettsiden."}
      </p>

      {!COURSE_CONTENT_EDITABLE && (
        <p className="admin-note-readonly">
          Endringer gjøres i det lokale arbeidsmiljøet og publiseres derfra.
        </p>
      )}

      {COURSE_CONTENT_EDITABLE && (
      <section className="ui-panel admin-note-card admin-note-editor-card">
        <h2>{editingNote ? "Rediger notat" : "Opprett nytt notat"}</h2>

        <form className="admin-note-form" onSubmit={handleSubmit}>
          <div className="admin-note-field">
            <label htmlFor="note-subject">Fag</label>

            <select
              id="note-subject"
              value={subjectId}
              onChange={(event) => handleSubjectChange(event.target.value)}
              disabled={Boolean(editingNote)}
              required
            >
              <option value="">Velg fag</option>

              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.code} – {subject.name}
                </option>
              ))}
            </select>

            {editingNote && (
              <p className="admin-note-help">
                Faget kan ikke endres når et notat redigeres.
              </p>
            )}
          </div>

          <div className="admin-note-field">
            <label htmlFor="note-topic">Tema</label>

            <select
              id="note-topic"
              value={topicId}
              onChange={(event) => handleTopicChange(event.target.value)}
              disabled={!subjectId || isLoadingStructure}
              required
            >
              <option value="">
                {!subjectId
                  ? "Velg fag først"
                  : availableTopics.length === 0
                    ? "Ingen temaer i faget"
                    : "Velg tema"}
              </option>

              {availableTopics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.name}
                </option>
              ))}
            </select>
          </div>

          <div className="admin-note-field">
            <label htmlFor="note-subtopic">Undertema</label>

            <select
              id="note-subtopic"
              value={subtopicId}
              onChange={(event) => setSubtopicId(event.target.value)}
              disabled={!topicId || isLoadingStructure}
              required
            >
              <option value="">
                {!topicId
                  ? "Velg tema først"
                  : availableSubtopics.length === 0
                    ? "Ingen undertemaer"
                    : "Velg undertema"}
              </option>

              {availableSubtopics.map((subtopic) => (
                <option key={subtopic.id} value={subtopic.id}>
                  {subtopic.name}
                </option>
              ))}
            </select>
          </div>

          <div className="admin-note-document-header">
            <input
              id="note-title"
              className="admin-note-title-input"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Tittel på notatet"
              aria-label="Tittel"
              required
            />

            <input
              id="note-description"
              className="admin-note-description-input"
              type="text"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Skriv en kort beskrivelse..."
              aria-label="Beskrivelse"
              required
            />
          </div>

          <div className="admin-note-editor-section">
            <NoteEditor value={content} onChange={setContent} subjectId={subjectId ?? ""} />
          </div>

          {errorMessage && (
            <Alert>
              {errorMessage}
            </Alert>
          )}

          {successMessage && (
            <Alert tone="success">
              {successMessage}
            </Alert>
          )}

          <div className="admin-note-form-actions">
            <Button type="submit" disabled={isSaving}>
              {isSaving
                ? "Lagrer..."
                : editingNote
                  ? "Lagre endringer"
                  : "Opprett notat"}
            </Button>

            {editingNote && (
              <Button variant="quiet"
                onClick={cancelEdit}
                disabled={isSaving}
              >
                Avbryt redigering
              </Button>
            )}
          </div>
        </form>
      </section>
      )}

      <section className="ui-panel admin-note-card uploaded-notes-section">
        <h2>Opprettede notater</h2>

        {isLoadingNotes || isLoadingStructure ? (
          <LoadingPlaceholder label="Laster notater..." />
        ) : uploadedNotes.length === 0 ? (
          <p>Ingen notater er opprettet gjennom adminpanelet ennå.</p>
        ) : (
          <div className="ui-rows uploaded-note-list">
            {uploadedNotes.map((note) => (
              <article key={note.id} className="uploaded-note-item">
                <div>
                  <h3>{note.title}</h3>

                  <p>{note.description}</p>

                  <span>{getSubjectLabel(note.subjectId)}</span>

                  <p>
                    Tema: <strong>{note.topicName ?? "Ikke valgt"}</strong>
                  </p>

                  <p>
                    Undertema:{" "}
                    <strong>{note.subtopicName ?? "Ikke valgt"}</strong>
                  </p>
                </div>

                <div className="uploaded-note-actions">
                  <a className={buttonClass("quiet", "small")}
                    href={`#/fag/${note.subjectId}/notater/${note.slug}?source=database`}
                  >
                    Åpne
                  </a>

                  {COURSE_CONTENT_EDITABLE && (
                    <>
                      <Button variant="quiet" size="small"
                        onClick={() => handleEdit(note)}
                      >
                        Rediger
                      </Button>

                      <Button variant="dangerSoft" size="small"
                        disabled={deletingNoteId === note.id}
                        onClick={() => handleDelete(note)}
                      >
                        {deletingNoteId === note.id ? "Sletter..." : "Slett"}
                      </Button>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
