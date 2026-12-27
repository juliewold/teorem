// No imports: this file is also loaded by the node tests.
// Vite places shared code beside the entry, in the assets folder of the deployed site. A blob URL has no such folder,
// so relative imports are made absolute, and import.meta.url gets the same base. Shared parts that only protected
// modules use are not public files; they are passed in as blob URLs by name and used instead.
const RELATIVE_IMPORT = /(\bfrom\s*|\bimport\s*\(?\s*)(["'])(\.\.?\/[^"']+)\2/g;

// The names of the relative imports in a module, without folders (for example "figurer-abc.js").
export function relativeImportNames(source: string): string[] {
  return [...source.matchAll(RELATIVE_IMPORT)].map(match => match[3].split("/").pop() as string);
}

export function rewriteModuleImports(source: string, documentBase: string, partUrls: Record<string, string> = {}): string {
  const assets = new URL("assets/", documentBase).href;
  return source
    .replaceAll("import.meta.url", JSON.stringify(`${assets}protected-module.js`))
    .replace(RELATIVE_IMPORT, (_match, prefix: string, quote: string, specifier: string) => {
      const name = specifier.split("/").pop() as string;
      return `${prefix}${quote}${partUrls[name] ?? new URL(specifier, assets).href}${quote}`;
    });
}
