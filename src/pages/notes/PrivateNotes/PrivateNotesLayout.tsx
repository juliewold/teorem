import { useCallback, useContext, useMemo } from "react";
import { Outlet, useParams } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { NotesWorkspace } from "../../../components/notes/NotesLayout/NotesLayout";
import { Alert } from "../../../components/ui/Alert/Alert";
import { Button } from "../../../components/ui/Button/Button";
import { useLoadedData } from "../../../hooks/useLoadedData";
import { useSemesterSubjects } from "../../../hooks/useSemesterSubjects";
import { insideSubject, subjectFolderId, subjectsInUse, topFolder, withSubjects, type PrivateTree } from "../../../services/notes/privateNoteTree";
import { settleSaves } from "../../../services/notes/privateNoteSession";
import { getPrivateFolders, getPrivateNotes, UNTITLED } from "../../../services/notes/privateNotesService";
import { getSubjectLabel } from "../../../services/subjects/subjectLabel";
import { privateBase, privateFolderPath } from "./privateNotePaths";
import type { PrivateNotesContext } from "./privateNotesContext";

const NOTHING: PrivateTree = { folders: [], notes: [] };
// The folder colours that are closest to the colours of the subjects.
const FOLDER_TONES: Record<string, number> = { purple: 0, blue: 1, green: 2, teal: 2, orange: 3, yellow: 3, pink: 4, red: 4 };

const load = async (): Promise<PrivateTree> => {
  await settleSaves();
  const [folders, notes] = await Promise.all([getPrivateFolders(), getPrivateNotes()]);
  return { folders, notes };
};

/** Loads the private notes once for the overview and every subject, and gives each subject the side panel of the course notes. */
export const PrivateNotesLayout = () => {
  const { subjectId, folderId, noteId } = useParams();
  const { user } = useContext(AuthContext);
  const { semesterSubjects, isLoadingSemesterSubjects } = useSemesterSubjects();
  const { status, value, reload, change } = useLoadedData(user?.id ?? null, load);

  const tree = useMemo(() => {
    const stored = value ?? NOTHING;
    const ids = new Set([...semesterSubjects.map(subject => subject.subjectId), ...subjectsInUse(stored), ...(subjectId ? [subjectId] : [])]);
    return withSubjects(stored, [...ids].map(id => {
      const { code, name, color } = getSubjectLabel(id, semesterSubjects);
      return { id, name: name ? `${code} ${name}` : code, colorIndex: FOLDER_TONES[color ?? ""] ?? 0 };
    }));
  }, [value, semesterSubjects, subjectId]);

  const refresh = useCallback(async () => {
    try {
      const fresh = await load();
      change(() => fresh);
    } catch {
      reload();
    }
  }, [change, reload]);
  const showTitle = useCallback((id: string, title: string) => change(data => ({
    ...data, notes: data.notes.map(note => note.id === id ? { ...note, title } : note),
  })), [change]);

  const loading = isLoadingSemesterSubjects || !value;
  const open = subjectId ? subjectFolderId(subjectId) : folderId ?? tree.notes.find(note => note.id === noteId)?.folderId ?? null;
  const top = topFolder(tree.folders, open);
  const panel = useMemo(() => top ? insideSubject(tree, top.id) : NOTHING, [tree, top]);
  const label = getSubjectLabel(subjectId ?? "", semesterSubjects);

  if (subjectId && !isLoadingSemesterSubjects && !label.name) return <main className="page-container"><h1>Fant ikke faget</h1></main>;

  const context: PrivateNotesContext = { ...tree, subjectFolder: top?.id ?? null, refresh, showTitle };
  const page = status === "error" ? <main className="page-container">
    <h1>Mine notater</h1>
    <Alert>Kunne ikke hente notatene dine.</Alert>
    <Button onClick={reload}>Prøv igjen</Button>
  </main>
    : loading ? <main className="page-container"><LoadingPlaceholder label="Laster notatene dine…" /></main>
    : <Outlet context={context} />;
  if (!top) return page;

  return <NotesWorkspace key={top.id} folders={panel.folders} loading={loading && status !== "error"}
    notes={panel.notes.map(note => ({ ...note, slug: note.id, title: note.title || UNTITLED }))}
    base={privateBase(tree.folders, top.id)} home={privateFolderPath(tree.folders, top.id)}
    code={subjectId ? label.code : "Eget fag"} name={subjectId ? label.name ?? "" : top.name} subjectId={subjectId}>
    {page}
  </NotesWorkspace>;
};
