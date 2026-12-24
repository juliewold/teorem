import "./LectureLoadError.css";
import { Alert } from "../../ui/Alert/Alert";
import { Button } from "../../ui/Button/Button";

/** Shown when the code of a lecture page could not be downloaded. */
export const LectureLoadError = () => (
  <div className="page-container lecture-load-error">
    <Alert>Kunne ikke laste forelesningen. Sjekk nettforbindelsen og prøv igjen.</Alert>
    {/* A failed import is remembered by the browser until the page reloads, so a reload is the retry. */}
    <Button variant="quiet" size="small" onClick={() => window.location.reload()}>Prøv igjen</Button>
  </div>
);
