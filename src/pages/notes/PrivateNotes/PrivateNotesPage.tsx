import "../../../components/notes/FolderLayout/FolderLayout.css";
import "./PrivateNotes.css";
import { useCallback, useContext, useMemo, useState } from "react";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { FolderPlus, Lock, Plus } from "lucide-react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { FolderBreadcrumbs } from "../../../components/notes/FolderBreadcrumbs/FolderBreadcrumbs";
import { FolderCard, type FolderStore } from "../../../components/notes/FolderCard/FolderCard";
import { FolderNameModal } from "../../../components/notes/FolderCard/FolderNameModal";
import { FolderNoteCard } from "../../../components/notes/FolderNoteCard/FolderNoteCard";
import type { NoteStore } from "../../../components/notes/NoteMenu/NoteMenu";
import { SubjectPageHeader } from "../../../components/subjects/SubjectPageHeader/SubjectPageHeader";
import { Alert } from "../../../components/ui/Alert/Alert";
import { Button } from "../../../components/ui/Button/Button";
import { getChildFolders, getFolderAncestors, getFolderDescendantIds } from "../../../services/notes/folderTree";
import { noteIdsWithDrafts } from "../../../services/notes/privateNoteDrafts";
import { removePrivateNote } from "../../../services/notes/privateNoteSession";
import { topFolder } from "../../../services/notes/privateNoteTree";
import {
  createPrivateFolder, createPrivateNote, deletePrivateFolder, movePrivateFolder,
  movePrivateNote, renamePrivateFolder, renamePrivateNote, UNTITLED, type PrivateNoteSummary,
} from "../../../services/notes/privateNotesService";
import { PRIVATE_NOTES_PATH, privateFolderPath, privateNotePath } from "./privateNotePaths";
import { usePrivateNotes } from "./privateNotesContext";

const FOLDER_COLORS = 5;
const RECENT_NOTES = 4;
const formatDate = (value: string) => new Date(value).toLocaleDateString("nb-NO", { day: "numeric", month: "long", year: "numeric" });

/** The overview of every subject with private notes, and the page for one subject or folder. */
export const PrivateNotesPage = () => {
  const { subjectId, folderId: openFolder } = useParams();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const userId = user?.id ?? "";
  const { folders, notes, subjectFolder, refresh } = usePrivateNotes();
  const folderId = openFolder ?? (subjectId ? subjectFolder : null);
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [isCreatingNote, setIsCreatingNote] = useState(false);
  const [createFailed, setCreateFailed] = useState(false);

  // Folders right below a subject get different colours. Folders further down keep the colour of the folder above.
  const newColor = useCallback((parentId: string | null) => {
    const parent = folders.find(item => item.id === parentId);
    return parent?.parentId ? parent.colorIndex : getChildFolders(folders, parentId).length % FOLDER_COLORS;
  }, [folders]);
  const folderStore = useMemo<FolderStore>(() => ({
    path: id => privateFolderPath(folders, id),
    create: (name, parentId) => createPrivateFolder(name, parentId, newColor(parentId)),
    rename: renamePrivateFolder,
    move: movePrivateFolder,
    remove: deletePrivateFolder,
  }), [folders, newColor]);
  const noteStore = useMemo<NoteStore>(() => ({
    loadFolders: async () => folders,
    move: movePrivateNote,
    rename: renamePrivateNote,
    remove: id => removePrivateNote(userId, id),
  }), [folders, userId]);

  const createNote = async () => {
    setIsCreatingNote(true);
    setCreateFailed(false);
    try {
      const id = await createPrivateNote(folderId);
      await refresh();
      navigate(privateNotePath(folders, { id, folderId }));
    } catch (error) {
      console.error("Kunne ikke opprette notatet:", error);
      setCreateFailed(true);
      setIsCreatingNote(false);
    }
  };

  const folder = folders.find(item => item.id === folderId);
  if (folderId && !folder) {
    return <main className="page-container">
      <FolderBreadcrumbs root={{ path: PRIVATE_NOTES_PATH, label: "Mine notater" }} folderPath={folderStore.path} ancestors={[]} current="Ukjent mappe" />
      <p>Fant ikke mappen.</p>
    </main>;
  }
  // An old address, or a folder that has been moved to another subject.
  if (folder && folderStore.path(folder.id) !== pathname) return <Navigate to={folderStore.path(folder.id) + search} replace />;

  const drafts = noteIdsWithDrafts(userId);
  const children = getChildFolders(folders, folderId);
  const countNotes = (id: string) => {
    const inside = getFolderDescendantIds(folders, id).add(id);
    return notes.filter(note => note.folderId && inside.has(note.folderId)).length;
  };
  // A note in a folder that no longer exists is shown on the overview, so it can never disappear.
  const known = new Set(folders.map(item => item.id));
  const here = notes.filter(note => (note.folderId && known.has(note.folderId) ? note.folderId : null) === folderId);
  const recent = folder ? [] : notes.filter(note => !here.includes(note))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, RECENT_NOTES);

  const noteList = (list: PrivateNoteSummary[]) => <div className="folder-notes-grid">
    {list.map(note => {
      const title = note.title || UNTITLED;
      const place = folder ? undefined : topFolder(folders, note.folderId)?.name;
      const description = drafts.has(note.id) ? "Har endringer som ikke er lagret ennå. Åpne notatet for å lagre dem."
        : [place, `Endret ${formatDate(note.updatedAt)}`].filter(Boolean).join(" · ");
      return <FolderNoteCard key={note.id} note={{ id: note.id, slug: note.id, title, description, folderId: note.folderId }}
        subjectId="" to={privateNotePath(folders, note)} privateStore={noteStore}
        onNoteChanged={() => void refresh()} />;
    })}
  </div>;

  const isSubject = folder?.parentId === null;
  const actions = <div className="folder-page-actions">
    <Button variant="quiet" onClick={() => setIsCreatingFolder(true)}>
      <FolderPlus size={20} /> {folder ? "Ny mappe" : "Nytt fag"}
    </Button>
    <Button onClick={() => void createNote()} disabled={isCreatingNote}>
      <Plus size={20} /> {isCreatingNote ? "Oppretter…" : "Nytt notat"}
    </Button>
  </div>;
  const hint = <span className="private-notes-hint"><Lock size={15} aria-hidden="true" /> Bare du kan se disse notatene.</span>;
  // In a subject of the app, the back link and the side panel already show the place.
  return <main className="page-container">
    {subjectId && isSubject ? <SubjectPageHeader subjectId={subjectId} title="Mine notater" description={hint} actions={actions} /> : <>
      {folder && !subjectId && <FolderBreadcrumbs root={{ path: PRIVATE_NOTES_PATH, label: "Mine notater" }} folderPath={folderStore.path}
        ancestors={getFolderAncestors(folders, folder.id)} current={folder.name} />}
      <div className="folder-page-header">
        <div>
          <h1>{folder ? folder.name : "Mine notater"}</h1>
          {!folder && hint}
        </div>
        {actions}
      </div>
    </>}

    {createFailed && <Alert>Kunne ikke opprette notatet. Sjekk nettforbindelsen og prøv igjen.</Alert>}

    {children.length > 0 && <section className="folder-subfolders" aria-label={folder ? "Mapper" : "Fag"}>
      <div className={folder ? "notes-folders" : "notes-folders private-notes-subjects"}>
        {children.map(child => <FolderCard key={child.id} folder={child} subjectId="" noteCount={countNotes(child.id)}
          allFolders={folders} privateStore={folderStore}
          onFolderCreated={() => void refresh()} onFolderUpdated={() => void refresh()} onFolderDeleted={() => void refresh()} />)}
      </div>
    </section>}

    {here.length > 0 && <section className="private-notes-section">
      {!folder && <h2>Uten fag</h2>}
      {noteList(here)}
    </section>}

    {recent.length > 0 && <section className="private-notes-section">
      <h2>Sist endret</h2>
      {noteList(recent)}
    </section>}

    {children.length === 0 && here.length === 0 && <p>{isSubject ? "Du har ingen notater i dette faget ennå." : folder ? "Denne mappen er tom."
      : "Du har ingen notater ennå. Lag et fag å samle dem i, eller begynn rett på et nytt notat."}</p>}

    {isCreatingFolder && <FolderNameModal label={folder ? "Ny mappe" : "Nytt fag"} title={folder ? `Opprett i ${folder.name}` : "Opprett fag"}
      fieldLabel={folder ? "Mappenavn" : "Navn på faget"} initialName="" submitLabel={folder ? "Opprett mappe" : "Opprett fag"}
      savingLabel="Oppretter…" errorMessage="Kunne ikke opprette. Prøv igjen."
      onSave={async name => {
        await createPrivateFolder(name, folderId, newColor(folderId));
        await refresh();
        setIsCreatingFolder(false);
      }}
      onClose={() => setIsCreatingFolder(false)} />}
  </main>;
};
