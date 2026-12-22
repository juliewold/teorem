import { Alert } from "../../ui/Alert/Alert";
import { Button } from "../../ui/Button/Button";

/** Shown instead of progress that could not be loaded, so an error never looks like nothing is done. */
export const ProgressLoadError = ({ onRetry, children = "Kunne ikke hente fremdriften din." }: { onRetry: () => void; children?: string }) => (
  <Alert>
    {children}{" "}
    <Button variant="quiet" size="small" onClick={onRetry}>Prøv igjen</Button>
  </Alert>
);
