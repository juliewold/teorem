import { useRef, type ComponentType, type KeyboardEvent } from "react";
import { PythonCode } from "./PythonCode";
import { backspaceEdit, newLineEdit, tabEdit, type Edit } from "./examSetModel";

const HINT_EKSAMEN = "Koden kan ikke kjøres, akkurat som på eksamen. Tab gir innrykk. Trykk Esc og så Tab for å gå videre.";

/**
 * Kodefeltet på eksamen, i kodeoppgavene og i kodeeditoren: linjenummer, farger og innrykk, men ingen kjøring. Tekstfeltet ligger gjennomsiktig over den
 * fargelagte koden, så markering, angre og skjermleser virker som i et vanlig tekstfelt.
 */
export function CodeEditor({ label, value, disabled, onChange, hint = HINT_EKSAMEN, highlight: Highlight = PythonCode }: {
  label: string;
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
  /** Teksten under feltet. Eksamensfeltet kan ikke kjøre kode, og det sier teksten. */
  hint?: string;
  /** Fargelaget bak tekstfeltet, for andre språk enn Python. */
  highlight?: ComponentType<{ code: string }>;
}) {
  // Etter Escape flytter Tab til neste element, så tastaturet aldri blir låst i feltet.
  const leaving = useRef(false);

  const apply = (field: HTMLTextAreaElement, edit: Edit) => {
    field.setSelectionRange(edit.from, edit.to);
    // insertText beholder nettleserens angrehistorikk. Uten støtte settes teksten inn direkte.
    const done = document.execCommand(edit.text ? "insertText" : "delete", false, edit.text);
    if (!done) {
      field.setRangeText(edit.text);
      onChange(field.value);
    }
    field.setSelectionRange(edit.start, edit.end);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    const field = event.currentTarget;
    const { selectionStart: start, selectionEnd: end } = field;
    if (event.nativeEvent.isComposing || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "Escape") {
      leaving.current = true;
      return;
    }
    const edit = event.key === "Tab" && !leaving.current ? tabEdit(field.value, start, end, event.shiftKey)
      : event.key === "Enter" ? newLineEdit(field.value, start, end)
      : event.key === "Backspace" ? backspaceEdit(field.value, start, end)
      : null;
    if (event.key !== "Shift") leaving.current = false;
    if (!edit) return;
    event.preventDefault();
    if (edit.from !== edit.to || edit.text) apply(field, edit);
  };

  return (
    <div className="exam-editor">
      <div className="exam-code exam-editor-scroll">
        <div className="exam-editor-area">
          <div aria-hidden="true"><Highlight code={value} /></div>
          <textarea aria-label={label} value={value} disabled={disabled} wrap="off" spellCheck={false} autoCapitalize="off"
            autoComplete="off" autoCorrect="off" onKeyDown={onKeyDown} onBlur={() => { leaving.current = false; }}
            onChange={event => onChange(event.target.value.replace(/\t/g, "    "))} />
        </div>
      </div>
      <p className="attempt-muted exam-editor-hint">{hint}</p>
    </div>
  );
}
