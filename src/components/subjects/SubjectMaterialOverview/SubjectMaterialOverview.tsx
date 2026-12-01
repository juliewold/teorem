import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import { LoadingPlaceholder } from "../../common/LoadingPlaceholder/LoadingPlaceholder";
import { getPublicSubjectMaterials } from "../../../services/subjects/publicSubjectMaterials";

export function SubjectMaterialOverview({ subjectId, signedIn = false }: { subjectId: string; signedIn?: boolean }) {
  const [materials, setMaterials] = useState<Awaited<ReturnType<typeof getPublicSubjectMaterials>>>();

  useEffect(() => {
    const request = new AbortController();
    void getPublicSubjectMaterials(subjectId, request.signal, signedIn).then(result => {
      if (!request.signal.aborted) setMaterials(result);
    });
    return () => request.abort();
  }, [subjectId, signedIn]);

  return (
    <section className="subject-material-panel">
      <h2>Studiemateriale i faget</h2>
      {!materials && <LoadingPlaceholder label="Sjekker studiematerialet…" />}
      {materials && materials.types.length > 0 && (
        <ul>{materials.types.map(type => <li key={type}><BookOpen size={17} aria-hidden="true" />{type}</li>)}</ul>
      )}
      {materials?.complete && !materials.types.length && <p>Det er ikke lagt til studiemateriale for dette faget ennå.</p>}
      {materials && !materials.complete && <p>Vi kunne ikke bekrefte hele innholdsoversikten.</p>}
    </section>
  );
}
