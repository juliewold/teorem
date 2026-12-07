import { useCallback, useEffect, useMemo, useState, type SyntheticEvent } from "react";

import { subjects } from "../../data/subjects";

import { storeNoteImage } from "../../components/notes/NoteEditor/noteImport";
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

export type FlashcardFormState = {
  subjectId: string;
  topicId: string;
  subtopicId: string;
  question: string;
  answer: string;
  examTask: string;
  explanation: string;
  questionImagePath: string | null;
  answerImagePath: string | null;
  questionImageFile: File | null;
  answerImageFile: File | null;
  isMultipleChoice: boolean;
  distractors: string[];
};

const createSlug = (value: string) => {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const emptyForm = (): FlashcardFormState => ({
  subjectId: "",
  topicId: "",
  subtopicId: "",
  question: "",
  answer: "",
  examTask: "",
  explanation: "",
  questionImagePath: null,
  answerImagePath: null,
  questionImageFile: null,
  answerImageFile: null,
  isMultipleChoice: false,
  distractors: ["", "", ""],
});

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
    setForm({
      subjectId: flashcard.subjectId,
      topicId: flashcard.topicId,
      subtopicId: flashcard.subtopicId,
      question: flashcard.question,
      answer: flashcard.answer,
      examTask: flashcard.examTask ?? "",
      explanation: flashcard.explanation ?? "",
      questionImagePath: flashcard.questionImagePath,
      answerImagePath: flashcard.answerImagePath,
      questionImageFile: null,
      answerImageFile: null,
      isMultipleChoice: flashcard.multipleChoice,
      distractors: flashcard.multipleChoice
        ? [...flashcard.distractors, "", ""].slice(0, 3)
        : ["", "", ""],
    });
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
    const trimmedQuestion = form.question.trim();
    const trimmedAnswer = form.answer.trim();

    setErrorMessage("");
    setSuccessMessage("");

    if (!form.subjectId) {
      setErrorMessage("Du må velge et fag.");
      return false;
    }
    if (!form.topicId) {
      setErrorMessage("Du må velge et tema.");
      return false;
    }
    if (!form.subtopicId) {
      setErrorMessage("Du må velge et undertema.");
      return false;
    }
    if (!trimmedQuestion) {
      setErrorMessage("Du må skrive inn et spørsmål.");
      return false;
    }
    if (!trimmedAnswer) {
      setErrorMessage("Du må skrive inn et svar.");
      return false;
    }

    const trimmedDistractors = form.distractors.map((d) => d.trim());
    if (form.isMultipleChoice) {
      if (trimmedDistractors.some((d) => !d)) {
        setErrorMessage("Et flervalgskort må ha tre feilsvar.");
        return false;
      }
      const allAnswers = [trimmedAnswer, ...trimmedDistractors];
      if (new Set(allAnswers).size !== allAnswers.length) {
        setErrorMessage("Svaralternativene må være ulike hverandre.");
        return false;
      }
    }

    setIsSaving(true);

    try {
      const fields = {
        subtopicId: form.subtopicId,
        question: trimmedQuestion,
        answer: trimmedAnswer,
        examTask: form.examTask.trim() || null,
        explanation: form.explanation.trim() || null,
        questionImagePath: form.questionImageFile
          ? (await storeNoteImage(form.questionImageFile)).path
          : form.questionImagePath,
        answerImagePath: form.answerImageFile
          ? (await storeNoteImage(form.answerImageFile)).path
          : form.answerImagePath,
        multipleChoice: form.isMultipleChoice,
        distractors: form.isMultipleChoice ? trimmedDistractors : [],
      };

      if (editingFlashcard) {
        await updateFlashcard(editingFlashcard.id, fields);
      } else {
        const slug = createSlug(trimmedQuestion);
        if (!slug) {
          setErrorMessage("Flashcardet må ha et gyldig spørsmål.");
          setIsSaving(false);
          return false;
        }
        await createFlashcard({ subjectId: form.subjectId, slug, ...fields });
      }

      const refreshed = await getAllFlashcards();
      setFlashcards(refreshed);

      if (options.nextInSubtopic && form.subtopicId) {
        const sameSubtopicCards = refreshed.filter(
          (f) => f.subtopicId === form.subtopicId && f.id !== editingFlashcard?.id
        );
        if (sameSubtopicCards.length > 0) {
          const nextCard = sameSubtopicCards[0];
          setEditingFlashcard(nextCard);
          setForm({
            subjectId: nextCard.subjectId,
            topicId: nextCard.topicId,
            subtopicId: nextCard.subtopicId,
            question: nextCard.question,
            answer: nextCard.answer,
            examTask: nextCard.examTask ?? "",
            explanation: nextCard.explanation ?? "",
            questionImagePath: nextCard.questionImagePath,
            answerImagePath: nextCard.answerImagePath,
            questionImageFile: null,
            answerImageFile: null,
            isMultipleChoice: nextCard.multipleChoice,
            distractors: nextCard.multipleChoice
              ? [...nextCard.distractors, "", ""].slice(0, 3)
              : ["", "", ""],
          });
          setSuccessMessage("Lagret! Redigerer neste kort.");
        } else {
          setSuccessMessage(editingFlashcard ? "Flashcardet ble oppdatert." : "Flashcardet ble opprettet.");
          setModalOpen(false);
          setEditingFlashcard(null);
          setForm(emptyForm());
        }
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
