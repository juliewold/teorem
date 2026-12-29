// Ligger over sidene i appen, så vinduet og koden som kjører, overlever bytte av tema og forelesning.
// Vinduet vises bare på forelesningssidene til fag som har `codeEditor` i fagmodulen.
import { lazy, Suspense, useContext, type ComponentType, type ComponentProps } from "react";
import { useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import { subjectConfig } from "../../services/subjects/subjectConfig";
import { closeCodeWindow, useCodeWindow } from "./codeWindowStore";

// Editoren lastes først når den åpnes. Uten `catch` ville en mislykket nedlasting tatt ned hele appen.
const CodeWindow = lazy(() =>
  import("./CodeWindow")
    .then(module => ({ default: module.CodeWindow as ComponentType<ComponentProps<typeof module.CodeWindow>> }))
    .catch(error => {
      console.error("Kunne ikke laste kodeeditoren:", error);
      closeCodeWindow();
      return { default: () => null };
    })
);

export function CodeEditorHost() {
  const { pathname } = useLocation();
  const { user } = useContext(AuthContext);
  const { open } = useCodeWindow();
  const subjectId = /^\/fag\/([^/]+)\/forelesninger(\/|$)/.exec(pathname)?.[1];
  const editor = subjectConfig(subjectId).codeEditor;

  if (!open || !user || !subjectId || !editor) return null;
  return (
    <Suspense fallback={null}>
      <CodeWindow key={`${user.id}:${subjectId}`} userId={user.id} subjectId={subjectId} language={editor.language} />
    </Suspense>
  );
}
