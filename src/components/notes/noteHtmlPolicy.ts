import type { Config } from "dompurify";

// Policy for stored note HTML that is rendered with dangerouslySetInnerHTML.
// The DOMPurify html, svg and MathML profiles cover everything the note editor
// writes (Tiptap nodes, callouts, concept links, KaTeX output and exam marks,
// which use data-* and class attributes). Scripts, event handlers and
// javascript: URLs are removed.
export const NOTE_HTML_PURIFY_CONFIG: Config = {
  USE_PROFILES: { html: true, svg: true, svgFilters: true, mathMl: true },
  // KaTeX writes <semantics> and <annotation> (the TeX source) inside its MathML output.
  ADD_TAGS: ["semantics", "annotation"],
  ADD_ATTR: ["encoding"],
  FORBID_TAGS: ["script", "iframe", "object", "embed", "form", "base", "meta", "link"],
  FORBID_ATTR: ["srcdoc"],
};
