import type { ComponentType } from "react";
import type { PracticeCardProps } from "../components/flashcards/FlashcardPractice/FlashcardPractice";
import type { ExamBankSource, SolutionPageSet } from "../services/exams/examSources";
import type { Lesson } from "../components/lesson/types";
import type { LectureAppDefinition } from "../components/lecture/LectureTopicPage/lectureApp";
import type { CurriculumConfig } from "../services/curriculum/types";
import type { PensumGroup } from "../services/subjects/pensum";
import type { FlashcardStudyInfo } from "../services/study/flashcardTopics";

/** A language the code editor can run. Each one is defined in src/components/code-editor/languages.ts. */
export type CodeEditorLanguage = "python";

/**
 * The settings that differ between courses. A new course is added in its subject module (src/subjects/<id>/subject.ts)
 * and registered in src/subjects/registry.ts, not by adding its id to components or services. Each key is optional,
 * and a course without a key gets the default behaviour.
 *
 * The settings describe what a course supports. They do not decide whether a course is published or who may read it:
 * that is in the database (subject_publications, subject_feature_publications and the study_access read rules).
 * Keep these files free of course content imports; load content on demand instead.
 */
export type SubjectSettings = {
  /** Lecture content is bundled in the app, not stored in the database. Old tema pages redirect. */
  staticLectures?: boolean;
  /**
   * The course has a lecture module under /fag/<id>/forelesninger. Its pages and lecture list are the `lectures`
   * of the subject module. A test keeps this flag and the module in step.
   */
  lectureModule?: boolean;
  /** The lecture pages offer a floating code editor that runs this language. */
  codeEditor?: { language: CodeEditorLanguage };
  /** Flashcards are practised in drill mode. */
  drillFlashcards?: boolean;
  /** Temaer without flashcards are hidden, and cards without a tema get their own row. */
  hideEmptyTopics?: boolean;
  /** Multiple-choice cards whose slug starts with this prefix show the interactive learning aids. */
  learningAids?: { slugPrefix: string };
  /** The lecture path segment that is the algorithm bank. */
  algorithmBankSegment?: string;
  /**
   * Flashcards that are not in the active study plan. Hidden everywhere except the admin editor.
   * Loaded on demand, so the study plan data is not imported by the subject module.
   */
  inactiveFlashcards?: () => Promise<ReadonlySet<string>>;
  /**
   * Where the seeded flashcards belong in the course's study plan (lecture, tema and order).
   * Loaded on demand, like inactiveFlashcards. Cards without an entry are ordered by the database alone.
   */
  flashcardStudy?: () => Promise<ReadonlyMap<string, FlashcardStudyInfo>>;
  /** The course has questions in src/subjects/<id>/practice. Keep in step with that data (see tests). */
  practiceQuestions?: boolean;
  /** Topic groups on the practice page. */
  practiceTopicGroups?: readonly { title: string; topics: readonly string[] }[];
  /** Reference material the reader may look things up in during practice. Links open in a new tab. */
  practiceAids?: PracticeAids;
};

export type PracticeAids = {
  heading: string;
  intro: string;
  links: readonly { title: string; description: string; href: string }[];
};

/**
 * The code of one course. Everything is loaded on demand: the subject module only holds settings and functions
 * that import the course code when it is needed.
 */
export type SubjectModule = {
  settings?: SubjectSettings;
  lectures?: {
    /** The lecture pages. Loaded only when a lecture page opens. */
    app: () => Promise<LectureAppDefinition>;
    /** The lecture list for the subject page. Small, without the lecture pages. */
    pensum: () => Promise<PensumGroup[]>;
  };
  /** The pensum units with readings and links. Without it, the topics in the database are the units. */
  curriculum?: () => Promise<CurriculumConfig>;
  /**
   * Exam material that is built into the app, next to the exam PDFs that are stored in the database.
   * A course without this key shows only its PDF exams.
   */
  exams?: {
    /** Structured sets with cards and self-assessment. */
    bank?: () => Promise<ExamBankSource>;
    /** Exam sets written as lecture pages with solutions. */
    solutionPages?: () => Promise<SolutionPageSet[]>;
  };
  flashcards?: {
    /** The card shown for flashcards with learning aids (settings.learningAids). */
    learningCard: () => Promise<{ default: ComponentType<PracticeCardProps> }>;
  };
  /**
   * The lesson files: the pensum notes that topic pages and the formula collection show. Keyed by unit id, which is also
   * the file name. Each loader downloads one lesson, when it is needed.
   */
  lessons?: Readonly<Record<string, () => Promise<{ lesson: Lesson }>>>;
};
