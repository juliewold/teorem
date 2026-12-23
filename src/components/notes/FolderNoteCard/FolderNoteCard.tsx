import "./FolderNoteCard.css";
import { Check, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { RatingStars } from "../../common/RatingStars/RatingStars";

import type { NoteMetadata } from "../../../services/notes/notesService";
import type { Progress } from "../../../services/progress/progressService";
import type { NoteChange } from "../NoteCard/NoteCard";
import { NoteMenu, type NoteStore } from "../NoteMenu/NoteMenu";

type FolderNoteCardProps = {
  note: Pick<NoteMetadata, "id" | "slug" | "title" | "description" | "folderId">;
  subjectId: string;
  /** Left out while progress loads, or when it could not be loaded. */
  progress?: Progress;
  onNoteChanged?: (change: NoteChange) => void;
  /** Both are set for private notes. Without them, the card shows a course note. */
  to?: string;
  privateStore?: NoteStore;
};

export const FolderNoteCard = ({
  note,
  subjectId,
  progress,
  onNoteChanged,
  to,
  privateStore,
}: FolderNoteCardProps) => {
  const noteUrl = to ?? `/fag/${subjectId}/notater/${note.slug}`;

  return (
    <article className="ui-card folder-note-item">
      <Link to={noteUrl} className="ui-card-link folder-note-link">
        <span className="folder-note-icon" aria-hidden="true">
          <FileText size={20} />
        </span>

        <span className="folder-note-content">
          <span className="folder-note-title">{note.title}</span>

          {note.description && (
            <span className="folder-note-description">{note.description}</span>
          )}

          {progress && <span className="folder-note-progress">
            <span
              className={
                progress.completed
                  ? "folder-note-read folder-note-read-completed"
                  : "folder-note-read"
              }
            >
              {progress.completed && <Check size={14} />}

              {progress.completed ? "Lest" : "Ikke lest"}
            </span>

            <span className="folder-note-rating">
              <RatingStars value={progress.rating} total={5} />
            </span>
          </span>}
        </span>
      </Link>

      <div className="folder-note-menu">
        <NoteMenu
          noteId={note.id}
          noteTitle={note.title}
          subjectId={subjectId}
          currentFolderId={note.folderId}
          privateStore={privateStore}
          onNoteChanged={(change) => {
            onNoteChanged?.(change);
          }}
        />
      </div>
    </article>
  );
};
