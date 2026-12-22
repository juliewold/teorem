import { ExamMarkControls } from "./ExamMarkControls";
import { ConceptPicker } from "../../concepts/ConceptPicker/ConceptPicker";
import { Bold, Braces, Code2, Columns3, Heading1, Heading2, ImagePlus, Italic, List, ListOrdered, LoaderCircle, Quote, Redo2, Rows3, Sigma, Table2, Trash2, Undo2, BadgeCheck, BookOpen, Lightbulb, Puzzle, FileText, Search, BookMarked, XCircle, Layers, ListChecks, GraduationCap } from "lucide-react";
import type { Editor } from "@tiptap/react";
import type { RefObject, SetStateAction } from "react";
import type { ConceptSelection } from "./noteEditorTypes";
import type { CalloutType } from "./Callout";

// Eksamensbokser i «Innholdsbokser». Stilen er i examNoteStyles.css.
const EXAM_CALLOUT_BUTTONS: { type: CalloutType; label: string; icon: typeof FileText }[] = [
  { type: "exam-task", label: "Oppgavetekst", icon: FileText },
  { type: "exam-signal", label: "Hva ser vi etter", icon: Search },
  { type: "exam-book", label: "I formelboka", icon: BookMarked },
  { type: "exam-missing", label: "Ikke i formelboka", icon: XCircle },
  { type: "exam-partial", label: "Delvis i formelboka", icon: Layers },
  { type: "exam-given", label: "Gitt i oppgaven", icon: ListChecks },
  { type: "exam-learning", label: "Læringshjelp", icon: GraduationCap },
];

export type NoteEditorToolbarProps = {
  editor: Editor;
  handleInsertInlineMath: () => void;
  handleInsertBlockMath: () => void;
  isUploadingImage: boolean;
  importInputRef: RefObject<HTMLInputElement | null>;
  handleChooseImage: () => void;
  handleInsertTable: () => void;
  setConceptSelection: (value: SetStateAction<ConceptSelection | null>) => void;
  setIsConceptPickerOpen: (value: SetStateAction<boolean>) => void;
  isConceptPickerOpen: boolean;
  conceptSelection: ConceptSelection | null;
  setSelectedFormulaConceptId: (value: SetStateAction<string | null>) => void;
  handleInsertCallout: (type: CalloutType) => void;
  isInsideTable: boolean;
};

export function NoteEditorToolbar({
  editor,
  handleInsertInlineMath,
  handleInsertBlockMath,
  isUploadingImage,
  importInputRef,
  handleChooseImage,
  handleInsertTable,
  setConceptSelection,
  setIsConceptPickerOpen,
  isConceptPickerOpen,
  conceptSelection,
  setSelectedFormulaConceptId,
  handleInsertCallout,
  isInsideTable,
}: NoteEditorToolbarProps) {
  return (
    <div className="note-editor-toolbar" role="group" aria-label="Formatering og innsetting">
      <div className="note-toolbar-group" role="group" aria-label="Tekst og overskrifter">
      <button
        type="button"
        aria-pressed={editor.isActive("bold")}
        className={editor.isActive("bold") ? "is-active" : ""}
        onClick={() => editor.chain().focus().toggleBold().run()}
        title="Fet"
        aria-label="Fet"
      >
        <Bold size={18} />
      </button>

      <button
        type="button"
        aria-pressed={editor.isActive("italic")}
        className={editor.isActive("italic") ? "is-active" : ""}
        onClick={() => editor.chain().focus().toggleItalic().run()}
        title="Kursiv"
        aria-label="Kursiv"
      >
        <Italic size={18} />
      </button>

      <button
        type="button"
        className={
          editor.isActive("heading", { level: 1 }) ? "is-active" : ""
        }
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 1 }).run()
        }
        aria-pressed={editor.isActive("heading", { level: 1 })}
        title="Overskrift 1 (Ctrl/Cmd + Alt + 1)"
        aria-label="Overskrift 1 (Ctrl/Cmd + Alt + 1)"
      >
        <Heading1 size={18} />
        <span>Overskrift 1</span>
      </button>

      <button
        type="button"
        className={
          editor.isActive("heading", { level: 2 }) ? "is-active" : ""
        }
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 2 }).run()
        }
        aria-pressed={editor.isActive("heading", { level: 2 })}
        title="Overskrift 2 (Ctrl/Cmd + Alt + 2)"
        aria-label="Overskrift 2 (Ctrl/Cmd + Alt + 2)"
      >
        <Heading2 size={18} />
        <span>Overskrift 2</span>
      </button>

      </div>
      <div className="note-toolbar-group" role="group" aria-label="Lister og sitat">
      <button
        type="button"
        aria-pressed={editor.isActive("bulletList")}
        className={editor.isActive("bulletList") ? "is-active" : ""}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        title="Punktliste"
        aria-label="Punktliste"
      >
        <List size={18} />
      </button>

      <button
        type="button"
        aria-pressed={editor.isActive("orderedList")}
        className={editor.isActive("orderedList") ? "is-active" : ""}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        title="Nummerert liste"
        aria-label="Nummerert liste"
      >
        <ListOrdered size={18} />
      </button>

      <button
        type="button"
        aria-pressed={editor.isActive("blockquote")}
        className={editor.isActive("blockquote") ? "is-active" : ""}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        title="Sitat"
        aria-label="Sitat"
      >
        <Quote size={18} />
      </button>

      <button
        type="button"
        aria-pressed={editor.isActive("codeBlock")}
        className={editor.isActive("codeBlock") ? "is-active" : ""}
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        title="Kodeblokk"
        aria-label="Kodeblokk"
      >
        <Code2 size={18} />
      </button>

      </div>
      <ExamMarkControls editor={editor} />
      <div className="note-toolbar-group note-toolbar-history" role="group" aria-label="Historikk">
      <button
        type="button"
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
        title="Angre"
        aria-label="Angre"
      >
        <Undo2 size={18} />
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
        title="Gjør om"
        aria-label="Gjør om"
      >
        <Redo2 size={18} />
      </button>
      </div>
      <details className="note-toolbar-menu">
        {/* Keep the editor selection when opening the menu with the mouse. */}
        <summary onMouseDown={event => event.preventDefault()}>Sett inn</summary>
        <div className="note-toolbar-options">
      <button
        type="button"
        onMouseDown={event => event.preventDefault()}
        onClick={handleInsertInlineMath}
        title="Sett inn formel i tekst (Ctrl/Cmd + Alt + M)"
        aria-label="Sett inn formel i tekst (Ctrl/Cmd + Alt + M)"
      >
        <Sigma size={18} />
        <span>Formel i tekst</span>
      </button>

      <button
        type="button"
        onMouseDown={event => event.preventDefault()}
        onClick={handleInsertBlockMath}
        title="Sett inn formelblokk (Ctrl/Cmd + Shift + M)"
        aria-label="Sett inn formelblokk (Ctrl/Cmd + Shift + M)"
      >
        <Braces size={18} />
        <span>Formelblokk</span>
      </button>

      <button type="button" disabled={isUploadingImage}
        onMouseDown={event => event.preventDefault()}
        onClick={() => importInputRef.current?.click()}
        title="Importer HTML/DOCX med innebygde bilder. Settes inn ved markøren.">
        {isUploadingImage ? "Importerer…" : "Importer"}
      </button>
      <button
        type="button"
        onClick={handleChooseImage}
        disabled={isUploadingImage}
        title={isUploadingImage ? "Laster opp bilde..." : "Last opp bilde"}
        aria-label="Last opp bilde"
      >
        {isUploadingImage ? (
          <LoaderCircle size={18} className="image-upload-spinner" />
        ) : (
          <ImagePlus size={18} />
        )}
        <span>Bilde</span>
      </button>

      <button
        type="button"
        onClick={handleInsertTable}
        title="Sett inn tabell"
        aria-label="Sett inn tabell"
      >
        <Table2 size={18} />
        <span>Tabell</span>
      </button>

      <div className="concept-picker-wrapper">
        <button
          type="button"
          className={
            editor.isActive("conceptLink") ||
            (editor.isActive("blockMath") &&
              Boolean(editor.getAttributes("blockMath").conceptId))
              ? "is-active"
              : ""
          }
          onClick={() => {
            if (editor.isActive("blockMath")) {
              const formulaAttributes = editor.getAttributes("blockMath");

              if (formulaAttributes.conceptId) {
                editor
                  .chain()
                  .focus()
                  .updateAttributes("blockMath", {
                    conceptId: null,
                  })
                  .run();

                return;
              }

              setConceptSelection({
                type: "formula",
                from: editor.state.selection.from,
              });

              setIsConceptPickerOpen(true);
              return;
            }

            if (editor.isActive("conceptLink")) {
              editor.chain().focus().unsetConceptLink().run();
              return;
            }

            const { from, to, empty } = editor.state.selection;

            if (empty) {
              return;
            }

            setConceptSelection({
              type: "text",
              from,
              to,
            });

            setIsConceptPickerOpen(true);
          }}
          title="Koble markert tekst eller formel til begrep"
        aria-label="Koble markert tekst eller formel til begrep"
        >
          <BookOpen size={18} />
          <span>Begrepskobling</span>
        </button>

        {isConceptPickerOpen && (
          <ConceptPicker
            onSelect={(concept) => {
              if (!conceptSelection) {
                return;
              }
              if (conceptSelection.type === "formula") {
                editor
                  .chain()
                  .focus()
                  .setNodeSelection(conceptSelection.from)
                  .updateAttributes("blockMath", {
                    conceptId: concept.id,
                  })
                  .run();

                setSelectedFormulaConceptId(concept.id);
              } else {
                editor
                  .chain()
                  .focus()
                  .setTextSelection({
                    from: conceptSelection.from,
                    to: conceptSelection.to,
                  })
                  .setConceptLink(concept.id)
                  .run();
              }

              if (conceptSelection.type !== "formula") {
                setConceptSelection(null);
              }

              setIsConceptPickerOpen(false);
            }}
            onClose={() => {
              setConceptSelection(null);
              setIsConceptPickerOpen(false);
            }}
          />
        )}
      </div>
        </div>
      </details>
      <details className="note-toolbar-menu">
        <summary onMouseDown={event => event.preventDefault()}>Innholdsbokser</summary>
        <div className="note-toolbar-options">
      <button
        type="button"
        onMouseDown={event => event.preventDefault()}
        onClick={() => handleInsertCallout("definition")}
        title="Sett inn definisjon (Ctrl/Cmd + Alt + D)"
        aria-label="Sett inn definisjon (Ctrl/Cmd + Alt + D)"
      >
        <BookOpen size={18} />
        <span>Definisjon</span>
      </button>

      <button
        type="button"
        onMouseDown={event => event.preventDefault()}
        onClick={() => handleInsertCallout("tip")}
        title="Sett inn tips"
        aria-label="Sett inn tips"
      >
        <Lightbulb size={18} />
        <span>Tips</span>
      </button>

      <button
        type="button"
        onMouseDown={event => event.preventDefault()}
        onClick={() => handleInsertCallout("theorem")}
        title="Sett inn teorem (Ctrl/Cmd + Alt + T)"
        aria-label="Sett inn teorem (Ctrl/Cmd + Alt + T)"
      >
        <Sigma size={18} />
        <span>Teorem</span>
      </button>

      <button
        type="button"
        onMouseDown={event => event.preventDefault()}
        onClick={() => handleInsertCallout("example")}
        title="Sett inn eksempel (Ctrl/Cmd + Alt + E)"
        aria-label="Sett inn eksempel (Ctrl/Cmd + Alt + E)"
      >
        <Puzzle size={18} />
        <span>Eksempel</span>
      </button>

      <button
        type="button"
        onMouseDown={event => event.preventDefault()}
        onClick={() => handleInsertCallout("exam")}
        title="Dette må du kunne til eksamen (Ctrl/Cmd + Alt + X)"
        aria-label="Dette må du kunne til eksamen (Ctrl/Cmd + Alt + X)"
      >
        <BadgeCheck size={18} />
        <span>Eksamen</span>
      </button>

      {EXAM_CALLOUT_BUTTONS.map((item) => (
        <button
          key={item.type}
          type="button"
          onMouseDown={event => event.preventDefault()}
          onClick={() => handleInsertCallout(item.type)}
          title={`Sett inn: ${item.label}`}
          aria-label={`Sett inn: ${item.label}`}
        >
          <item.icon size={18} />
          <span>{item.label}</span>
        </button>
      ))}

      <button
        type="button"
        onClick={() => editor.chain().focus().deleteCallout().run()}
        disabled={!editor.isActive("callout")}
        title="Slett callout"
        aria-label="Slett callout"
      >
        <Trash2 size={18} />
        <span>Slett callout</span>
      </button>

        </div>
      </details>
      {isInsideTable && <div className="note-toolbar-table" role="group" aria-label="Rediger tabell">
        <span>Tabell</span>
      <button
        type="button"
        onClick={() => editor.chain().focus().addRowAfter().run()}
        disabled={!isInsideTable}
        title="Legg til rad"
        aria-label="Legg til rad"
      >
        <Rows3 size={18} />
        <span>Legg til rad</span>
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().addColumnAfter().run()}
        disabled={!isInsideTable}
        title="Legg til kolonne"
        aria-label="Legg til kolonne"
      >
        <Columns3 size={18} />
        <span>Legg til kolonne</span>
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().deleteRow().run()}
        disabled={!isInsideTable}
        title="Slett rad"
        aria-label="Slett rad"
      >
        <Rows3 size={18} />
        <span>Slett rad</span>
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().deleteColumn().run()}
        disabled={!isInsideTable}
        title="Slett kolonne"
        aria-label="Slett kolonne"
      >
        <Columns3 size={18} />
        <span>Slett kolonne</span>
      </button>

      <button
        type="button"
        onClick={() => editor.chain().focus().deleteTable().run()}
        disabled={!isInsideTable}
        title="Slett hele tabellen"
        aria-label="Slett hele tabellen"
      >
        <Trash2 size={18} />
        <span>Slett hele tabellen</span>
      </button>

      </div>}
    </div>
  );
}
