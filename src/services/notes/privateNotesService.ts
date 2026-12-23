import { supabase } from "../../lib/supabase";
import { allRows } from "../../lib/allRows";
import { discardUploads } from "../media/fileStorage";
import { getNoteImage } from "../media/privateStorage";
import type { NoteFolder } from "./noteFoldersService";
import type { PrivateNoteText } from "./privateNoteDrafts";
import { subjectOfFolder } from "./privateNoteTree";
import { subjects } from "../../subjects/registry";

/**
 * The administrator's own notes. They live in their own tables and bucket, and never in the course content. The database
 * gives access only to the owner, so no query here has to filter on the user.
 */
export type PrivateNoteSummary = { id: string; folderId: string | null; title: string; createdAt: string; updatedAt: string };
export type PrivateNote = PrivateNoteText & { id: string; folderId: string | null; revision: number };

export const UNTITLED = "Uten tittel";

type FolderRow = { id: string; parent_id: string | null; subject_id: string | null; name: string; color_index: number; created_at: string };
const folderColumns = "id, parent_id, subject_id, name, color_index, created_at";
// Private folders use the same cards and folder tree as the course folders. Only the top folder of a subject has a subject.
const toFolder = (row: FolderRow): NoteFolder => ({
  id: row.id, parentId: row.parent_id, name: row.name, colorIndex: row.color_index, createdAt: row.created_at,
  subjectId: row.subject_id ?? "", topicId: null, topicName: null,
});

export async function getPrivateFolders(): Promise<NoteFolder[]> {
  const rows = await allRows<FolderRow>((from, to) =>
    supabase.from("private_note_folders").select(folderColumns).order("created_at").order("id").range(from, to));
  return rows.map(toFolder);
}

async function findSubjectFolder(subjectId: string): Promise<string | undefined> {
  const { data, error } = await supabase.from("private_note_folders").select("id").eq("subject_id", subjectId).maybeSingle();
  if (error) throw error;
  return data?.id;
}

/** The stored folder for a place in the tree. The folder of a subject is made the first time something is put there. */
async function storedFolder(folderId: string | null): Promise<string | null> {
  const subjectId = folderId && subjectOfFolder(folderId);
  if (!subjectId) return folderId;
  const found = await findSubjectFolder(subjectId);
  if (found) return found;
  const name = subjects.find(subject => subject.id === subjectId)?.code ?? subjectId.toUpperCase();
  const { data, error } = await supabase.from("private_note_folders").insert({ name, subject_id: subjectId }).select("id").single();
  // 23505: made at the same time in another tab.
  const other = error?.code === "23505" ? await findSubjectFolder(subjectId) : undefined;
  if (other) return other;
  if (error) throw error;
  return data.id;
}

export async function createPrivateFolder(name: string, parentId: string | null, colorIndex = 0): Promise<NoteFolder> {
  const { data, error } = await supabase.from("private_note_folders")
    .insert({ name, parent_id: await storedFolder(parentId), color_index: colorIndex }).select(folderColumns).single();
  if (error) throw error;
  return toFolder(data);
}

// An update that the database rules stop is not an error, only an empty answer.
async function requireRow(request: PromiseLike<{ data: { id: string }[] | null; error: unknown }>) {
  const { data, error } = await request;
  if (error) throw error;
  if (!data?.length) throw new Error("Endringen ble ikke lagret. Last inn siden på nytt.");
}

export const renamePrivateFolder = (id: string, name: string) =>
  requireRow(supabase.from("private_note_folders").update({ name }).eq("id", id).select("id"));

export const movePrivateFolder = async (id: string, parentId: string | null) =>
  requireRow(supabase.from("private_note_folders").update({ parent_id: await storedFolder(parentId) }).eq("id", id).select("id"));

/** The contents move up one level. */
export async function deletePrivateFolder(id: string) {
  const { error } = await supabase.rpc("delete_private_note_folder", { p_folder_id: id });
  if (error) throw error;
}

/** Newest first. */
export async function getPrivateNotes(): Promise<PrivateNoteSummary[]> {
  const rows = await allRows<{ id: string; folder_id: string | null; title: string; created_at: string; updated_at: string }>((from, to) =>
    supabase.from("private_notes").select("id, folder_id, title, created_at, updated_at").order("created_at", { ascending: false }).order("id").range(from, to));
  return rows.map(row => ({ id: row.id, folderId: row.folder_id, title: row.title, createdAt: row.created_at, updatedAt: row.updated_at }));
}

export async function getPrivateNote(id: string): Promise<PrivateNote | null> {
  const { data, error } = await supabase.from("private_notes").select("id, folder_id, title, content, revision").eq("id", id).maybeSingle();
  if (error) throw error;
  return data && { id: data.id, folderId: data.folder_id, title: data.title, content: data.content, revision: data.revision };
}

export async function createPrivateNote(folderId: string | null, text: PrivateNoteText = { title: "", content: "" }): Promise<string> {
  const { data, error } = await supabase.from("private_notes")
    .insert({ folder_id: await storedFolder(folderId), title: text.title, content: text.content }).select("id").single();
  if (error) throw error;
  return data.id;
}

/** Saves only over the revision the text was written on. Returns null when the note has changed since. */
export async function savePrivateNote(id: string, text: PrivateNoteText, revision: number): Promise<{ revision: number } | null> {
  const { data, error } = await supabase.from("private_notes").update({ title: text.title, content: text.content })
    .eq("id", id).eq("revision", revision).select("revision");
  if (error) throw error;
  return data?.[0] ?? null;
}

export const renamePrivateNote = (id: string, title: string) =>
  requireRow(supabase.from("private_notes").update({ title }).eq("id", id).select("id"));

export const movePrivateNote = async (id: string, folderId: string | null) =>
  requireRow(supabase.from("private_notes").update({ folder_id: await storedFolder(folderId) }).eq("id", id).select("id"));

/** Deletes the note, and then its images unless another private note also uses them. */
export async function deletePrivateNote(id: string) {
  const note = await getPrivateNote(id);
  await requireRow(supabase.from("private_notes").delete().eq("id", id).select("id"));
  const images = new Set<string>();
  new DOMParser().parseFromString(note?.content ?? "", "text/html").querySelectorAll("img").forEach(image => {
    const stored = getNoteImage(image.getAttribute("src") ?? "");
    if (stored?.bucket === "private-notes") images.add(stored.path);
  });
  const unused: string[] = [];
  for (const path of images) {
    const { data, error } = await supabase.from("private_notes").select("id").like("content", `%${path}%`).limit(1);
    if (!error && data?.length === 0) unused.push(path);
  }
  if (unused.length) await discardUploads("private-notes", unused);
}

/** The session is gone or no longer valid. Trying again does not help before a new sign-in. */
export const isAccessError = (error: unknown) => {
  const { code, message } = (error ?? {}) as { code?: string; message?: string };
  return code === "42501" || code === "SIGNED_OUT" || /^PGRST30[0-3]$/.test(code ?? "") || /jwt/i.test(message ?? "");
};
