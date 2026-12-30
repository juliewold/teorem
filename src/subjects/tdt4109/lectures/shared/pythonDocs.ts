// Den offisielle Python-dokumentasjonen for versjonen i faget. Lenkene går til docs.python.org og lastes ikke inn med
// forelesningen. Hver sti er kontrollert mot 3.10.7: funksjonene og metodene står der de er lenket til.
export const PYTHON_DOK_BASE = "https://docs.python.org/release/3.10.7/";

/** Full adresse til en side i dokumentasjonen, for eksempel `library/functions.html#open`. */
export function pythonDokUrl(sti: string): string {
  return PYTHON_DOK_BASE + sti;
}

/** De fire delene av dokumentasjonen studenten lærer å bruke. */
export const PYTHON_DOK = {
  generalIndex: pythonDokUrl("genindex.html"),
  search: pythonDokUrl("search.html"),
  libraryReference: pythonDokUrl("library/index.html"),
  tutorial: pythonDokUrl("tutorial/index.html"),
} as const;
