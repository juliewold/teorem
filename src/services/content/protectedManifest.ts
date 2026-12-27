// Lecture modules that are not public files. The build removes them from dist and publishes them to the database,
// where study_access.can_read_item decides who may read them. A lecture is protected by listing it here and nowhere else.
export type ProtectedModule = {
  subjectId: string;
  featureId: string;
  itemId: string;
  // The source file that holds the lecture's components (exports `content`). Read by the build only.
  entry: string;
};

export const PROTECTED_MODULES = {
  "tdt4109/f2": {
    subjectId: "tdt4109",
    featureId: "curriculum",
    itemId: "f2",
    entry: "src/subjects/tdt4109/lectures/forelesning-02/content.tsx",
  },
  "tdt4109/f3": {
    subjectId: "tdt4109",
    featureId: "curriculum",
    itemId: "f3",
    entry: "src/subjects/tdt4109/lectures/forelesning-03/content.tsx",
  },
  "tdt4109/f4": {
    subjectId: "tdt4109",
    featureId: "curriculum",
    itemId: "f4",
    entry: "src/subjects/tdt4109/lectures/forelesning-04/content.tsx",
  },
  "tdt4109/f5": {
    subjectId: "tdt4109",
    featureId: "curriculum",
    itemId: "f5",
    entry: "src/subjects/tdt4109/lectures/forelesning-05/content.tsx",
  },
  "tdt4109/f6": {
    subjectId: "tdt4109",
    featureId: "curriculum",
    itemId: "f6",
    entry: "src/subjects/tdt4109/lectures/forelesning-06/content.tsx",
  },
  "tdt4109/f7": {
    subjectId: "tdt4109",
    featureId: "curriculum",
    itemId: "f7",
    entry: "src/subjects/tdt4109/lectures/forelesning-07/content.tsx",
  },
  "tdt4109/f8": {
    subjectId: "tdt4109",
    featureId: "curriculum",
    itemId: "f8",
    entry: "src/subjects/tdt4109/lectures/forelesning-08/content.tsx",
  },
  "tdt4109/f9": {
    subjectId: "tdt4109",
    featureId: "curriculum",
    itemId: "f9",
    entry: "src/subjects/tdt4109/lectures/forelesning-09/content.tsx",
  },
  "tdt4109/f10": {
    subjectId: "tdt4109",
    featureId: "curriculum",
    itemId: "f10",
    entry: "src/subjects/tdt4109/lectures/forelesning-10/content.tsx",
  },
  "tdt4109/f11": {
    subjectId: "tdt4109",
    featureId: "curriculum",
    itemId: "f11",
    entry: "src/subjects/tdt4109/lectures/forelesning-11/content.tsx",
  },
  "tdt4109/f12": {
    subjectId: "tdt4109",
    featureId: "curriculum",
    itemId: "f12",
    entry: "src/subjects/tdt4109/lectures/forelesning-12/content.tsx",
  },
  "tdt4109/f1": {
    subjectId: "tdt4109",
    featureId: "curriculum",
    itemId: "f1",
    entry: "src/subjects/tdt4109/lectures/forelesning-01/content.tsx",
  },
} satisfies Record<string, ProtectedModule>;
