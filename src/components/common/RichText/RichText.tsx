import "./RichText.css";

import { Fragment, type ReactNode } from "react";

import { MathText } from "../MathText/MathText";
import { parseBlocks, parseInline, protectMath, splitPlaceholders, type InlineNode } from "./richTextParser";

type Props = {
  children: string;
  /**
   * inline: one line of text, as in a heading or a choice. Line breaks follow the parent's styles.
   * block: paragraphs and lists, with line breaks kept.
   */
  mode?: "inline" | "block";
};

/** Renders text with Markdown emphasis, lists and LaTeX formulas. Formulas use the same MathText as elsewhere. */
export const RichText = ({ children, mode = "inline" }: Props) => {
  const { text, math } = protectMath(children);

  if (mode === "inline") {
    return <>{renderInline(parseInline(text), math, false, "i")}</>;
  }

  return (
    <>
      {parseBlocks(text).map((block, index) => {
        if (block.type === "list") {
          const ListTag = block.ordered ? "ol" : "ul";
          return (
            <ListTag
              key={`list-${index}`}
              className="rich-list"
              start={block.ordered && block.start !== 1 ? block.start : undefined}
            >
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{renderInline(parseInline(item), math, false, `li-${index}-${itemIndex}`)}</li>
              ))}
            </ListTag>
          );
        }

        return (
          <span key={`p-${index}`} className="rich-p">
            {renderInline(parseInline(block.text), math, true, `p-${index}`)}
          </span>
        );
      })}
    </>
  );
};

function renderInline(nodes: InlineNode[], math: string[], keepLineBreaks: boolean, keyPrefix: string): ReactNode[] {
  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${index}`;

    if (node.type === "text") {
      return <Fragment key={key}>{renderText(node.value, math, keepLineBreaks, key)}</Fragment>;
    }

    const children = renderInline(node.children, math, keepLineBreaks, key);
    return node.type === "strong" ? <strong key={key}>{children}</strong> : <em key={key}>{children}</em>;
  });
}

function renderText(value: string, math: string[], keepLineBreaks: boolean, keyPrefix: string): ReactNode[] {
  return splitPlaceholders(value).flatMap((part, index) => {
    const key = `${keyPrefix}-t${index}`;

    if (part.kind === "math") {
      return [<MathText key={key}>{math[part.index]}</MathText>];
    }

    if (!keepLineBreaks) return [part.value];

    return part.value.split("\n").flatMap((line, lineIndex) =>
      lineIndex === 0 ? [line] : [<br key={`${key}-br${lineIndex}`} />, line],
    );
  });
}
