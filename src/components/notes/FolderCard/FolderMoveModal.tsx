import { useMemo, useState } from "react";
import { Alert } from "../../ui/Alert/Alert";
import { Button } from "../../ui/Button/Button";
import { Dialog, DialogActions } from "../../ui/Dialog/Dialog";
import type { NoteFolder } from "../../../services/notes/noteFoldersService";
import { getFolderMoveTargets } from "../../../services/notes/folderTree";
import "./FolderCard.css";

type FolderMoveModalProps = {
  folder: NoteFolder;
  allFolders: NoteFolder[];
  onSave: (parentId: string | null) => Promise<void>;
  onClose: () => void;
};

// Only offers targets that keep the tree valid: never the folder itself or one of its subfolders.
export const FolderMoveModal = ({ folder, allFolders, onSave, onClose }: FolderMoveModalProps) => {
  const [selectedParentId, setSelectedParentId] = useState<string | null>(folder.parentId);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const targets = useMemo(
    () => getFolderMoveTargets(allFolders, folder.id),
    [allFolders, folder.id],
  );

  const handleSave = async () => {
    if (selectedParentId === folder.parentId) {
      onClose();
      return;
    }

    try {
      setIsSaving(true);
      setError("");

      await onSave(selectedParentId);
    } catch (saveError) {
      console.error("Kunne ikke flytte mappen:", saveError);

      setError("Kunne ikke flytte mappen. Prøv igjen.");
    } finally {
      setIsSaving(false);
    }
  };

  const groupName = `folder-move-${folder.id}`;

  return (
    <Dialog label="Flytt mappe" title={folder.name} busy={isSaving} onClose={onClose}>
      <p className="folder-move-hint">
        Velg hvor mappen skal ligge. Undermapper og notater følger med.
      </p>

      <div className="folder-move-options" role="radiogroup" aria-label="Ny plassering">
        <label className="folder-move-option">
          <input
            type="radio"
            name={groupName}
            checked={selectedParentId === null}
            disabled={isSaving}
            onChange={() => setSelectedParentId(null)}
          />

          <span>Øverste nivå</span>
        </label>

        {targets.map(({ folder: target, depth }) => (
          <label
            key={target.id}
            className="folder-move-option"
            style={{ marginLeft: depth * 18 }}
          >
            <input
              type="radio"
              name={groupName}
              checked={selectedParentId === target.id}
              disabled={isSaving}
              onChange={() => setSelectedParentId(target.id)}
            />

            <span>{target.name}</span>
          </label>
        ))}
      </div>

      {error && <Alert>{error}</Alert>}

      <DialogActions>
        <Button variant="quiet" disabled={isSaving} onClick={onClose}>Avbryt</Button>
        <Button disabled={isSaving} onClick={() => void handleSave()}>{isSaving ? "Flytter..." : "Flytt mappe"}</Button>
      </DialogActions>
    </Dialog>
  );
};
