import { useLayoutEffect, useRef, type ReactNode } from "react";

import "./FlashcardMarkdownField.css";

type Snippet = {
  label: string;
  title: string;
  /** Text inserted before the selection (or before the placeholder when nothing is selected). */
  before: string;
  after: string;
  /** Text selected after insertion, so the author can type over it. */
  placeholder: string;
};

// Formulas use LaTeX between dollar signs, as MathText renders them for students.
const mathSnippets: Snippet[] = [
  { label: "$…$", title: "Formel i teksten", before: "$", after: "$", placeholder: "x" },
  { label: "$$…$$", title: "Formel på egen linje", before: "$$\n", after: "\n$$\n", placeholder: "x" },
  { label: "xⁿ", title: "Eksponent", before: "$x^{", after: "}$", placeholder: "n" },
  { label: "xᵢ", title: "Indeks", before: "$x_{", after: "}$", placeholder: "i" },
  { label: "a/b", title: "Brøk", before: "$\\frac{", after: "}{b}$", placeholder: "a" },
  { label: "√", title: "Kvadratrot", before: "$\\sqrt{", after: "}$", placeholder: "x" },
];

const symbolSnippets: Snippet[] = [
  { label: "Σ", title: "Sum", before: "$\\sum_{i=1}^{n} ", after: "$", placeholder: "a_i" },
  { label: "≤", title: "Mindre eller lik", before: "$\\leq$", after: "", placeholder: "" },
  { label: "≠", title: "Ulik", before: "$\\neq$", after: "", placeholder: "" },
  { label: "∈", title: "Element i mengde", before: "$\\in$", after: "", placeholder: "" },
  { label: "Θ", title: "Theta-notasjon", before: "$\\Theta(\\,)$", after: "", placeholder: "" },
  { label: "Ω", title: "Omega-notasjon", before: "$\\Omega(\\,)$", after: "", placeholder: "" },
  { label: "O", title: "Big-O-notasjon", before: "$O(\\,)$", after: "", placeholder: "" },
];

// Code is a fenced block. The student view renders it with its line breaks and indentation.
const codeSnippet: Snippet = {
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

  const insert = (snippet: Snippet) => {
    const element = textareaRef.current;
    if (!element) return;

    const { selectionStart: start, selectionEnd: end } = element;
    const current = element.value;
    const selected = current.slice(start, end) || snippet.placeholder;
    const next = current.slice(0, start) + snippet.before + selected + snippet.after + current.slice(end);

    onChange(next);

    const selectionStart = start + snippet.before.length;
    const selectionEnd = selectionStart + selected.length;
    requestAnimationFrame(() => {
      element.focus();
      element.setSelectionRange(selectionStart, selectionEnd);
    });
  };

  const renderTool = (snippet: Snippet) => (
    <button
      key={snippet.title}
      type="button"
      className="fc-tool"
      title={snippet.title}
      aria-label={snippet.title}
      // Keep the caret in the textarea while the tool is pressed.
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => insert(snippet)}
    >
      {snippet.label}
    </button>
  );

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
        {mathSnippets.map(renderTool)}
        <span className="fc-tool-sep" aria-hidden="true" />
        {symbolSnippets.map(renderTool)}

        {!compact && (
          <>
            <span className="fc-tool-sep" aria-hidden="true" />
            {renderTool(codeSnippet)}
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
