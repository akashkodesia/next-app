import { Priority } from "@/lib/types";

const priorityConfig: Record<Priority, { label: string; color: string }> = {
  critical: { label: "Critical", color: "#f06060" },
  high: { label: "High", color: "#f0a030" },
  medium: { label: "Medium", color: "#6ea0f0" },
  low: { label: "Low", color: "#8b8ba0" },
};

export default function PriorityDot({ priority }: { priority: Priority }) {
  const config = priorityConfig[priority];
  return (
    <span className="inline-flex items-center gap-1.5 text-xs">
      <span
        className="w-2 h-2 rounded-full"
        style={{ backgroundColor: config.color }}
      />
      <span style={{ color: config.color }}>{config.label}</span>
    </span>
  );
}