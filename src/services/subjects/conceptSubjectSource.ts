export function conceptSubjectSource(search: string) {
  const source = new URLSearchParams(search).get("fraSide");
  if (!source?.startsWith("/fag/")) return;
  const url = new URL(source, "https://teorem.invalid");
  if (url.origin !== "https://teorem.invalid" || !/^\/fag\/[a-z0-9-]+\/(?:tema|notater|forelesninger)(?:\/|$)/.test(url.pathname)) return;
  const [, , subjectId] = url.pathname.split("/");
  return { to: url.pathname + url.search + url.hash, subjectId, search: url.search };
}

export function conceptFromSubject(slug: string, pathname: string, search: string) {
  const to = `/concepts/${encodeURIComponent(slug)}`;
  const parent = conceptSubjectSource(search)?.to ?? pathname + search;
  const params = new URLSearchParams({ fraSide: parent });
  return conceptSubjectSource(params.toString()) ? `${to}?${params}` : to;
}
