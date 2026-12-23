import type { NoteFolder } from "../../../services/notes/noteFoldersService";
import { subjectFolderId, topFolder } from "../../../services/notes/privateNoteTree";

export const PRIVATE_NOTES_PATH = "/mine-notater";

/** Notes in a subject of the app have their address under that subject. All others are under /mine-notater. */
export const privateBase = (folders: NoteFolder[], folderId: string | null) => {
  const subjectId = topFolder(folders, folderId)?.subjectId;
  return subjectId ? `/fag/${encodeURIComponent(subjectId)}${PRIVATE_NOTES_PATH}` : PRIVATE_NOTES_PATH;
};

export const privateFolderPath = (folders: NoteFolder[], folderId: string) => {
  const base = privateBase(folders, folderId);
  const isSubject = folders.some(folder => folder.id === folderId && folder.subjectId && folder.id === subjectFolderId(folder.subjectId));
  return isSubject ? base : `${base}/mappe/${folderId}`;
};

export const privateNotePath = (folders: NoteFolder[], note: { id: string; folderId: string | null }) =>
  `${privateBase(folders, note.folderId)}/${note.id}`;
