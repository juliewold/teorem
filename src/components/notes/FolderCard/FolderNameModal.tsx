import { useState, type FormEvent } from "react";
import { Alert } from "../../ui/Alert/Alert";
import { Button } from "../../ui/Button/Button";
import { Dialog, DialogActions } from "../../ui/Dialog/Dialog";
import { Field } from "../../ui/Field/Field";

type FolderNameModalProps = {
  label: string;
  title: string;
  fieldLabel: string;
  initialName: string;
  submitLabel: string;
  savingLabel: string;
  errorMessage: string;
  onSave: (name: string) => Promise<void>;
  onClose: () => void;
};

// Shared name dialog for creating and renaming folders.
export const FolderNameModal = ({
  label,
  title,
  fieldLabel,
  initialName,
  submitLabel,
  savingLabel,
  errorMessage,
  onSave,
  onClose,
}: FolderNameModalProps) => {
  const [name, setName] = useState(initialName);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Du må skrive inn et mappenavn.");
      return;
    }

    if (trimmedName === initialName.trim()) {
      onClose();
      return;
    }

    try {
      setIsSaving(true);
      setError("");

      await onSave(trimmedName);
    } catch (saveError) {
      console.error(errorMessage, saveError);

      setError(errorMessage);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog label={label} title={title} busy={isSaving} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <Field label={fieldLabel}>
          <input
            type="text"
            value={name}
            data-autofocus
            disabled={isSaving}
            onChange={(event) => {
              setName(event.target.value);

              if (error) {
                setError("");
              }
            }}
          />
        </Field>

        {error && <Alert>{error}</Alert>}

        <DialogActions>
          <Button variant="quiet" disabled={isSaving} onClick={onClose}>Avbryt</Button>
          <Button type="submit" disabled={isSaving}>{isSaving ? savingLabel : submitLabel}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
