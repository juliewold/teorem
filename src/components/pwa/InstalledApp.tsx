import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  createUpdater,
  fetchDeployedBuild,
  hasOpenInput,
  hasUnsavedWork,
  isSignInAddress,
} from "../../services/pwa/appUpdate";
import { isInstalledApp, matchWindowColour } from "../../services/pwa/installedApp";
import { isWriting } from "../../services/pwa/pendingWrites";

declare const __APP_BUILD__: string;

const CHECK_EVERY_MS = 15 * 60 * 1000;

/**
 * Keeps an installed Teorem up to date. It shows nothing, and does nothing in a normal browser tab, where the site
 * behaves as before. Must be inside the router and outside the pages, so that it runs before a new page does.
 */
export function InstalledApp() {
  const { pathname } = useLocation();
  const path = useRef(pathname);
  const previousPath = useRef(pathname);
  const [updater] = useState(() => !import.meta.env.PROD || !isInstalledApp() ? null : createUpdater({
    current: __APP_BUILD__,
    fetchBuild: () => fetchDeployedBuild(),
    isQuiet: () => navigator.onLine && !isWriting() && !hasUnsavedWork(window)
      && !hasOpenInput(document) && !isSignInAddress(window.location.href),
    reload: () => window.location.reload(),
    storage: window.sessionStorage,
  }));

  useLayoutEffect(() => {
    const from = previousPath.current;
    previousPath.current = pathname;
    path.current = pathname;
    // The same path again (React runs effects twice in development) is not a navigation.
    if (from !== pathname) updater?.navigate(from, () => path.current);
  }, [pathname, updater]);

  useEffect(() => (isInstalledApp() ? matchWindowColour() : undefined), []);

  useEffect(() => {
    if (!updater) return;
    let hiddenAt: number | null = null;
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        hiddenAt = Date.now();
        return;
      }
      const hiddenFor = hiddenAt === null ? 0 : Date.now() - hiddenAt;
      hiddenAt = null;
      void updater.resume(hiddenFor, () => path.current);
      // Also asks for a new service worker. The worker takes over by itself and never reloads a page.
      void navigator.serviceWorker?.getRegistration().then(registration => registration?.update()).catch(() => undefined);
    };
    const check = () => { if (document.visibilityState === "visible") void updater.check(); };
    void updater.check();
    const timer = window.setInterval(check, CHECK_EVERY_MS);
    window.addEventListener("online", check);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      updater.cancel();
      window.clearInterval(timer);
      window.removeEventListener("online", check);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [updater]);

  return null;
}
