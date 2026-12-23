import { AuthContext } from "../../../context/AuthContext/AuthContext";
import "./NoteMenu.css";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { FolderInput, MoreVertical, Pencil, Trash2 } from "lucide-react";
import {
  getNoteFoldersBySubject,
  type NoteFolder,
} from "../../../services/notes/noteFoldersService";
import { flattenFolderTree } from "../../../services/notes/folderTree";
import {
  deleteNote,
  moveNoteToFolder,
  updateNoteTitle,
} from "../../../services/notes/notesService";

import { Button } from "../../ui/Button/Button";
import { Dialog, DialogActions } from "../../ui/Dialog/Dialog";
import { Field } from "../../ui/Field/Field";

type NoteMenuProps = {
  noteId: string;
  noteTitle: string;
  subjectId: string;
  currentFolderId: string | null;
  onNoteChanged: (
    change:
      | { type: "moved" }
      | { type: "renamed"; title: string }
      | { type: "deleted" },
  ) => void;
  /** Set for private notes. Without it, the menu changes a course note. */
  privateStore?: NoteStore;
};

export type NoteStore = {
  loadFolders: (subjectId: string) => Promise<NoteFolder[]>;
  move: (noteId: string, folderId: string | null) => Promise<unknown>;
  rename: (noteId: string, title: string) => Promise<unknown>;
  remove: (noteId: string) => Promise<unknown>;
};

const courseStore: NoteStore = {
  loadFolders: getNoteFoldersBySubject,
  move: moveNoteToFolder,
  rename: updateNoteTitle,
  remove: deleteNote,
};

export const NoteMenu = ({
  noteId,
  noteTitle,
  subjectId,
  currentFolderId,
  onNoteChanged,
  privateStore,
}: NoteMenuProps) => {
  const { canEditCourseContent } = useContext(AuthContext);
  // The private notes page is only for the owner, who can always change them.
  const canEdit = privateStore !== undefined || canEditCourseContent;
  const store = privateStore ?? courseStore;
  const [isOpen, setIsOpen] = useState(false);

  const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);

  const [isRenameModalOpen, setIsRenameModalOpen] = useState(false);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [folders, setFolders] = useState<NoteFolder[]>([]);

  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(
    currentFolderId,
  );

  const [newTitle, setNewTitle] = useState(noteTitle);

  const [isLoadingFolders, setIsLoadingFolders] = useState(false);

  const [isMoving, setIsMoving] = useState(false);
  const [isRenaming, setIsRenaming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const menuRef = useRef<HTMLDivElement | null>(null);
  // The menu disappears when a dialog opens, so focus has to come back to the button that opened the menu.
  const focusTrigger = () => menuRef.current?.querySelector<HTMLElement>("button")?.focus();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const loadFolders = useCallback(async () => {
    setIsLoadingFolders(true);

    try {
      const data = await store.loadFolders(subjectId);

      setFolders(data);
      setSelectedFolderId(currentFolderId);
    } catch (error) {
      console.error("Kunne ikke hente mapper:", error);
      alert("Kunne ikke hente mappene.");
    } finally {
      setIsLoadingFolders(false);
    }
  }, [store, subjectId, currentFolderId]);

  const openMoveModal = async () => {
    setIsOpen(false);
    focusTrigger();
    setIsMoveModalOpen(true);

    await loadFolders();
  };

  const closeMoveModal = () => {
    if (isMoving) {
      return;
    }

    setIsMoveModalOpen(false);
    setSelectedFolderId(currentFolderId);
  };

  const openRenameModal = () => {
    setIsOpen(false);
    setNewTitle(noteTitle);
    focusTrigger();
    setIsRenameModalOpen(true);
  };

  const closeRenameModal = () => {
    if (isRenaming) {
      return;
    }

    setIsRenameModalOpen(false);
    setNewTitle(noteTitle);
  };

  const openDeleteModal = () => {
    setIsOpen(false);
    focusTrigger();
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    if (isDeleting) {
      return;
    }

    setIsDeleteModalOpen(false);
  };

  const handleMove = async () => {
    if (!canEdit) return;
    // Keeping the note where it is is not a move: close without a change, so the list keeps the note.
    if (selectedFolderId === currentFolderId) {
      setIsMoveModalOpen(false);
      return;
    }
    setIsMoving(true);

    try {
      await store.move(noteId, selectedFolderId);

      setIsMoveModalOpen(false);

      onNoteChanged({
        type: "moved",
      });
    } catch (error) {
      console.error("Kunne ikke flytte notatet:", error);

      alert(
        error instanceof Error ? error.message : "Kunne ikke flytte notatet.",
      );
    } finally {
      setIsMoving(false);
    }
  };

  const handleRename = async () => {
    if (!canEdit) return;
    const trimmedTitle = newTitle.trim();

    if (!trimmedTitle) {
      return;
    }

    setIsRenaming(true);

    try {
      await store.rename(noteId, trimmedTitle);

      setIsRenameModalOpen(false);

      onNoteChanged({
        type: "renamed",
        title: trimmedTitle,
      });
    } catch (error) {
      console.error("Kunne ikke gi notatet nytt navn:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Kunne ikke gi notatet nytt navn.",
      );
    } finally {
      setIsRenaming(false);
    }
  };

  const handleDelete = async () => {
    if (!canEdit) return;
    setIsDeleting(true);

    try {
      await store.remove(noteId);

      setIsDeleteModalOpen(false);

      onNoteChanged({
        type: "deleted",
      });
    } catch (error) {
      console.error("Kunne ikke slette notatet:", error);

      alert(
        error instanceof Error ? error.message : "Kunne ikke slette notatet.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  if (!canEdit) return null;

  return (
    <>
      <div className="note-menu" ref={menuRef}>
        <button
          type="button"
          className="note-menu-button"
          aria-label="Åpne meny for notatet"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();

            setIsOpen((current) => !current);
          }}
        >
          <MoreVertical size={18} />
        </button>

        {isOpen && (
          <div className="note-menu-dropdown">
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();

                void openMoveModal();
              }}
            >
              <FolderInput size={17} />
              Flytt til mappe
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();

                openRenameModal();
              }}
            >
              <Pencil size={17} />
              Gi nytt navn
            </button>

            <button
              type="button"
              className="note-menu-delete-option"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();

                openDeleteModal();
              }}
            >
              <Trash2 size={17} />
              Slett notat
            </button>
          </div>
        )}
      </div>

      {isMoveModalOpen && (
        <Dialog title="Flytt notat" busy={isMoving} onClose={closeMoveModal}>
        {isLoadingFolders ? (
          <p className="note-modal-message">Henter mapper...</p>
        ) : (
          <div className="note-move-options">
            <label className="note-move-option">
              <input
                type="radio"
                name={`folder-${noteId}`}
                checked={selectedFolderId === null}
                onChange={() => setSelectedFolderId(null)}
              />

              <span>Ingen mappe</span>
            </label>

            {flattenFolderTree(folders).map(({ folder, depth }) => (
              <label
                key={folder.id}
                className="note-move-option"
                style={{ marginLeft: depth * 16 }}
              >
                <input
                  type="radio"
                  name={`folder-${noteId}`}
                  checked={selectedFolderId === folder.id}
                  onChange={() => setSelectedFolderId(folder.id)}
                />

                <span>{folder.name}</span>
              </label>
            ))}
          </div>
        )}

          <DialogActions>
            <Button variant="quiet" disabled={isMoving} onClick={closeMoveModal}>Avbryt</Button>
            <Button disabled={isLoadingFolders || isMoving} onClick={() => void handleMove()}>
              {isMoving ? "Flytter..." : "Flytt"}
            </Button>
          </DialogActions>
        </Dialog>
      )}

      {isRenameModalOpen && (
        <Dialog title="Gi notatet nytt navn" busy={isRenaming} onClose={closeRenameModal}>
          <form
            onSubmit={(event) => {
              event.preventDefault();

              void handleRename();
            }}
          >
            <Field label="Navn på notatet">
              <input
                type="text"
                value={newTitle}
                data-autofocus
                maxLength={100}
                onChange={(event) => setNewTitle(event.target.value)}
              />
            </Field>

            <DialogActions>
              <Button variant="quiet" disabled={isRenaming} onClick={closeRenameModal}>Avbryt</Button>
              <Button type="submit" disabled={isRenaming || !newTitle.trim() || newTitle.trim() === noteTitle}>
                {isRenaming ? "Lagrer..." : "Lagre"}
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      )}

      {isDeleteModalOpen && (
        <Dialog title="Slett notat" busy={isDeleting} onClose={closeDeleteModal}>
          <p className="note-modal-message">
            Er du sikker på at du vil slette
            <strong> «{noteTitle}»</strong>?
          </p>

          <p className="note-delete-warning">
            Denne handlingen kan ikke angres.
          </p>

          <DialogActions>
            <Button variant="quiet" disabled={isDeleting} onClick={closeDeleteModal}>Avbryt</Button>
            <Button variant="danger" disabled={isDeleting} onClick={() => void handleDelete()}>
              {isDeleting ? "Sletter..." : "Slett"}
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </>
  );
};
