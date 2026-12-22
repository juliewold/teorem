/**
 * Small Markdown subset for flashcards and lessons: **bold**, *italic* (and __ / _), and "-", "*", "+" or
 * "1." lists. Formulas and their delimiters are protected first, so LaTeX such as $a*b*c$ is
 * never read as emphasis. Code fences are handled before this parser runs.
 *
 * Emphasis must start and end at a word boundary. "n*log n" and "snake_case" stay as written.
 */

export type InlineNode =
  | { type: "text"; value: string }
  | { type: "strong" | "em"; children: InlineNode[] };

export type Block =
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; start: number; items: string[] };

const MATH_PATTERN = /(\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/g;
const CODE_OR_MATH_PATTERN = new RegExp(`${MATH_PATTERN.source}|(?:\`[^\`]+\`)`, "g");
const PLACEHOLDER_OPEN = "";
const PLACEHOLDER_CLOSE = "";
const PLACEHOLDER_PATTERN = /(\d+)/g;

const LIST_ITEM = /^\s{0,3}(?:([-*+])|(\d{1,9})[.)])\s+(\S.*)$/;
const WORD_CHARACTER = /[\p{L}\p{N}]/u;

export type ProtectedText = { text: string; math: string[] };

/** Replaces every formula with a placeholder, so Markdown cannot change it. With `code`, `text` is protected too. */
export function protectMath(source: string, code = false): ProtectedText {
  const math: string[] = [];
  const text = source.replace(code ? CODE_OR_MATH_PATTERN : MATH_PATTERN, (match) => {
    math.push(match);
    return `${PLACEHOLDER_OPEN}${math.length - 1}${PLACEHOLDER_CLOSE}`;
  });
  return { text, math };
}

/** Splits text that contains placeholders into plain text and formula indices. */
export function splitPlaceholders(text: string): Array<{ kind: "text"; value: string } | { kind: "math"; index: number }> {
  const parts: Array<{ kind: "text"; value: string } | { kind: "math"; index: number }> = [];
  let last = 0;
  for (const match of text.matchAll(PLACEHOLDER_PATTERN)) {
    const at = match.index ?? 0;
    if (at > last) parts.push({ kind: "text", value: text.slice(last, at) });
    parts.push({ kind: "math", index: Number(match[1]) });
    last = at + match[0].length;
  }
  if (last < text.length) parts.push({ kind: "text", value: text.slice(last) });
  return parts;
}

/** Block structure of text whose formulas are already protected. */
export function parseBlocks(protectedText: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] | null = null;
  let list: { ordered: boolean; start: number; items: string[] } | null = null;

  const flushParagraph = () => {
    if (paragraph) {
      blocks.push({ type: "paragraph", text: paragraph.join("\n") });
      paragraph = null;
    }
  };
  const flushList = () => {
    if (list) {
      blocks.push({ type: "list", ...list });
      list = null;
    }
  };

  for (const line of protectedText.split("\n")) {
    if (line.trim() === "") {
      flushParagraph();
      flushList();
      continue;
    }

    const match = LIST_ITEM.exec(line);
    if (match) {
      flushParagraph();
      const ordered = match[2] !== undefined;
      if (list && list.ordered !== ordered) flushList();
      if (!list) list = { ordered, start: ordered ? Number(match[2]) : 1, items: [] };
      list.items.push(match[3]);
      continue;
    }

    flushList();
    if (!paragraph) paragraph = [];
    paragraph.push(line.trim());
  }

  flushParagraph();
  flushList();
  return blocks;
}

/** True when the text contains at least one list item. Only then does a card need block layout. */
export function hasListSyntax(source: string): boolean {
  return parseBlocks(protectMath(source).text).some((block) => block.type === "list");
}

function runLength(text: string, index: number, char: string): number {
  let end = index;
  while (text[end] === char) end += 1;
  return end - index;
}

function canOpen(text: string, index: number, length: number): boolean {
  const next = text[index + length];
  if (next === undefined || /\s/.test(next)) return false;
  const previous = text[index - 1];
  return previous === undefined || !WORD_CHARACTER.test(previous);
}

function findCloser(text: string, from: number, char: string, length: number): number {
  let index = from;
  while (index < text.length) {
    if (text[index] !== char) {
      index += 1;
      continue;
    }

    const run = runLength(text, index, char);
    const previous = text[index - 1];
    const next = text[index + run];
    const closes =
      run === length &&
      previous !== undefined &&
      !/\s/.test(previous) &&
      (next === undefined || !WORD_CHARACTER.test(next));

    if (closes) return index;
    index += run;
  }
  return -1;
}

/** Inline emphasis in text whose formulas are already protected. */
export function parseInline(text: string): InlineNode[] {
  const nodes: InlineNode[] = [];
  let buffer = "";
  let index = 0;

  const flush = () => {
    if (buffer) {
      nodes.push({ type: "text", value: buffer });
      buffer = "";
    }
  };

  while (index < text.length) {
    const char = text[index];

    if (char === "*" || char === "_") {
      const length = runLength(text, index, char);
      if ((length === 1 || length === 2) && canOpen(text, index, length)) {
        const close = findCloser(text, index + length, char, length);
        if (close !== -1) {
          flush();
          nodes.push({
            type: length === 2 ? "strong" : "em",
            children: parseInline(text.slice(index + length, close)),
          });
          index = close + length;
          continue;
        }
      }
      buffer += text.slice(index, index + length);
      index += length;
      continue;
    }

    buffer += char;
    index += 1;
  }

  flush();
  return nodes;
}
