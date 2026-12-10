import { BookOpen, Brain, ClipboardList, FileText, Network, GraduationCap, ListChecks, Video } from "lucide-react";
import { hasLectureModule, hasStaticLectures } from "../services/subjects/subjectContent";

export function getSubjectFeatures(subjectId: string) {
  // The algorithm bank and exam bank exist only for TDT4120 (the subject with static lectures).
  const lectures = hasStaticLectures(subjectId);
  const modules = hasLectureModule(subjectId);
  return [
    { id: "curriculum", title: "Pensumgjennomgang", icon: ClipboardList, path: modules ? "forelesninger" : "tema", description: lectures
      ? "Forstå pensum steg for steg med figurer, forklaringer og interaktive simuleringer."
      : modules
        ? "Forstå pensum steg for steg med figurer og forklaringer."
        : "Utforsk publiserte temaer og undertemaer i faget.", group: "studiemateriale" },
    { id: "notes", title: "Notater", icon: BookOpen, path: "notater", description: "Les fagnotater og sammendrag.", group: "studiemateriale" },
    { id: "pdfs", title: "Forelesningsnotater", icon: FileText, path: "pdfs", description: "Finn forelesningsnotater og presentasjoner.", group: "studiemateriale" },
    { id: "videos", title: "Videoer", icon: Video, path: "videoer", description: "Finn videoer til fagets temaer.", group: "studiemateriale" },
    { id: "practice", title: "Oppgaver", icon: ListChecks, path: "oppgaver", description: "Øv med flervalg og tallsvar.", group: "oving" },
    { id: "flashcards", title: "Flashcards", icon: Brain, path: "flashcards", description: "Repeter begreper med flashcards.", group: "oving" },
    { id: "exams", title: "Tidligere eksamener", icon: GraduationCap, path: "eksamen", description: "Finn tidligere eksamener og se oppgaveoversikten.", group: "oving" },
    ...(lectures ? [
      { id: "algorithm_bank", title: "Algoritmebanken", icon: Network, path: "forelesninger/alg", description: "Utforsk algoritmer, kjøretider og simuleringer.", group: "studiemateriale" },
      { id: "exam_bank", title: "Eksamensbanken", icon: FileText, path: "forelesninger/bank", description: "Øv på tidligere eksamensoppgaver etter tema eller eksamenssett.", group: "oving" },
    ] as const : []),
    { id: "study", title: "Studieplan og bøker", icon: ClipboardList, path: "studieplan", description: "Finn studieplan og bøker for faget.", group: "studiemateriale" },
  ] as const;
}

export type SubjectFeatureId = ReturnType<typeof getSubjectFeatures>[number]["id"];

export function getFeatureForPath(subjectId: string, path: string): SubjectFeatureId | undefined {
  const [section, child] = path.toLowerCase().split("/");
  if (section === "tema") return "curriculum";
  if (section === "bok") return "study";
  const features = getSubjectFeatures(subjectId);
  if (section === "forelesninger") {
    return features.find(feature => feature.path === `forelesninger/${child}`)?.id ?? "curriculum";
  }
  return features.find(feature => feature.path === section)?.id;
}
