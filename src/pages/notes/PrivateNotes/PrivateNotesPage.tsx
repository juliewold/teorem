import "../../../components/notes/FolderLayout/FolderLayout.css";
import "./PrivateNotes.css";
import { useCallback, useContext, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FolderPlus, Lock, Plus } from "lucide-react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { FolderBreadcrumbs } from "../../../components/notes/FolderBreadcrumbs/FolderBreadcrumbs";
import { FolderCard, type FolderStore } from "../../../components/notes/FolderCard/FolderCard";
import { FolderNameModal } from "../../../components/notes/FolderCard/FolderNameModal";
import { FolderNoteCard } from "../../../components/notes/FolderNoteCard/FolderNoteCard";
import type { NoteStore } from "../../../components/notes/NoteMenu/NoteMenu";
import { Alert } from "../../../components/ui/Alert/Alert";
import { Button } from "../../../components/ui/Button/Button";
import { useLoadedData } from "../../../hooks/useLoadedData";
import { getChildFolders, getFolderAncestors, getFolderDescendantIds } from "../../../services/notes/folderTree";
import { noteIdsWithDrafts } from "../../../services/notes/privateNoteDrafts";
import { removePrivateNote, settleSaves } from "../../../services/notes/privateNoteSession";
import {
  createPrivateFolder, createPrivateNote, deletePrivateFolder, getPrivateFolders, getPrivateNotes, movePrivateFolder,
  movePrivateNote, renamePrivateFolder, renamePrivateNote, UNTITLED, type PrivateNoteSummary,
} from "../../../services/notes/privateNotesService";
import { PRIVATE_NOTES_PATH, privateFolderPath, privateNotePath } from "./privateNotePaths";

const FOLDER_COLORS = 5;
const RECENT_NOTES = 4;
const formatDate = (value: string) => new Date(value).toLocaleDateString("nb-NO", { day: "numeric", month: "long", year: "numeric" });

const loadNotes = async () => {
  await settleSaves();
  const [folders, notes] = await Promise.all([getPrivateFolders(), getPrivateNotes()]);
  return { folders, notes };
};

/** The overview of the administrator's own subjects, and the page for one of their folders. */
export const PrivateNotesPage = () => {
  const { folderId = null } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const userId = user?.id ?? "";
  const { status, value, reload, change } = useLoadedData(userId || null, loadNotes);
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [isCreatingNote, setIsCreatingNote] = useState(false);
  const [createFailed, setCreateFailed] = useState(false);

  const folderStore = useMemo<FolderStore>(() => ({
    path: privateFolderPath,
    create: (name, parentId) => createPrivateFolder(name, parentId),
    rename: renamePrivateFolder,
    move: movePrivateFolder,
    remove: deletePrivateFolder,
  }), []);
  const noteStore = useMemo<NoteStore>(() => ({
    loadFolders: getPrivateFolders,
    move: movePrivateNote,
    rename: renamePrivateNote,
    remove: id => removePrivateNote(userId, id),
  }), [userId]);

  const createNote = useCallback(async () => {
    setIsCreatingNote(true);
    setCreateFailed(false);
    try {
      navigate(privateNotePath(await createPrivateNote(folderId)));
    } catch (error) {
      console.error("Kunne ikke opprette notatet:", error);
      setCreateFailed(true);
      setIsCreatingNote(false);
    }
  }, [folderId, navigate]);

  if (status === "error") {
    return <main className="page-container">
      <h1>Mine notater</h1>
      <Alert>Kunne ikke hente notatene dine.</Alert>
      <Button onClick={reload}>Prøv igjen</Button>
    </main>;
  }
  if (!value) return <main className="page-container"><LoadingPlaceholder label="Laster notatene dine…" /></main>;

  const { folders, notes } = value;
  const folder = folders.find(item => item.id === folderId);
  if (folderId && !folder) {
    return <main className="page-container">
      <FolderBreadcrumbs root={{ path: PRIVATE_NOTES_PATH, label: "Mine notater" }} folderPath={privateFolderPath} ancestors={[]} current="Ukjent mappe" />
      <p>Fant ikke mappen.</p>
    </main>;
  }

  const drafts = noteIdsWithDrafts(userId);
  const children = getChildFolders(folders, folderId);
  const countNotes = (id: string) => {
    const inside = getFolderDescendantIds(folders, id).add(id);
    return notes.filter(note => note.folderId && inside.has(note.folderId)).length;
  };
  // Newest first. A note in a folder that no longer exists is shown on the overview, so it can never disappear.
  const known = new Set(folders.map(item => item.id));
  const here = notes.filter(note => (note.folderId && known.has(note.folderId) ? note.folderId : null) === folderId).reverse();
  const recent = folder ? [] : notes.filter(note => !here.includes(note))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, RECENT_NOTES);

  const noteList = (list: PrivateNoteSummary[]) => <div className="folder-notes-grid">
    {list.map(note => {
      const title = note.title || UNTITLED;
      const place = folder ? undefined : folders.find(item => item.id === note.folderId)?.name;
      const description = drafts.has(note.id) ? "Har endringer som ikke er lagret ennå. Åpne notatet for å lagre dem."
        : [place, `Endret ${formatDate(note.updatedAt)}`].filter(Boolean).join(" · ");
      return <FolderNoteCard key={note.id} note={{ id: note.id, slug: note.id, title, description, folderId: note.folderId }}
        subjectId="" to={privateNotePath(note.id)} privateStore={noteStore}
        onNoteChanged={reload} />;
    })}
  </div>;

  return <main className="page-container">
    {folder && <FolderBreadcrumbs root={{ path: PRIVATE_NOTES_PATH, label: "Mine notater" }} folderPath={privateFolderPath}
      ancestors={getFolderAncestors(folders, folder.id)} current={folder.name} />}

    <div className="folder-page-header">
      <div>
        <h1>{folder ? folder.name : "Mine notater"}</h1>
        {!folder && <p className="private-notes-hint"><Lock size={15} aria-hidden="true" /> Bare du kan se disse notatene.</p>}
      </div>
      <div className="folder-page-actions">
        <Button variant="quiet" onClick={() => setIsCreatingFolder(true)}>
          <FolderPlus size={20} /> {folder ? "Ny mappe" : "Nytt fag"}
        </Button>
        <Button onClick={() => void createNote()} disabled={isCreatingNote}>
          <Plus size={20} /> {isCreatingNote ? "Oppretter…" : "Nytt notat"}
        </Button>
      </div>
    </div>

    {createFailed && <Alert>Kunne ikke opprette notatet. Sjekk nettforbindelsen og prøv igjen.</Alert>}

    {children.length > 0 && <section className="folder-subfolders" aria-label={folder ? "Mapper" : "Fag"}>
      <div className="notes-folders">
        {children.map(child => <FolderCard key={child.id} folder={child} subjectId="" noteCount={countNotes(child.id)}
          allFolders={folders} privateStore={folderStore}
          onFolderCreated={created => change(data => ({ ...data, folders: [...data.folders, created] }))}
          onFolderUpdated={updated => change(data => ({ ...data, folders: data.folders.map(item => item.id === updated.id ? updated : item) }))}
          onFolderDeleted={reload} />)}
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

    {children.length === 0 && here.length === 0 && <p>{folder ? "Denne mappen er tom."
      : "Du har ingen notater ennå. Lag et fag å samle dem i, eller begynn rett på et nytt notat."}</p>}

    {isCreatingFolder && <FolderNameModal label={folder ? "Ny mappe" : "Nytt fag"} title={folder ? `Opprett i ${folder.name}` : "Opprett fag"}
      fieldLabel={folder ? "Mappenavn" : "Navn på faget"} initialName="" submitLabel={folder ? "Opprett mappe" : "Opprett fag"}
      savingLabel="Oppretter…" errorMessage="Kunne ikke opprette. Prøv igjen."
      onSave={async name => {
        const color = folder ? folder.colorIndex : children.length % FOLDER_COLORS;
        const created = await createPrivateFolder(name, folderId, color);
        change(data => ({ ...data, folders: [...data.folders, created] }));
        setIsCreatingFolder(false);
      }}
      onClose={() => setIsCreatingFolder(false)} />}
  </main>;
};
