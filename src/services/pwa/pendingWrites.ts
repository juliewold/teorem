// Follows the requests that change data, so that the app is never reloaded while one is on its way.
//
// supabase-js reads the access token before it calls fetch, so a write that has just been started is not seen here yet,
// and neither is the next one in a queue. The updater therefore waits a moment before it reloads, and a write that was
// answered very recently still counts.
export const QUIET_MS = 500;
let pending = 0;
let answeredAt = -Infinity;

export const isWriting = (now = Date.now()) => pending > 0 || now - answeredAt < QUIET_MS;

/** The given fetch, counting every request that is not a read. The request and the response are passed on unchanged. */
export function trackWrites(send: typeof fetch): typeof fetch {
  return (input, init) => {
    const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
    if (method === "GET" || method === "HEAD" || method === "OPTIONS") return send(input, init);
    pending += 1;
    return send(input, init).finally(() => {
      pending -= 1;
      answeredAt = Date.now();
    });
  };
}
