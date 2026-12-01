export function subjectOrigin(search: string) {
  const params = new URLSearchParams(search);
  if (params.get("fra") === "din-side") {
    return { to: "/din-side", label: "Tilbake til Din side", params: { fra: "din-side" } };
  }

  const query = params.get("fagsok");
  const catalogSearch = query ? `?${new URLSearchParams({ sok: query })}` : "";
  return {
    to: `/fag${catalogSearch}`,
    label: "Tilbake til fagkatalogen",
    params: query ? { fra: "fag", fagsok: query } : { fra: "fag" },
  };
}

export function withSubjectOrigin(to: string, search: string) {
  const url = new URL(to, "https://teorem.invalid");
  for (const [key, value] of Object.entries(subjectOrigin(search).params)) {
    if (value) url.searchParams.set(key, value);
  }
  return url.pathname + url.search + url.hash;
}
