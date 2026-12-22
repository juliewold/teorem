import { supabase } from "../../lib/supabase";
import type { StudyBucket } from "./privateStorage";

/** A file name with only a–z, 0–9, dots and hyphens, so it is safe in a storage path. */
export const safeFileName = (name: string) =>
  name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9.-]/g, "");

/** Uploads a new file. Never replaces an existing one. Who may upload is decided by the storage rules. */
export async function uploadFile(bucket: StudyBucket, path: string, file: File) {
  const { error } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type || undefined, upsert: false });
  if (error) throw error;
}

export async function removeFiles(bucket: StudyBucket, paths: string[]) {
  if (paths.length === 0) return;
  const { error } = await supabase.storage.from(bucket).remove(paths);
  if (error) throw error;
}

/** Cleans up new uploads after another step failed. A failure here is logged, so the first error is the one shown. */
export async function discardUploads(bucket: StudyBucket, paths: string[]) {
  await removeFiles(bucket, paths).catch((error: unknown) => console.error("Kunne ikke fjerne opplastede filer:", error));
}
