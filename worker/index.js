// Entry point for the Teorem Worker. It runs for every request, so the www redirect is applied before any
// static asset is served. Everything else is passed on to the static build, unchanged.
//
// GitHub Pages answered www.teorem.no with a 301 to teorem.no. This keeps that behaviour: one origin for
// users, one cookie and storage scope, one installed app. The redirect only ever goes from www to the apex,
// so it cannot loop.

const CANONICAL_HOST = "teorem.no";
const REDIRECT_FROM_HOST = "www.teorem.no";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === REDIRECT_FROM_HOST) {
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
