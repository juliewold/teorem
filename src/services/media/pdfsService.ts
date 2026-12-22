import { supabase } from "../../lib/supabase";
import { allRows } from "../../lib/allRows";
import { discardUploads, removeFiles, safeFileName, uploadFile } from "./fileStorage";

export type DatabasePdf = {
  id: string;
  subjectId: string;
  title: string;
  category: string;
  filePath: string;
  createdAt: string;

  subtopicId: string | null;
  subtopicName: string | null;
  topicId: string | null;
  topicName: string | null;
  summaryNoteId: string | null;
};

type TopicRelation = {
  id: string;
  name: string;
};

type SubtopicRelation = {
  name: string;
  topic_id: string;
  topics: TopicRelation | TopicRelation[] | null;
};

type PdfRow = {
  id: string;
  subject_id: string;
  title: string;
  category: string;
  file_path: string;
  created_at: string;
  topic_id: string | null;
  direct_topic: TopicRelation | TopicRelation[] | null;
  subtopic_id: string | null;
  subtopics: SubtopicRelation | SubtopicRelation[] | null;
  summary_note_id: string | null;
};

const pdfSelect = `
  id,
  subject_id,
  title,
  category,
  file_path,
  created_at,
  topic_id,
  direct_topic:topics!pdfs_topic_subject_fkey (id, name),
  subtopic_id,
  summary_note_id,
  subtopics (
    name,
    topic_id,
    topics (
      id,
      name
    )
  )
`;

const getFirstRelation = <T>(relation: T | T[] | null): T | null => {
  if (Array.isArray(relation)) {
    return relation[0] ?? null;
  }

  return relation;
};

const mapPdf = (pdf: PdfRow): DatabasePdf => {
  const subtopic = getFirstRelation(pdf.subtopics);

  const topic = subtopic ? getFirstRelation(subtopic.topics) : getFirstRelation(pdf.direct_topic);

  return {
    id: pdf.id,
    subjectId: pdf.subject_id,
    title: pdf.title,
    category: pdf.category,
    filePath: pdf.file_path,
    createdAt: pdf.created_at,

    subtopicId: pdf.subtopic_id,
    subtopicName: subtopic?.name ?? null,
    topicId: subtopic?.topic_id ?? pdf.topic_id,
    topicName: topic?.name ?? null,
    summaryNoteId: pdf.summary_note_id,
  };
};

export async function getPdfsBySubject(
  subjectId: string,
): Promise<DatabasePdf[]> {
  const data = await allRows((from, to) => supabase
    .from("pdfs")
    .select(pdfSelect)
    .eq("subject_id", subjectId)
    .order("created_at", { ascending: true }).order("id")
    .range(from, to));

  return (data as PdfRow[]).map(mapPdf);
}

export async function getAllPdfs(): Promise<DatabasePdf[]> {
  const data = await allRows((from, to) => supabase
    .from("pdfs")
    .select(pdfSelect)
    .order("created_at", { ascending: false }).order("id")
    .range(from, to));

  return (data as PdfRow[]).map(mapPdf);
}

export async function getPdfById(pdfId: string): Promise<DatabasePdf | null> {
  const { data, error } = await supabase
    .from("pdfs")
    .select(pdfSelect)
    .eq("id", pdfId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (!data) {
    return null;
  }

  return mapPdf(data as PdfRow);
}

export function pdfPlacementColumns(topicId: string, subtopicId: string) {
  return {
    topic_id: subtopicId ? null : topicId || null,
    subtopic_id: subtopicId || null,
  };
}

/** Uploads a PDF and registers it. The file is removed again if it cannot be registered. */
export async function createPdf(pdf: {
  subjectId: string; topicId: string; subtopicId: string; title: string; category: string; file: File;
}) {
  const filePath = `${pdf.subjectId}/${pdf.category}/${Date.now()}-${safeFileName(pdf.file.name)}`;
  await uploadFile("pdfs", filePath, pdf.file);

  const { error } = await supabase.from("pdfs").insert({
    subject_id: pdf.subjectId,
    ...pdfPlacementColumns(pdf.topicId, pdf.subtopicId),
    title: pdf.title,
    category: pdf.category,
    file_path: filePath,
  });
  if (error) {
    await discardUploads("pdfs", [filePath]);
    throw error;
  }
}

export async function updatePdfPlacement(
  pdfId: string,
  topicId: string,
  subtopicId: string,
): Promise<DatabasePdf> {
  const { data, error } = await supabase
    .from("pdfs")
    .update(pdfPlacementColumns(topicId, subtopicId))
    .eq("id", pdfId)
    .select(pdfSelect)
    .single();

  if (error) {
    throw error;
  }

  return mapPdf(data as PdfRow);
}

export async function updatePdfTitle(pdfId: string, title: string) {
  const { error } = await supabase
    .from("pdfs")
    .update({ title })
    .eq("id", pdfId);

  if (error) {
    throw error;
  }
}

export async function deletePdf(pdfId: string, filePath: string) {
  await removeFiles("pdfs", [filePath]);

  const { error: databaseError } = await supabase
    .from("pdfs")
    .delete()
    .eq("id", pdfId);

  if (databaseError) {
    throw databaseError;
  }
}

export async function updatePdfSummaryNote(
  pdfId: string,
  summaryNoteId: string | null,
): Promise<void> {
  const { error } = await supabase
    .from("pdfs")
    .update({
      summary_note_id: summaryNoteId,
    })
    .eq("id", pdfId);

  if (error) {
    throw error;
  }
}
