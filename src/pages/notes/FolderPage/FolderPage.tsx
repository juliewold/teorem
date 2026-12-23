import { noteProgressId } from "../../../services/progress/resourceProgressId";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { sortNotes } from "../../../services/notes/noteOrder";
import { SortableNotes } from "../../../components/notes/SortableNotes/SortableNotes";
import "../../../components/notes/FolderLayout/FolderLayout.css";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FolderPlus, Plus } from "lucide-react";

import { AuthContext } from "../../../context/AuthContext/AuthContext";

import {
  createNoteFolder,
  getNoteFoldersBySubject,
  type NoteFolder,
} from "../../../services/notes/noteFoldersService";

import {
  getChildFolders,
  getFolderAncestors,
} from "../../../services/notes/folderTree";

import {
  createNote,
  getNoteCountsByFolder,
  getNoteMetadataByFolder,
  getNoteMetadataBySubject,
  type NoteMetadata,
} from "../../../services/notes/notesService";

import { getFolderProgressById } from "../../../services/notes/folderProgress";

import {
  getSubtopicsByTopic,
  type DatabaseSubtopic,
} from "../../../services/subjects/subjectStructureService";

import { useProgress } from "../../../hooks/useProgress";
import { ProgressLoadError } from "../../../components/progress/ProgressLoadError/ProgressLoadError";

import { FolderNoteCard } from "../../../components/notes/FolderNoteCard/FolderNoteCard";
import { FolderCard } from "../../../components/notes/FolderCard/FolderCard";
import { FolderProgressSummary } from "../../../components/notes/FolderProgressSummary/FolderProgressSummary";
import { Alert } from "../../../components/ui/Alert/Alert";
import { Button } from "../../../components/ui/Button/Button";
import { Dialog, DialogActions } from "../../../components/ui/Dialog/Dialog";
import { Field } from "../../../components/ui/Field/Field";
import { FolderNameModal } from "../../../components/notes/FolderCard/FolderNameModal";
import { FolderBreadcrumbs } from "../../../components/notes/FolderBreadcrumbs/FolderBreadcrumbs";

export const FolderPage = () => {
  const { subjectId, folderId } = useParams();
  const navigate = useNavigate();

  const { canEditCourseContent } = useContext(AuthContext);

  const { getProgress, isLoadingProgress, progressFailed, reloadProgress, progressItems } = useProgress();

  // One request loads every folder of the subject. Breadcrumbs, subfolders and move
  // targets are derived from it, so navigating the tree does not query again.
  const [allFolders, setAllFolders] = useState<NoteFolder[]>([]);

  const [folderNoteCounts, setFolderNoteCounts] = useState<Record<string, number>>({});

  const [notes, setNotes] = useState<NoteMetadata[]>([]);

  const [subjectNotes, setSubjectNotes] = useState<NoteMetadata[]>([]);

  // Progress for this folder and every folder below it, keyed by folder id. Hidden until progress has loaded.
  const showProgress = !isLoadingProgress && !progressFailed;
  const folderProgressById = useMemo(
    () => showProgress && subjectId ? getFolderProgressById(allFolders, subjectNotes, progressItems, subjectId) : {},
    [showProgress, allFolders, subjectNotes, progressItems, subjectId],
  );

  const [subtopics, setSubtopics] = useState<DatabaseSubtopic[]>([]);

  const [isCreateNoteModalOpen, setIsCreateNoteModalOpen] = useState(false);

  const [isCreateSubfolderModalOpen, setIsCreateSubfolderModalOpen] = useState(false);

  const [newNoteTitle, setNewNoteTitle] = useState("");

  const [selectedSubtopicId, setSelectedSubtopicId] = useState("");

  const [noteModalError, setNoteModalError] = useState("");

  const [isLoading, setIsLoading] = useState(true);

  const [isCreatingNote, setIsCreatingNote] = useState(false);

  const [error, setError] = useState("");

  const folder = useMemo(
    () => allFolders.find((currentFolder) => currentFolder.id === folderId) ?? null,
    [allFolders, folderId],
  );

  const childFolders = useMemo(
    () => (folder ? getChildFolders(allFolders, folder.id) : []),
    [allFolders, folder],
  );

  const ancestors = useMemo(
    () => (folder ? getFolderAncestors(allFolders, folder.id) : []),
    [allFolders, folder],
  );

  const sortedNotes = sortNotes(notes);

  // A change inside this page refreshes the contents silently, without the loading state.
  const silentReload = useRef(false);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const silent = silentReload.current;
    silentReload.current = false;

    let cancelled = false;

    const loadData = async () => {
      if (!subjectId || !folderId) {
        setError("Mangler informasjon om faget eller mappen.");
        setIsLoading(false);
        return;
      }

      if (!silent) {
        setIsLoading(true);
        setError("");
      }

      try {
        const [loadedFolders, loadedNotes, loadedCounts, loadedSubjectNotes] = await Promise.all([
          getNoteFoldersBySubject(subjectId),
          getNoteMetadataByFolder(subjectId, folderId),
          getNoteCountsByFolder(subjectId),
          getNoteMetadataBySubject(subjectId),
        ]);
        if (cancelled) return;

        const loadedFolder = loadedFolders.find(
          (currentFolder) => currentFolder.id === folderId,
        );

        if (!loadedFolder || loadedFolder.subjectId !== subjectId) {
          setAllFolders([]);
          setError("Fant ikke mappen.");
          return;
        }

        let loadedSubtopics: DatabaseSubtopic[] = [];

        if (loadedFolder.topicId) {
          loadedSubtopics = await getSubtopicsByTopic(loadedFolder.topicId);
          if (cancelled) return;
        }

        setAllFolders(loadedFolders);
        setFolderNoteCounts(loadedCounts);
        setNotes(loadedNotes);
        setSubtopics(loadedSubtopics);
        setSubjectNotes(loadedSubjectNotes);
      } catch (error) {
        console.error("Kunne ikke hente mappen:", error);

        if (!cancelled) setError("Kunne ikke hente mappen.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    void loadData();
    return () => { cancelled = true; };
  }, [subjectId, folderId, reloadToken]);

  const refreshSilently = () => {
    silentReload.current = true;
    setReloadToken((token) => token + 1);
  };

  const createSlug = (value: string) => {
    return value
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const openCreateNoteModal = () => {
    setNewNoteTitle("");
    setSelectedSubtopicId("");
    setNoteModalError("");
    setIsCreateNoteModalOpen(true);
  };

  const closeCreateNoteModal = () => {
    if (isCreatingNote) {
      return;
    }

    setIsCreateNoteModalOpen(false);
    setNewNoteTitle("");
    setSelectedSubtopicId("");
    setNoteModalError("");
  };

  const handleCreateNote = async () => {
    if (!canEditCourseContent) return;
    if (!subjectId || !folderId) {
      return;
    }

    const trimmedTitle = newNoteTitle.trim();

    if (!trimmedTitle) {
      setNoteModalError("Du må skrive inn en tittel.");
      return;
    }

    const slug = createSlug(trimmedTitle);

    if (!slug) {
      setNoteModalError("Notatet må ha en gyldig tittel.");
      return;
    }

    setIsCreatingNote(true);
    setNoteModalError("");
    setError("");

    try {
      const newNote = await createNote({
        subjectId,
        folderId,
        subtopicId: selectedSubtopicId || null,
        slug,
        title: trimmedTitle,
        description: "",
        content: "",
        contentJson: null,
      });

      setNotes((currentNotes) => [...currentNotes, newNote]);

      setIsCreateNoteModalOpen(false);
      setNewNoteTitle("");
      setSelectedSubtopicId("");
      setNoteModalError("");

      navigate(`/fag/${subjectId}/notater/${newNote.slug}`);
    } catch (error) {
      console.error("Kunne ikke opprette notat:", error);

      setNoteModalError(
        "Kunne ikke opprette notatet. Det kan allerede finnes et notat med samme adresse.",
      );
    } finally {
      setIsCreatingNote(false);
    }
  };

  if (isLoading) {
    return (
      <main className="page-container">
        <LoadingPlaceholder label="Laster..." />
      </main>
    );
  }

  if (error && !folder) {
    return (
      <main className="page-container">

        <p>{error}</p>
      </main>
    );
  }

  if (!folder) {
    return null;
  }

  return (
    <main className="page-container">

      <FolderBreadcrumbs
        root={{ path: `/fag/${subjectId}/notater`, label: "Notater" }}
        folderPath={(id) => `/fag/${subjectId}/notater/mappe/${id}`}
        ancestors={ancestors}
        current={folder.name}
      />

      <div className="folder-page-header">
        <div>
          <p className="notes-label">Mappe</p>

          <h1>📁 {folder.name}</h1>

          {folder.topicName && (
            <p className="folder-topic-name">Tema: {folder.topicName}</p>
          )}

          {folderProgressById[folder.id] && (
            <div className="folder-page-progress">
              <FolderProgressSummary progress={folderProgressById[folder.id]} />
            </div>
          )}
        </div>

        {canEditCourseContent && (
          <div className="folder-page-actions">
            <Button variant="quiet" className="new-folder-button"
              onClick={() => setIsCreateSubfolderModalOpen(true)}
              disabled={isCreatingNote}
            >
              <FolderPlus size={20} />

              Ny undermappe
            </Button>

            <Button className="new-folder-button"
              onClick={openCreateNoteModal}
              disabled={isCreatingNote}
            >
              <Plus size={20} />

              {isCreatingNote ? "Oppretter..." : "Nytt notat"}
            </Button>
          </div>
        )}
      </div>

      {error && <p>{error}</p>}

      {progressFailed && <ProgressLoadError onRetry={reloadProgress} />}

      {childFolders.length > 0 && (
        <section className="folder-subfolders" aria-label="Undermapper">
          <div className="notes-folders">
            {childFolders.map((childFolder) => (
              <FolderCard
                key={childFolder.id}
                folder={childFolder}
                subjectId={subjectId!}
                noteCount={folderNoteCounts[childFolder.id] ?? 0}
                progress={folderProgressById[childFolder.id]}
                allFolders={allFolders}
                onFolderCreated={(createdFolder) => {
                  setAllFolders((currentFolders) => [...currentFolders, createdFolder]);
                }}
                onFolderUpdated={(updatedFolder) => {
                  setAllFolders((currentFolders) =>
                    currentFolders.map((currentFolder) =>
                      currentFolder.id === updatedFolder.id
                        ? updatedFolder
                        : currentFolder,
                    ),
                  );
                }}
                onFolderDeleted={() => {
                  // Deleted folders move their notes and subfolders here, so reload the contents.
                  refreshSilently();
                }}
              />
            ))}
          </div>
        </section>
      )}

      {notes.length === 0 ? (
        childFolders.length === 0 ? (
          <p>Denne mappen er tom.</p>
        ) : (
          <p>Ingen notater direkte i denne mappen.</p>
        )
      ) : (
        <SortableNotes key={`${subjectId}:${folderId}`} subjectId={subjectId!} folderId={folderId!}
          notes={sortedNotes} className="folder-notes-grid" enabled={canEditCourseContent && !isCreatingNote} onReordered={setNotes}>
          {(note) => (
            <FolderNoteCard
              key={note.id}
              note={note}
              subjectId={subjectId!}
              progress={showProgress ? getProgress(noteProgressId(subjectId, note.slug), "resource") : undefined}
              onNoteChanged={(change) => {
                if (change.type === "moved" || change.type === "deleted") {
                  setNotes((currentNotes) =>
                    currentNotes.filter(
                      (currentNote) => currentNote.id !== note.id,
                    ),
                  );

                  return;
                }

                if (change.type === "renamed") {
                  setNotes((currentNotes) =>
                    currentNotes.map((currentNote) =>
                      currentNote.id === note.id
                        ? {
                            ...currentNote,
                            title: change.title,
                          }
                        : currentNote,
                    ),
                  );
                }
              }}
            />
          )}
        </SortableNotes>
      )}

      {canEditCourseContent && isCreateSubfolderModalOpen && (
        <FolderNameModal
          label="Ny undermappe"
          title={`Opprett i ${folder.name}`}
          fieldLabel="Mappenavn"
          initialName=""
          submitLabel="Opprett undermappe"
          savingLabel="Oppretter..."
          errorMessage="Kunne ikke opprette undermappen. Prøv igjen."
          onSave={async (name) => {
            const createdFolder = await createNoteFolder(subjectId!, name, null, folder.id);

            setAllFolders((currentFolders) => [...currentFolders, createdFolder]);
            setIsCreateSubfolderModalOpen(false);
          }}
          onClose={() => setIsCreateSubfolderModalOpen(false)}
        />
      )}

      {canEditCourseContent && isCreateNoteModalOpen && (
        <Dialog label="Nytt notat" title="Opprett notat" busy={isCreatingNote} onClose={closeCreateNoteModal}>
          <div className="ui-form">
            <Field label="Notattittel">
              <input
                type="text"
                data-autofocus
                value={newNoteTitle}
                onChange={(event) => {
                  setNewNoteTitle(event.target.value);

                  if (noteModalError) {
                    setNoteModalError("");
                  }
                }}
                disabled={isCreatingNote}
              />
            </Field>

            <Field
              label="Undertema"
              hint={folder.topicId && subtopics.length === 0 ? "Dette temaet har ingen undertemaer ennå." : undefined}
            >
              <select
                value={selectedSubtopicId}
                onChange={(event) => {
                  setSelectedSubtopicId(event.target.value);

                  if (noteModalError) {
                    setNoteModalError("");
                  }
                }}
                disabled={isCreatingNote || !folder.topicId}
              >
                <option value="">Ingen undertema</option>

                {subtopics.map((subtopic) => (
                  <option key={subtopic.id} value={subtopic.id}>
                    {subtopic.name}
                  </option>
                ))}
              </select>
            </Field>

            {noteModalError && <Alert>{noteModalError}</Alert>}

            <DialogActions>
              <Button variant="quiet" onClick={closeCreateNoteModal} disabled={isCreatingNote}>Avbryt</Button>
              <Button onClick={handleCreateNote} disabled={isCreatingNote}>
                {isCreatingNote ? "Oppretter..." : "Opprett notat"}
              </Button>
            </DialogActions>
          </div>
        </Dialog>
      )}
    </main>
  );
};
