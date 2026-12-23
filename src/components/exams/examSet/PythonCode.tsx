import type { ReactNode } from "react";
import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/prism-light";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import { GAP_PATTERN, gapNumber } from "./examSetModel";

SyntaxHighlighter.registerLanguage("python", python);

type Node = { value?: string | number; properties?: { className?: unknown[] }; children?: Node[] };
type Gap = (number: number) => ReactNode;

function withGaps(text: string, gap: Gap | undefined): ReactNode {
  if (!gap || !GAP_PATTERN.test(text)) return text;
  return [...text].map((character, i) => GAP_PATTERN.test(character) ? <span key={i}>{gap(gapNumber(character))}</span> : character);
}

function render(node: Node, key: number, gap: Gap | undefined): ReactNode {
  if (node.value !== undefined) return <span key={key}>{withGaps(String(node.value), gap)}</span>;
  return (
    <span key={key} className={node.properties?.className?.join(" ") || undefined}>
      {node.children?.map((child, i) => render(child, i, gap))}
    </span>
  );
}

/** Python-kode med linjenummer og farger. Koden vises bare, den kan ikke kjøres. `gap` tegner feltene i en kodemal. */
export function PythonCode({ code, gap }: { code: string; gap?: Gap }) {
  const lines = code.split("\n");
  return (
    <SyntaxHighlighter language="python" useInlineStyles={false} wrapLines
      renderer={({ rows }) => lines.map((_, i) => (
        <span key={i} className="exam-code-line">
          <span className="exam-code-number" aria-hidden="true">{i + 1}</span>
          <span className="exam-code-text">{rows[i] ? render(rows[i] as Node, i, gap) : null}</span>
        </span>
      ))}>
      {code}
    </SyntaxHighlighter>
  );
}
