import { inactiveTdt4120Filter } from "../../data/flashcards/tdt4120StudyPlan.ts";

/**
 * The settings that differ between courses. A new course is added here, not by adding its id to
 * components or services. Each key is optional, and a course without a key gets the default behaviour.
 */
export type SubjectConfig = {
  /** Lecture content is bundled in the app, not stored in the database. Old tema pages redirect. */
  staticLectures?: boolean;
  /** The course has a lecture module under /fag/<id>/forelesninger. */
  lectureModule?: boolean;
  /** Which lecture module renders the course's lectures. */
  lectureApp?: "tdt4120" | "tdt4160";
  /** Flashcards are practised in drill mode. */
  drillFlashcards?: boolean;
  /** Temaer without flashcards are hidden, and cards without a tema get their own row. */
  hideEmptyTopics?: boolean;
  /** Multiple-choice cards whose slug starts with this prefix show the interactive learning aids. */
  learningAids?: { slugPrefix: string };
  /** The lecture path segment that is the algorithm bank. */
  algorithmBankSegment?: string;
  /** Flashcards that are not in the active study plan. Hidden everywhere except the admin editor. */
  inactiveFlashcardFilter?: string;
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
    /** Practice by theme, under the subject. Linked from the exam overview when present. */
    themePath?: string;
  };
};

export const SUBJECT_CONFIG: Readonly<Record<string, SubjectConfig>> = {
  tdt4120: {
    staticLectures: true,
    lectureModule: true,
    lectureApp: "tdt4120",
    drillFlashcards: true,
    hideEmptyTopics: true,
    learningAids: { slugPrefix: "runtime-" },
    algorithmBankSegment: "alg",
    inactiveFlashcardFilter: inactiveTdt4120Filter,
    exams: { bank: true, themePath: "forelesninger/bank/tema" },
  },
  tdt4160: {
    lectureModule: true,
    lectureApp: "tdt4160",
    exams: { lecturePageSets: true, themePath: "forelesninger/eksamen/tema" },
  },
  tma4412: {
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

/** The course whose lecture progress is used when no course is given. */
export const DEFAULT_LECTURE_SUBJECT_ID = "tdt4120";

/** The settings for a course. Unknown ids, including inherited names such as "constructor", get none. */
export function subjectConfig(subjectId: string | undefined): SubjectConfig {
  return subjectId !== undefined && Object.hasOwn(SUBJECT_CONFIG, subjectId) ? SUBJECT_CONFIG[subjectId] : {};
}
