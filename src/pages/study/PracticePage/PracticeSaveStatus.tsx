import { useSyncExternalStore } from "react";
import { Alert } from "../../../components/ui/Alert/Alert";
import { Button } from "../../../components/ui/Button/Button";
import {
  getPracticeSaveStatus,
  retryPracticeWrites,
  subscribeToPracticeSaveStatus,
} from "../../../services/practice/practiceWriteQueue";

/** Shown when answers or a finished session could not be saved. They are kept until the page is closed. */
export function PracticeSaveStatus() {
  const status = useSyncExternalStore(subscribeToPracticeSaveStatus, getPracticeSaveStatus);
  if (status !== "failed") return null;
  return (
    <Alert className="practice-save-status">
      Øvingen din er ikke lagret ennå. Ikke lukk siden før den er lagret.{" "}
      <Button variant="quiet" size="small" onClick={() => void retryPracticeWrites()}>Prøv igjen</Button>
    </Alert>
  );
}
