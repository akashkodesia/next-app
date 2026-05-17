"use server";

import { supabase } from "@/lib/supabase";
import { FeatureStatus } from "@/lib/types";
import { revalidatePath } from "next/cache";

export type FormState = {
  success: boolean;
  message: string;
} | null;

export async function createFeature(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const sprintId = formData.get("sprint_id") as string;
  const title = (formData.get("title") as string)?.trim();
  const description = (formData.get("description") as string)?.trim();
  const priority = formData.get("priority") as string;
  const assignee = (formData.get("assignee") as string)?.trim();
  const storyPoints = formData.get("story_points") as string;

  // Server-side validation
  if (!sprintId) {
    return { success: false, message: "Sprint ID is missing." };
  }

  if (!title || title.length < 3) {
    return {
      success: false,
      message: "Title must be at least 3 characters.",
    };
  }

  if (title.length > 100) {
    return { success: false, message: "Title must be under 100 characters." };
  }

  if (!priority || !["critical", "high", "medium", "low"].includes(priority)) {
    return { success: false, message: "Select a valid priority." };
  }

  const points = storyPoints ? parseInt(storyPoints, 10) : null;
  if (points !== null && (isNaN(points) || points < 0 || points > 100)) {
    return {
      success: false,
      message: "Story points must be a number between 0 and 100.",
    };
  }

  const { error } = await supabase.from("features").insert({
    sprint_id: sprintId,
    title,
    description: description || null,
    priority,
    assignee: assignee || null,
    story_points: points,
    status: "todo",
  });

  if (error) {
    return {
      success: false,
      message: "Failed to create feature. Try again.",
    };
  }

  revalidatePath("/");

  return { success: true, message: "Feature added." };
}

export async function updateFeatureStatus(
  featureId: string,
  status: FeatureStatus,
): Promise<FormState> {
  if (!featureId) {
    return { success: false, message: "Feature ID is missing." };
  }

  if (
    !status ||
    !["todo", "in_progress", "in_review", "done", "blocked"].includes(status)
  ) {
    return { success: false, message: "Select a valid status." };
  }

  const { error } = await supabase
    .from("features")
    .update({ status })
    .eq("id", featureId);

  if (error) {
    return { success: false, message: "Failed to update status. Try again." };
  }

  revalidatePath("/");
  return { success: true, message: "Status updated." };
}

export async function deleteFeature(featureId: string): Promise<FormState> {
  if (!featureId) {
    return { success: false, message: "Feature ID is missing." };
  }
  console.log(featureId)
  const { error, success, data  } = await supabase
    .from("features")
    .delete()
    .eq("id", featureId);
  if (error) {
    console.log(error);
    return { success: false, message: "Something went wrong" };
  }console.log({success,data})
  revalidatePath("/");
  return { success: true, message: `Feature deleted from sprint` };
}
