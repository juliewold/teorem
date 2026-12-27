import { supabase } from "../../lib/supabase";

// Paid courses. The server decides every access question. The browser only asks and shows the answer.

export type Course = {
  id: string;
  title: string;
  description: string;
  price_ore: number;
  currency: string;
  sort_order: number;
};

export type CourseLesson = {
  course_id: string;
  id: string;
  title: string;
  sort_order: number;
};

export type LessonContent = { title: string; body: string };

export type Purchase = {
  id: string;
  course_id: string;
  status: "pending" | "paid" | "failed" | "expired" | "refunded" | "review";
  amount_ore: number;
  created_at: string;
  paid_at: string | null;
  refunded_at: string | null;
};

export type CourseGrant = {
  id: string;
  course_id: string;
  source_type: "purchase" | "manual" | "package";
  status: "active" | "revoked";
  granted_at: string;
};

export type AdminCourseGrant = {
  id: string;
  username: string | null;
  source_type: "purchase" | "manual" | "package";
  status: "active" | "revoked";
  note: string | null;
  granted_at: string;
};

/** A code from the server, such as COURSE_ACCESS_DENIED or NOT_ADMIN. The code is never shown to the reader. */
export class CourseError extends Error {
  readonly code: string;

  constructor(code: string) {
    super(code);
    this.code = code;
  }
}

function errorCode(error: { code?: string; message?: string }): string {
  const text = `${error.code ?? ""} ${error.message ?? ""}`;
  const known = ["COURSE_ACCESS_DENIED", "NOT_ADMIN", "USER_NOT_FOUND", "COURSE_NOT_FOUND", "GRANT_NOT_FOUND"]
    .find(code => text.includes(code));
  return known ?? "UNKNOWN";
}

export async function listCourses(): Promise<Course[]> {
  const { data, error } = await supabase.from("courses")
    .select("id,title,description,price_ore,currency,sort_order")
    .order("sort_order", { ascending: true });
  if (error) throw new CourseError(errorCode(error));
  return data ?? [];
}

export async function listCourseLessons(): Promise<CourseLesson[]> {
  const { data, error } = await supabase.from("course_lessons")
    .select("course_id,id,title,sort_order")
    .order("sort_order", { ascending: true });
  if (error) throw new CourseError(errorCode(error));
  return data ?? [];
}

export async function hasCourseAccess(courseId: string): Promise<boolean> {
  const { data, error } = await supabase.rpc("has_course_access", { p_course_id: courseId });
  if (error) throw new CourseError(errorCode(error));
  return data === true;
}

export async function readCourseLesson(courseId: string, lessonId: string): Promise<LessonContent | null> {
  const { data, error } = await supabase.rpc("get_course_lesson", { p_course_id: courseId, p_lesson_id: lessonId });
  if (error) throw new CourseError(errorCode(error));
  return data?.[0] ?? null;
}

/** Creates a Checkout session on the server and returns the Stripe page to send the buyer to. */
export async function startCourseCheckout(courseId: string): Promise<string> {
  const { data, error } = await supabase.functions.invoke("create-checkout-session", { body: { courseId } });
  if (error) {
    const body = await error.context?.json?.().catch(() => null);
    throw new CourseError(typeof body?.code === "string" ? body.code : "UNKNOWN");
  }
  if (typeof data?.url !== "string") throw new CourseError("UNKNOWN");
  return data.url;
}

export async function listMyPurchases(): Promise<Purchase[]> {
  const { data, error } = await supabase.from("purchases")
    .select("id,course_id,status,amount_ore,created_at,paid_at,refunded_at")
    .order("created_at", { ascending: false });
  if (error) throw new CourseError(errorCode(error));
  return data ?? [];
}

export async function listMyCourseGrants(): Promise<CourseGrant[]> {
  const { data, error } = await supabase.from("course_access_grants")
    .select("id,course_id,source_type,status,granted_at")
    .order("granted_at", { ascending: false });
  if (error) throw new CourseError(errorCode(error));
  return data ?? [];
}

export async function adminGrantCourseAccess(username: string, courseId: string, note: string): Promise<void> {
  const { error } = await supabase.rpc("admin_grant_course_access", {
    p_username: username, p_course_id: courseId, p_note: note,
  });
  if (error) throw new CourseError(errorCode(error));
}

export async function adminRevokeCourseAccess(grantId: string): Promise<void> {
  const { error } = await supabase.rpc("admin_revoke_course_access", { p_grant_id: grantId });
  if (error) throw new CourseError(errorCode(error));
}

export async function adminListCourseGrants(courseId: string): Promise<AdminCourseGrant[]> {
  const { data, error } = await supabase.rpc("admin_list_course_grants", { p_course_id: courseId });
  if (error) throw new CourseError(errorCode(error));
  return data ?? [];
}
