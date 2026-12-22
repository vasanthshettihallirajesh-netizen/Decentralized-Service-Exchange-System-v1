import { forwardRef, useId } from "react";
import type { TextareaHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/cx";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  mono?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { label, hint, error, mono = false, className, id, rows = 4, ...props },
    ref,
  ) {
    const autoId = useId();
    const inputId = id ?? autoId;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

    return (
      <div className="space-y-1.5">
        {label ? (
          <label htmlFor={inputId} className="block text-xs font-medium text-text/70">
            {label}
          </label>
        ) : null}
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cx(
            "w-full resize-y rounded border bg-background px-2.5 py-2 text-sm " +
              "text-text placeholder:text-text/30 transition-colors",
            "focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent/60",
            error ? "border-danger/50" : "border-white/10 hover:border-white/20",
            mono && "font-mono text-xs",
            className,
          )}
          {...props}
        />
        {hint && !error ? (
          <p id={hintId} className="text-[11px] text-text/40">{hint}</p>
        ) : null}
        {error ? (
          <p id={errorId} className="text-[11px] text-danger-text" role="alert">{error}</p>
        ) : null}
      </div>
    );
  },
);
