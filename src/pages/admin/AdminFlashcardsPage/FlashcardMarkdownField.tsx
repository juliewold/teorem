import { useLayoutEffect, useRef, type ReactNode } from "react";

import "./FlashcardMarkdownField.css";

/** Wraps the selection in markers. With no selection, the placeholder is inserted and selected. */
type WrapTool = {
  kind: "wrap";
  label: string;
  title: string;
  className?: string;
  before: string;
  after: string;
  placeholder: string;
};

/** Puts a prefix at the start of each selected line, for example "- " for a bullet list. */
type LineTool = {
  kind: "lines";
  label: string;
  title: string;
  prefix: (index: number) => string;
  placeholder: string;
};

type Tool = WrapTool | LineTool;

// Formulas use LaTeX between dollar signs, as MathText renders them for students.
const mathTools: WrapTool[] = [
  { kind: "wrap", label: "$…$", title: "Formel i teksten", before: "$", after: "$", placeholder: "x" },
  { kind: "wrap", label: "$$…$$", title: "Formel på egen linje", before: "$$\n", after: "\n$$\n", placeholder: "x" },
  { kind: "wrap", label: "xⁿ", title: "Eksponent", before: "$x^{", after: "}$", placeholder: "n" },
  { kind: "wrap", label: "xᵢ", title: "Indeks", before: "$x_{", after: "}$", placeholder: "i" },
  { kind: "wrap", label: "a/b", title: "Brøk", before: "$\\frac{", after: "}{b}$", placeholder: "a" },
  { kind: "wrap", label: "√", title: "Kvadratrot", before: "$\\sqrt{", after: "}$", placeholder: "x" },
];

const symbolTools: WrapTool[] = [
  { kind: "wrap", label: "Σ", title: "Sum", before: "$\\sum_{i=1}^{n} ", after: "$", placeholder: "a_i" },
  { kind: "wrap", label: "≤", title: "Mindre eller lik", before: "$\\leq$", after: "", placeholder: "" },
  { kind: "wrap", label: "≠", title: "Ulik", before: "$\\neq$", after: "", placeholder: "" },
  { kind: "wrap", label: "∈", title: "Element i mengde", before: "$\\in$", after: "", placeholder: "" },
  { kind: "wrap", label: "Θ", title: "Theta-notasjon", before: "$\\Theta(\\,)$", after: "", placeholder: "" },
  { kind: "wrap", label: "Ω", title: "Omega-notasjon", before: "$\\Omega(\\,)$", after: "", placeholder: "" },
  { kind: "wrap", label: "O", title: "Big-O-notasjon", before: "$O(\\,)$", after: "", placeholder: "" },
];

// Markdown emphasis and lists, as the student view renders them.
const textTools: Tool[] = [
  { kind: "wrap", label: "B", title: "Fet tekst (**tekst**)", className: "fc-tool-bold", before: "**", after: "**", placeholder: "fet tekst" },
  { kind: "wrap", label: "I", title: "Kursiv (*tekst*)", className: "fc-tool-italic", before: "*", after: "*", placeholder: "kursiv" },
  { kind: "lines", label: "•", title: "Punktliste", prefix: () => "- ", placeholder: "punkt" },
  { kind: "lines", label: "1.", title: "Nummerert liste", prefix: (index) => `${index + 1}. `, placeholder: "punkt" },
];

// Code is a fenced block. The student view renders it with its line breaks and indentation.
const codeTool: WrapTool = {
  kind: "wrap",
  label: "{ }",
  title: "Kodeblokk (tre backticks)",
  before: "```\n",
  after: "\n```",
  placeholder: "kode",
};

type Props = {
  id: string;
  label: string;
  /** Hides the visible label, for example when a surrounding heading already names the field. */
  hideLabel?: boolean;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  optional?: boolean;
  placeholder?: string;
  hint?: string;
  rows?: number;
  /** Compact fields only get formula tools, for short answer options. */
  compact?: boolean;
  /** Opens the image section of the card. Shown in the toolbar when given. */
  onRequestImage?: () => void;
  /** Shown on the right of the label row, for example a switch. */
  aside?: ReactNode;
};

export const FlashcardMarkdownField = ({
  id,
  label,
  hideLabel = false,
  value,
  onChange,
  required = false,
  optional = false,
  placeholder,
  hint,
  rows = 3,
  compact = false,
  onRequestImage,
  aside,
}: Props) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Grow with the content instead of showing a scrollbar.
  useLayoutEffect(() => {
    const element = textareaRef.current;
    if (!element) return;
    element.style.height = "auto";
    element.style.height = `${element.scrollHeight}px`;
  }, [value]);

  const focusSelection = (element: HTMLTextAreaElement, start: number, end: number) => {
    requestAnimationFrame(() => {
      element.focus();
      element.setSelectionRange(start, end);
    });
  };

  const applyWrap = (tool: WrapTool) => {
    const element = textareaRef.current;
    if (!element) return;

    const { selectionStart: start, selectionEnd: end } = element;
    const current = element.value;
    const selected = current.slice(start, end) || tool.placeholder;
    onChange(current.slice(0, start) + tool.before + selected + tool.after + current.slice(end));
    const selectionStart = start + tool.before.length;
    focusSelection(element, selectionStart, selectionStart + selected.length);
  };

  // Prefixes every line the selection touches. An empty line gets the placeholder text.
  const applyLines = (tool: LineTool) => {
    const element = textareaRef.current;
    if (!element) return;

    const current = element.value;
    const { selectionStart: start, selectionEnd: end } = element;
    const blockStart = start === 0 ? 0 : current.lastIndexOf("\n", start - 1) + 1;
    const blockEndIndex = current.indexOf("\n", end);
    const blockEnd = blockEndIndex === -1 ? current.length : blockEndIndex;
    const block = current.slice(blockStart, blockEnd);

    const prefixed = (block.trim() === "" ? [tool.prefix(0) + tool.placeholder] : block.split("\n").map((line, index) =>
      line.trim() === "" ? line : tool.prefix(index) + line,
    )).join("\n");

    onChange(current.slice(0, blockStart) + prefixed + current.slice(blockEnd));
    focusSelection(element, blockStart, blockStart + prefixed.length);
  };

  const renderTool = (tool: Tool) => (
    <button
      key={tool.title}
      type="button"
      className={`fc-tool${tool.kind === "wrap" && tool.className ? ` ${tool.className}` : ""}`}
      title={tool.title}
      aria-label={tool.title}
      // Keep the caret in the textarea while the tool is pressed.
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => (tool.kind === "wrap" ? applyWrap(tool) : applyLines(tool))}
    >
      {tool.label}
    </button>
  );

  const renderGroupSeparator = () => <span className="fc-tool-sep" aria-hidden="true" />;

  return (
    <div className={`fc-field${compact ? " fc-field-compact" : ""}`}>
      <div className="fc-field-head">
        <div className="fc-field-title">
          <label htmlFor={id} className={hideLabel ? "fc-sr-only" : undefined}>
            {label}
            {required && !hideLabel && <span className="fc-required" aria-hidden="true"> *</span>}
          </label>
          {optional && <span className="fc-tag">Valgfri</span>}
        </div>
        {aside}
      </div>

      <div className="fc-toolbar" role="toolbar" aria-label={`Verktøy for ${label.toLowerCase()}`}>
        {!compact && (
          <>
            {textTools.slice(0, 2).map(renderTool)}
            {renderGroupSeparator()}
            {textTools.slice(2).map(renderTool)}
            {renderGroupSeparator()}
          </>
        )}
        {mathTools.map(renderTool)}
        {renderGroupSeparator()}
        {symbolTools.map(renderTool)}

        {!compact && (
          <>
            {renderGroupSeparator()}
            {renderTool(codeTool)}
          </>
        )}

        {!compact && onRequestImage && (
          <button
            type="button"
            className="fc-tool fc-tool-text"
            title="Legg til bilde på kortet"
            onClick={onRequestImage}
          >
            Bilde
          </button>
        )}
      </div>

      <textarea
        ref={textareaRef}
        id={id}
        className="fc-textarea"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={rows}
        required={required}
        placeholder={placeholder}
        spellCheck={false}
      />

      {hint && <p className="fc-hint">{hint}</p>}
    </div>
  );
};
