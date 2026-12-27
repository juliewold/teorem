// No imports: this file is also loaded by the node tests.
// Vite places shared code beside the entry, in the assets folder of the deployed site. A blob URL has no such folder,
// so relative imports are made absolute, and import.meta.url gets the same base.
export function rewriteModuleImports(source: string, documentBase: string): string {
  const assets = new URL("assets/", documentBase).href;
  return source
    .replaceAll("import.meta.url", JSON.stringify(`${assets}protected-module.js`))
    .replace(/(\bfrom\s*|\bimport\s*\(?\s*)(["'])(\.\.?\/[^"']+)\2/g,
      (_match, prefix: string, quote: string, specifier: string) => `${prefix}${quote}${new URL(specifier, assets).href}${quote}`);
}
