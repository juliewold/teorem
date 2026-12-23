import { useSubjectBackOverride } from "../../subjects/SubjectNavigation/subjectBackRegistry";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import { folderToneClass } from "../../../services/notes/noteFolderOrder";
import "../FolderCard/folderColors.css";
import { useContext, useEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { Link, Outlet, useLocation, useMatch, useNavigate, useParams } from "react-router-dom";
import { ChevronDown, FileText, Folder, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { getSubjectLabel } from "../../../services/subjects/subjectLabel";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { getNoteFoldersBySubject } from "../../../services/notes/noteFoldersService";
import { getChildFolders } from "../../../services/notes/folderTree";
import type { NoteFolder } from "../../../services/notes/noteFoldersService";
import { getNoteBySlug, getNoteMetadataBySubject } from "../../../services/notes/notesService";
import { createNotesNavigationStore, createPendingNoteLoader } from "../../../services/notes/notesNavigationStore";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import type { NoteMetadata } from "../../../services/notes/notesService";
import { NOTES_CHANGED, prepareNotesNavigation, type NotesChange } from "../../../services/notes/notesNavigationEvents";
import "./NotesLayout.css";

export const NotesLayout = () => {
  const { subjectId = "" } = useParams();
  const { user, role } = useContext(AuthContext);
  return <SubjectNotesLayout key={JSON.stringify([subjectId, user?.id, role])} subjectId={subjectId} />;
};

const SubjectNotesLayout = ({ subjectId }: { subjectId: string }) => {
  const { semesterSubjects } = useSemesterSubjects();
  const { code, name = "Notater" } = getSubjectLabel(subjectId, semesterSubjects);
  const [store] = useState(() => createNotesNavigationStore(subjectId, async () => {
    const [folders, notes] = await Promise.all([
      getNoteFoldersBySubject(subjectId), getNoteMetadataBySubject(subjectId),
    ]);
    return { folders, notes };
  }));
  const [loadNote] = useState(() => createPendingNoteLoader(slug => getNoteBySlug(subjectId, slug)));
  const data = useSyncExternalStore(store.subscribe, store.getSnapshot);

  useEffect(() => {
    const refresh = (event: Event) => store.applyChange((event as Event & { detail?: NotesChange }).detail);
    window.addEventListener(NOTES_CHANGED, refresh);
    void store.ensureLoaded();
    return () => window.removeEventListener(NOTES_CHANGED, refresh);
  }, [store]);

  return <NotesWorkspace {...data} base={`/fag/${encodeURIComponent(subjectId)}/notater`} code={code} name={name} subjectId={subjectId}
    onRetry={() => void store.refresh()}><Outlet context={{ ...data, loadNote }} /></NotesWorkspace>;
};

type NotesWorkspaceProps = {
  folders: NoteFolder[];
  notes: Pick<NoteMetadata, "id" | "slug" | "title" | "folderId">[];
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
  /** The start of every folder and note address. */
  base: string;
  /** The page with all the notes. The same as `base` unless it is set. */
  home?: string;
  code: string;
  name: string;
  /** Set for a subject in the app. An administrator can then switch between the course notes and their own. */
  subjectId?: string;
  children: ReactNode;
};

/** The side panel with folders and notes, for the course notes and for the administrator's private notes. */
export const NotesWorkspace = ({ folders, notes, loading, error, onRetry, base, home = base, code, name, subjectId, children }: NotesWorkspaceProps) => {
  const { isAdmin } = useContext(AuthContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const folderMatch = useMatch(`${base}/mappe/:folderId`);
  const noteMatch = useMatch(`${base}/:noteId`);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [collapsed, setCollapsed] = useState(false);
  const [navigationMessage, setNavigationMessage] = useState("");
  const pendingNavigation = useRef(false);
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    drawer.current?.close();
    const breakpoint = matchMedia("(min-width: 901px)");
    const close = () => { if (breakpoint.matches) drawer.current?.close(); };
    breakpoint.addEventListener("change", close);
    return () => breakpoint.removeEventListener("change", close);
  }, [pathname]);

  const currentNote = notes.find(note => note.slug === noteMatch?.params.noteId);
  const currentFolder = folderMatch?.params.folderId ?? currentNote?.folderId;
  const backFolder = folderMatch
    ? folders.find(folder => folder.id === folderMatch.params.folderId)?.parentId
    : currentNote?.folderId;
  useSubjectBackOverride(backFolder ? `${base}/mappe/${encodeURIComponent(backFolder)}` : undefined, "Mappe");
  const go = async (event: MouseEvent<HTMLAnchorElement>, to: string, folderId?: string | null) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (pendingNavigation.current) return;
    pendingNavigation.current = true;
    setNavigationMessage("Lagrer eventuelle endringer…");
    try {
      if (!(await prepareNotesNavigation())) {
        setNavigationMessage("Notatet kunne ikke lagres. Rett feilen i redigeringen før du bytter notat.");
        return;
      }
      if (folderId) setExpanded(previous => ({ ...previous, [folderId]: true }));
      setNavigationMessage("");
      drawer.current?.close();
      navigate(to);
    } finally { pendingNavigation.current = false; }
  };
  const noteLink = (note: NotesWorkspaceProps["notes"][number]) => <Link key={note.id} to={`${base}/${encodeURIComponent(note.slug)}`} onClick={event => void go(event, `${base}/${encodeURIComponent(note.slug)}`, note.folderId)} className={`notes-outline-note${currentNote?.id === note.id ? " is-current" : ""}`} aria-current={currentNote?.id === note.id ? "page" : undefined}><FileText size={14} /><span>{note.title}</span></Link>;
  const unfiled = notes.filter(note => !note.folderId || !folders.some(folder => folder.id === note.folderId));
  // A folder's subfolders and notes are drawn inside its own box, so the tree nests visually.
  const renderFolder = (folder: NoteFolder): ReactNode => {
    const own = notes.filter(note => note.folderId === folder.id);
    const children = getChildFolders(folders, folder.id);
    const active = currentFolder === folder.id;
    const open = expanded[folder.id] ?? active;
    return <section key={folder.id} className={`notes-outline-folder ${folderToneClass(folder)}${active ? " is-current-folder" : ""}`}>
      <div className="notes-outline-folder-heading"><button aria-label={`${open ? "Skjul" : "Vis"} notater i ${folder.name}`} aria-expanded={open} onClick={() => setExpanded(previous => ({ ...previous, [folder.id]: !open }))}><ChevronDown size={16} /></button><Link to={`${base}/mappe/${encodeURIComponent(folder.id)}`} onClick={event => void go(event, `${base}/mappe/${encodeURIComponent(folder.id)}`, folder.id)} aria-current={folderMatch?.params.folderId === folder.id ? "page" : undefined}><Folder size={16} /><span>{folder.name}</span><small>{own.length}</small></Link></div>
      {open && <div className="notes-outline-children">
        {children.map(renderFolder)}
        {own.map(noteLink)}
        {own.length === 0 && children.length === 0 && <p className="notes-outline-status">Ingen notater i mappen.</p>}
      </div>}
    </section>;
  };
  const outline = <>
    {subjectId && isAdmin && <nav className="notes-outline-switch" aria-label="Bytt mellom fagnotater og egne notater">
      {[["notater", "Fagnotater"], ["mine-notater", "Mine notater"]].map(([section, label]) => {
        const to = `/fag/${encodeURIComponent(subjectId)}/${section}`;
        return <Link key={section} to={to} onClick={event => void go(event, to)} aria-current={base === to ? "true" : undefined}>{label}</Link>;
      })}
    </nav>}
    <header className="notes-outline-header"><div><span>{code}</span><h2>{name}</h2></div></header>
    <Link className="notes-outline-all" to={home} onClick={event => void go(event, home)} aria-current={pathname === home ? "page" : undefined}>Alle notater</Link>
    {loading && <LoadingPlaceholder label="Laster mapper og notater…" />}
    {error && <div className="notes-outline-status" role="alert">{error} <button onClick={onRetry}>Prøv igjen</button></div>}
    <nav aria-label={`Mapper og notater i ${code}`}>
      {getChildFolders(folders, null).map(renderFolder)}
      {unfiled.length > 0 && <section className="notes-outline-unfiled"><h3>Uten mappe</h3>{unfiled.map(noteLink)}</section>}
      {!loading && !error && !folders.length && !notes.length && <p className="notes-outline-status">Ingen mapper eller notater ennå.</p>}
    </nav>
    {navigationMessage && <p className="notes-outline-status" role="status">{navigationMessage}</p>}
  </>;

  return <div className={`site-container site-workspace notes-workspace${collapsed ? " notes-workspace-collapsed" : ""}`}>
    <aside className="notes-outline-desktop" aria-label="Notatnavigasjon"><button className="notes-outline-toggle" aria-label={collapsed ? "Vis notatsidebar" : "Skjul notatsidebar"} aria-expanded={!collapsed} onClick={() => setCollapsed(value => !value)}>{collapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}{!collapsed && <span>Notater</span>}</button>{!collapsed && outline}</aside>
    <div className="notes-workspace-content site-workspace-content"><button className="notes-outline-mobile-toggle" onClick={() => drawer.current?.showModal()} aria-haspopup="dialog"><PanelLeftOpen size={18} />Mapper og notater</button>{children}</div>
    <dialog ref={drawer} className="notes-outline-drawer" aria-label="Mapper og notater"><button className="notes-outline-toggle" aria-label="Lukk notatsidebar" onClick={() => drawer.current?.close()}><X size={20} />Lukk</button>{outline}</dialog>
  </div>;
};
