import { useContext, useEffect, useState, type ReactNode } from "react";
import { Link, useLocation, useMatch, useParams } from "react-router-dom";
import { Folder, Lock } from "lucide-react";
import { ProtectedRoute } from "../../../components/auth/ProtectedRoute/ProtectedRoute";
import { LoadingPlaceholder } from "../../../components/common/LoadingPlaceholder/LoadingPlaceholder";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { getCurriculumConfig } from "../../../data/curriculum";
import { subjects } from "../../../data/subjects";
import { getPublicSubjectMetadata, type PublicSubjectItem } from "../../../services/subjects/publicSubjectMetadata";
import { hasPracticeQuestions, hasStaticLectures } from "../../../services/subjects/subjectContent";
import { withSubjectOrigin } from "../../../services/subjects/subjectOrigin";

type List = "topics" | "notes" | "pdfs" | "videos" | "exams" | "books" | "flashcards";
type Section = "pensum" | "ressurser" | "oving";

const lists: Record<List, { kind: PublicSubjectItem["kind"]; title: string }> = {
  topics: { kind: "topic", title: "Temaer" },
  notes: { kind: "note", title: "Notater" },
  pdfs: { kind: "pdf", title: "Forelesningsnotater" },
  videos: { kind: "video", title: "Videoer" },
  exams: { kind: "exam", title: "Tidligere eksamener" },
  books: { kind: "book", title: "Studieplan og bøker" },
  flashcards: { kind: "flashcard_topic", title: "Flashcards" },
};

export function PublicSubjectSection({ section }: { section: Section }) {
  const { subjectId = "" } = useParams();
  const { search } = useLocation();
  const base = `/fag/${encodeURIComponent(subjectId)}`;
  const items = {
    pensum: [
      ["Temaer", "tema"],
      ["Studieplan og bøker", "studieplan"],
      ...(hasStaticLectures(subjectId) ? [["Interaktive forelesninger", "forelesninger"]] : []),
    ],
    ressurser: [["Notater", "notater"], ["Forelesningsnotater", "pdfs"], ["Videoer", "videoer"]],
    oving: [
      ["Flashcards", "flashcards"],
      ...(hasPracticeQuestions(subjectId) ? [["Øvingsoppgaver", "oppgaver"]] : []),
    ],
  }[section];

  return (
    <main className="public-subject-overview site-container">
      <p className="page-label">{subjects.find(subject => subject.id === subjectId)?.code}</p>
      <h1>{{ pensum: "Pensum", ressurser: "Ressurser", oving: "Øving" }[section]}</h1>
      <ul className="public-material-list">
        {items.map(([title, path]) => <li key={path}><Link to={withSubjectOrigin(`${base}/${path}`, search)}>{title}</Link></li>)}
      </ul>
    </main>
  );
}

export function SubjectBrowseGate({ children, preview }: { children: ReactNode; preview?: ReactNode }) {
  const { user, isLoading } = useContext(AuthContext);
  if (isLoading) return <LoadingPlaceholder label="Laster fag…" />;
  return !user && preview ? preview : <ProtectedRoute>{children}</ProtectedRoute>;
}

export function SubjectNotesGate({ children }: { children: ReactNode }) {
  const index = useMatch("/fag/:subjectId/notater");
  const folder = useMatch("/fag/:subjectId/notater/mappe/:folderId");
  return <SubjectBrowseGate preview={index || folder ? <PublicMaterialList list="notes" parentId={folder?.params.folderId} /> : undefined}>
    {children}
  </SubjectBrowseGate>;
}

export function SubjectTopicsGate({ children }: { children: ReactNode }) {
  const index = useMatch("/fag/:subjectId/tema");
  const topic = useMatch("/fag/:subjectId/tema/:topicId")?.params.topicId;
  const isTopic = topic && !["formler", "symboler", "begreper"].includes(topic);
  return <SubjectBrowseGate preview={index || isTopic ? <PublicMaterialList list="topics" parentId={topic} /> : undefined}>
    {children}
  </SubjectBrowseGate>;
}

export function PublicMaterialList({ list, parentId }: { list: List; parentId?: string }) {
  const { subjectId = "" } = useParams();
  return <MaterialList key={subjectId} list={list} subjectId={subjectId} parentId={parentId} />;
}

function MaterialList({ list, subjectId, parentId }: { list: List; subjectId: string; parentId?: string }) {
  const { pathname, search } = useLocation();
  const [items, setItems] = useState<PublicSubjectItem[] | null>();
  useEffect(() => {
    const request = new AbortController();
    void getPublicSubjectMetadata(subjectId, request.signal).then(result => {
      if (!request.signal.aborted) setItems(result);
    });
    return () => request.abort();
  }, [subjectId]);

  const base = `/fag/${encodeURIComponent(subjectId)}`;
  const destination = (path: string) => withSubjectOrigin(`${base}/${path}`, search);
  const current = pathname + search;
  const { kind, title } = lists[list];
  const parentKind = list === "notes" ? "folder" : "topic";
  const parent = items?.find(item => item.kind === parentKind && item.id === parentId);
  const pool = items ?? [];
  const visible = list === "notes"
    ? pool.filter(item => (item.kind === "folder" || item.kind === "note") && item.parent_id === (parentId ?? null))
        .sort((a, b) => Number(b.kind === "folder") - Number(a.kind === "folder"))
    : list === "topics" && parentId
      ? pool.filter(item => item.kind === "subtopic" && item.parent_id === parentId)
      : pool.filter(item => item.kind === kind);
  const staticUnits = list === "topics" && !parentId && !visible.length ? getCurriculumConfig(subjectId)?.units ?? [] : [];
  const loginState = { loginBackTo: current };

  function renderItem(item: PublicSubjectItem) {
    const id = encodeURIComponent(item.id);
    const slug = encodeURIComponent(item.slug ?? item.id);
    switch (item.kind) {
      case "folder": return <Link to={destination(`notater/mappe/${id}`)}><Folder size={17} aria-hidden="true" />{item.title}</Link>;
      case "note": return <Link to={destination(`notater/${slug}`)} state={loginState}><Lock size={15} aria-hidden="true" />{item.title}</Link>;
      case "topic": return <Link to={destination(`tema/${id}`)}>{item.title}</Link>;
      case "subtopic": return <Link to={destination(`tema/${encodeURIComponent(parentId ?? "")}/undertema/${id}`)} state={loginState}>{item.title}</Link>;
      case "pdf": return <Link to={destination(`pdfs/${id}`)} state={loginState}>{item.title}</Link>;
      case "exam": return <Link to={destination(`eksamen/database/${id}`)} state={loginState}>{item.title}</Link>;
      case "book": return <Link to={destination(`bok/${slug}`)} state={loginState}>{item.title}</Link>;
      case "flashcard_topic": return <Link to={destination(`flashcards/${id}`)} state={loginState}>{item.title}</Link>;
      case "video": return <Link to="/logg-inn" state={{ from: destination(`videoer?video=${id}`), backTo: current, backLabel: "Tilbake til videolista" }}>{item.title}</Link>;
    }
  }

  return (
    <main className="public-subject-overview site-container">
      {parentId && <Link className="back-link" to={destination(list === "notes"
        ? parent?.parent_id ? `notater/mappe/${encodeURIComponent(parent.parent_id)}` : "notater"
        : "tema")}>← {list === "notes" ? "Tilbake til notater" : "Tilbake til temaer"}</Link>}
      <h1>{parent?.title ?? title}</h1>
      {items === undefined && <LoadingPlaceholder label="Laster publiserte titler…" />}
      {items === null && <p role="status">Den offentlige innholdslista er ikke tilgjengelig akkurat nå.</p>}
      {items && parentId && !parent && <p role="status">Denne lista er ikke publisert.</p>}
      {items && (!parentId || parent) && !visible.length && !staticUnits.length && <p>Ingen publiserte titler i denne lista ennå.</p>}
      {(visible.length > 0 || staticUnits.length > 0) && <ul className="public-material-list">
        {visible.map(item => <li key={`${item.kind}:${item.id}`}>{renderItem(item)}</li>)}
        {staticUnits.map(unit => <li key={unit.id}><Link to={destination(`tema/pensum/${encodeURIComponent(unit.id)}`)} state={loginState}>{unit.title}</Link></li>)}
      </ul>}
      {list === "topics" && parent && <Link className="logged-out-primary-button" to="/logg-inn"
        state={{ from: current, backTo: current, backLabel: "Tilbake til temaet" }}>Logg inn for å åpne temaet</Link>}
    </main>
  );
}
