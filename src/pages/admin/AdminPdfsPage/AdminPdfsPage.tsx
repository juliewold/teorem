import { Alert } from "../../../components/ui/Alert/Alert";
import { Button } from "../../../components/ui/Button/Button";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { PrivateFileLink } from "../../../components/media/PrivateFileLink";
import "./AdminPdfsPage.css";

import { subjects } from "../../../subjects/registry";
import { useAdminPdfs } from "../../../hooks/admin/useAdminPdfs";

const categories = [
  {
    value: "forelesninger",
    label: "Forelesninger",
  },
  {
    value: "pensum",
    label: "Pensum",
  },
  {
    value: "presentasjoner",
    label: "Presentasjoner",
  },
  {
    value: "formler",
    label: "Formelark",
  },
];

export const AdminPdfsPage = () => {
  const {
    fileInputRef,

    subjectId,
    topicId,
    subtopicId,

    title,
    setTitle,

    category,
    setCategory,

    setPdfFile,

    topics,
    subtopics,
    availableTopics,
    availableSubtopics,

    uploadedPdfs,

    isLoadingPdfs,
    isLoadingStructure,
    isUploading,

    deletingPdfId,
    updatingPdfId,

    errorMessage,
    successMessage,

    handleSubjectChange,
    handleTopicChange,
    setSubtopicId,

    handleSubmit,
    handlePdfPlacementChange,
    handleDelete,

    editingPdfId,
    editingTitle,
    setEditingTitle,
    startTitleEdit,
    cancelTitleEdit,
    handleTitleSave,
  } = useAdminPdfs();

  const getCategoryLabel = (pdfCategory: string) => {
    return (
      categories.find((categoryOption) => categoryOption.value === pdfCategory)
        ?.label ?? pdfCategory
    );
  };

  const pdfsGroupedBySubject = subjects
    .map((subject) => {
      const pdfs = uploadedPdfs.filter((pdf) => pdf.subjectId === subject.id);

      return {
        subject,
        pdfs,
      };
    })
    .filter((group) => group.pdfs.length > 0);

  return (
    <main className="page-container">
      <p className="page-label">Administrasjon</p>

      <h1>Administrer PDF-er</h1>

      <p className="page-description">
        Last opp PDF-er og knytt dem til fag og kategori. Tema og undertema er valgfritt.
      </p>

      <section className="ui-panel admin-pdf-card">
        <h2>Last opp ny PDF</h2>

        <form className="admin-pdf-form" onSubmit={handleSubmit}>
          <label htmlFor="subject">Fag</label>

          <select
            id="subject"
            value={subjectId}
            onChange={(event) => handleSubjectChange(event.target.value)}
            required
          >
            <option value="">Velg fag</option>

            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.code} – {subject.name}
              </option>
            ))}
          </select>

          <label htmlFor="topic">Tema</label>

          <select
            id="topic"
            value={topicId}
            onChange={(event) => handleTopicChange(event.target.value)}
            disabled={!subjectId || isLoadingStructure}
          >
            <option value="">Ingen tema</option>

            {availableTopics.map((topic) => (
              <option key={topic.id} value={topic.id}>
                {topic.name}
              </option>
            ))}
          </select>

          <label htmlFor="subtopic">Undertema</label>

          <select
            id="subtopic"
            value={subtopicId}
            onChange={(event) => setSubtopicId(event.target.value)}
            disabled={!topicId || isLoadingStructure}
          >
            <option value="">Ingen undertema</option>

            {availableSubtopics.map((subtopic) => (
              <option key={subtopic.id} value={subtopic.id}>
                {subtopic.name}
              </option>
            ))}
          </select>

          <label htmlFor="title">Tittel</label>

          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="For eksempel Kapittel 1"
            required
          />

          <label htmlFor="category">Kategori</label>

          <select
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required
          >
            <option value="">Velg kategori</option>

            {categories.map((categoryOption) => (
              <option key={categoryOption.value} value={categoryOption.value}>
                {categoryOption.label}
              </option>
            ))}
          </select>

          <label htmlFor="pdfFile">PDF-fil</label>

          <input
            ref={fileInputRef}
            id="pdfFile"
            type="file"
            accept="application/pdf"
            onChange={(event) => setPdfFile(event.target.files?.[0] ?? null)}
            required
          />

          {errorMessage && (
            <Alert>{errorMessage}</Alert>
          )}

          {successMessage && (
            <Alert tone="success">
              {successMessage}
            </Alert>
          )}

          <Button type="submit" disabled={isUploading}>
            {isUploading ? "Laster opp..." : "Last opp PDF"}
          </Button>
        </form>
      </section>

      <section className="ui-panel admin-pdf-card uploaded-pdfs-section">
        <div className="uploaded-pdfs-heading">
          <div>
            <h2>Opplastede PDF-er</h2>

            {!isLoadingPdfs && (
              <p>
                {uploadedPdfs.length}{" "}
                {uploadedPdfs.length === 1 ? "PDF" : "PDF-er"}
              </p>
            )}
          </div>
        </div>

        {isLoadingPdfs || isLoadingStructure ? (
          <LoadingPlaceholder label="Laster PDF-er..." />
        ) : uploadedPdfs.length === 0 ? (
          <p>Ingen PDF-er er lastet opp gjennom adminpanelet ennå.</p>
        ) : (
          <div className="uploaded-pdf-subject-groups">
            {pdfsGroupedBySubject.map(({ subject, pdfs }) => (
              <details key={subject.id} className="uploaded-pdf-subject-group">
                <summary className="uploaded-pdf-subject-heading">
                  <div>
                    <h3>
                      {subject.code} – {subject.name}
                    </h3>

                    <p>
                      {pdfs.length} {pdfs.length === 1 ? "PDF" : "PDF-er"}
                    </p>
                  </div>

                  <span className="uploaded-pdf-subject-toggle">Åpne</span>
                </summary>

                <div className="ui-rows uploaded-pdf-list">
                  {pdfs.map((pdf) => {
                    const pdfTopics = topics.filter(
                      (topic) => topic.subjectId === pdf.subjectId,
                    );

                    const pdfSubtopics = subtopics.filter(
                      (subtopic) => subtopic.topicId === pdf.topicId,
                    );

                    return (
                      <article key={pdf.id} className="uploaded-pdf-item">
                        <div className="uploaded-pdf-information">
                          <div className="uploaded-pdf-heading">
                            <div className="uploaded-pdf-title-group">
                              {editingPdfId === pdf.id ? (
                                <form
                                  className="uploaded-pdf-title-edit"
                                  onSubmit={(event) => {
                                    event.preventDefault();
                                    handleTitleSave(pdf);
                                  }}
                                >
                                  <input
                                    aria-label="Ny tittel"
                                    value={editingTitle}
                                    disabled={updatingPdfId === pdf.id}
                                    onChange={(event) => setEditingTitle(event.target.value)}
                                    autoFocus
                                  />

                                  <Button size="small" type="submit" disabled={updatingPdfId === pdf.id}>
                                    {updatingPdfId === pdf.id ? "Lagrer..." : "Lagre"}
                                  </Button>

                                  <Button variant="quiet" size="small"
                                    disabled={updatingPdfId === pdf.id}
                                    onClick={cancelTitleEdit}
                                  >
                                    Avbryt
                                  </Button>
                                </form>
                              ) : (
                                <div className="uploaded-pdf-title-edit">
                                  <h3>{pdf.title}</h3>

                                  <Button variant="quiet" size="small"
                                    disabled={updatingPdfId !== null}
                                    onClick={() => startTitleEdit(pdf)}
                                  >
                                    Rediger tittel
                                  </Button>
                                </div>
                              )}
                            </div>

                            <span className="uploaded-pdf-category">
                              {getCategoryLabel(pdf.category)}
                            </span>
                          </div>

                          <div className="uploaded-pdf-topic-status">
                            <div className="uploaded-pdf-status-item">
                              <span>Tema</span>

                              <strong>{pdf.topicName ?? "Ikke valgt"}</strong>
                            </div>

                            <div className="uploaded-pdf-status-item">
                              <span>Undertema</span>

                              <strong>
                                {pdf.subtopicName ?? "Ikke valgt"}
                              </strong>
                            </div>
                          </div>
                        </div>

                        <div className="uploaded-pdf-controls">
                          <div className="uploaded-pdf-subtopic-field">
                            <label htmlFor={`pdf-topic-${pdf.id}`}>Endre tema</label>
                            <select
                              id={`pdf-topic-${pdf.id}`}
                              value={pdf.topicId ?? ""}
                              disabled={updatingPdfId !== null || deletingPdfId === pdf.id}
                              onChange={(event) =>
                                handlePdfPlacementChange(pdf.id, event.target.value, "")
                              }
                            >
                              <option value="">Ingen tema</option>
                              {pdfTopics.map((topic) => (
                                <option key={topic.id} value={topic.id}>{topic.name}</option>
                              ))}
                            </select>

                            <label htmlFor={`pdf-subtopic-${pdf.id}`}>Endre undertema</label>
                            <select
                              id={`pdf-subtopic-${pdf.id}`}
                              value={pdf.subtopicId ?? ""}
                              disabled={!pdf.topicId || updatingPdfId !== null || deletingPdfId === pdf.id}
                              onChange={(event) =>
                                handlePdfPlacementChange(pdf.id, pdf.topicId ?? "", event.target.value)
                              }
                            >
                              <option value="">Ingen undertema</option>
                              {pdfSubtopics.map((subtopic) => (
                                <option key={subtopic.id} value={subtopic.id}>{subtopic.name}</option>
                              ))}
                            </select>

                            {updatingPdfId === pdf.id && (
                              <span className="uploaded-pdf-updating">
                                Oppdaterer...
                              </span>
                            )}
                          </div>

                          <div className="uploaded-pdf-actions">
                            <PrivateFileLink path={pdf.filePath}>Åpne</PrivateFileLink>

                            <Button variant="dangerSoft" size="small"
                              disabled={
                                deletingPdfId === pdf.id ||
                                updatingPdfId === pdf.id
                              }
                              onClick={() => handleDelete(pdf)}
                            >
                              {deletingPdfId === pdf.id
                                ? "Sletter..."
                                : "Slett"}
                            </Button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </details>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
