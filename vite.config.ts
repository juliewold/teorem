import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { createReadStream, existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { publishedSubjects, staticSeo } from "./scripts/seo/pagesPlugin";
import { protectedModules } from "./scripts/content-protection/vitePlugin";

// Lokal forhåndsvisning av referansekortet. Stien settes i .env.local (ignorert av git), og PDF-en serveres
// bare av utviklingsserveren. Den kopieres aldri til repoet eller til dist, så den publiseres ikke.
const LOKAL_REFERANSEKORT_URL = "/__referansekort-lokal.pdf";

function lokaltReferansekort(filsti: string | undefined): Plugin {
  return {
    name: "lokalt-referansekort",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use(LOKAL_REFERANSEKORT_URL, (_req, res, neste) => {
        if (!filsti || !existsSync(filsti)) return neste();
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Length", statSync(filsti).size);
        createReadStream(filsti).pipe(res);
      });
    },
  };
}

export default defineConfig(async ({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const filsti = env.REFERANSEKORT_PDF_LOKAL ? resolve(env.REFERANSEKORT_PDF_LOKAL) : undefined;
  const finnes = command === "serve" && Boolean(filsti && existsSync(filsti));

  const publishedIds = command === "build" ? await publishedSubjects(env) : [];

  return {
    base: "./",
    plugins: [react(), lokaltReferansekort(filsti), staticSeo(publishedIds), protectedModules()],
    define: {
      __SEO_PUBLISHED_IDS__: JSON.stringify(publishedIds),
      __REFERANSEKORT_LOKAL__: JSON.stringify(finnes),
    },
  };
});
