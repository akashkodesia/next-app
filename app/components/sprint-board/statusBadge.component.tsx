" use client";
import { FeatureStatus } from "@/lib/types";
import StatusSelect from "./statusSelect.component";

interface IProps{
    status: FeatureStatus;
    featureId: string;
}

const statusConfig: Record<
  FeatureStatus,
  { label: string; color: string; bg: string }
> = {
  todo: { label: "To Do", color: "#8b8ba0", bg: "#1a1a2e" },
  in_progress: { label: "In Progress", color: "#f0a030", bg: "#2a2210" },
  in_review: { label: "In Review", color: "#6ea0f0", bg: "#10182a" },
  done: { label: "Done", color: "#40c080", bg: "#0a2018" },
  blocked: { label: "Blocked", color: "#f06060", bg: "#2a1010" },
};


export default function StatusBadge({ status, featureId }: IProps) {
  const config = statusConfig[status];
  return (
    <>
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium"
      style={{ color: config.color, backgroundColor: config.bg }}
    >
      {config.label}
    </span>
    <StatusSelect featureId={featureId} currentStatus={status} />
    </>
  );
}