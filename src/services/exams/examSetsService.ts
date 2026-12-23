import { supabase } from "../../lib/supabase";
import type { ExamSet, TaskSolution } from "../../components/exams/examSet/examSetModel";

// Lagrede eksamenssett («set:»). Oppgavene kommer uten fasit. Fasit og løsning gis først når forsøket er levert.

async function call<T>(name: string, args: Record<string, unknown>, fallback: string): Promise<T> {
  const { data, error } = await supabase.rpc(name, args);
  if (error) throw new Error(error.message || fallback);
  return data as T;
}

export const isStoredSet = (examRef: string): boolean => examRef.startsWith("set:");

export const getExamSet = (examRef: string) =>
  call<ExamSet>("get_exam_set", { p_exam_ref: examRef }, "Kunne ikke hente eksamenssettet.");

export const getExamSetSolution = (examRef: string, taskKey: string) =>
  call<TaskSolution>("get_exam_set_solution", { p_exam_ref: examRef, p_task_key: taskKey }, "Kunne ikke hente løsningsforslaget.");

/** Kriteriene koden oppfyller. Serveren regner ut poengene. Null fjerner vurderingen. */
export const setExamCriteria = (attemptId: string, taskKey: string, met: number[] | null) =>
  call<number | null>("set_exam_criteria", { p_attempt_id: attemptId, p_task_key: taskKey, p_met: met }, "Kunne ikke lagre egenvurderingen.");
