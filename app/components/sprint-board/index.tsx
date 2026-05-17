"use client";

import { useState } from "react";
import { Sprint} from "@/lib/types";
import ProgressBar from "./progressBar.component";
import FeatureRow from "./featureRow.component";
import { AddFeatureForm } from "./addFeatureForm.component";



const sprintStatusConfig: Record<string, { label: string; color: string }> = {
  planning: { label: "Planning", color: "#8b8ba0" },
  active: { label: "Active", color: "#40c080" },
  completed: { label: "Completed", color: "#6ea0f0" },
  cancelled: { label: "Cancelled", color: "#f06060" },
};


export function SprintBoard({ sprints }: { sprints: Sprint[] }) {
  const [expandedSprints, setExpandedSprints] = useState<Set<string>>(
    new Set(sprints.map((s) => s.id))
  );

  const toggleSprint = (id: string) => {
    setExpandedSprints((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {sprints.map((sprint) => {
        const isExpanded = expandedSprints.has(sprint.id);
        const sConfig = sprintStatusConfig[sprint.status];

        return (
          <div
            key={sprint.id}
            className="rounded-lg border border-[#1e1e2e] overflow-hidden"
          >
            {/* Sprint Header */}
            <button
              onClick={() => toggleSprint(sprint.id)}
              className="w-full flex items-center justify-between px-5 py-4 bg-[#0f0f1a] hover:bg-[#12121f] transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <svg
                  className={`w-4 h-4 text-[#6b6b80] transition-transform ${
                    isExpanded ? "rotate-90" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-base font-medium text-white">
                      {sprint.name}
                    </h2>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{
                        color: sConfig.color,
                        border: `1px solid ${sConfig.color}30`,
                      }}
                    >
                      {sConfig.label}
                    </span>
                  </div>
                  {sprint.goal && (
                    <p className="text-xs text-[#6b6b80] mt-0.5">
                      {sprint.goal}
                    </p>
                  )}
                </div>
              </div>
              <div className="text-xs text-[#6b6b80]">
                {sprint.start_date && sprint.end_date
                  ? `${new Date(sprint.start_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} — ${new Date(sprint.end_date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`
                  : "No dates set"}
              </div>
            </button>

            {/* Sprint Content */}
            {isExpanded && sprint.features && (
              <div className="px-5 pb-0 pt-2">
                <div className="mb-4">
                  <ProgressBar features={sprint.features} />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#1e1e2e] text-xs text-[#6b6b80] uppercase tracking-wider">
                        <th className="text-left py-2 px-4 font-medium">
                          Feature
                        </th>
                        <th className="text-left py-2 px-4 font-medium">
                          Status
                        </th>
                        <th className="text-left py-2 px-4 font-medium">
                          Priority
                        </th>
                        <th className="text-left py-2 px-4 font-medium">
                          Assignee
                        </th>
                        <th className="text-right py-2 px-4 font-medium">
                          Points
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {sprint.features.map((feature) => (
                        <FeatureRow key={feature.id} feature={feature} />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Add Feature Form */}
            {isExpanded && <AddFeatureForm sprintId={sprint.id} />}
          </div>
        );
      })}
    </div>
  );
}