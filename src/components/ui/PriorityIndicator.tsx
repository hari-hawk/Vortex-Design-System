import { HTMLAttributes } from "react";

type Priority = "top" | "medium" | "low" | "unassigned";

interface PriorityIndicatorProps extends HTMLAttributes<HTMLDivElement> {
  priority: Priority;
  showLabel?: boolean;
}

const priorityConfig: Record<
  Priority,
  { filled: number; label: string; color: string }
> = {
  top: { filled: 3, label: "Top", color: "#E7000B" },
  medium: { filled: 2, label: "Medium", color: "#F59E0B" },
  low: { filled: 1, label: "Low", color: "#009966" },
  unassigned: { filled: 0, label: "Unassigned", color: "#D9D9D9" },
};

export function PriorityIndicator({
  priority,
  showLabel = false,
  className = "",
  ...props
}: PriorityIndicatorProps) {
  const config = priorityConfig[priority];

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-1.5 py-3 ${className}`}
      {...props}
    >
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="w-3 h-3 rounded-sm"
            style={{
              backgroundColor:
                index < config.filled ? config.color : "#D9D9D9",
            }}
          />
        ))}
      </div>
      {showLabel && (
        <span
          className="text-sm font-medium ml-1"
          style={{ color: config.color }}
        >
          {config.label}
        </span>
      )}
    </div>
  );
}
