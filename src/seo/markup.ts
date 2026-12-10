import { siteName, siteUrl, type PublicPage } from "./pages.ts";

const entities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => entities[character]);
}

function structuredData(page: PublicPage) {
  const url = siteUrl + page.path;
  const websiteId = `${siteUrl}/#website`;
  if (page.path === "/") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "WebSite", "@id": websiteId, name: siteName, alternateName: "Teorem.no", url, inLanguage: "nb", publisher: { "@id": `${siteUrl}/#organization` } },
        { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: siteName, url, logo: `${siteUrl}/favicon.svg` },
      ],
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": page.subject ? "WebPage" : "CollectionPage",
    url,
    name: page.heading,
    description: page.description,
    inLanguage: "nb",
    isPartOf: { "@id": websiteId },
    ...(page.subject && { about: { "@type": "Thing", name: page.subject.name, identifier: page.subject.code } }),
  };
}

export function headMarkup(page?: PublicPage) {
  const title = `<title data-seo>${escapeHtml(page?.title ?? siteName)}</title>`;
  if (!page) return `${title}\n    <meta data-seo name="robots" content="noindex">`;
  const url = siteUrl + page.path;
  const description = escapeHtml(page.description);
  const jsonLd = JSON.stringify(structuredData(page)).replaceAll("<", "\\u003c");
  return [
    title,
    `<meta data-seo name="description" content="${description}">`,
    `<link data-seo rel="canonical" href="${url}">`,
    '<meta data-seo property="og:type" content="website">',
    `<meta data-seo property="og:site_name" content="${siteName}">`,
    '<meta data-seo property="og:locale" content="nb_NO">',
    `<meta data-seo property="og:title" content="${escapeHtml(page.title)}">`,
    `<meta data-seo property="og:description" content="${description}">`,
    `<meta data-seo property="og:url" content="${url}">`,
    `<meta data-seo property="og:image" content="${siteUrl}/og-teorem.png">`,
    '<meta data-seo property="og:image:width" content="1200">',
    '<meta data-seo property="og:image:height" content="630">',
    '<meta data-seo property="og:image:alt" content="Teorem – læringsplattform for NTNU-studenter">',
    '<meta data-seo name="twitter:card" content="summary_large_image">',
    `<script data-seo type="application/ld+json">${jsonLd}</script>`,
  ].join("\n    ");
}
