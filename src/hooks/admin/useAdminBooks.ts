import { useState } from "react";
import { createBook, createBookChapter, createBookTask, deleteBook, deleteBookChapter, deleteBookTask, getBookChapters, getBooksBySubject, getBookTasksByChapter, updateBook, updateBookChapter, updateBookTask, type DatabaseBook, type DatabaseBookChapter, type DatabaseBookTask } from "../../services/study/booksService";

const createSlug = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[æ]/g, "ae")
    .replace(/[ø]/g, "o")
    .replace(/[å]/g, "a")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const useAdminBooks = () => {
  const [subjectId, setSubjectId] = useState("");

  const [books, setBooks] = useState<DatabaseBook[]>([]);
  const [selectedBookId, setSelectedBookId] = useState("");

  const [chapters, setChapters] = useState<DatabaseBookChapter[]>([]);
  const [selectedChapterId, setSelectedChapterId] = useState("");

  const [tasks, setTasks] = useState<DatabaseBookTask[]>([]);

  const [isLoadingBooks, setIsLoadingBooks] = useState(false);
  const [isLoadingChapters, setIsLoadingChapters] = useState(false);
  const [isLoadingTasks, setIsLoadingTasks] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [bookTitle, setBookTitle] = useState("");
  const [bookShortTitle, setBookShortTitle] = useState("");
  const [bookSortOrder, setBookSortOrder] = useState("1");

  const [editingChapterId, setEditingChapterId] = useState<string | null>(null);
  const [chapterTitle, setChapterTitle] = useState("");
  const [chapterStartPage, setChapterStartPage] = useState("");
  const [chapterEndPage, setChapterEndPage] = useState("");
  const [chapterSortOrder, setChapterSortOrder] = useState("1");

  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskSortOrder, setTaskSortOrder] = useState("1");

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const loadBooks = async (currentSubjectId: string) => {
    if (!currentSubjectId) {
      setBooks([]);
      return;
    }

    setIsLoadingBooks(true);

    try {
      const loadedBooks = await getBooksBySubject(currentSubjectId);
      setBooks(loadedBooks);
    } catch (error) {
      console.error("Kunne ikke hente bøker:", error);
      setBooks([]);
      setErrorMessage("Kunne ikke hente bøker.");
    } finally {
      setIsLoadingBooks(false);
    }
  };

  const loadChapters = async (bookId: string) => {
    if (!bookId) {
      setChapters([]);
      return;
    }

    setIsLoadingChapters(true);

    try {
      const loadedChapters = await getBookChapters(bookId);
      setChapters(loadedChapters);
    } catch (error) {
      console.error("Kunne ikke hente kapitler:", error);
      setChapters([]);
      setErrorMessage("Kunne ikke hente kapitler.");
    } finally {
      setIsLoadingChapters(false);
    }
  };

  const loadTasks = async (chapterId: string) => {
    if (!chapterId) {
      setTasks([]);
      return;
    }

    setIsLoadingTasks(true);

    try {
      const loadedTasks = await getBookTasksByChapter(chapterId);
      setTasks(loadedTasks);
    } catch (error) {
      console.error("Kunne ikke hente oppgaver:", error);
      setTasks([]);
      setErrorMessage("Kunne ikke hente oppgaver.");
    } finally {
      setIsLoadingTasks(false);
    }
  };

  const clearMessages = () => {
    setErrorMessage("");
    setSuccessMessage("");
  };

  const resetBookForm = () => {
    setEditingBookId(null);
    setBookTitle("");
    setBookShortTitle("");
    setBookSortOrder("1");
  };

  const resetChapterForm = () => {
    setEditingChapterId(null);
    setChapterTitle("");
    setChapterStartPage("");
    setChapterEndPage("");
    setChapterSortOrder("1");
  };

  const resetTaskForm = () => {
    setEditingTaskId(null);
    setTaskTitle("");
    setTaskSortOrder("1");
  };

  const handleSubjectChange = (newSubjectId: string) => {
    setSubjectId(newSubjectId);
    setSelectedBookId("");
    setSelectedChapterId("");
    setChapters([]);
    setTasks([]);
    void loadBooks(newSubjectId);

    resetBookForm();
    resetChapterForm();
    resetTaskForm();
    clearMessages();
  };

  const handleBookChange = (bookId: string) => {
    setSelectedBookId(bookId);
    setSelectedChapterId("");
    setTasks([]);
    void loadChapters(bookId);

    resetChapterForm();
    resetTaskForm();
    clearMessages();
  };

  const handleChapterChange = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    void loadTasks(chapterId);

    resetTaskForm();
    clearMessages();
  };

  const handleBookSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!subjectId) {
      setErrorMessage("Velg et fag først.");
      return;
    }

    if (!bookTitle.trim()) {
      setErrorMessage("Boka må ha en tittel.");
      return;
    }

    clearMessages();
    setIsSaving(true);

    try {
      if (editingBookId) {
        const existingBook = books.find((book) => book.id === editingBookId);

        if (!existingBook) {
          setErrorMessage("Fant ikke boka som skal redigeres.");
          return;
        }

        await updateBook(editingBookId, {
          subjectId,
          slug: existingBook.slug,
          title: bookTitle.trim(),
          shortTitle: bookShortTitle.trim() || null,
          sortOrder: Number(bookSortOrder),
        });

        setSuccessMessage("Boka ble oppdatert.");
      } else {
        const slug = createSlug(bookTitle);

        if (!slug) {
          setErrorMessage("Boka må ha en gyldig tittel.");
          return;
        }

        const createdBookId = await createBook({
          subjectId,
          slug,
          title: bookTitle.trim(),
          shortTitle: bookShortTitle.trim() || null,
          sortOrder: Number(bookSortOrder),
        });

        setSelectedBookId(createdBookId);
        await loadChapters(createdBookId);
        setSuccessMessage("Boka ble opprettet.");
      }

      resetBookForm();
      await loadBooks(subjectId);
    } catch (error) {
      console.error("Kunne ikke lagre bok:", error);
      setErrorMessage("Kunne ikke lagre boka.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditBook = (book: DatabaseBook) => {
    clearMessages();

    setEditingBookId(book.id);
    setBookTitle(book.title);
    setBookShortTitle(book.shortTitle ?? "");
    setBookSortOrder(String(book.sortOrder));
  };

  const handleDeleteBook = async (book: DatabaseBook) => {
    const shouldDelete = window.confirm(
      `Vil du slette "${book.title}" og alle kapitlene og oppgavene i boka?`,
    );

    if (!shouldDelete) {
      return;
    }

    clearMessages();

    try {
      await deleteBook(book.id);

      if (selectedBookId === book.id) {
        setSelectedBookId("");
        setSelectedChapterId("");
        setChapters([]);
        setTasks([]);
      }

      resetBookForm();
      resetChapterForm();
      resetTaskForm();

      await loadBooks(subjectId);

      setSuccessMessage("Boka ble slettet.");
    } catch (error) {
      console.error("Kunne ikke slette bok:", error);
      setErrorMessage("Kunne ikke slette boka.");
    }
  };

  const handleChapterSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!selectedBookId) {
      setErrorMessage("Velg en bok først.");
      return;
    }

    const startPage = Number(chapterStartPage);
    const endPage = Number(chapterEndPage);

    if (endPage < startPage) {
      setErrorMessage("Sluttsiden kan ikke være før startsiden.");
      return;
    }

    clearMessages();
    setIsSaving(true);

    try {
      if (editingChapterId) {
        await updateBookChapter(editingChapterId, {
          bookId: selectedBookId,
          title: chapterTitle.trim(),
          startPage,
          endPage,
          sortOrder: Number(chapterSortOrder),
        });

        setSuccessMessage("Kapittelet ble oppdatert.");
      } else {
        const createdChapterId = await createBookChapter({
          bookId: selectedBookId,
          title: chapterTitle.trim(),
          startPage,
          endPage,
          sortOrder: Number(chapterSortOrder),
        });

        setSelectedChapterId(createdChapterId);
        await loadTasks(createdChapterId);
        setSuccessMessage("Kapittelet ble opprettet.");
      }

      resetChapterForm();
      await loadChapters(selectedBookId);
    } catch (error) {
      console.error("Kunne ikke lagre kapittel:", error);
      setErrorMessage("Kunne ikke lagre kapittelet.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditChapter = (chapter: DatabaseBookChapter) => {
    clearMessages();

    setEditingChapterId(chapter.id);
    setChapterTitle(chapter.title);
    setChapterStartPage(String(chapter.startPage));
    setChapterEndPage(String(chapter.endPage));
    setChapterSortOrder(String(chapter.sortOrder));
  };

  const handleDeleteChapter = async (chapter: DatabaseBookChapter) => {
    const shouldDelete = window.confirm(
      `Vil du slette "${chapter.title}" og alle oppgavene i kapittelet?`,
    );

    if (!shouldDelete) {
      return;
    }

    clearMessages();

    try {
      await deleteBookChapter(chapter.id);

      if (selectedChapterId === chapter.id) {
        setSelectedChapterId("");
        setTasks([]);
      }

      resetChapterForm();
      resetTaskForm();

      await loadChapters(selectedBookId);

      setSuccessMessage("Kapittelet ble slettet.");
    } catch (error) {
      console.error("Kunne ikke slette kapittel:", error);
      setErrorMessage("Kunne ikke slette kapittelet.");
    }
  };

  const handleTaskSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedChapterId) {
      setErrorMessage("Velg et kapittel først.");
      return;
    }

    clearMessages();
    setIsSaving(true);

    try {
      if (editingTaskId) {
        await updateBookTask(editingTaskId, {
          chapterId: selectedChapterId,
          title: taskTitle.trim(),
          sortOrder: Number(taskSortOrder),
        });

        setSuccessMessage("Oppgaven ble oppdatert.");
      } else {
        await createBookTask({
          chapterId: selectedChapterId,
          title: taskTitle.trim(),
          sortOrder: Number(taskSortOrder),
        });

        setSuccessMessage("Oppgaven ble opprettet.");
      }

      resetTaskForm();
      await loadTasks(selectedChapterId);
    } catch (error) {
      console.error("Kunne ikke lagre oppgave:", error);
      setErrorMessage("Kunne ikke lagre oppgaven.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditTask = (task: DatabaseBookTask) => {
    clearMessages();

    setEditingTaskId(task.id);
    setTaskTitle(task.title);
    setTaskSortOrder(String(task.sortOrder));
  };

  const handleDeleteTask = async (task: DatabaseBookTask) => {
    const shouldDelete = window.confirm(`Vil du slette "${task.title}"?`);

    if (!shouldDelete) {
      return;
    }

    clearMessages();

    try {
      await deleteBookTask(task.id);

      resetTaskForm();
      await loadTasks(selectedChapterId);

      setSuccessMessage("Oppgaven ble slettet.");
    } catch (error) {
      console.error("Kunne ikke slette oppgave:", error);
      setErrorMessage("Kunne ikke slette oppgaven.");
    }
  };

  return {
    resetBookForm,
    resetChapterForm,
    resetTaskForm,
    handleSubjectChange,
    handleBookChange,
    handleChapterChange,
    handleBookSubmit,
    handleEditBook,
    handleDeleteBook,
    handleChapterSubmit,
    handleEditChapter,
    handleDeleteChapter,
    handleTaskSubmit,
    handleEditTask,
    handleDeleteTask,
    subjectId,
    books,
    selectedBookId,
    chapters,
    selectedChapterId,
    tasks,
    isLoadingBooks,
    isLoadingChapters,
    isLoadingTasks,
    isSaving,
    editingBookId,
    bookTitle,
    setBookTitle,
    bookShortTitle,
    setBookShortTitle,
    bookSortOrder,
    setBookSortOrder,
    editingChapterId,
    chapterTitle,
    setChapterTitle,
    chapterStartPage,
    setChapterStartPage,
    chapterEndPage,
    setChapterEndPage,
    chapterSortOrder,
    setChapterSortOrder,
    editingTaskId,
    taskTitle,
    setTaskTitle,
    taskSortOrder,
    setTaskSortOrder,
    errorMessage,
    successMessage,
  };
};
