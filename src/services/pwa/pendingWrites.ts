// Counts requests that change data and have not been answered yet. The app is never reloaded while one is on its way.
let pending = 0;

export const hasPendingWrites = () => pending > 0;

/** The given fetch, counting every request that is not a read. The request and the response are passed on unchanged. */
export function trackWrites(send: typeof fetch): typeof fetch {
  return (input, init) => {
    const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
    if (method === "GET" || method === "HEAD" || method === "OPTIONS") return send(input, init);
    pending += 1;
    return send(input, init).finally(() => { pending -= 1; });
  };
}
