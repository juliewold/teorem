import DOMPurify from "dompurify";
import { NOTE_HTML_PURIFY_CONFIG } from "./noteHtmlPolicy";

export function sanitizeNoteHtml(html: string): string {
  return DOMPurify.sanitize(html, NOTE_HTML_PURIFY_CONFIG) as string;
}
