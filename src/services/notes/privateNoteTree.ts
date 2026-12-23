import type { NoteFolder } from "./noteFoldersService";
import type { PrivateNoteSummary } from "./privateNotesService";
import { getChildFolders, getFolderAncestors } from "./folderTree";

/**
 * A subject in the app looks like a top folder in the private notes, also before anything is written in it. Its folder
 * in the database is made with the first note or folder. Until then, and after, the app knows it by this id.
 */
const PREFIX = "fag:";
export const subjectFolderId = (subjectId: string) => PREFIX + subjectId;
export const subjectOfFolder = (folderId: string) => folderId.startsWith(PREFIX) ? folderId.slice(PREFIX.length) : null;

export type PrivateSubject = { id: string; name: string; colorIndex: number };
export type PrivateTree = { folders: NoteFolder[]; notes: PrivateNoteSummary[] };

/** The stored rows with the subjects of the app as top folders, in the given order and before the person's own subjects. */
export function withSubjects(stored: PrivateTree, subjects: PrivateSubject[]): PrivateTree {
  const known = new Map(stored.folders.filter(folder => folder.subjectId).map(folder => [folder.id, subjectFolderId(folder.subjectId)]));
  const place = (id: string | null) => id && (known.get(id) ?? id);
  return {
    folders: [
      ...subjects.map((subject, sortOrder): NoteFolder => ({
        id: subjectFolderId(subject.id), parentId: null, subjectId: subject.id, name: subject.name, colorIndex: subject.colorIndex,
        sortOrder, createdAt: "", topicId: null, topicName: null,
      })),
      ...stored.folders.filter(folder => !folder.subjectId).map(folder => ({ ...folder, parentId: place(folder.parentId) })),
    ],
    notes: stored.notes.map(note => ({ ...note, folderId: place(note.folderId) })),
  };
}

/** The subjects of the app that have notes or folders. */
export function subjectsInUse({ folders, notes }: PrivateTree) {
  const used = new Set([...folders.map(folder => folder.parentId), ...notes.map(note => note.folderId)]);
  return folders.filter(folder => folder.subjectId && used.has(folder.id)).map(folder => folder.subjectId);
}

/** The subject a folder belongs to: the top folder above it, or the folder itself. */
export const topFolder = (folders: NoteFolder[], folderId: string | null) =>
  folderId === null ? undefined : getFolderAncestors(folders, folderId)[0] ?? folders.find(folder => folder.id === folderId);

/** One subject as its own tree, with the notes in the order the side panel shows them. */
export function insideSubject({ folders, notes }: PrivateTree, topId: string): PrivateTree {
  const inside: NoteFolder[] = [];
  const ordered: PrivateNoteSummary[] = [];
  const visit = (id: string) => {
    for (const child of getChildFolders(folders, id)) {
      inside.push(child);
      visit(child.id);
    }
    ordered.push(...notes.filter(note => note.folderId === id));
  };
  visit(topId);
  const lift = (id: string | null) => id === topId ? null : id;
  return {
    folders: inside.map(folder => ({ ...folder, parentId: lift(folder.parentId) })),
    notes: ordered.map(note => ({ ...note, folderId: lift(note.folderId) })),
  };
}
