import { Extension, Mark, Node } from "@tiptap/core";
import Bold from "@tiptap/extension-bold";
import ListItem from "@tiptap/extension-list-item";
import { TableCell, TableHeader } from "@tiptap/extension-table";

// Lecture notes can contain HTML that the editor has no node for, such as <div class="rule"> or <span style="...">.
// Without these extensions the editor drops the classes and styles when it saves the note.
// The extensions keep the tag (for blocks), class, inline style and data-* attributes, and nothing else:
// event handlers, links and other attributes are dropped on purpose.

type KeptAttributes = Record<string, string>;

export function keptAttributes(element: Element): KeptAttributes {
  const kept: KeptAttributes = {};
  for (const { name, value } of Array.from(element.attributes)) {
    if (name === "class" || name === "style" || name.startsWith("data-")) kept[name] = value;
  }
  return kept;
}

const BLOCK_TAGS = new Set([
  "DIV", "P", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "TABLE", "DETAILS", "SUMMARY",
  "PRE", "BLOCKQUOTE", "SECTION", "ARTICLE", "HEADER", "FOOTER", "ASIDE", "FIGURE", "HR",
]);

function hasBlockChild(element: Element): boolean {
  return Array.from(element.children).some(child => BLOCK_TAGS.has(child.tagName));
}

// A block whose content is only text and inline nodes. Its tag, class and style are kept as they were.
export const GenericTextBlock = Node.create({
  name: "genericTextBlock",

  group: "block",

  content: "inline*",

  defining: true,

  addAttributes() {
    return {
      tag: { default: "div" },
      htmlAttrs: { default: {} },
    };
  },

  parseHTML() {
    return [
      {
        tag: "div",
        priority: 1,
        getAttrs: element => (hasBlockChild(element as Element) ? false : { tag: "div", htmlAttrs: keptAttributes(element as Element) }),
      },
      {
        tag: "summary",
        priority: 1,
        getAttrs: element => ({ tag: "summary", htmlAttrs: keptAttributes(element as Element) }),
      },
    ];
  },

  renderHTML({ node }) {
    return [node.attrs.tag, { ...node.attrs.htmlAttrs }, 0];
  },
});

// A block that contains other blocks, such as a theme section, a details box or a div with nested boxes.
export const GenericBlockContainer = Node.create({
  name: "genericBlockContainer",

  group: "block",

  // Loose text next to nested blocks is kept in a generic block, not wrapped in <p>, so it keeps the lecture layout.
  content: "(genericTextBlock|block)+",

  defining: true,

  addAttributes() {
    return {
      tag: { default: "div" },
      htmlAttrs: { default: {} },
    };
  },

  parseHTML() {
    const containerTags = ["section", "article", "header", "footer", "aside", "figure", "details"];
    return [
      {
        tag: "div",
        priority: 1,
        getAttrs: element => (hasBlockChild(element as Element) ? { tag: "div", htmlAttrs: keptAttributes(element as Element) } : false),
      },
      ...containerTags.map(tag => ({
        tag,
        priority: 1,
        getAttrs: (element: unknown) => ({ tag, htmlAttrs: keptAttributes(element as Element) }),
      })),
    ];
  },

  renderHTML({ node }) {
    return [node.attrs.tag, { ...node.attrs.htmlAttrs }, 0];
  },
});

// The lecture CSS styles <b> (for example the first line of a .rule box), but not <strong>. Bold text is saved as <b>.
export const BoldAsB = Bold.extend({
  renderHTML({ HTMLAttributes }) {
    return ["b", HTMLAttributes, 0];
  },
});

// Text directly inside a list item is saved as plain text in a generic block, not wrapped in <p>.
// A <p> inside <li> adds paragraph spacing, which changes the layout of migrated lists.
export const KeepListItemText = ListItem.extend({
  content: "(genericTextBlock|paragraph) block*",
});

// The same for table cells: text in a migrated cell stays unwrapped, so the table keeps its height.
export const KeepTableCellText = TableCell.extend({
  content: "(genericTextBlock|paragraph) block*",
});

export const KeepTableHeaderText = TableHeader.extend({
  content: "(genericTextBlock|paragraph) block*",
});

// A run of text inside a <span> that the editor has no node for. The span is kept with its class, style and data-* attributes.
export const GenericSpan = Mark.create({
  name: "genericSpan",

  addAttributes() {
    return {
      htmlAttrs: { default: {} },
    };
  },

  parseHTML() {
    return [
      {
        tag: "span",
        priority: 1,
        // Also plain <span> elements: the lecture CSS styles some of them (for example summary > span).
        getAttrs: element => ({ htmlAttrs: keptAttributes(element as Element) }),
      },
    ];
  },

  renderHTML({ mark }) {
    return ["span", { ...mark.attrs.htmlAttrs }, 0];
  },
});

// Known blocks keep the class and inline style from the lecture HTML, such as <ol class="plain"> or <p style="...">.
export const KeepClassAndStyle = Extension.create({
  name: "keepClassAndStyle",

  addGlobalAttributes() {
    const attribute = (name: "class" | "style") => ({
      default: null,
      parseHTML: (element: HTMLElement) => element.getAttribute(name),
      renderHTML: (attributes: Record<string, string | null>) => (attributes[name] ? { [name]: attributes[name] } : {}),
    });
    return [
      {
        types: ["paragraph", "heading", "bulletList", "orderedList", "listItem", "blockquote", "table", "tableRow", "tableCell", "tableHeader"],
        attributes: {
          class: attribute("class"),
          style: attribute("style"),
        },
      },
    ];
  },
});
