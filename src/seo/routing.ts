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

// Pages that only make sense for a signed-out visitor. A return to them would bounce the user again.
const AUTH_ROUTES = ["/logg-inn", "/registrer", "/glemt-passord"];
const MAX_RETURN_LENGTH = 500;

/**
 * Returns the address unchanged when it is an internal app address that is safe to navigate to after sign-in,
 * otherwise null. Accepts the current clean paths and the legacy «/#/…» form. Rejects external hosts, protocol-
 * relative addresses, backslashes, control characters and the sign-in pages themselves.
 */
export function internalReturnPath(value: unknown): string | null {
  if (typeof value !== "string" || value.length === 0 || value.length > MAX_RETURN_LENGTH) return null;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return null;
  if ([...value].some(char => char.charCodeAt(0) <= 0x20 || char.charCodeAt(0) === 0x7f || char === "\\")) return null;
  const base = "https://teorem.invalid";
  const url = new URL(value, base);
  if (url.origin !== base) return null;
  const route = url.hash.startsWith("#/") ? url.hash.slice(1) : url.pathname;
  if (AUTH_ROUTES.some(auth => route === auth || route.startsWith(`${auth}/`))) return null;
  return value;
}
