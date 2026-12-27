import { Lock } from "lucide-react";
import "./AccessMarker.css";

// Small marks on lectures and resources. A lock shows content that needs an offer. A label shows a free sample.
// Nothing is shown when the caller has access, since the server then reports neither state.
// With labelled, a lock also carries the word «Låst», for places where the mark must be seen at a glance.
export function AccessMarker({ locked, free, labelled = false }: { locked: boolean; free: boolean; labelled?: boolean }) {
  if (!locked && !free) return null;
  return <span className="access-marker">
    {free && <span className="access-marker-free">Gratis</span>}
    {locked && <span className={labelled ? "access-marker-lock is-labelled" : "access-marker-lock"} role="img" aria-label="Låst">
      <Lock size={13} aria-hidden="true" />
      {labelled && <span aria-hidden="true">Låst</span>}
    </span>}
  </span>;
}
