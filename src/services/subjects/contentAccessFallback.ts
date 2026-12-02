import { withSubjectOrigin } from "./subjectOrigin";

export function contentAccessFallback(pathname: string, search: string) {
  const subject = pathname.match(/^\/fag\/[^/]+/)?.[0];
  return subject && subject !== pathname ? withSubjectOrigin(subject, search) : "/";
}
