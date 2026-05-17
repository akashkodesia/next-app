"use client";

import { useActionState, useState, useEffect, useRef } from "react";
import { createFeature, FormState } from "@/app/actions/features";

const priorityOptions = [
  { value: "critical", label: "Critical", color: "#f06060" },
  { value: "high", label: "High", color: "#f0a030" },
  { value: "medium", label: "Medium", color: "#6ea0f0" },
  { value: "low", label: "Low", color: "#8b8ba0" },
];

export function AddFeatureForm({ sprintId }: { sprintId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction, isPending] = useActionState<FormState, FormData>(
    createFeature,
    null
  );
  const formRef = useRef<HTMLFormElement>(null);

  // Close form and reset on success  
  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
      setTimeout(() => setIsOpen(false), 600);
    }
  }, [state]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-1.5 text-xs text-[#6b6b80] hover:text-white transition-colors px-4 py-2.5"
      >
        <svg
          className="w-3.5 h-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4v16m8-8H4"
          />
        </svg>
        Add feature
      </button>
    );
  }

  return (
    <div className="border-t border-[#1e1e2e] px-4 py-4">
      {/* Status message */}
      {state?.message && (
        <div
          className={`text-xs px-3 py-2 rounded mb-3 ${
            state.success
              ? "bg-[#0a2018] text-[#40c080]"
              : "bg-[#2a1010] text-[#f06060]"
          }`}
        >
          {state.message}
        </div>
      )}

      <form ref={formRef} action={formAction} className="flex flex-col gap-3">
        <input type="hidden" name="sprint_id" value={sprintId} />

        {/* Title */}
        <div>
          <label className="block text-xs text-[#6b6b80] mb-1">
            Title <span className="text-[#f06060]">*</span>
          </label>
          <input
            name="title"
            type="text"
            required
            placeholder="e.g. Add user authentication"
            className="w-full bg-[#0f0f1a] border border-[#1e1e2e] rounded-md px-3 py-2 text-sm text-white placeholder-[#3a3a50] focus:outline-none focus:border-[#6ea0f0] transition-colors"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs text-[#6b6b80] mb-1">
            Description
          </label>
          <input
            name="description"
            type="text"
            placeholder="Brief description (optional)"
            className="w-full bg-[#0f0f1a] border border-[#1e1e2e] rounded-md px-3 py-2 text-sm text-white placeholder-[#3a3a50] focus:outline-none focus:border-[#6ea0f0] transition-colors"
          />
        </div>

        {/* Priority + Assignee + Points row */}
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs text-[#6b6b80] mb-1">
              Priority <span className="text-[#f06060]">*</span>
            </label>
            <select
              name="priority"
              required
              defaultValue="medium"
              className="w-full bg-[#0f0f1a] border border-[#1e1e2e] rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-[#6ea0f0] transition-colors"
            >
              {priorityOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-[#6b6b80] mb-1">
              Assignee
            </label>
            <input
              name="assignee"
              type="text"
              placeholder="Name"
              className="w-full bg-[#0f0f1a] border border-[#1e1e2e] rounded-md px-3 py-2 text-sm text-white placeholder-[#3a3a50] focus:outline-none focus:border-[#6ea0f0] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs text-[#6b6b80] mb-1">
              Story Points
            </label>
            <input
              name="story_points"
              type="number"
              min="0"
              max="100"
              placeholder="0"
              className="w-full bg-[#0f0f1a] border border-[#1e1e2e] rounded-md px-3 py-2 text-sm text-white placeholder-[#3a3a50] focus:outline-none focus:border-[#6ea0f0] transition-colors"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="submit"
            disabled={isPending}
            className="px-4 py-2 bg-[#6ea0f0] text-[#0a0a0f] text-sm font-medium rounded-md hover:bg-[#5a90e0] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Adding..." : "Add Feature"}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 text-sm text-[#6b6b80] hover:text-white transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}