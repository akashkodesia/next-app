"use client";

import {  updateFeatureStatus } from "@/app/actions/features";
import { FeatureStatus } from "@/lib/types";
import { useState } from "react";

interface IProps {
  featureId: string;
  currentStatus: FeatureStatus;
}

const statusConfig = {
  todo: { label: "To Do", color: "#8b8ba0", bg: "#1a1a2e" },
  in_progress: { label: "In Progress", color: "#f0a030", bg: "#2a2210" },
  in_review: { label: "In Review", color: "#6ea0f0", bg: "#10182a" },
  done: { label: "Done", color: "#40c080", bg: "#0a2018" },
  blocked: { label: "Blocked", color: "#f06060", bg: "#2a1010" },
};

export default function StatusSelect({ featureId, currentStatus }: IProps) {
  const [isPending, setIsPending] = useState(false);
  const [status, setStatus] = useState(currentStatus);
  const onStatusChange = async (newStatus: FeatureStatus) => {
    setStatus(newStatus);
    setIsPending(true);
    const result = await updateFeatureStatus(featureId, newStatus);
    if (!result?.success) {
        setStatus(currentStatus); // Revert on failure
    }
    setIsPending(false);
  };

  return (
    <select
      value={status}
      disabled={isPending}
      onChange={(e) =>
        onStatusChange((e.target as HTMLSelectElement).value as FeatureStatus)
      }
      style={{
        color: statusConfig[status].color,
        backgroundColor: statusConfig[status].bg,
      }}
      className="text-xs px-2.5 py-1 rounded-full border-0 cursor-pointer focus:outline-none"
    >
      {Object.entries(statusConfig).map(([value, config]) => (
        <option key={value} value={value}>
          {config.label}
        </option>
      ))}
    </select>
  );
}
