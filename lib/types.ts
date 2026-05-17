export type SprintStatus = "planning" | "active" | "completed" | "cancelled";

export type FeatureStatus =
  | "todo"
  | "in_progress"
  | "in_review"
  | "done"
  | "blocked";

export type Priority = "critical" | "high" | "medium" | "low";

export interface Sprint {
  id: string;
  name: string;
  goal: string | null;
  status: SprintStatus;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
  features?: Feature[];
}

export interface Feature {
  id: string;
  sprint_id: string;
  title: string;
  description: string | null;
  status: FeatureStatus;
  priority: Priority;
  assignee: string | null;
  story_points: number | null;
  created_at: string;
  updated_at: string;
}