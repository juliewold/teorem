import { getFeatureForPath } from "../../../subjects/features";
import { useFeaturePublications } from "../../../hooks/useFeaturePublications";
import { subjects } from "../../../subjects/registry";
import { useContext, useEffect, useState, type ReactNode } from "react";
import { Link, useLocation, useMatch } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { getSubjectPublications } from "../../../services/subjects/subjectPublications";
import { subjectOrigin } from "../../../services/subjects/subjectOrigin";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";

export function SubjectPublicationGate({ children }: { children: ReactNode }) {
  const match = useMatch("/fag/:subjectId/*");
  const subjectId = match?.params.subjectId;
  const knownSubject = subjects.some(subject => subject.id === subjectId);
  const feature = subjectId ? getFeatureForPath(subjectId, match?.params["*"] ?? "") : undefined;
  const { isAdmin, isLoading } = useContext(AuthContext);
  const features = useFeaturePublications(feature && !isAdmin && !isLoading ? subjectId ?? "" : "");
  const { search } = useLocation();
  const [check, setCheck] = useState<{ subjectId: string; status: "open" | "closed" | "error" }>();

  useEffect(() => {
    if (!subjectId || !knownSubject || isLoading || isAdmin) return;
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
  }, [subjectId, knownSubject, isAdmin, isLoading]);

  if (!subjectId || isAdmin || (!knownSubject && !feature)) return children;
  if (isLoading || (knownSubject && check?.subjectId !== subjectId)) {
    return <LoadingPlaceholder label="Sjekker fagstatus…" />;
  }

  const subjectOpen = !knownSubject || check?.status === "open";
  if (subjectOpen && !feature) return children;
  if (subjectOpen && features === undefined) return <LoadingPlaceholder label="Sjekker publiseringsstatus…" />;
  if (subjectOpen && feature && features?.get(feature) === true) return children;

  const origin = subjectOrigin(search);
  const message = subjectOpen
    ? features === null ? "Kunne ikke sjekke publiseringsstatus" : "Funksjonen er under utvikling"
    : check?.status === "closed" ? "Faget er under utvikling" : "Kunne ikke sjekke fagstatus";
  return <main className="site-container public-subject-catalog">
    {!subjectOpen && check?.status === "closed" && <meta name="robots" content="noindex" />}
    <h1>{message}</h1>
    <p>{subjectOpen ? <Link to={`/fag/${subjectId}${search}`}>← Tilbake til faget</Link>
      : <Link to={origin.to}>← {origin.label}</Link>}</p>
  </main>;
}
