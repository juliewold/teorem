import { supabase } from "../../lib/supabase";
import type { LectureContent } from "../../components/lecture/LectureDefinition/defineLecture.ts";
import type { ProtectedModule } from "./protectedManifest.ts";
import { ContentLockedError } from "./contentAccess.ts";
import { rewriteModuleImports } from "./rewriteModuleImports.ts";

// Loads a protected lecture. The database answers whether this user may read it; only then is the module returned.
// It is imported from a blob URL, so its imports of shared app code are first changed to the public asset URLs.
export async function loadProtectedLecture(module: ProtectedModule): Promise<LectureContent> {
  const { data, error } = await supabase.rpc("get_protected_module", {
    p_subject_id: module.subjectId,
    p_feature_id: module.featureId,
    p_item_id: module.itemId,
  });
  if (error) {
    if (error.code === "42501") throw new ContentLockedError();
    throw new Error("Forelesningen kunne ikke hentes.");
  }
  if (typeof data !== "string") throw new Error("Forelesningen kunne ikke hentes.");

  const url = URL.createObjectURL(new Blob([rewriteModuleImports(data, document.baseURI)], { type: "text/javascript" }));
  try {
    const loaded: { content?: LectureContent } = await import(/* @vite-ignore */ url);
    if (!loaded.content) throw new Error("Forelesningen mangler innhold.");
    return loaded.content;
  } finally {
    URL.revokeObjectURL(url);
  }
}
