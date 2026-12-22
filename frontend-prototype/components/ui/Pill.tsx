import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/cx";

export interface PillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

/** Filter chip. Use for sort controls and event-type filters, not status. */
export function Pill({
  selected = false,
  className,
  type = "button",
  ...props
}: PillProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cx(
        "inline-flex items-center gap-1 rounded border px-2.5 py-1 " +
          "text-xs font-medium transition-colors",
        selected
          ? "border-accent/25 bg-accent/10 text-accent"
          : "border-white/10 text-text/60 hover:border-white/20 hover:text-text",
        className,
      )}
      {...props}
    />
  );
}
