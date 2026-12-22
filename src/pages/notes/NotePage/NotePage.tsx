import { noteProgressId } from "../../../services/progress/resourceProgressId";
import { buttonClass } from "../../../components/ui/Button/buttonClass";
import { useRememberLearning } from "../../../hooks/useRecentLearning";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import "./NotePage.css";
import { useContext, useEffect, useState } from "react";
import { Link, useOutletContext, useParams } from "react-router-dom";

import { subjects } from "../../../subjects/registry";

import type { DatabaseNote } from "../../../services/notes/notesService";

import type { NotesNavigationContext } from "../../../services/notes/notesNavigationStore";

import { AuthContext } from "../../../context/AuthContext/AuthContext";

import { EditableNote } from "../../../components/notes/EditableNote/EditableNote";


export const NotePage = () => {
  const { subjectId, noteId } = useParams();

  const { canEditCourseContent } = useContext(AuthContext);

  const [note, setNote] = useState<DatabaseNote | null>(null);

  const navigation = useOutletContext<NotesNavigationContext>();
  const { loadNote: readNote } = navigation;
  const currentIndex = navigation.notes.findIndex(item => item.slug === noteId);
  const previousNote = !navigation.error && currentIndex > 0 ? navigation.notes[currentIndex - 1] : null;
  const nextNote = !navigation.error && currentIndex >= 0 ? navigation.notes[currentIndex + 1] ?? null : null;

  const [isLoadingNote, setIsLoadingNote] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  useRememberLearning(subjectId, !isLoadingNote && note?.slug === noteId ? note?.title : undefined);

  const subject = subjects.find(
    (currentSubject) => currentSubject.id === subjectId,
  );

  useEffect(() => {
    let cancelled = false;
    const loadNote = async () => {
      if (!subjectId || !noteId) {
        setNote(null);
        setIsLoadingNote(false);
        return;
      }

      setIsLoadingNote(true);
      setErrorMessage("");

      try {
        const loadedNote = await readNote(noteId);

        if (cancelled) return;
        if (!loadedNote) {
          setNote(null);
          setErrorMessage("Fant ikke notatet.");
          return;
        }

        setNote(loadedNote);
      } catch (error) {
        if (cancelled) return;
        console.error("Kunne ikke hente notat:", error);

        setNote(null);

        setErrorMessage("Kunne ikke hente notatet.");
      } finally {
        if (!cancelled) setIsLoadingNote(false);
      }
    };

    loadNote();
    return () => { cancelled = true; };
  }, [noteId, subjectId, readNote]);

  if (isLoadingNote) {
    return (
      <main className="note-page site-container">
        <LoadingPlaceholder label="Laster notat..." />
      </main>
    );
  }

  if (!subject || !note) {
    return (
      <main className="note-page site-container">

        <h1>Fant ikke notatet</h1>

        {errorMessage && <p>{errorMessage}</p>}
      </main>
    );
  }

  const resourceId = noteProgressId(subject.id, note.slug);

  return (
    <main className="note-page site-container">
      <nav
        className="note-navigation note-navigation-sticky"
        aria-label="Navigasjon mellom notater"
      >
        {previousNote && (
          <Link className={buttonClass("quiet", "small", "note-navigation-button")}
            to={`/fag/${subject.id}/notater/${previousNote.slug}`}
            title={previousNote.title}
          >
            ← Forrige
          </Link>
        )}

        {nextNote && (
          <Link className={buttonClass("quiet", "small", "note-navigation-button")}
            to={`/fag/${subject.id}/notater/${nextNote.slug}`}
            title={nextNote.title}
          >
            Neste →
          </Link>
        )}
      </nav>
      <EditableNote
        key={note.id}
        note={note}
        subjectCode={subject.code}
        canEdit={canEditCourseContent}
        onNoteUpdated={setNote}
        resourceId={resourceId}
      />
    </main>
  );
};
