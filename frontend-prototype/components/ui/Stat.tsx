import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export interface StatProps {
  label: ReactNode;
  value: ReactNode;
  hint?: ReactNode;
  tone?: "default" | "accent" | "success" | "warning" | "danger";
  className?: string;
}

const VALUE_TONES = {
  default: "text-text",
  accent: "text-accent",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger-text",
} as const;

export function Stat({ label, value, hint, tone = "default", className }: StatProps) {
  return (
    <div
      className={cx(
        "rounded border border-white/[0.06] bg-surface px-4 py-3",
        className,
      )}
    >
      <p className="text-[11px] font-medium uppercase tracking-wider text-text/40">
        {label}
      </p>
      <p
        className={cx(
          "mt-1 font-mono text-xl font-semibold tabular-nums",
          VALUE_TONES[tone],
        )}
      >
        {value}
      </p>
      {hint ? <p className="mt-0.5 text-[11px] text-text/40">{hint}</p> : null}
    </div>
  );
}
