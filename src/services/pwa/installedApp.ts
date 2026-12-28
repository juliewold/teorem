/** True when Teorem runs in its own window, installed from the browser. */
export function isInstalledApp(win: Window = window) {
  return win.matchMedia?.("(display-mode: standalone)").matches === true
    || (win.navigator as Navigator & { standalone?: boolean }).standalone === true;
}

/** Registers the service worker, in the built site only. The site works the same when this fails. */
export function registerServiceWorker() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(error => console.warn("Kunne ikke registrere service worker:", error));
  });
}

/** Gives the app window's title bar the colour of the page, in light and dark mode. */
export function matchWindowColour(document: Document = window.document) {
  const meta = document.createElement("meta");
  meta.name = "theme-color";
  document.head.append(meta);
  const root = document.documentElement;
  const update = () => { meta.content = getComputedStyle(root).getPropertyValue("--app-surface").trim(); };
  update();
  const observer = new MutationObserver(update);
  observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  return () => {
    observer.disconnect();
    meta.remove();
  };
}
