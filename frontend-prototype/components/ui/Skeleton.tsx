import type { HTMLAttributes } from "react";
import { cx } from "@/lib/cx";

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cx("animate-pulse rounded bg-white/[0.06]", className)}
      {...props}
    />
  );
}
