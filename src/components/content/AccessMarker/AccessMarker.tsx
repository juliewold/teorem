import { Lock } from "lucide-react";
import "./AccessMarker.css";

// Small marks on lectures and resources. A lock shows content that needs an offer. A label shows a free sample.
// Nothing is shown when the caller has access, since the server then reports neither state.
export function AccessMarker({ locked, free }: { locked: boolean; free: boolean }) {
  if (!locked && !free) return null;
  return <span className="access-marker">
    {free && <span className="access-marker-free">Gratis</span>}
    {locked && <span className="access-marker-lock" role="img" aria-label="Låst">
      <Lock size={13} aria-hidden="true" />
    </span>}
  </span>;
}
