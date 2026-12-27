import { supabase } from "../../lib/supabase";
import type { LectureContent } from "../../components/lecture/LectureDefinition/defineLecture.ts";
import type { ProtectedModule } from "./protectedManifest.ts";
import { ContentLockedError } from "./contentAccess.ts";
import { relativeImportNames, rewriteModuleImports } from "./rewriteModuleImports.ts";

// Loads a protected lecture. The database answers whether this user may read it; only then are the module and its
// shared parts returned. Each part is imported from a blob URL, so its imports are first pointed at the other parts
// and at the public asset URLs. Parts are made before the module that uses them.
export async function loadProtectedLecture(module: ProtectedModule): Promise<LectureContent> {
  const key = { p_subject_id: module.subjectId, p_feature_id: module.featureId, p_item_id: module.itemId };
  const { data, error } = await supabase.rpc("get_protected_module", key);
  if (error) {
    if (error.code === "42501") throw new ContentLockedError();
    throw new Error("Forelesningen kunne ikke hentes.");
  }
  if (typeof data !== "string") throw new Error("Forelesningen kunne ikke hentes.");

  const { data: parts, error: partsError } = await supabase.rpc("get_protected_parts", key);
  if (partsError || !parts || typeof parts !== "object" || Array.isArray(parts)) {
    throw new Error("Forelesningen kunne ikke hentes.");
  }
  const sources = parts as Record<string, string>;

  const urls: Record<string, string> = {};
  const visiting = new Set<string>();
  const urlFor = (name: string): string => {
    if (urls[name]) return urls[name];
    if (visiting.has(name)) throw new Error("Forelesningen har en sirkulær import.");
    visiting.add(name);
    for (const dependency of relativeImportNames(sources[name])) if (dependency in sources) urlFor(dependency);
    urls[name] = URL.createObjectURL(new Blob([rewriteModuleImports(sources[name], document.baseURI, urls)], { type: "text/javascript" }));
    visiting.delete(name);
    return urls[name];
  };

  for (const name of relativeImportNames(data)) if (name in sources) urlFor(name);
  const moduleUrl = URL.createObjectURL(new Blob([rewriteModuleImports(data, document.baseURI, urls)], { type: "text/javascript" }));
  try {
    const loaded: { content?: LectureContent } = await import(/* @vite-ignore */ moduleUrl);
    if (!loaded.content) throw new Error("Forelesningen mangler innhold.");
    return loaded.content;
  } finally {
    URL.revokeObjectURL(moduleUrl);
    for (const url of Object.values(urls)) URL.revokeObjectURL(url);
  }
}
