import { useCallback, useEffect, useMemo, useState, type SyntheticEvent } from "react";

import { subjects } from "../../subjects/registry";

import { storeNoteImage } from "../../components/notes/NoteEditor/noteImport";
import {
  emptyForm,
  formFromFlashcard,
  getFormError,
  nextCardInSubtopic,
  saveFlashcard,
  type FlashcardFormState,
} from "./flashcardFormLogic";
import {
  createFlashcard,
  deleteFlashcard,
  getAllFlashcards,
  updateFlashcard,
  type DatabaseFlashcard,
} from "../../services/study/flashcardsService";

import {
  getAllSubtopicsBySubject,
  getTopicsBySubject,
  type DatabaseSubtopic,
  type DatabaseTopic,
} from "../../services/subjects/subjectStructureService";

export type SubtopicNode = {
  subtopic: DatabaseSubtopic;
  flashcards: DatabaseFlashcard[];
};

export type TopicNode = {
  topic: DatabaseTopic;
  subtopics: SubtopicNode[];
  directCards: DatabaseFlashcard[];
};

export type SubjectNode = {
  subject: (typeof subjects)[number];
  topics: TopicNode[];
  wholeSubjectCards: DatabaseFlashcard[];
};

export type { FlashcardFormState };

export const useAdminFlashcards = () => {
  const [flashcards, setFlashcards] = useState<DatabaseFlashcard[]>([]);
  const [topicsBySubject, setTopicsBySubject] = useState<Map<string, DatabaseTopic[]>>(new Map());
  const [subtopicsBySubject, setSubtopicsBySubject] = useState<Map<string, DatabaseSubtopic[]>>(new Map());
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(new Set());
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());

  const [modalOpen, setModalOpen] = useState(false);
  const [editingFlashcard, setEditingFlashcard] = useState<DatabaseFlashcard | null>(null);
  const [form, setForm] = useState<FlashcardFormState>(emptyForm());
  const [isSaving, setIsSaving] = useState(false);
  const [deletingFlashcardId, setDeletingFlashcardId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const results = await Promise.all([
          getAllFlashcards(),
          ...subjects.map((s) => getTopicsBySubject(s.id)),
          ...subjects.map((s) => getAllSubtopicsBySubject(s.id)),
        ]);

        if (cancelled) return;

        const allFlashcards = results[0] as DatabaseFlashcard[];
        const topicResults = results.slice(1, 1 + subjects.length) as DatabaseTopic[][];
        const subtopicResults = results.slice(1 + subjects.length) as DatabaseSubtopic[][];

        const topicsMap = new Map<string, DatabaseTopic[]>();
        const subtopicsMap = new Map<string, DatabaseSubtopic[]>();

        subjects.forEach((subject, index) => {
          topicsMap.set(subject.id, topicResults[index]);
          subtopicsMap.set(subject.id, subtopicResults[index]);
        });

        setFlashcards(allFlashcards);
        setTopicsBySubject(topicsMap);
        setSubtopicsBySubject(subtopicsMap);
      } catch (error) {
        console.error("Kunne ikke laste flashcards:", error);
        if (!cancelled) setErrorMessage("Kunne ikke laste flashcards.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    void load();
    return () => { cancelled = true; };
  }, []);

  const tree = useMemo<SubjectNode[]>(() => {
    const trimmedQuery = searchQuery.trim().toLowerCase();

    return subjects.map((subject) => {
      const subjectCards = flashcards.filter((f) => f.subjectId === subject.id);
      const topics = topicsBySubject.get(subject.id) ?? [];
      const subtopics = subtopicsBySubject.get(subject.id) ?? [];

      const topicNodes: TopicNode[] = topics.map((topic) => {
        const topicSubtopics = subtopics.filter((s) => s.topicId === topic.id);
        const topicCards = subjectCards.filter((f) => f.topicId === topic.id);

        const subtopicNodes: SubtopicNode[] = topicSubtopics.map((subtopic) => ({
          subtopic,
          flashcards: topicCards.filter((f) => f.subtopicId === subtopic.id),
        })).filter((n) => n.flashcards.length > 0 || !trimmedQuery);

        const directCards = topicCards.filter((f) =>
          !topicSubtopics.some((s) => s.id === f.subtopicId)
        );

        return {
          topic,
          subtopics: subtopicNodes,
          directCards,
        };
      }).filter((n) =>
        n.subtopics.length > 0 ||
        n.directCards.length > 0 ||
        !trimmedQuery
      );

      const wholeSubjectCards = subjectCards.filter((f) =>
        !topics.some((t) => t.id === f.topicId)
      );

      return {
        subject,
        topics: topicNodes,
        wholeSubjectCards,
      };
    }).filter((s) =>
      s.topics.length > 0 ||
      s.wholeSubjectCards.length > 0 ||
      !trimmedQuery
    );
  }, [flashcards, topicsBySubject, subtopicsBySubject, searchQuery]);

  const filteredTree = useMemo<SubjectNode[]>(() => {
    const trimmedQuery = searchQuery.trim().toLowerCase();
    if (!trimmedQuery) return tree;

    return tree.map((subjectNode) => {
      const filteredTopics = subjectNode.topics.map((topicNode) => {
        const filteredSubtopics = topicNode.subtopics.map((subtopicNode) => ({
          ...subtopicNode,
          flashcards: subtopicNode.flashcards.filter((f) =>
            f.question.toLowerCase().includes(trimmedQuery) ||
            f.answer.toLowerCase().includes(trimmedQuery)
          ),
        })).filter((n) => n.flashcards.length > 0);

        const filteredDirectCards = topicNode.directCards.filter((f) =>
          f.question.toLowerCase().includes(trimmedQuery) ||
          f.answer.toLowerCase().includes(trimmedQuery)
        );

        return {
          ...topicNode,
          subtopics: filteredSubtopics,
          directCards: filteredDirectCards,
        };
      }).filter((n) => n.subtopics.length > 0 || n.directCards.length > 0);

      const filteredWholeSubject = subjectNode.wholeSubjectCards.filter((f) =>
        f.question.toLowerCase().includes(trimmedQuery) ||
        f.answer.toLowerCase().includes(trimmedQuery)
      );

      return {
        ...subjectNode,
        topics: filteredTopics,
        wholeSubjectCards: filteredWholeSubject,
      };
    }).filter((s) =>
      s.topics.length > 0 || s.wholeSubjectCards.length > 0
    );
  }, [tree, searchQuery]);

  const totalCount = useMemo(() => flashcards.length, [flashcards]);

  const openAll = useCallback(() => {
    const subjectsSet = new Set(filteredTree.map((s) => s.subject.id));
    const topicsSet = new Set(
      filteredTree.flatMap((s) => s.topics.map((t) => t.topic.id))
    );
    setExpandedSubjects(subjectsSet);
    setExpandedTopics(topicsSet);
  }, [filteredTree]);

  const closeAll = useCallback(() => {
    setExpandedSubjects(new Set());
    setExpandedTopics(new Set());
  }, []);

  const toggleSubject = useCallback((subjectId: string) => {
    setExpandedSubjects((prev) => {
      const next = new Set(prev);
      if (next.has(subjectId)) {
        next.delete(subjectId);
        setExpandedTopics((topicPrev) => {
          const topicNext = new Set(topicPrev);
          const subjectTopics = topicsBySubject.get(subjectId) ?? [];
          subjectTopics.forEach((t) => topicNext.delete(t.id));
          return topicNext;
        });
      } else {
        next.add(subjectId);
      }
      return next;
    });
  }, [topicsBySubject]);

  const toggleTopic = useCallback((topicId: string) => {
    setExpandedTopics((prev) => {
      const next = new Set(prev);
      if (next.has(topicId)) {
        next.delete(topicId);
      } else {
        next.add(topicId);
      }
      return next;
    });
  }, []);

  const openModalForCreate = useCallback((subjectId: string, topicId?: string, subtopicId?: string) => {
    setEditingFlashcard(null);
    setForm({
      ...emptyForm(),
      subjectId,
      topicId: topicId ?? "",
      subtopicId: subtopicId ?? "",
    });
    setErrorMessage("");
    setSuccessMessage("");
    setModalOpen(true);
  }, []);

  const openModalForEdit = useCallback((flashcard: DatabaseFlashcard) => {
    setEditingFlashcard(flashcard);
    setForm(formFromFlashcard(flashcard));
    setErrorMessage("");
    setSuccessMessage("");
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    if (isSaving) return;
    setModalOpen(false);
    setEditingFlashcard(null);
    setForm(emptyForm());
  }, [isSaving]);

  const updateForm = useCallback((updates: Partial<FlashcardFormState>) => {
    setForm((prev) => ({ ...prev, ...updates }));
  }, []);

  const validateAndSave = async (options: { nextInSubtopic?: boolean } = {}): Promise<boolean> => {
    setErrorMessage("");
    setSuccessMessage("");

    const formError = getFormError(form);
    if (formError) {
      setErrorMessage(formError);
      return false;
    }

    setIsSaving(true);

    try {
      const result = await saveFlashcard(form, editingFlashcard?.id ?? null, {
        storeImage: storeNoteImage,
        createFlashcard,
        updateFlashcard,
      });

      if (!result.ok) {
        setErrorMessage(result.message);
        return false;
      }

      const refreshed = await getAllFlashcards();
      setFlashcards(refreshed);

      const nextCard = options.nextInSubtopic && editingFlashcard
        ? nextCardInSubtopic(refreshed, form.subtopicId, editingFlashcard.id)
        : undefined;

      if (nextCard) {
        setEditingFlashcard(nextCard);
        setForm(formFromFlashcard(nextCard));
        setSuccessMessage("Lagret! Redigerer neste kort.");
      } else {
        setSuccessMessage(editingFlashcard ? "Flashcardet ble oppdatert." : "Flashcardet ble opprettet.");
        setModalOpen(false);
        setEditingFlashcard(null);
        setForm(emptyForm());
      }

      return true;
    } catch (error) {
      console.error("Kunne ikke lagre flashcard:", error);
      setErrorMessage(
        editingFlashcard
          ? "Kunne ikke oppdatere flashcardet."
          : "Kunne ikke opprette flashcardet. Det kan allerede finnes et flashcard med samme adresse."
      );
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    await validateAndSave();
  };

  const handleSaveAndNext = async () => {
    await validateAndSave({ nextInSubtopic: true });
  };

  const handleDelete = async (flashcard: DatabaseFlashcard) => {
    const shouldDelete = window.confirm(
      `Er du sikker på at du vil slette \u00ab${flashcard.question}\u00bb?`
    );
    if (!shouldDelete) return;

    setDeletingFlashcardId(flashcard.id);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await deleteFlashcard(flashcard.id);
      setFlashcards((prev) => prev.filter((f) => f.id !== flashcard.id));
      if (editingFlashcard?.id === flashcard.id) {
        setModalOpen(false);
        setEditingFlashcard(null);
        setForm(emptyForm());
      }
      setSuccessMessage("Flashcardet ble slettet.");
    } catch (error) {
      console.error("Kunne ikke slette flashcard:", error);
      setErrorMessage("Kunne ikke slette flashcardet.");
    } finally {
      setDeletingFlashcardId(null);
    }
  };

  const examTaskOptions = useMemo(() => {
    return Array.from(
      new Set(flashcards.map((f) => f.examTask).filter((label): label is string => Boolean(label)))
    ).sort((a, b) => a.localeCompare(b, "nb"));
  }, [flashcards]);

  const getTopicsForSubject = useCallback((subjectId: string) => {
    return topicsBySubject.get(subjectId) ?? [];
  }, [topicsBySubject]);

  const getSubtopicsForTopic = useCallback((topicId: string, subjectId: string) => {
    const allSubtopics = subtopicsBySubject.get(subjectId) ?? [];
    return allSubtopics.filter((s) => s.topicId === topicId);
  }, [subtopicsBySubject]);

  // Unfiltered by search, in the same order as the tree, so the editor can step through a subtopic.
  const getFlashcardsInSubtopic = useCallback((subtopicId: string) => {
    return flashcards.filter((f) => f.subtopicId === subtopicId);
  }, [flashcards]);

  return {
    tree: filteredTree,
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
  };
};
