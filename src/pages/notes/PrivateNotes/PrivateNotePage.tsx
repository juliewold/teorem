import "../../../components/notes/EditableNote/EditableNote.css";
import "./PrivateNotes.css";
import { useCallback, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { BookOpen, Check, CloudOff, Edit3, LoaderCircle } from "lucide-react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { FolderBreadcrumbs } from "../../../components/notes/FolderBreadcrumbs/FolderBreadcrumbs";
import { NoteEditor } from "../../../components/notes/NoteEditor/NoteEditor";
import { ReadOnlyNote } from "../../../components/notes/ReadOnlyNote/ReadOnlyNote";
import { Alert } from "../../../components/ui/Alert/Alert";
import { Button } from "../../../components/ui/Button/Button";
import { useLoadedData } from "../../../hooks/useLoadedData";
import { getFolderAncestors } from "../../../services/notes/folderTree";
import type { SaverStatus } from "../../../services/notes/privateNoteSaver";
import { forgetPrivateNote, openPrivateNote, type OpenNote } from "../../../services/notes/privateNoteSession";
import { createPrivateNote, getPrivateFolders, UNTITLED } from "../../../services/notes/privateNotesService";
import { PRIVATE_NOTES_PATH, privateFolderPath, privateNotePath } from "./privateNotePaths";

const root = { path: PRIVATE_NOTES_PATH, label: "Mine notater" };

export const PrivateNotePage = () => {
  const { noteId = "" } = useParams();
  const { user } = useContext(AuthContext);
  const userId = user?.id ?? "";
  const load = useCallback(() => openPrivateNote(userId, noteId), [userId, noteId]);
  const { status, value, reload } = useLoadedData(userId ? `${userId}|${noteId}` : null, load);

  if (status === "error") {
    return <main className="page-container">
      <FolderBreadcrumbs root={root} folderPath={privateFolderPath} ancestors={[]} current="Notat" />
      <Alert>Kunne ikke hente notatet. Tekst som ikke er lagret ennå, ligger trygt på denne enheten.</Alert>
      <Button onClick={reload}>Prøv igjen</Button>
    </main>;
  }
  if (value === null) {
    return <main className="page-container">
      <FolderBreadcrumbs root={root} folderPath={privateFolderPath} ancestors={[]} current="Ukjent notat" />
      <p>Fant ikke notatet.</p>
    </main>;
  }
  if (!value) return <main className="page-container"><LoadingPlaceholder label="Laster notatet…" /></main>;
  return <PrivateNoteView key={`${userId}|${noteId}`} open={value} userId={userId} />;
};

function PrivateNoteView({ open: { note, saver }, userId }: { open: OpenNote; userId: string }) {
  const navigate = useNavigate();
  const status = useSyncExternalStore(saver.subscribe, saver.getStatus);
  const [title, setTitle] = useState(() => saver.getText().title);
  const [content, setContent] = useState(() => saver.getText().content);
  const [isReading, setIsReading] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const { value: folders = [] } = useLoadedData(userId, getPrivateFolders);

  // Leaving the page saves at once. The saver keeps trying if that fails.
  useEffect(() => () => { void saver.flush(); }, [saver]);

  // Another version is stored on the server. Keep both: this text becomes a new note.
  const saveAsCopy = async () => {
    setCopyFailed(false);
    try {
      const text = saver.getText();
      const copy = await createPrivateNote(note.folderId, { ...text, title: `${text.title || UNTITLED} (min kopi)`.slice(-300) });
      forgetPrivateNote(userId, note.id);
      navigate(privateNotePath(copy), { replace: true });
    } catch (error) {
      console.error("Kunne ikke lagre kopien:", error);
      setCopyFailed(true);
    }
  };

  const folder = folders.find(item => item.id === note.folderId);
  const ancestors = folder ? [...getFolderAncestors(folders, folder.id), folder] : [];

  return <main className="page-container private-note-page">
    <FolderBreadcrumbs root={root} folderPath={privateFolderPath} ancestors={ancestors} current={title || UNTITLED} />
    <article className={`editable-note ${isReading ? "editable-note-reading" : "editable-note-editing"}`}>
      <header className="editable-note-topbar private-note-topbar">
        <Button variant="quiet" size="small" onClick={() => setIsReading(current => !current)}>
          {isReading ? <Edit3 size={17} /> : <BookOpen size={17} />} {isReading ? "Rediger" : "Lesevisning"}
        </Button>
      </header>

      {isReading
        ? <ReadOnlyNote content={content} header={<div className="editable-note-document-header"><h1 className="editable-note-title">{title || UNTITLED}</h1></div>} />
        : <div className="editable-note-editor">
          <NoteEditor subjectId={null} imageBucket="private-notes" value={content}
            onChange={html => { setContent(html); saver.change({ content: html }); }}
            header={<div className="editable-note-document-header">
              <input type="text" className="editable-note-title-input" aria-label="Notattittel" placeholder={UNTITLED} maxLength={300}
                value={title} autoFocus={!title}
                onChange={event => { setTitle(event.target.value); saver.change({ title: event.target.value }); }} />
            </div>} />
        </div>}
    </article>

    <div className="private-note-status">
      {status.state === "retrying" && <Alert tone="warning">
        Får ikke lagret på serveren akkurat nå. Du kan skrive videre. Vi prøver igjen av oss selv.{" "}
        <Button variant="quiet" size="small" onClick={() => void saver.flush()}>Prøv nå</Button>
      </Alert>}
      {status.state === "denied" && <Alert>
        Du er ikke lenger logget inn. Logg inn på nytt i en annen fane, så blir endringene lagret.
      </Alert>}
      {status.state === "conflict" && <Alert>
        Notatet er endret eller slettet et annet sted. Ingenting er overskrevet. Lagre teksten din som et nytt notat for å beholde begge.{" "}
        <Button size="small" onClick={() => void saveAsCopy()}>Lagre som nytt notat</Button>
        {copyFailed && " Det gikk ikke. Prøv igjen."}
      </Alert>}
      {!status.keptOnDevice && status.state !== "saved" && <Alert>
        Nettleseren har ikke plass til en reservekopi. Ikke lukk fanen før notatet er lagret.
      </Alert>}
      <span role="status"><SaveLabel status={status} /></span>
    </div>
  </main>;
}

function SaveLabel({ status: { state, keptOnDevice } }: { status: SaverStatus }) {
  if (state === "saved") return <span className="editable-note-save-status"><Check size={15} /> Lagret</span>;
  if (state === "saving") return <span className="editable-note-save-status"><LoaderCircle size={15} className="editable-note-save-spinner" /> Lagrer…</span>;
  if (state === "pending") return <span className="editable-note-save-status">Ulagrede endringer</span>;
  return <span className="editable-note-save-status editable-note-save-status-error">
    <CloudOff size={15} /> {keptOnDevice ? "Bare lagret på denne enheten" : "Ikke lagret"}
  </span>;
}
