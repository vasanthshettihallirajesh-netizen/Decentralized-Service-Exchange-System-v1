import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export interface EmptyStateProps {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cx(
        "flex flex-col items-center justify-center rounded border border-dashed " +
          "border-white/10 px-6 py-10 text-center",
        className,
      )}
    >
      {icon ? <div className="mb-3 text-text/30">{icon}</div> : null}
      <p className="text-sm font-medium text-text">{title}</p>
      {description ? (
        <p className="mt-1 max-w-sm text-xs text-text/50">{description}</p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
