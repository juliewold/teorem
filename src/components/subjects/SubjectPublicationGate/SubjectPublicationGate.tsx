import { subjects } from "../../../data/subjects";
import { useContext, useEffect, useState, type ReactNode } from "react";
import { Link, useLocation, useMatch } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { getSubjectPublications } from "../../../services/subjects/subjectPublications";
import { subjectOrigin } from "../../../services/subjects/subjectOrigin";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";

export function SubjectPublicationGate({ children }: { children: ReactNode }) {
  const subjectId = useMatch("/fag/:subjectId/*")?.params.subjectId;
  const { isAdmin, isLoading } = useContext(AuthContext);
  const { search } = useLocation();
  const [check, setCheck] = useState<{ subjectId: string; status: "open" | "closed" | "error" }>();

  useEffect(() => {
    if (!subjectId || !subjects.some(subject => subject.id === subjectId) || isLoading || isAdmin) return;
    const request = new AbortController();
    async function load(id: string) {
      try {
        const publications = await getSubjectPublications([id], request.signal);
        if (!request.signal.aborted) {
          setCheck({ subjectId: id, status: !publications ? "error" : publications.get(id) === true ? "open" : "closed" });
        }
      } catch {
        if (!request.signal.aborted) setCheck({ subjectId: id, status: "error" });
      }
    }
    void load(subjectId);
    return () => request.abort();
  }, [subjectId, isAdmin, isLoading]);

  if (!subjectId || !subjects.some(subject => subject.id === subjectId) || isAdmin) return children;
  if (isLoading || check?.subjectId !== subjectId) return <LoadingPlaceholder label="Sjekker fagstatus…" />;
  if (check.status === "open") return children;
  const origin = subjectOrigin(search);
  return <main className="site-container public-subject-catalog">
    <h1>{check.status === "closed" ? "Faget er under utvikling" : "Kunne ikke sjekke fagstatus"}</h1>
    <p><Link to={origin.to}>← {origin.label}</Link></p>
  </main>;
}
