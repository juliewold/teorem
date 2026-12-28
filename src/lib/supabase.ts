import { createClient } from "@supabase/supabase-js";
import { trackWrites } from "../services/pwa/pendingWrites.ts";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Requests are passed on unchanged. Writes are counted, so the installed app never reloads in the middle of a save.
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  global: { fetch: trackWrites((input, init) => fetch(input, init)) },
});