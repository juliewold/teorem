import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useId, type ReactNode } from "react";
import { useAnswers } from "./answers";
import { CodeEditor } from "./CodeEditor";
import { LinePlot } from "./LinePlot";
import { useLineSlots } from "./LineSlots";
import { PythonCode } from "./PythonCode";
import { ReviewedValue } from "./ReviewedValue";
import { parseInline, splitTemplate, type Block } from "./examSetModel";

const SAVE_DELAY_MS = 500;
type Of<T extends Block["type"]> = Extract<Block, { type: T }>;

export function Text({ text }: { text: string }) {
  return parseInline(text).map((part, i) => {
    if (part.kind === "code") return <code key={i}>{part.text}</code>;
    if (part.kind === "strong") return <strong key={i}>{part.text}</strong>;
    if (part.kind === "link") {
      return part.href.startsWith("/") ? <Link key={i} to={part.href}>{part.text}</Link>
        : <a key={i} href={part.href} target="_blank" rel="noreferrer">{part.text}</a>;
    }
    return part.text;
  });
}

/** Svaralternativer er kode når de ikke er merket som vanlig tekst. */
const option = (text: string, plain: boolean | undefined): ReactNode => plain ? <Text text={text} /> : <code>{text}</code>;

function CodeWindow({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <figure className="exam-window">
      {title && <figcaption>{title}</figcaption>}
      <div className="exam-code" tabIndex={0} role="group" aria-label={title ?? "Kode"}>{children}</div>
    </figure>
  );
}

function Match({ block }: { block: Of<"match"> }) {
  const { value, disabled, review, onChange } = useAnswers();
  const id = useId();
  return (
    <div className="exam-scroll">
      <table className="exam-match">
        <thead>
          <tr><td />{block.columns.map((column, i) => <th key={i} scope="col">{option(column, block.plain)}</th>)}</tr>
        </thead>
        <tbody>
          {block.rows.map(row => {
            const chosen = value(row.field).choiceKey;
            const right = review?.(row.field).accepted[0];
            return (
              <tr key={row.field}>
                <th scope="row">{option(row.label, block.plain)}</th>
                {block.columns.map((column, i) => {
                  const key = String(i);
                  if (review) {
                    return (
                      <td key={i} className={key === right ? "is-right" : undefined}>
                        {key === right ? <Check size={18} aria-label={chosen === key ? "Ditt svar, riktig" : "Riktig svar"} />
                          : chosen === key ? <X size={18} className="is-wrong" aria-label="Ditt svar, feil" /> : null}
                      </td>
                    );
                  }
                  return (
                    <td key={i}>
                      <label>
                        <input type="radio" name={`${id}-${row.field}`} checked={chosen === key} disabled={disabled}
                          aria-label={`${row.label}: ${column}`} onChange={() => onChange(row.field, { choiceKey: key })} />
                      </label>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function SingleChoice({ block }: { block: Of<"choice"> }) {
  const { value, disabled, review, onChange } = useAnswers();
  const name = useId();
  const chosen = value(block.field).choiceKey;
  const right = review?.(block.field).accepted[0];
  return (
    <fieldset className="attempt-options exam-choice" disabled={disabled && !review}>
      {block.prompt && <legend><Text text={block.prompt} /></legend>}
      {block.code && <CodeWindow><PythonCode code={block.code} /></CodeWindow>}
      {block.options.map((text, i) => {
        const key = String(i);
        if (review) {
          const status = key === right ? " is-correct" : key === chosen ? " is-chosen-wrong" : "";
          return (
            <div key={key} className={`attempt-review-option exam-review-option${status}`}>
              <span>{option(text, block.plain)}</span>
              <span className="tag">{[key === chosen && "Ditt svar", key === right && "Riktig svar"].filter(Boolean).join(" · ")}</span>
            </div>
          );
        }
        return (
          <label key={key} className={`attempt-option exam-option${chosen === key ? " is-selected" : ""}`}>
            <input type="radio" name={name} checked={chosen === key} onChange={() => onChange(block.field, { choiceKey: key })} />
            <span>{option(text, block.plain)}</span>
          </label>
        );
      })}
    </fieldset>
  );
}

/** Kode der feltene er nedtrekkslister eller korte tekster. */
function GapFields({ block }: { block: Of<"gaps"> }) {
  const { value, disabled, review, onChange } = useAnswers();
  const { code, fields } = splitTemplate(block.template);
  return (
    <CodeWindow>
      <PythonCode code={code} gap={number => {
        const field = fields[number];
        const options = block.options?.[field];
        if (review) return <ReviewedValue field={field} show={text => <code>{options ? options[Number(text)] : text}</code>} />;
        if (options) {
          return (
            <select className="exam-gap" aria-label={`Felt ${number + 1}`} disabled={disabled} value={value(field).choiceKey ?? ""}
              onChange={event => onChange(field, { choiceKey: event.target.value || null })}>
              <option value="">Velg alternativ</option>
              {options.map((text, i) => <option key={i} value={i}>{text}</option>)}
            </select>
          );
        }
        const text = value(field).answerText ?? "";
        return (
          <input className="exam-gap" aria-label={`Felt ${number + 1}`} disabled={disabled} value={text} size={Math.max(8, text.length + 1)} maxLength={200}
            spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off"
            onChange={event => onChange(field, { answerText: event.target.value }, SAVE_DELAY_MS)} />
        );
      }} />
    </CodeWindow>
  );
}

function GapLines({ block, pool }: { block: Of<"gaps">; pool: string[] }) {
  const { code, fields } = splitTemplate(block.template);
  const { slotFor, lines } = useLineSlots(fields, pool, true);
  return <>{lines}<CodeWindow><PythonCode code={code} gap={number => slotFor(fields[number], number + 1)} /></CodeWindow></>;
}

function Order({ block }: { block: Of<"order"> }) {
  const { slotFor, lines } = useLineSlots(block.fields, block.pool, false);
  return <>{lines}<ol className="exam-order">{block.fields.map((field, i) => <li key={field}>{slotFor(field, i + 1)}</li>)}</ol></>;
}

function Editor({ block }: { block: Of<"editor"> }) {
  const { value, disabled, review, onChange } = useAnswers();
  const text = value(block.field).answerText ?? "";
  if (review) {
    return text.trim() ? <CodeWindow title="Din besvarelse"><PythonCode code={text} /></CodeWindow> : <p className="attempt-muted">Ikke besvart</p>;
  }
  return <CodeEditor label="Skriv koden din her" value={text} disabled={disabled} onChange={next => onChange(block.field, { answerText: next }, SAVE_DELAY_MS)} />;
}

function Grid({ block }: { block: Of<"grid"> }) {
  const marked = new Set(block.marked?.map(([row, column]) => `${row},${column}`));
  const width = Math.max(...block.rows.map(row => row.length));
  const columns = Array.from({ length: width }, (_, i) => i);
  const twoRows = block.rows.length > 1;
  return (
    <figure className="exam-scroll exam-grid">
      <table>
        {block.index && <thead><tr>{twoRows && <td />}{columns.map(i => <th key={i} scope="col">{i}</th>)}</tr></thead>}
        <tbody>
          {block.rows.map((row, r) => (
            <tr key={r}>
              {block.index && twoRows && <th scope="row">{r}</th>}
              {row.map((cell, c) => <td key={c} className={marked.has(`${r},${c}`) ? "is-marked" : undefined}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
        {block.negative && <tfoot><tr>{columns.map(i => <th key={i} scope="col">{i - width}</th>)}</tr></tfoot>}
      </table>
      {block.caption && <figcaption><Text text={block.caption} /></figcaption>}
    </figure>
  );
}

function DataTable({ head, rows, caption, className = "" }: { head: string[]; rows: string[][]; caption?: string; className?: string }) {
  return (
    <figure className={`exam-scroll exam-table ${className}`}>
      <table>
        <thead><tr>{head.map((cell, i) => <th key={i} scope="col"><Text text={cell} /></th>)}</tr></thead>
        <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}><Text text={cell} /></td>)}</tr>)}</tbody>
      </table>
      {caption && <figcaption><Text text={caption} /></figcaption>}
    </figure>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "text": return <p><Text text={block.text} /></p>;
    case "list": {
      const items = block.items.map((item, i) => <li key={i}><Text text={item} /></li>);
      return block.ordered ? <ol className="exam-list">{items}</ol> : <ul className="exam-list">{items}</ul>;
    }
    case "code": return <CodeWindow title={block.title}><PythonCode code={block.code} /></CodeWindow>;
    case "output": return <CodeWindow title={block.title ?? "Utskrift"}><pre className="exam-output">{block.text}</pre></CodeWindow>;
    case "match": return <Match block={block} />;
    case "choice": return <SingleChoice block={block} />;
    case "gaps": return block.pool ? <GapLines block={block} pool={block.pool} /> : <GapFields block={block} />;
    case "order": return <Order block={block} />;
    case "editor": return <Editor block={block} />;
    case "grid": return <Grid block={block} />;
    case "table": return <DataTable head={block.head} rows={block.rows} caption={block.caption} />;
    case "trace": return (
      <>
        <CodeWindow><PythonCode code={block.code} /></CodeWindow>
        <DataTable className="exam-trace" head={["Linje", ...block.head]} rows={block.rows.map(row => [String(row.line), ...row.cells])} />
      </>
    );
    case "plot": return <LinePlot block={block} />;
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => <BlockView key={i} block={block} />);
}
