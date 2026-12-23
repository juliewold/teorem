import { supabase } from "../../lib/supabase";
import { uploadFile } from "../media/fileStorage";
import { noteImageReference, type NoteImageBucket } from "../media/privateStorage";

export const noteImageTypes = ["image/png", "image/jpeg", "image/webp", "image/gif"];
export const MAX_NOTE_IMAGE_BYTES = 10 * 1024 * 1024;

/** Stores an image in the signed-in user's own folder. Returns its permanent reference and its storage path. */
export async function storeNoteImage(file: File, bucket: NoteImageBucket = "note-images"): Promise<{ url: string; path: string }> {
  if (!noteImageTypes.includes(file.type)) throw Error("Bruk PNG, JPEG, WebP eller GIF.");
  if (file.size > MAX_NOTE_IMAGE_BYTES) throw Error("Hvert bilde må være under 10 MB.");
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) throw error;
  if (!user) throw Error("Du må være logget inn for å laste opp bilder.");
  const path = `${user.id}/${crypto.randomUUID()}.${file.type.split("/")[1]}`;
  await uploadFile(bucket, path, file);
  return { path, url: noteImageReference(path, bucket) };
}
