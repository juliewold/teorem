import { supabase } from "../../lib/supabase";
import { DEFAULT_LECTURE_SUBJECT_ID } from "../subjects/subjectConfig";

export type Progress = {
  completed: boolean;
  rating: number;
};

export type ProgressItem = Progress & {
  itemId: string;
  itemType: string;
};

export async function getProgress(
  userId: string,
  itemId: string,
  itemType: string,
) {
  const { data, error } = await supabase
    .from("progress")
    .select("completed, rating")
    .eq("user_id", userId)
    .eq("item_id", itemId)
    .eq("item_type", itemType)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return (
    data ?? {
      completed: false,
      rating: 0,
    }
  );
}

export async function getAllProgress(
  userId: string,
): Promise<ProgressItem[]> {
  const { data, error } = await supabase
    .from("progress")
    .select("item_id, item_type, completed, rating")
    .eq("user_id", userId);

  if (error) {
    throw error;
  }

  return data.map((item) => ({
    itemId: item.item_id,
    itemType: item.item_type,
    completed: item.completed,
    rating: item.rating,
  }));
}

export async function saveProgress(
  userId: string,
  itemId: string,
  itemType: string,
  completed: boolean,
  rating: number,
) {
  const { error } = await supabase
    .from("progress")
    .upsert(
      {
        user_id: userId,
        item_id: itemId,
        item_type: itemType,
        completed,
        rating,
      },
      {
        onConflict: "user_id,item_id,item_type",
      },
    );

  if (error) {
    throw error;
  }
}

export async function getCompletedSyllabusTopics(
  userId: string,
  subjectId: string,
): Promise<string[]> {
  const { data, error } = await supabase
    .from("progress")
    .select("item_id")
    .eq("user_id", userId)
    .eq("item_type", "syllabus")
    .eq("completed", true)
    .like("item_id", `${subjectId}-%`);

  if (error) {
    throw error;
  }

  return data.map((item) =>
    item.item_id.replace(`${subjectId}-`, ""),
  );
}

export async function saveSyllabusTopic(
  userId: string,
  subjectId: string,
  topicId: string,
  completed: boolean,
) {
  const itemId = `${subjectId}-${topicId}`;

  const { error } = await supabase
    .from("progress")
    .upsert(
      {
        user_id: userId,
        item_id: itemId,
        item_type: "syllabus",
        completed,
        rating: 0,
      },
      {
        onConflict: "user_id,item_id,item_type",
      },
    );

  if (error) {
    throw error;
  }
}

export async function getStudyPlanItems(
  userId: string,
  subjectId: string,
): Promise<string[]> {
  const { data, error } = await supabase
    .from("progress")
    .select("item_id")
    .eq("user_id", userId)
    .eq("item_type", "study_plan")
    .eq("completed", true)
    .like("item_id", `${subjectId}-%`);

  if (error) {
    throw error;
  }

  return data.map((item) =>
    item.item_id.replace(`${subjectId}-`, ""),
  );
}

export async function saveStudyPlanItem(
  userId: string,
  subjectId: string,
  itemId: string,
  completed: boolean,
) {
  const { error } = await supabase
    .from("progress")
    .upsert(
      {
        user_id: userId,
        item_id: `${subjectId}-${itemId}`,
        item_type: "study_plan",
        completed,
        rating: 0,
      },
      {
        onConflict: "user_id,item_id,item_type",
      },
    );

  if (error) {
    throw error;
  }
}
const lectureTopicType = "lecture_topic";

export async function getLectureTopicProgress(userId: string, lectureId: string, subjectId = DEFAULT_LECTURE_SUBJECT_ID) {
  const { data, error } = await supabase
    .from("progress")
    .select("item_id, completed, rating")
    .eq("user_id", userId)
    .eq("item_type", lectureTopicType)
    .like("item_id", `${subjectId}/${lectureId}/%`);

  if (error) throw error;
  return new Map<string, Progress>(data.map(({ item_id, completed, rating }) => [
    item_id, { completed, rating },
  ]));
}

export async function saveLectureTopicProgress(
  userId: string,
  itemId: string,
  change: Pick<Progress, "completed"> | Pick<Progress, "rating">,
) {
  const key = { user_id: userId, item_id: itemId, item_type: lectureTopicType };

  // Update only the edited field so a change on another device keeps its value.
  const update = () => supabase.from("progress").update(change).match(key).select("item_id").maybeSingle();
  const updated = await update();
  if (updated.error) throw updated.error;
  if (updated.data) return;

  const { error } = await supabase.from("progress").insert({
    ...key, completed: false, rating: 0, ...change,
  });
  if (!error) return;
  if (error.code !== "23505") throw error;

  // Two devices can both attempt to create the first row.
  const retried = await update();
  if (retried.error) throw retried.error;
  if (!retried.data) throw error;
}
