import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { folderToneClass } from "../../../services/notes/noteFolderOrder";
import "./folderColors.css";
import "./FolderCard.css";
import { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Folder, FolderInput, FolderPlus, MoreVertical, Pencil, Trash2 } from "lucide-react";

import {
  createNoteFolder,
  deleteNoteFolder,
  updateNoteFolder,
  updateNoteFolderParent,
  type NoteFolder,
} from "../../../services/notes/noteFoldersService";
import { getChildFolders } from "../../../services/notes/folderTree";
import type { FolderProgress } from "../../../services/notes/folderProgress";
import { FolderProgressSummary } from "../FolderProgressSummary/FolderProgressSummary";
import { Alert } from "../../ui/Alert/Alert";
import { Button } from "../../ui/Button/Button";
import { Dialog, DialogActions } from "../../ui/Dialog/Dialog";
import { FolderNameModal } from "./FolderNameModal";
import { FolderMoveModal } from "./FolderMoveModal";

type FolderCardProps = {
  folder: NoteFolder;
  subjectId: string;
  noteCount: number;
  // Reading progress including subfolders. Omitted while progress is still loading.
  progress?: FolderProgress;
  // All folders of the subject, used for the move picker and the delete summary.
  allFolders: NoteFolder[];
  onFolderCreated: (createdFolder: NoteFolder) => void;
  onFolderUpdated: (updatedFolder: NoteFolder) => void;
  onFolderDeleted: (deletedFolderId: string) => void;
  /** Set for private folders. Without it, the card shows and changes a course folder. */
  privateStore?: FolderStore;
};

export type FolderStore = {
  path: (folderId: string) => string;
  create: (name: string, parentId: string) => Promise<NoteFolder>;
  rename: (folderId: string, name: string) => Promise<unknown>;
  move: (folderId: string, parentId: string | null) => Promise<unknown>;
  remove: (folderId: string) => Promise<unknown>;
};

const courseStore = (subjectId: string): FolderStore => ({
  path: folderId => `/fag/${subjectId}/notater/mappe/${folderId}`,
  create: (name, parentId) => createNoteFolder(subjectId, name, null, parentId),
  rename: updateNoteFolder,
  move: updateNoteFolderParent,
  remove: deleteNoteFolder,
});

type FolderModal = "create" | "rename" | "move" | "delete";

export const FolderCard = ({
  folder,
  subjectId,
  noteCount,
  progress,
  allFolders,
  onFolderCreated,
  onFolderUpdated,
  onFolderDeleted,
  privateStore,
}: FolderCardProps) => {
  const { canEditCourseContent } = useContext(AuthContext);
  // The private notes page is only for the owner, who can change every folder except the subjects of the app.
  const canEdit = privateStore ? !folder.subjectId : canEditCourseContent;
  const store = privateStore ?? courseStore(subjectId);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [activeModal, setActiveModal] = useState<FolderModal | null>(null);

  const [isDeleteLoading, setIsDeleteLoading] = useState(false);

  const [deleteErrorMessage, setDeleteErrorMessage] = useState("");

  const menuRef = useRef<HTMLDivElement | null>(null);

  const childFolders = getChildFolders(allFolders, folder.id);

  const parentFolder = allFolders.find(
    (currentFolder) => currentFolder.id === folder.parentId,
  );

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  const openModal = (modal: FolderModal) => {
    setDeleteErrorMessage("");
    // The menu disappears when a dialog opens, so focus has to come back to the button that opened the menu.
    menuRef.current?.querySelector<HTMLElement>("button")?.focus();
    setIsMenuOpen(false);
    setActiveModal(modal);
  };

  const closeModal = () => {
    setActiveModal(null);
    setDeleteErrorMessage("");
  };

  const handleCreateSubfolder = async (name: string) => {
    if (!canEdit) return;

    const createdFolder = await store.create(name, folder.id);

    onFolderCreated(createdFolder);
    setActiveModal(null);
  };

  const handleRename = async (name: string) => {
    if (!canEdit) return;

    await store.rename(folder.id, name);

    onFolderUpdated({
      ...folder,
      name,
    });
    setActiveModal(null);
  };

  const handleMove = async (parentId: string | null) => {
    if (!canEdit) return;

    await store.move(folder.id, parentId);

    onFolderUpdated({
      ...folder,
      parentId,
    });
    setActiveModal(null);
  };

  const handleDelete = async () => {
    if (!canEdit) return;
    try {
      setIsDeleteLoading(true);
      setDeleteErrorMessage("");

      await store.remove(folder.id);

      onFolderDeleted(folder.id);
      setActiveModal(null);
    } catch (error) {
      console.error("Kunne ikke slette mappen:", error);

      setDeleteErrorMessage("Kunne ikke slette mappen. Prøv igjen.");
    } finally {
      setIsDeleteLoading(false);
    }
  };

  const contentSummary = [
    noteCount > 0 ? (noteCount === 1 ? "1 notat" : `${noteCount} notater`) : null,
    childFolders.length > 0
      ? childFolders.length === 1
        ? "1 undermappe"
        : `${childFolders.length} undermapper`
      : null,
  ].filter(Boolean);

  const destinationName = parentFolder ? `«${parentFolder.name}»` : "notatsiden";

  return (
    <>
      <div className={`folder-card-wrapper ${folderToneClass(folder)}`}>
        <Link
          to={store.path(folder.id)}
          className="ui-card folder-card"
        >
          <span className="folder-card-icon" aria-hidden="true">
            <Folder size={24} />
          </span>

          <span className="folder-card-content">
            <span className="folder-card-name">{folder.name}</span>

            <span className="folder-card-count">
              {noteCount === 1 ? "1 notat" : `${noteCount} notater`}
            </span>

            {progress && <FolderProgressSummary progress={progress} />}
          </span>
        </Link>

        {canEdit && <div className="folder-card-menu" ref={menuRef}>
          <button
            type="button"
            className="folder-card-menu-button"
            aria-label={`Åpne meny for ${folder.name}`}
            aria-expanded={isMenuOpen}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();

              setIsMenuOpen((current) => !current);
            }}
          >
            <MoreVertical size={18} />
          </button>

          {isMenuOpen && (
            <div className="folder-card-dropdown">
              <button type="button" onClick={() => openModal("create")}>
                <FolderPlus size={16} />
                Ny undermappe
              </button>

              <button type="button" onClick={() => openModal("move")}>
                <FolderInput size={16} />
                Flytt til mappe
              </button>

              <button type="button" onClick={() => openModal("rename")}>
                <Pencil size={16} />
                Gi nytt navn
              </button>

              <button type="button" onClick={() => openModal("delete")}>
                <Trash2 size={16} />
                Slett mappe
              </button>
            </div>
          )}
        </div>}
      </div>

      {canEdit && activeModal === "create" && (
        <FolderNameModal
          label="Ny undermappe"
          title={`Opprett i ${folder.name}`}
          fieldLabel="Mappenavn"
          initialName=""
          submitLabel="Opprett undermappe"
          savingLabel="Oppretter..."
          errorMessage="Kunne ikke opprette undermappen. Prøv igjen."
          onSave={handleCreateSubfolder}
          onClose={closeModal}
        />
      )}

      {canEdit && activeModal === "rename" && (
        <FolderNameModal
          label="Mappe"
          title="Gi nytt navn"
          fieldLabel="Mappenavn"
          initialName={folder.name}
          submitLabel="Lagre navn"
          savingLabel="Lagrer..."
          errorMessage="Kunne ikke endre navnet. Prøv igjen."
          onSave={handleRename}
          onClose={closeModal}
        />
      )}

      {canEdit && activeModal === "move" && (
        <FolderMoveModal
          folder={folder}
          allFolders={allFolders}
          onSave={handleMove}
          onClose={closeModal}
        />
      )}

      {canEdit && activeModal === "delete" && (
        <Dialog label="Slett mappe" title="Er du sikker?" busy={isDeleteLoading} onClose={closeModal}>
            <p className="folder-delete-text">
              Mappen <strong>{folder.name}</strong> blir slettet.
            </p>

            {contentSummary.length > 0 ? (
              <p className="folder-delete-info">
                Innholdet slettes ikke: {contentSummary.join(" og ")} flyttes til{" "}
                {destinationName}.
              </p>
            ) : (
              <p className="folder-delete-info">Mappen er tom.</p>
            )}

            {deleteErrorMessage && <Alert>{deleteErrorMessage}</Alert>}

            <DialogActions>
              <Button variant="quiet" disabled={isDeleteLoading} onClick={closeModal}>Avbryt</Button>
              <Button variant="danger" disabled={isDeleteLoading} onClick={handleDelete}>
                {isDeleteLoading ? "Sletter..." : "Slett mappe"}
              </Button>
            </DialogActions>
        </Dialog>
      )}
    </>
  );
};
