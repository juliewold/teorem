import { createPath, parsePath, type Path, type To } from "react-router-dom";
import { pageForPath, type PublicPage } from "./pages.ts";

export function appLocation<Location extends Path>(location: Location, pages: readonly PublicPage[]): Location {
  if (location.hash.startsWith("#/")) {
    const { pathname = "/", search = "", hash = "" } = parsePath(location.hash.slice(1));
    return { ...location, pathname, search, hash };
  }

  const pathname = location.pathname.replace(/\/index\.html$/, "/");
  const page = pageForPath(pages, pathname);
  // Keep the existing, slashless logical route for application state and relative links.
  return page ? { ...location, pathname: page.path.slice(0, -1) || "/" } : location;
}

export function appHref(to: To, pages: readonly PublicPage[]) {
  const path = typeof to === "string" ? parsePath(to) : to;
  const page = pageForPath(pages, path.pathname ?? "/");
  return page ? createPath({ ...path, pathname: page.path }) : `/#${createPath(path)}`;
}
