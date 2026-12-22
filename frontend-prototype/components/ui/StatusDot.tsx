import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export type StatusTone = "neutral" | "accent" | "success" | "warning" | "danger";

const DOTS: Record<StatusTone, string> = {
  neutral: "bg-text/40",
  accent: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

export interface StatusDotProps {
  tone?: StatusTone;
  children?: ReactNode;
  pulse?: boolean;
  className?: string;
}

export function StatusDot({
  tone = "neutral",
  pulse = false,
  className,
  children,
}: StatusDotProps) {
  return (
    <span className={cx("inline-flex items-center gap-2 text-xs", className)}>
      <span className="relative inline-flex h-2 w-2">
        {pulse ? (
          <span
            className={cx("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60", DOTS[tone])}
          />
        ) : null}
        <span className={cx("relative inline-flex h-2 w-2 rounded-full", DOTS[tone])} />
      </span>
      {children ? <span className="text-text/70">{children}</span> : null}
    </span>
  );
}
