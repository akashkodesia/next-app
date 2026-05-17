import { Feature } from "@/lib/types";

export default function ProgressBar({ features }: { features: Feature[] }) {
  const total = features.length;
  if (total === 0) return null;
  const done = features.filter((f) => f.status === "done").length;
  const inProgress = features.filter(
    (f) => f.status === "in_progress" || f.status === "in_review"
  ).length;
  const blocked = features.filter((f) => f.status === "blocked").length;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex h-2 rounded-full overflow-hidden bg-[#1a1a2e]">
        {done > 0 && (
          <div
            className="h-full"
            style={{
              width: `${(done / total) * 100}%`,
              backgroundColor: "#40c080",
            }}
          />
        )}
        {inProgress > 0 && (
          <div
            className="h-full"
            style={{
              width: `${(inProgress / total) * 100}%`,
              backgroundColor: "#f0a030",
            }}
          />
        )}
        {blocked > 0 && (
          <div
            className="h-full"
            style={{
              width: `${(blocked / total) * 100}%`,
              backgroundColor: "#f06060",
            }}
          />
        )}
      </div>
      <div className="flex gap-4 text-xs text-[#6b6b80]">
        <span>
          {done}/{total} done
        </span>
        <span>
          {features.reduce((acc, f) => acc + (f.story_points || 0), 0)} points
        </span>
      </div>
    </div>
  );
}