// Teorem's service worker. It does one thing: it shows a short message when a page is opened without a network.
//
// It never stores anything it fetches. The only cached files are the public ones listed in SHELL, fetched once when
// the worker is installed. Course content, application code, sign-in data and API responses are never cached here:
// every other request is left to the browser, as if there were no service worker.
//
// The build writes its own number into BUILD (scripts/pwa/appBuildPlugin.ts), so each deploy installs a new worker.

const BUILD = "__APP_BUILD__";
const PREFIX = "teorem-shell-";
const CACHE = PREFIX + BUILD;
const OFFLINE = "/offline.html";
const SHELL = [OFFLINE, "/icons/icon-192.png"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(SHELL.map(async path => {
      const response = await fetch(path, { cache: "reload", credentials: "same-origin" });
      if (!response.ok) throw new Error(`Could not fetch ${path}`);
      // A copy without the redirect mark: a host that redirects /offline.html would otherwise break navigation.
      await cache.put(path, new Response(await response.blob(), { headers: response.headers }));
    }));
    // The worker holds no application code, so a new one can take over at once without disturbing open pages.
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(PREFIX) && name !== CACHE).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    // Always the network, and the server is asked whether the page has changed: a page from before a deploy would point
    // to files that are gone. The stored page is used only when the network cannot be reached.
    // The second, plain request is for a browser that does not accept the option: it must not look like a lost network.
    event.respondWith(fetch(request, { cache: "no-cache" }).catch(() => fetch(request))
      .catch(async () => (await caches.match(OFFLINE, { cacheName: CACHE })) ?? Response.error()));
  } else if (SHELL.includes(url.pathname)) {
    event.respondWith(fetch(request).catch(async () => (await caches.match(url.pathname, { cacheName: CACHE })) ?? Response.error()));
  }
});
