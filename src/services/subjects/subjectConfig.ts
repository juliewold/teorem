import type { FlashcardStudyInfo } from "../study/flashcardTopics";

/**
 * The settings that differ between courses. A new course is added here, not by adding its id to
 * components or services. Each key is optional, and a course without a key gets the default behaviour.
 *
 * This file describes what a course supports. It does not decide whether a course is published or who may
 * read it: that is in the database (subject_publications, subject_feature_publications and the study_access
 * read rules). Keep this file free of course content imports; load content on demand instead.
 */
export type SubjectConfig = {
  /** Lecture content is bundled in the app, not stored in the database. Old tema pages redirect. */
  staticLectures?: boolean;
  /**
   * The course has a lecture module under /fag/<id>/forelesninger. The module is the folder
   * src/data/<id>-forelesninger (its pages and lecture list are loaded on demand, see services/subjects/lectureApps.ts).
   * A test keeps this flag and the folders in step.
   */
  lectureModule?: boolean;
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
   * Loaded on demand, so the study plan data is not imported by this file.
   */
  inactiveFlashcards?: () => Promise<ReadonlySet<string>>;
  /**
   * Where the seeded flashcards belong in the course's study plan (lecture, tema and order).
   * Loaded on demand, like inactiveFlashcards. Cards without an entry are ordered by the database alone.
   */
  flashcardStudy?: () => Promise<ReadonlyMap<string, FlashcardStudyInfo>>;
  /** The course has questions in src/data/practiceQuestions. Keep in step with that data (see tests). */
  practiceQuestions?: boolean;
  /** Topic groups on the practice page. */
  practiceTopicGroups?: readonly { title: string; topics: readonly string[] }[];
  /**
   * Exam material that is built into the app, next to the exam PDFs that are stored in the database.
   * A course without this key shows only its PDF exams.
   */
  exams?: {
    /** Structured sets with cards and self-assessment, from the static exam bank. */
    bank?: boolean;
    /** Exam sets written as lecture pages with solutions. */
    lecturePageSets?: boolean;
  };
};

export const SUBJECT_CONFIG: Readonly<Record<string, SubjectConfig>> = {
  tdt4120: {
    staticLectures: true,
    lectureModule: true,
    drillFlashcards: true,
    hideEmptyTopics: true,
    learningAids: { slugPrefix: "runtime-" },
    algorithmBankSegment: "alg",
    inactiveFlashcards: () => import("../../data/flashcards/tdt4120StudyPlan.ts").then(module => module.inactiveTdt4120CardIds),
    flashcardStudy: () => import("../../data/flashcards/tdt4120StudyPlan.ts").then(module => module.tdt4120StudyInfo),
    exams: { bank: true },
  },
  tdt4160: {
    lectureModule: true,
    exams: { lecturePageSets: true },
  },
  tma4412: {
    practiceQuestions: true,
    practiceTopicGroups: [
      {
        title: "📘 Mengder og logikk",
        topics: ["Mengder", "Relasjoner", "Funksjoner", "Utsagnslogikk", "Predikatlogikk", "Bevisteknikker"],
      },
      {
        title: "🔁 Rekursjon og induksjon",
        topics: ["Rekursjon", "Induksjon", "Induktivt definerte mengder"],
      },
      {
        title: "🔢 Tallteori",
        topics: [
          "Delbarhet og primtall",
          "GCD og Euklids algoritme",
          "Diofantiske ligninger",
          "Kongruensregning",
          "Modulære inverser",
          "Kinesisk restteorem",
          "Diskrete logaritmer",
          "RSA",
        ],
      },
      { title: "🎲 Kombinatorikk", topics: ["Kombinatorikk"] },
      { title: "📈 Grafteori", topics: ["Grafteori", "Trær"] },
      { title: "🤖 Tilstandsmaskiner og regulære språk", topics: ["Automater", "Regulære uttrykk"] },
    ],
  },
};

/** The inactive flashcard ids for a course, or undefined when it has none. */
export async function loadInactiveFlashcardIds(subjectId: string): Promise<ReadonlySet<string> | undefined> {
  const load = subjectConfig(subjectId).inactiveFlashcards;
  return load ? load() : undefined;
}

/** The study plan of a course's flashcards, or undefined when the course has none. */
export async function loadFlashcardStudy(subjectId: string): Promise<ReadonlyMap<string, FlashcardStudyInfo> | undefined> {
  const load = subjectConfig(subjectId).flashcardStudy;
  return load ? load() : undefined;
}

/** The PostgREST list used in `.not("id", "in", ...)` for the given ids. */
export const notInList = (ids: ReadonlySet<string>): string => `(${[...ids].join(",")})`;

/** The settings for a course. Unknown ids, including inherited names such as "constructor", get none. */
export function subjectConfig(subjectId: string | undefined): SubjectConfig {
  return subjectId !== undefined && Object.hasOwn(SUBJECT_CONFIG, subjectId) ? SUBJECT_CONFIG[subjectId] : {};
}
