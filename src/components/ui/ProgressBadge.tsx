import { HTMLAttributes } from "react";

type ProgressStatus =
  | "approved"
  | "in-progress"
  | "no-progress"
  | "needs-review"
  | "paused"
  | "needs-approval";

interface ProgressBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  status: ProgressStatus;
}

const statusConfig: Record<
  ProgressStatus,
  { bg: string; border: string; text: string; label: string; icon: string }
> = {
  approved: {
    bg: "#EBF8DD",
    border: "#78B927",
    text: "#78B927",
    label: "Approved",
    icon: "✓",
  },
  "in-progress": {
    bg: "#FFF0C5",
    border: "#E0AC00",
    text: "#E0AC00",
    label: "In Progress",
    icon: "◔",
  },
  "no-progress": {
    bg: "#F5F6F7",
    border: "#D9D9D9",
    text: "#6A6E73",
    label: "No Progress",
    icon: "○",
  },
  "needs-review": {
    bg: "#EFF6FF",
    border: "#155DFC",
    text: "#155DFC",
    label: "Needs Review",
    icon: "⚑",
  },
  paused: {
    bg: "#FEF3C7",
    border: "#F59E0B",
    text: "#F59E0B",
    label: "Paused",
    icon: "⏸",
  },
  "needs-approval": {
    bg: "#EDE9FE",
    border: "#8B5CF6",
    text: "#8B5CF6",
    label: "Needs Approval",
    icon: "◉",
  },
};

export function ProgressBadge({
  status,
  className = "",
  ...props
}: ProgressBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        px-3 py-1.5
        text-base font-normal
        rounded-lg border
        ${className}
      `}
      style={{
        backgroundColor: config.bg,
        borderColor: config.border,
        color: config.text,
      }}
      {...props}
    >
      <span className="text-lg">{config.icon}</span>
      {config.label}
    </span>
  );
}
