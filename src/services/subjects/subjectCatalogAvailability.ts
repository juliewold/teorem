import { getSubjectPublications } from "./subjectPublications";
import { getDatabaseSubjectAvailability, hasStaticSubjectContent } from "./subjectContent";

export type SubjectCatalogStatus = "available" | "under-development" | "unverified";

export async function getSubjectCatalogAvailability(ids: string[], signedIn: boolean, signal: AbortSignal) {
  const statuses = new Map<string, SubjectCatalogStatus>();
  let publications: Awaited<ReturnType<typeof getSubjectPublications>>;
  try {
    publications = await getSubjectPublications(ids, signal);
  } catch {
    return statuses;
  }
  for (const [id, published] of publications ?? []) {
    statuses.set(id, published ? "available" : "under-development");
  }
  ids = ids.filter(id => !statuses.has(id));
  if (signal.aborted || !ids.length) return statuses;
  for (const id of ids) if (hasStaticSubjectContent(id)) statuses.set(id, "available");

  const existing = await getDatabaseSubjectAvailability(ids);
  for (const id of ids) {
    if (existing.found.has(id)) statuses.set(id, "available");
    else if (signedIn && existing.complete && !statuses.has(id)) statuses.set(id, "under-development");
  }
  return statuses;
}
