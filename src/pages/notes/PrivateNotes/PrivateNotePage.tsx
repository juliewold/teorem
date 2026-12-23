import "../../../components/notes/EditableNote/EditableNote.css";
import "./PrivateNotes.css";
import { useCallback, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { BookOpen, Check, CloudOff, Edit3, LoaderCircle } from "lucide-react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { FolderBreadcrumbs } from "../../../components/notes/FolderBreadcrumbs/FolderBreadcrumbs";
import { NoteEditor } from "../../../components/notes/NoteEditor/NoteEditor";
import { ReadOnlyNote } from "../../../components/notes/ReadOnlyNote/ReadOnlyNote";
import { Alert } from "../../../components/ui/Alert/Alert";
import { Button } from "../../../components/ui/Button/Button";
import { buttonClass } from "../../../components/ui/Button/buttonClass";
import { useLoadedData } from "../../../hooks/useLoadedData";
import { getFolderAncestors } from "../../../services/notes/folderTree";
import type { SaverStatus } from "../../../services/notes/privateNoteSaver";
import { forgetPrivateNote, openPrivateNote, type OpenNote } from "../../../services/notes/privateNoteSession";
import { insideSubject } from "../../../services/notes/privateNoteTree";
import { createPrivateNote, UNTITLED, type PrivateNoteSummary } from "../../../services/notes/privateNotesService";
import { PRIVATE_NOTES_PATH, privateFolderPath, privateNotePath } from "./privateNotePaths";
import { usePrivateNotes } from "./privateNotesContext";

const overview = <FolderBreadcrumbs root={{ path: PRIVATE_NOTES_PATH, label: "Mine notater" }} folderPath={() => ""} ancestors={[]} current="Notat" />;

export const PrivateNotePage = () => {
  const { noteId = "" } = useParams();
  const { pathname, search } = useLocation();
  const { folders, notes } = usePrivateNotes();
  const { user } = useContext(AuthContext);
  const userId = user?.id ?? "";
  const load = useCallback(() => openPrivateNote(userId, noteId), [userId, noteId]);
  const { status, value, reload } = useLoadedData(userId ? `${userId}|${noteId}` : null, load);

  // An old address, or a note that has been moved to another subject.
  const summary = notes.find(note => note.id === noteId);
  const path = summary && privateNotePath(folders, summary);
  if (path && path !== pathname) return <Navigate to={path + search} replace />;

  if (status === "error") {
    return <main className="page-container">
      {overview}
      <Alert>Kunne ikke hente notatet. Tekst som ikke er lagret ennå, ligger trygt på denne enheten.</Alert>
      <Button onClick={reload}>Prøv igjen</Button>
    </main>;
  }
  if (value === null) {
    return <main className="page-container">
      {overview}
      <p>Fant ikke notatet.</p>
    </main>;
  }
  if (!value) return <main className="page-container"><LoadingPlaceholder label="Laster notatet…" /></main>;
  return <PrivateNoteView key={`${userId}|${noteId}`} open={value} userId={userId} />;
};

function PrivateNoteView({ open: { note, saver }, userId }: { open: OpenNote; userId: string }) {
  const navigate = useNavigate();
  const { subjectId } = useParams();
  const { folders, notes, subjectFolder, refresh, showTitle } = usePrivateNotes();
  const status = useSyncExternalStore(saver.subscribe, saver.getStatus);
  const [title, setTitle] = useState(() => saver.getText().title);
  const [content, setContent] = useState(() => saver.getText().content);
  const [isReading, setIsReading] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  // Leaving the page saves at once. The saver keeps trying if that fails. The lists then show the new title and date.
  useEffect(() => {
    const opened = saver.getText();
    return () => {
      const { title, content } = saver.getText();
      void saver.flush();
      if (title !== opened.title || content !== opened.content) void refresh();
    };
  }, [saver, refresh]);

  const summary = notes.find(item => item.id === note.id);
  // Another version is stored on the server. Keep both: this text becomes a new note.
  const saveAsCopy = async () => {
    setCopyFailed(false);
    try {
      const text = saver.getText();
      const id = await createPrivateNote(note.folderId, { ...text, title: `${text.title || UNTITLED} (min kopi)`.slice(-300) });
      forgetPrivateNote(userId, note.id);
      await refresh();
      navigate(privateNotePath(folders, { id, folderId: summary?.folderId ?? null }), { replace: true });
    } catch (error) {
      console.error("Kunne ikke lagre kopien:", error);
      setCopyFailed(true);
    }
  };

  const siblings = subjectFolder ? insideSubject({ folders, notes }, subjectFolder).notes : [];
  const index = siblings.findIndex(item => item.id === note.id);
  const step = (label: string, target?: PrivateNoteSummary) => target && <Link className={buttonClass("quiet", "small")}
    to={privateNotePath(folders, { id: target.id, folderId: subjectFolder })} title={target.title || UNTITLED}>{label}</Link>;
  // In a subject of the app, the back link and the side panel show the place, as for the course notes.
  const folderId = summary?.folderId ?? null;
  const place = folders.filter(item => item.id === folderId);
  const ancestors = folderId ? [...getFolderAncestors(folders, folderId), ...place] : [];

  return <main className="page-container private-note-page">
    {!subjectId && <FolderBreadcrumbs root={{ path: PRIVATE_NOTES_PATH, label: "Mine notater" }} folderPath={id => privateFolderPath(folders, id)}
      ancestors={ancestors} current={title || UNTITLED} />}
    <article className={`editable-note ${isReading ? "editable-note-reading" : "editable-note-editing"}`}>
      <header className="editable-note-topbar private-note-topbar">
        <nav aria-label="Navigasjon mellom notater">{step("← Forrige", siblings[index - 1])}{step("Neste →", index < 0 ? undefined : siblings[index + 1])}</nav>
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
                onChange={event => { setTitle(event.target.value); saver.change({ title: event.target.value }); showTitle(note.id, event.target.value); }} />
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
