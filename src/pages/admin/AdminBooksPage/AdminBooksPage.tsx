import "./AdminBooksPage.css";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { Link } from "react-router-dom";
import { subjects } from "../../../subjects/registry";
import { useAdminBooks } from "../../../hooks/admin/useAdminBooks";

export const AdminBooksPage = () => {
  const { resetBookForm, resetChapterForm, resetTaskForm, handleSubjectChange, handleBookChange, handleChapterChange, handleBookSubmit, handleEditBook, handleDeleteBook, handleChapterSubmit, handleEditChapter, handleDeleteChapter, handleTaskSubmit, handleEditTask, handleDeleteTask, subjectId, books, selectedBookId, chapters, selectedChapterId, tasks, isLoadingBooks, isLoadingChapters, isLoadingTasks, isSaving, editingBookId, bookTitle, setBookTitle, bookShortTitle, setBookShortTitle, bookSortOrder, setBookSortOrder, editingChapterId, chapterTitle, setChapterTitle, chapterStartPage, setChapterStartPage, chapterEndPage, setChapterEndPage, chapterSortOrder, setChapterSortOrder, editingTaskId, taskTitle, setTaskTitle, taskSortOrder, setTaskSortOrder, errorMessage, successMessage } = useAdminBooks();

  return (
    <main className="page-container admin-books-page">
      <div>
        <Link to="/admin" className="back-link">
          ← Tilbake til admin
        </Link>

        <p className="page-label">Administrasjon</p>
        <h1>Administrer bøker</h1>

        <p className="page-description">
          Administrer bøker, kapitler, sider og oppgaver.
        </p>
      </div>

      {errorMessage && (
        <p className="admin-books-message admin-books-error">{errorMessage}</p>
      )}

      {successMessage && (
        <p className="admin-books-message admin-books-success">
          {successMessage}
        </p>
      )}

      <section className="admin-books-section">
        <h2>Fag</h2>

        <div className="admin-books-form">
          <div>
            <label htmlFor="book-subject">Fag</label>

            <select
              id="book-subject"
              className="admin-books-select"
              value={subjectId}
              onChange={(event) => handleSubjectChange(event.target.value)}
            >
              <option value="">Velg fag</option>

              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.code} – {subject.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {subjectId && (
        <>
          <section className="admin-books-section">
            <h2>{editingBookId ? "Rediger bok" : "Legg til bok"}</h2>

            <form className="admin-books-form" onSubmit={handleBookSubmit}>
              <div>
                <label htmlFor="book-title">Tittel</label>
                <input
                  id="book-title"
                  type="text"
                  value={bookTitle}
                  onChange={(event) => setBookTitle(event.target.value)}
                  placeholder="For eksempel Logiske metoder"
                  required
                />
              </div>

              <div className="admin-books-row">
                <div>
                  <label htmlFor="book-short-title">Kortnavn</label>
                  <input
                    id="book-short-title"
                    type="text"
                    value={bookShortTitle}
                    onChange={(event) => setBookShortTitle(event.target.value)}
                    placeholder="For eksempel RA"
                  />
                </div>

                <div>
                  <label htmlFor="book-order">Rekkefølge</label>
                  <input
                    id="book-order"
                    type="number"
                    min="0"
                    value={bookSortOrder}
                    onChange={(event) => setBookSortOrder(event.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="admin-books-actions">
                <button
                  type="submit"
                  className="admin-books-primary-button"
                  disabled={isSaving}
                >
                  {editingBookId ? "Lagre bok" : "Legg til bok"}
                </button>

                {editingBookId && (
                  <button
                    type="button"
                    className="admin-books-secondary-button"
                    onClick={resetBookForm}
                  >
                    Avbryt
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="admin-books-section">
            <h2>Bøker</h2>

            {isLoadingBooks ? (
              <LoadingPlaceholder label="Laster bøker..." />
            ) : books.length === 0 ? (
              <p className="admin-books-empty">Ingen bøker er lagt til ennå.</p>
            ) : (
              <>
                <div className="admin-books-form">
                  <div>
                    <label htmlFor="book-select">Valgt bok</label>
                    <select
                      id="book-select"
                      className="admin-books-select"
                      value={selectedBookId}
                      onChange={(event) => handleBookChange(event.target.value)}
                    >
                      <option value="">Velg bok</option>

                      {books.map((book) => (
                        <option key={book.id} value={book.id}>
                          {book.title}
                          {book.shortTitle ? ` (${book.shortTitle})` : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="admin-books-list">
                  {books.map((book) => (
                    <div className="admin-books-item" key={book.id}>
                      <div className="admin-books-item-content">
                        <strong>{book.title}</strong>
                        {book.shortTitle && <span>{book.shortTitle}</span>}
                      </div>

                      <div className="admin-books-item-actions">
                        <button
                          type="button"
                          className="admin-books-secondary-button"
                          onClick={() => handleEditBook(book)}
                        >
                          Rediger
                        </button>

                        <button
                          type="button"
                          className="admin-books-delete-button"
                          onClick={() => handleDeleteBook(book)}
                        >
                          Slett
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        </>
      )}

      {selectedBookId && (
        <>
          <section className="admin-books-section">
            <h2>
              {editingChapterId ? "Rediger kapittel" : "Legg til kapittel"}
            </h2>

            <form className="admin-books-form" onSubmit={handleChapterSubmit}>
              <div>
                <label htmlFor="chapter-title">Kapitteltittel</label>
                <input
                  id="chapter-title"
                  type="text"
                  value={chapterTitle}
                  onChange={(event) => setChapterTitle(event.target.value)}
                  placeholder="For eksempel RA kap. 1"
                  required
                />
              </div>

              <div className="admin-books-row">
                <div>
                  <label htmlFor="chapter-start-page">Fra side</label>
                  <input
                    id="chapter-start-page"
                    type="number"
                    min="1"
                    value={chapterStartPage}
                    onChange={(event) =>
                      setChapterStartPage(event.target.value)
                    }
                    required
                  />
                </div>

                <div>
                  <label htmlFor="chapter-end-page">Til side</label>
                  <input
                    id="chapter-end-page"
                    type="number"
                    min="1"
                    value={chapterEndPage}
                    onChange={(event) => setChapterEndPage(event.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="chapter-order">Rekkefølge</label>
                <input
                  id="chapter-order"
                  type="number"
                  min="0"
                  value={chapterSortOrder}
                  onChange={(event) => setChapterSortOrder(event.target.value)}
                  required
                />
              </div>

              <div className="admin-books-actions">
                <button
                  type="submit"
                  className="admin-books-primary-button"
                  disabled={isSaving}
                >
                  {editingChapterId ? "Lagre kapittel" : "Legg til kapittel"}
                </button>

                {editingChapterId && (
                  <button
                    type="button"
                    className="admin-books-secondary-button"
                    onClick={resetChapterForm}
                  >
                    Avbryt
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="admin-books-section">
            <h2>Kapitler</h2>

            {isLoadingChapters ? (
              <LoadingPlaceholder label="Laster kapitler..." />
            ) : chapters.length === 0 ? (
              <p className="admin-books-empty">
                Ingen kapitler er lagt til ennå.
              </p>
            ) : (
              <>
                <div className="admin-books-form">
                  <div>
                    <label htmlFor="chapter-select">Valgt kapittel</label>
                    <select
                      id="chapter-select"
                      className="admin-books-select"
                      value={selectedChapterId}
                      onChange={(event) =>
                        handleChapterChange(event.target.value)
                      }
                    >
                      <option value="">Velg kapittel</option>

                      {chapters.map((chapter) => (
                        <option key={chapter.id} value={chapter.id}>
                          {chapter.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="admin-books-list">
                  {chapters.map((chapter) => (
                    <div className="admin-books-item" key={chapter.id}>
                      <div className="admin-books-item-content">
                        <strong>{chapter.title}</strong>
                        <span>
                          Side {chapter.startPage}–{chapter.endPage}
                        </span>
                      </div>

                      <div className="admin-books-item-actions">
                        <button
                          type="button"
                          className="admin-books-secondary-button"
                          onClick={() => handleEditChapter(chapter)}
                        >
                          Rediger
                        </button>

                        <button
                          type="button"
                          className="admin-books-delete-button"
                          onClick={() => handleDeleteChapter(chapter)}
                        >
                          Slett
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        </>
      )}

      {selectedChapterId && (
        <>
          <section className="admin-books-section">
            <h2>{editingTaskId ? "Rediger oppgave" : "Legg til oppgave"}</h2>

            <form className="admin-books-form" onSubmit={handleTaskSubmit}>
              <div>
                <label htmlFor="task-title">Oppgave</label>
                <input
                  id="task-title"
                  type="text"
                  value={taskTitle}
                  onChange={(event) => setTaskTitle(event.target.value)}
                  placeholder="For eksempel Oppgave 1.1"
                  required
                />
              </div>

              <div>
                <label htmlFor="task-order">Rekkefølge</label>
                <input
                  id="task-order"
                  type="number"
                  min="0"
                  value={taskSortOrder}
                  onChange={(event) => setTaskSortOrder(event.target.value)}
                  required
                />
              </div>

              <div className="admin-books-actions">
                <button
                  type="submit"
                  className="admin-books-primary-button"
                  disabled={isSaving}
                >
                  {editingTaskId ? "Lagre oppgave" : "Legg til oppgave"}
                </button>

                {editingTaskId && (
                  <button
                    type="button"
                    className="admin-books-secondary-button"
                    onClick={resetTaskForm}
                  >
                    Avbryt
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="admin-books-section">
            <h2>Oppgaver</h2>

            {isLoadingTasks ? (
              <LoadingPlaceholder label="Laster oppgaver..." />
            ) : tasks.length === 0 ? (
              <p className="admin-books-empty">
                Ingen oppgaver er lagt til ennå.
              </p>
            ) : (
              <div className="admin-books-list">
                {tasks.map((task) => (
                  <div className="admin-books-item" key={task.id}>
                    <div className="admin-books-item-content">
                      <strong>{task.title}</strong>
                    </div>

                    <div className="admin-books-item-actions">
                      <button
                        type="button"
                        className="admin-books-secondary-button"
                        onClick={() => handleEditTask(task)}
                      >
                        Rediger
                      </button>

                      <button
                        type="button"
                        className="admin-books-delete-button"
                        onClick={() => handleDeleteTask(task)}
                      >
                        Slett
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
};
