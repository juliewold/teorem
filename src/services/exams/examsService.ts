import { supabase } from "../../lib/supabase";
import { discardUploads, removeFiles, safeFileName, uploadFile } from "../media/fileStorage";

export type DatabaseExam = {
  id: string;
  subjectId: string;
  title: string;
  semester: string;
  year: number;
  relevantTasks: string[];
  /** Original exam duration. Null until an admin registers it; simulation requires it. */
  durationMinutes: number | null;
  examFilePath: string | null;
  solutionFilePath: string | null;
  mySolutionFilePath: string | null;
  createdAt: string;
};

function mapDatabaseExam(exam: {
  id: string;
  subject_id: string;
  title: string;
  semester: string;
  year: number;
  relevant_tasks: string[] | null;
  duration_minutes: number | null;
  exam_file_path: string | null;
  solution_file_path: string | null;
  my_solution_file_path: string | null;
  created_at: string;
}): DatabaseExam {
  return {
    id: exam.id,
    subjectId: exam.subject_id,
    title: exam.title,
    semester: exam.semester,
    year: exam.year,
    relevantTasks: exam.relevant_tasks ?? [],
    durationMinutes: exam.duration_minutes,
    examFilePath: exam.exam_file_path,
    solutionFilePath: exam.solution_file_path,
    mySolutionFilePath: exam.my_solution_file_path,
    createdAt: exam.created_at,
  };
}

export async function getExamsBySubject(
  subjectId: string,
): Promise<DatabaseExam[]> {
  const { data, error } = await supabase
    .from("exams")
    .select("*")
    .eq("subject_id", subjectId)
    .order("year", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []).map(mapDatabaseExam);
}

export async function createExam(
  subjectId: string,
  title: string,
  semester: string,
  year: number,
  relevantTasks: string[],
  examFilePath: string | null,
  solutionFilePath: string | null,
  mySolutionFilePath: string | null,
  durationMinutes: number | null,
): Promise<void> {
  const { error } = await supabase.from("exams").insert({
    duration_minutes: durationMinutes,
    subject_id: subjectId,
    title,
    semester,
    year,
    relevant_tasks: relevantTasks,
    exam_file_path: examFilePath,
    solution_file_path: solutionFilePath,
    my_solution_file_path: mySolutionFilePath,
  });

  if (error) {
    throw error;
  }
}

export async function updateExam(
  id: string,
  title: string,
  semester: string,
  year: number,
  relevantTasks: string[],
  examFilePath: string | null,
  solutionFilePath: string | null,
  mySolutionFilePath: string | null,
  durationMinutes: number | null,
): Promise<void> {
  const { error } = await supabase
    .from("exams")
    .update({
      duration_minutes: durationMinutes,
      title,
      semester,
      year,
      relevant_tasks: relevantTasks,
      exam_file_path: examFilePath,
      solution_file_path: solutionFilePath,
      my_solution_file_path: mySolutionFilePath,
    })
    .eq("id", id);

  if (error) {
    throw error;
  }
}

export async function deleteExam(id: string): Promise<void> {
  const { error } = await supabase.from("exams").delete().eq("id", id);

  if (error) {
    throw error;
  }
}

// Egen funksjon for iPad-PDF-en, så den kan oppdateres uten å sende de andre filene på nytt.
async function setExamMySolutionFilePath(
  id: string,
  mySolutionFilePath: string,
): Promise<void> {
  const { error } = await supabase
    .from("exams")
    .update({ my_solution_file_path: mySolutionFilePath })
    .eq("id", id);

  if (error) {
    throw error;
  }
}

export type ExamFileType = "oppgavesett" | "losningsforslag" | "min-besvarelse";

/** Laster opp en ny PDF i mappen til eksamenen og returnerer filstien. Eksisterende filer slettes ikke. */
export async function uploadExamFile(
  exam: { subjectId: string; year: number | string; semester: string },
  file: File,
  fileType: ExamFileType,
): Promise<string> {
  const filePath =
    `${exam.subjectId}/eksamener/${exam.year}-${safeFileName(exam.semester)}` +
    `/${fileType}-${Date.now()}-${safeFileName(file.name)}`;

  await uploadFile("pdfs", filePath, file);
  return filePath;
}

// Laster opp ny iPad-PDF og lagrer stien på eksamen. Hvis lagringen feiler, fjernes bare den
// nyopplastede filen. Den gamle PDF-en røres ikke, slik at ingen løsning går tapt.
export async function replaceExamMySolutionPdf(
  exam: { id: string; subjectId: string; year: number; semester: string },
  file: File,
): Promise<string> {
  const filePath = await uploadExamFile(exam, file, "min-besvarelse");

  try {
    await setExamMySolutionFilePath(exam.id, filePath);
  } catch (error) {
    await discardUploads("pdfs", [filePath]);
    throw error;
  }

  return filePath;
}

export type RemoveExamPdfResult = {
  // Filen er slettet fra lagringen. False betyr at den er beholdt, og warning forklarer hvorfor.
  storageRemoved: boolean;
  warning: string | null;
};

// Filstier som er trygge å bruke i en PostgREST-filter-streng. Andre stier beholdes uten sletting.
const SAFE_STORAGE_PATH = /^[a-z0-9._/-]+$/;

// Fjerner iPad-PDF-en fra eksamenen. Bare my_solution_file_path endres. Oppgavesettet, løsningsforslaget,
// notatene og fremdriften berøres ikke. Lagringsfilen slettes bare hvis ingen andre rader bruker stien.
export async function removeExamMySolutionPdf(exam: {
  id: string;
  mySolutionFilePath: string;
}): Promise<RemoveExamPdfResult> {
  const path = exam.mySolutionFilePath;

  // Oppdateringen gjelder bare hvis stien fortsatt er den samme. Da slettes ikke en nyere opplasting ved et uhell.
  const { data, error } = await supabase
    .from("exams")
    .update({ my_solution_file_path: null })
    .eq("id", exam.id)
    .eq("my_solution_file_path", path)
    .select("id");

  if (error) {
    throw error;
  }

  if (!data || data.length === 0) {
    throw new Error("Kunne ikke slette PDF-en. Kontroller at du er admin, og last siden på nytt.");
  }

  if (!SAFE_STORAGE_PATH.test(path)) {
    return {
      storageRemoved: false,
      warning: "PDF-en er fjernet fra eksamenen. Filen er beholdt i lagringen fordi stien ikke kunne kontrolleres.",
    };
  }

  const [examRefs, pdfRefs] = await Promise.all([
    supabase
      .from("exams")
      .select("id")
      .or(`exam_file_path.eq.${path},solution_file_path.eq.${path},my_solution_file_path.eq.${path}`),
    supabase.from("pdfs").select("id").eq("file_path", path),
  ]);

  if (examRefs.error || pdfRefs.error) {
    return {
      storageRemoved: false,
      warning: "PDF-en er fjernet fra eksamenen. Filen er beholdt fordi bruken ikke kunne kontrolleres.",
    };
  }

  if ((examRefs.data?.length ?? 0) > 0 || (pdfRefs.data?.length ?? 0) > 0) {
    return {
      storageRemoved: false,
      warning: "PDF-en er fjernet fra eksamenen. Filen er beholdt fordi den brukes andre steder.",
    };
  }

  try {
    await removeFiles("pdfs", [path]);
  } catch {
    return {
      storageRemoved: false,
      warning: "PDF-en er fjernet fra eksamenen, men filen i lagringen kunne ikke slettes.",
    };
  }

  return { storageRemoved: true, warning: null };
}
