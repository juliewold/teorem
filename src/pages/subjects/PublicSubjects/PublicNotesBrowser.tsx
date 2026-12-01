import { useEffect, useState } from "react";
import { ChevronRight, Folder, Lock } from "lucide-react";
import { Link, useLocation, useParams } from "react-router-dom";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { subjects } from "../../../data/subjects";
import { getPublicSubjectMetadata, type PublicSubjectItem } from "../../../services/subjects/publicSubjectMetadata";
import { withSubjectOrigin } from "../../../services/subjects/subjectOrigin";
import "../../../components/notes/FolderBreadcrumbs/FolderBreadcrumbs.css";
import "../../../components/notes/FolderCard/FolderCard.css";
import "../../../components/notes/FolderNoteCard/FolderNoteCard.css";
import "./PublicNotesBrowser.css";

function getFolderTrail(folder: PublicSubjectItem, folders: Map<string, PublicSubjectItem>) {
  const trail = [folder];
  const seen = new Set([folder.id]);
  let parent = folder.parent_id;
  while (parent && !seen.has(parent)) {
    const ancestor = folders.get(parent);
    if (!ancestor) break;
    seen.add(parent);
    trail.unshift(ancestor);
    parent = ancestor.parent_id;
  }
  return trail;
}

export function PublicNotesBrowser({ folderId }: { folderId?: string }) {
  const { subjectId = "" } = useParams();
  return <NotesBrowser key={subjectId} subjectId={subjectId} folderId={folderId} />;
}

function NotesBrowser({ subjectId, folderId }: { subjectId: string; folderId?: string }) {
  const { pathname, search } = useLocation();
  const [items, setItems] = useState<PublicSubjectItem[] | null>();
  useEffect(() => {
    const request = new AbortController();
    void getPublicSubjectMetadata(subjectId, request.signal).then(result => {
      if (!request.signal.aborted) setItems(result);
    });
    return () => request.abort();
  }, [subjectId]);

  const subject = subjects.find(item => item.id === subjectId);
  const folders = new Map((items ?? []).filter(item => item.kind === "folder").map(item => [item.id, item]));
  const folder = folderId ? folders.get(folderId) : undefined;
  const trail = folder ? getFolderTrail(folder, folders) : [];
  const children = [...folders.values()].filter(item => item.parent_id === (folderId ?? null));
  const notes = (items ?? []).filter(item => item.kind === "note" && item.parent_id === (folderId ?? null));
  const base = `/fag/${encodeURIComponent(subjectId)}/notater`;
  const folderUrl = (id?: string) => withSubjectOrigin(id ? `${base}/mappe/${encodeURIComponent(id)}` : base, search);

  return (
    <main className="public-notes site-container">
      {folder && <nav className="folder-breadcrumbs" aria-label="Mappesti">
        <ol>
          <li><Link to={folderUrl()}>Notater</Link></li>
          {trail.map(item => <li key={item.id}>{item.id === folder.id
            ? <span aria-current="page">{item.title}</span>
            : <Link to={folderUrl(item.id)}>{item.title}</Link>}</li>)}
        </ol>
      </nav>}
      <header className="folder-page-header">
        <div>
          <p className="page-label">{subject?.code}</p>
          <h1>{folder?.title ?? "Notater"}</h1>
          {items && notes.length > 0 && <p className="public-note-hint">Logg inn for å lese notatene.</p>}
        </div>
      </header>
      {items === undefined && <LoadingPlaceholder label="Laster mapper og notater…" />}
      {items === null && <p role="status">Den offentlige notatoversikten er ikke tilgjengelig akkurat nå.</p>}
      {items && folderId && !folder && <p role="status">Denne mappen er ikke publisert. <Link to={folderUrl()}>Se alle notater</Link></p>}
      {items && (!folderId || folder) && (
        <>
          {children.length > 0 && <section className="folder-subfolders">
            <h2>{folder ? "Undermapper" : "Mapper"}</h2>
            <div className="public-notes-grid">
              {children.map(item => <Link key={item.id} to={folderUrl(item.id)} className="folder-card">
                <Folder className="public-folder-icon" size={22} aria-hidden="true" />
                <span className="folder-card-name">{item.title}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </Link>)}
            </div>
          </section>}
          {notes.length > 0 && <section>
            <h2>{folder ? "Notater i mappen" : "Notater uten mappe"}</h2>
            <div className="public-notes-grid">
              {notes.map(note => <article className="folder-note-item" key={note.id}>
                <Link className="folder-note-link" to={withSubjectOrigin(`${base}/${encodeURIComponent(note.slug ?? note.id)}`, search)}
                  state={{ loginBackTo: pathname + search }}>
                  <span className="folder-note-icon"><Lock size={18} aria-hidden="true" /></span>
                  <span className="folder-note-content"><span className="folder-note-title">{note.title}</span></span>
                </Link>
              </article>)}
            </div>
          </section>}
          {!children.length && !notes.length && <p>Ingen publiserte notater eller mapper her ennå.</p>}
        </>
      )}
    </main>
  );
}
