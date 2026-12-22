import { useSavedData } from "./useSavedData";
import { useStudyPlanNoteMetadata } from "./useStudyPlanNoteMetadata";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";

import { AuthContext } from "../context/AuthContext/AuthContext";

import {
  getStudyTopicsBySubject,
  type DatabaseStudyTopic,
  type DatabaseStudyTopicItem,
  type DatabaseStudyTopicResource,
} from "../services/study/studyPlansService";

import {
  type NoteMetadata,
} from "../services/notes/notesService";

import {
  getVideosBySubject,
  type DatabaseVideo,
} from "../services/media/videosService";

import {
  getPdfsBySubject,
  type DatabasePdf,
} from "../services/media/pdfsService";

import {
  getStudyPlanItems,
  saveStudyPlanItem,
} from "../services/progress/progressService";

import {
  getBookBySlug,
  getBooksBySubject,
  type DatabaseBook,
} from "../services/study/booksService";

import { useProgress } from "./useProgress";
import { useLoadedData } from "./useLoadedData";
import { getBooksProgress } from "../services/progress/bookProgressService";
import { bookChapterProgress, summarizeProgress, type ReadPages } from "../services/study/studyPlanProgress";

const NO_COMPLETED_ITEMS: string[] = [];
const NO_READ_PAGES: ReadPages = {};

const getStudyItemProgressId = (
  topic: DatabaseStudyTopic,
  item: DatabaseStudyTopicItem,
) => {
  return `study-topic-${topic.id}-item-${item.id}`;
};

export const useStudyPlan = (subjectId?: string) => {
  const { user } = useContext(AuthContext);
  const userId = user?.id;
  const loadNoteMetadata = useStudyPlanNoteMetadata();

  const { getProgress, isLoadingProgress, progressFailed: resourceProgressFailed, reloadProgress: reloadResourceProgress } = useProgress();

  const [books, setBooks] = useState<DatabaseBook[]>([]);

  const bookSlugs = books.map(book => book.slug).join("|");
  const loadReadPages = useCallback(() => getBooksProgress(userId ?? "", bookSlugs.split("|")), [userId, bookSlugs]);
  const { status: readPagesStatus, value: readPages = NO_READ_PAGES, reload: reloadReadPages } = useLoadedData(
    userId && bookSlugs ? `${userId}|${bookSlugs}` : null,
    loadReadPages,
  );

  const [topics, setTopics] = useState<DatabaseStudyTopic[]>([]);
  const [pdfs, setPdfs] = useState<DatabasePdf[]>([]);
  const [notes, setNotes] = useState<NoteMetadata[]>([]);
  const [videos, setVideos] = useState<DatabaseVideo[]>([]);

  // Loading is derived from the subject each load last finished for, so a
  // subject change needs no synchronous state update inside the effects below.
  const [planLoadedFor, setPlanLoadedFor] = useState<string | undefined>();
  const [booksLoadedFor, setBooksLoadedFor] = useState<string | undefined>();
  const [booksFailed, setBooksFailed] = useState(false);
  const isLoadingPlan = Boolean(subjectId) && planLoadedFor !== subjectId;
  const isLoadingBooks = Boolean(subjectId) && booksLoadedFor !== subjectId;

  const [errorMessage, setErrorMessage] = useState("");

  // Loaders set state only inside promise callbacks. Without a subject nothing
  // is loaded; the study plan page always has one.
  const loadStudyPlan = useCallback((isCurrent: () => boolean = () => true) => {
    if (!subjectId) return Promise.resolve();

    return Promise.all([
      getStudyTopicsBySubject(subjectId),
      getPdfsBySubject(subjectId),
      loadNoteMetadata(subjectId),
      getVideosBySubject(subjectId),
    ])
      .then(([loadedTopics, loadedPdfs, loadedNotes, loadedVideos]) => {
        if (!isCurrent()) return;
        setErrorMessage("");
        setTopics(loadedTopics);
        setPdfs(loadedPdfs);
        setNotes(loadedNotes);
        setVideos(loadedVideos);
      })
      .catch((error: unknown) => {
        console.error("Kunne ikke hente studieplan:", error);
        if (isCurrent()) setErrorMessage("Kunne ikke hente studieplanen.");
      })
      .finally(() => {
        if (isCurrent()) setPlanLoadedFor(subjectId);
      });
  }, [subjectId, loadNoteMetadata]);

  const loadBooks = useCallback((isCurrent: () => boolean = () => true) => {
    if (!subjectId) return Promise.resolve();

    return getBooksBySubject(subjectId)
      .then((loadedBooks) =>
        Promise.all(
          loadedBooks.map((currentBook) => getBookBySlug(subjectId, currentBook.slug)),
        ),
      )
      .then((loadedBooksWithChapters) => {
        const availableBooks = loadedBooksWithChapters.filter(
          (currentBook): currentBook is DatabaseBook => currentBook !== null,
        );

        if (isCurrent()) {
          setBooks(availableBooks);
          setBooksFailed(false);
        }
      })
      .catch((error: unknown) => {
        console.error("Kunne ikke hente bøker:", error);
        if (isCurrent()) {
          setBooks([]);
          setBooksFailed(true);
        }
      })
      .finally(() => {
        if (isCurrent()) setBooksLoadedFor(subjectId);
      });
  }, [subjectId]);

  const loadCompletedItems = useCallback(
    () => getStudyPlanItems(userId ?? "", subjectId ?? ""),
    [subjectId, userId],
  );
  const {
    status: itemsStatus,
    value: completedStudyPlanItems = NO_COMPLETED_ITEMS,
    reload: reloadItems,
    save,
    saveFailed,
  } = useSavedData(userId && subjectId ? `${userId}|${subjectId}` : null, loadCompletedItems);

  useEffect(() => {
    let isCurrent = true;
    void loadStudyPlan(() => isCurrent);
    return () => {
      isCurrent = false;
    };
  }, [loadStudyPlan]);

  useEffect(() => {
    let isCurrent = true;
    void loadBooks(() => isCurrent);
    return () => {
      isCurrent = false;
    };
  }, [loadBooks]);

  const toggleItem = async (itemId: string) => {
    if (!userId || !subjectId) return;
    const wasCompleted = completedStudyPlanItems.includes(itemId);
    await save({
      field: itemId,
      value: !wasCompleted,
      previous: wasCompleted,
      apply: (items, completed) => completed ? [...items.filter(id => id !== itemId), itemId] : items.filter(id => id !== itemId),
      save: completed => saveStudyPlanItem(userId, subjectId, itemId, completed),
    });
  };

  const getBookChapterProgress = useCallback(
    (readingTitle: string) => bookChapterProgress(books, readPages, readingTitle),
    [books, readPages],
  );

  const getResourceProgressId = useCallback((resource: DatabaseStudyTopicResource) => {
    const source = "database";

    if (resource.resourceType === "pdf") {
      return `pdf-${subjectId}-${source}-${resource.resourceId}`;
    }

    if (resource.resourceType === "note") {
      const note = notes.find(
        (currentNote) => currentNote.id === resource.resourceId,
      );

      return note
        ? `note-${subjectId}-${source}-${note.slug}`
        : `note-${subjectId}-${source}-${resource.resourceId}`;
    }

    const video = videos.find(
      (currentVideo) => currentVideo.id === resource.resourceId,
    );

    return video
      ? `video-${subjectId}-${source}-${video.youtubeId}`
      : `video-${subjectId}-${source}-${resource.resourceId}`;
  }, [subjectId, notes, videos]);

  const isStudyItemCompleted = useCallback((
    topic: DatabaseStudyTopic,
    item: DatabaseStudyTopicItem,
  ) => {
    const chapter = item.type === "reading" ? getBookChapterProgress(item.value) : null;
    return chapter
      ? chapter.progress === 100
      : completedStudyPlanItems.includes(getStudyItemProgressId(topic, item));
  }, [completedStudyPlanItems, getBookChapterProgress]);

  const isResourceCompleted = useCallback(
    (resource: DatabaseStudyTopicResource) => getProgress(getResourceProgressId(resource), "resource").completed,
    [getProgress, getResourceProgressId],
  );

  const getCompletion = useCallback((topic: DatabaseStudyTopic) => [
    ...topic.items.map(item => isStudyItemCompleted(topic, item)),
    ...topic.resources.map(isResourceCompleted),
  ], [isStudyItemCompleted, isResourceCompleted]);

  const progressSummary = useMemo(() => summarizeProgress(topics.flatMap(getCompletion)), [topics, getCompletion]);

  const getTopicProgress = (topic: DatabaseStudyTopic) => summarizeProgress(getCompletion(topic));

  const getPdfById = (id: string) => {
    return pdfs.find((pdf) => pdf.id === id) ?? null;
  };

  const getNoteById = (id: string) => {
    return notes.find((note) => note.id === id) ?? null;
  };

  const getVideoById = (id: string) => {
    return videos.find((video) => video.id === id) ?? null;
  };

  const getResourceUrl = (resource: DatabaseStudyTopicResource) => {
    if (resource.resourceType === "pdf") {
      return `/fag/${subjectId}/pdfs/${resource.resourceId}`;
    }

    if (resource.resourceType === "note") {
      const note = getNoteById(resource.resourceId);

      return note
        ? `/fag/${subjectId}/notater/${note.slug}`
        : `/fag/${subjectId}/notater`;
    }

    return `/fag/${subjectId}/videoer`;
  };

  const getResourceTitle = (resource: DatabaseStudyTopicResource) => {
    if (resource.resourceType === "pdf") {
      return getPdfById(resource.resourceId)?.title ?? "Ukjent PDF";
    }

    if (resource.resourceType === "note") {
      return getNoteById(resource.resourceId)?.title ?? "Ukjent notat";
    }

    return getVideoById(resource.resourceId)?.title ?? "Ukjent video";
  };

  const isLoading =
    isLoadingPlan ||
    isLoadingProgress ||
    isLoadingBooks ||
    readPagesStatus === "loading" ||
    itemsStatus === "loading";

  const progressFailed = resourceProgressFailed || booksFailed || readPagesStatus === "error" || itemsStatus === "error";
  const reloadProgress = () => {
    if (resourceProgressFailed) reloadResourceProgress();
    if (booksFailed) void loadBooks();
    if (readPagesStatus === "error") reloadReadPages();
    if (itemsStatus === "error") reloadItems();
  };

  return {
    topics,
    books,
    errorMessage,
    isLoading,

    progressSummary,
    progressFailed,
    reloadProgress,
    saveFailed,

    toggleItem,
    getStudyItemProgressId,
    getBookChapterProgress,
    isStudyItemCompleted,
    isResourceCompleted,
    getTopicProgress,

    getResourceUrl,
    getResourceTitle,
  };
};
