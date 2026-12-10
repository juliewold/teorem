import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import type { Plugin } from "vite";
import { publicPages, siteName, siteUrl, type PublicPage } from "../../src/seo/pages.ts";
import { escapeHtml, headMarkup } from "../../src/seo/markup.ts";

export async function publishedSubjects(env: Record<string, string>): Promise<string[]> {
  if (env.SEO_FETCH_PUBLICATIONS !== "true") return [];

  const { VITE_SUPABASE_URL: url, VITE_SUPABASE_ANON_KEY: key } = env;
  if (!url || !key) throw new Error("SEO publication check requires the existing public Supabase configuration.");

  const endpoint = new URL("/rest/v1/subject_publications", url);
  endpoint.search = new URLSearchParams({ select: "subject_id,is_published", is_published: "eq.true" }).toString();
  const response = await fetch(endpoint, { headers: { apikey: key }, signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`SEO publication check failed (HTTP ${response.status}).`);
  const rows: unknown = await response.json();
  if (!Array.isArray(rows) || rows.some(row => typeof row?.subject_id !== "string" || row.is_published !== true)) {
    throw new Error("SEO publication check returned unexpected data.");
  }
  return rows.map(row => row.subject_id as string);
}

function publicContent(page: PublicPage, pages: PublicPage[]) {
  const links = page.path === "/fag/"
    ? `<ul>${pages.filter(item => item.subject).map(item => `<li><a href="${item.path}">${escapeHtml(item.heading)}</a></li>`).join("")}</ul>`
    : "";
  return `<main>
      <h1>${escapeHtml(page.heading)}</h1>
      <p>${escapeHtml(page.subject?.description ?? page.description)}</p>
      ${links}
      <nav aria-label="Teorem"><a href="/">Teorem</a> · <a href="/fag/">Utforsk fag</a></nav>
    </main>`;
}

export function staticSeo(publishedIds: string[]): Plugin {
  return {
    name: "teorem-static-seo",
    apply: "build",
    async writeBundle({ dir }) {
      if (!dir) throw new Error("Missing output directory for public SEO documents.");
      const template = await readFile(join(dir, "index.html"), "utf8");
      const headMarker = /<!-- seo:head -->[\s\S]*?<!-- \/seo:head -->/;
      const bodyMarker = "<!-- seo:body -->";
      if (!headMarker.test(template) || !template.includes(bodyMarker)) {
        throw new Error("Missing SEO markers in built index.html.");
      }

      const pages = publicPages(publishedIds);
      for (const page of pages) {
        const file = join(dir, page.path, "index.html");
        const html = template.replace(headMarker, () => headMarkup(page))
          .replace(bodyMarker, () => publicContent(page, pages))
          .replace(/(src|href)="\.\//g, '$1="/');
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, html);
      }
      const urls = pages.map(page => `  <url><loc>${escapeHtml(siteUrl + page.path)}</loc></url>`).join("\n");
      await Promise.all([
        writeFile(join(dir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`),
        writeFile(join(dir, "robots.txt"), `User-agent: *\nDisallow:\nSitemap: ${siteUrl}/sitemap.xml\n`),
        writeFile(join(dir, "404.html"), `<!doctype html>
<html lang="nb">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Siden finnes ikke | ${siteName}</title>
</head>
<body><main><h1>Siden finnes ikke</h1><p><a href="/">Til forsiden</a> · <a href="/fag/">Utforsk fag</a></p></main></body>
</html>
`),
      ]);
    },
  };
}
