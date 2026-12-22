import { supabase } from "../../lib/supabase";

export type Profile = { username: string; fullName: string };

/** The role decides what the app shows. What a user may do is decided by the database rules. */
export async function getUserRole(userId: string): Promise<"admin" | "user"> {
  const { data, error } = await supabase.from("profiles").select("role").eq("id", userId).single();
  if (error) throw error;
  return data.role === "admin" ? "admin" : "user";
}

export async function getUsername(userId: string): Promise<string> {
  const { data, error } = await supabase.from("profiles").select("username").eq("id", userId).single();
  if (error) throw error;
  return data.username ?? "";
}

export async function getProfile(userId: string): Promise<Profile> {
  const { data, error } = await supabase.from("profiles").select("username, full_name").eq("id", userId).single();
  if (error) throw error;
  return { username: data.username ?? "", fullName: data.full_name ?? "" };
}

export async function updateProfile(userId: string, { username, fullName }: Profile) {
  const { error } = await supabase.from("profiles").update({ username, full_name: fullName }).eq("id", userId);
  if (error) throw error;
}
