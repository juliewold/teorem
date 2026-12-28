// When the installed app may load a new version.
//
// An installed app can stay open for days, so it looks for a new deploy by itself. It reloads only when nothing can
// be lost: on a page that holds no work of the user's (an allow-list, so a new page is protected until it is added),
// with nothing unsaved, nothing on its way to the server, and no dialog or typed text on the screen.

const SAFE_PAGES = [
  /^\/$/,
  /^\/min-side$/,
  /^\/fag$/,
  /^\/fag\/[^/]+$/,
  /^\/fag\/[^/]+\/(fremdrift|pensum|ressurser|oving)$/,
  /^\/personvern$/,
  /^\/vilkar$/,
];

/** True for a page that only shows content. Takes the app's own path, without query or hash. */
export function isSafePage(pathname: string) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return SAFE_PAGES.some(page => page.test(path));
}

/** A sign-in answer in the address is read once. A reload in the middle of that would lose the sign-in. */
export const isSignInAddress = (href: string) => /[#?&](access_token|refresh_token|code|error|error_description)=/.test(href);

/** Asks the listeners that warn before the page is closed, so every existing guard for unsaved work also counts here. */
export function hasUnsavedWork(target: EventTarget) {
  const event = new Event("beforeunload", { cancelable: true });
  target.dispatchEvent(event);
  return event.defaultPrevented;
}

/** An open dialog, or a field the user is in or has written in. */
export function hasOpenInput(document: Document) {
  if (document.querySelector("dialog[open], [role='dialog'], [role='alertdialog']")) return true;
  const active = document.activeElement;
  if (active?.matches("input, textarea, select, [contenteditable='true']")) return true;
  const fields = document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    "textarea, input:not([type]), input[type='text'], input[type='search'], input[type='email'], input[type='password'], input[type='number']",
  );
  return [...fields].some(field => field.value !== "");
}

export async function fetchDeployedBuild(send: typeof fetch = fetch): Promise<string | null> {
  try {
    const response = await send("/version.json", { cache: "no-store" });
    if (!response.ok) return null;
    const body: unknown = await response.json();
    const build = (body as { build?: unknown } | null)?.build;
    return typeof build === "string" && build ? build : null;
  } catch {
    return null;
  }
}

const ATTEMPT_KEY = "teorem-update-attempt";
/** A host may still serve the old page for a while after a deploy. This stops a reload from repeating itself. */
export const RETRY_AFTER_MS = 60 * 60 * 1000;
/** How long the app must have been in the background before it may reload on return. */
export const RESUME_AFTER_MS = 5 * 60 * 1000;

type UpdaterOptions = {
  current: string;
  fetchBuild: () => Promise<string | null>;
  /** False while a reload could lose something, apart from the choice of page, which the updater checks itself. */
  isQuiet: () => boolean;
  reload: () => void;
  storage: Pick<Storage, "getItem" | "setItem">;
  now?: () => number;
};

export function createUpdater({ current, fetchBuild, isQuiet, reload, storage, now = Date.now }: UpdaterOptions) {
  let target: string | null = null;

  const tried = () => {
    try {
      const attempt = JSON.parse(storage.getItem(ATTEMPT_KEY) ?? "null") as { build: string; at: number } | null;
      return attempt?.build === target && now() - attempt.at < RETRY_AFTER_MS;
    } catch {
      // Without storage a repeated reload cannot be ruled out, so nothing is reloaded.
      return true;
    }
  };

  const apply = () => {
    if (!target || tried() || !isQuiet()) return false;
    try {
      storage.setItem(ATTEMPT_KEY, JSON.stringify({ build: target, at: now() }));
    } catch {
      return false;
    }
    reload();
    return true;
  };

  /** Notes whether another version is deployed. Never reloads. */
  async function check() {
    const deployed = await fetchBuild();
    if (deployed) target = deployed === current ? null : deployed;
  }

  return {
    check,
    /** The app is back after being in the background. */
    async resume(hiddenFor: number, pathname: () => string) {
      await check();
      // The page is read after the answer has arrived: the user may have opened another one meanwhile.
      return hiddenFor >= RESUME_AFTER_MS && isSafePage(pathname()) && apply();
    },
    /** The user went from one page to another. Leaving a page without any work on it is a good moment. */
    navigate(from: string, to: string) {
      return from !== to && isSafePage(from) && apply();
    },
  };
}
