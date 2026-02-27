import { HTMLAttributes } from "react";

type BadgeVariant =
  | "blue"
  | "green"
  | "red"
  | "orange"
  | "purple"
  | "brown"
  | "black"
  | "success"
  | "warning";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  blue: "bg-[#EFF6FF] text-[#155DFC] border-[#155DFC]",
  green: "bg-[#ECFDF5] text-[#009966] border-[#009966]",
  red: "bg-[#FEF2F2] text-[#E7000B] border-[#E7000B]",
  orange: "bg-[#FEF3C7] text-[#F59E0B] border-[#F59E0B]",
  purple: "bg-[#EDE9FE] text-[#8B5CF6] border-[#8B5CF6]",
  brown: "bg-[#FEF3C7] text-[#78350F] border-[#78350F]",
  black: "bg-[#E5E7EB] text-[#1F2937] border-[#1F2937]",
  success: "bg-[#EBF8DD] text-[#78B927] border-[#78B927]",
  warning: "bg-[#FFF0C5] text-[#E0AC00] border-[#E0AC00]",
};

export function Badge({
  variant = "blue",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        px-3 py-1.5
        text-sm font-medium
        rounded-lg border
        ${variantStyles[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
}
