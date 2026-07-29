"use client";

import { forwardRef, useId } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────

export type InputSize = "sm" | "md" | "lg";

// Omit 'prefix' from HTMLInputElement attrs as it conflicts (HTMLInputElement.prefix is a string)
interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  /** Rendered above the input as a <label> */
  label?: string;
  /** Error message shown below; also sets aria-invalid */
  error?: string;
  /** Helper text shown below (only when no error) */
  hint?: string;
  /** Size preset */
  inputSize?: InputSize;
  /** Icon or adornment rendered inside the left edge */
  adornmentLeft?: React.ReactNode;
  /** Icon or adornment rendered inside the right edge */
  adornmentRight?: React.ReactNode;
  /** Apply full-width */
  fullWidth?: boolean;
}

// ─── Size map ──────────────────────────────────────────────────────────────

const sizeStyles: Record<InputSize, string> = {
  sm: "h-8 px-3 text-xs rounded-lg",
  md: "h-10 px-4 text-sm rounded-xl",
  lg: "h-12 px-5 text-base rounded-xl",
};

// ─── Component ─────────────────────────────────────────────────────────────

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    error,
    hint,
    inputSize = "md",
    adornmentLeft,
    adornmentRight,
    fullWidth = true,
    id: idProp,
    disabled,
    className = "",
    ...rest
  },
  ref
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const hasError = Boolean(error);

  const describedBy = [
    hasError ? errorId : "",
    hint && !hasError ? hintId : "",
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className={["flex flex-col gap-1.5", fullWidth ? "w-full" : ""].join(" ")}>
      {/* Label */}
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-[var(--text)]"
        >
          {label}
        </label>
      )}

      {/* Input wrapper (handles adornment positioning) */}
      <div className="relative flex items-center">
        {adornmentLeft && (
          <span
            className="pointer-events-none absolute left-3 flex items-center text-[var(--text-muted)]"
            aria-hidden="true"
          >
            {adornmentLeft}
          </span>
        )}

        <input
          ref={ref}
          id={id}
          disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={describedBy}
          className={[
            "field w-full",
            sizeStyles[inputSize],
            adornmentLeft ? "pl-9" : "",
            adornmentRight ? "pr-9" : "",
            fullWidth ? "w-full" : "",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...rest}
        />

        {adornmentRight && (
          <span
            className="pointer-events-none absolute right-3 flex items-center text-[var(--text-muted)]"
            aria-hidden="true"
          >
            {adornmentRight}
          </span>
        )}
      </div>

      {/* Error */}
      {hasError && (
        <p id={errorId} role="alert" className="text-xs font-medium text-[var(--danger)]">
          {error}
        </p>
      )}

      {/* Hint (only when no error) */}
      {hint && !hasError && (
        <p id={hintId} className="text-xs text-[var(--text-muted)]">
          {hint}
        </p>
      )}
    </div>
  );
});

export default Input;
