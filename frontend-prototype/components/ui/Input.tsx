import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/cx";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  mono?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, mono = false, className, id, ...props },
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
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cx(
          "h-8 w-full rounded border bg-background px-2.5 text-sm text-text " +
            "placeholder:text-text/30 transition-colors",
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
});
