import { useLayoutEffect, type ReactNode } from "react";
import {
  UNSAFE_createBrowserHistory,
  unstable_HistoryRouter as HistoryRouter,
  useLocation,
} from "react-router-dom";
import { pageForPath, publicPages, siteUrl } from "./pages";
import { headMarkup } from "./markup";
import { appHref, appLocation } from "./routing";

declare const __SEO_PUBLISHED_IDS__: readonly string[];

const pages = publicPages(__SEO_PUBLISHED_IDS__);
const browserHistory = UNSAFE_createBrowserHistory({ v5Compat: true });

// Public routes have real Pages documents. All other routes retain their root hash URLs.
const history: typeof browserHistory = {
  ...browserHistory,
  get action() { return browserHistory.action; },
  get location() { return appLocation(browserHistory.location, pages); },
  createHref: to => appHref(to, pages),
  push: (to, state) => browserHistory.push(appHref(to, pages), state),
  replace: (to, state) => browserHistory.replace(appHref(to, pages), state),
  listen: listener => browserHistory.listen(update => listener({ ...update, location: appLocation(update.location, pages) })),
};

function PageMetadata() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const page = pageForPath(pages, pathname);
    const canonical = document.head.querySelector<HTMLLinkElement>("link[data-seo][rel=canonical]");
    if (page && canonical?.href === siteUrl + page.path) return;
    const template = document.createElement("template");
    template.innerHTML = headMarkup(page);
    document.head.querySelectorAll("[data-seo]").forEach(element => element.remove());
    document.head.append(template.content);
  }, [pathname]);
  return null;
}

export function AppRouter({ children }: { children: ReactNode }) {
  return <HistoryRouter history={history}>
    <PageMetadata />
    {children}
  </HistoryRouter>;
}
