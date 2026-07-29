"use client";

import { forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Types ─────────────────────────────────────────────────────────────────

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "outline"
  | "danger"
  | "success";

export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  /** Renders as a full-width block */
  fullWidth?: boolean;
  /** Icon to render before children */
  iconLeft?: React.ReactNode;
  /** Icon to render after children */
  iconRight?: React.ReactNode;
}

// ─── Style maps ────────────────────────────────────────────────────────────

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    "bg-[var(--wire)] text-white",
    "hover:bg-[var(--wire-strong)]",
    "active:bg-[var(--wire-active)]",
    "disabled:opacity-50",
    "shadow-[0_0_0_0_var(--ring)]",
    "focus-visible:shadow-[0_0_0_3px_var(--ring)]",
  ].join(" "),

  secondary: [
    "bg-[var(--surface-2)] text-[var(--text)]",
    "border border-[var(--border)]",
    "hover:bg-[var(--border)] hover:border-[var(--border-strong)]",
    "active:bg-[var(--border-strong)]",
    "disabled:opacity-50",
    "focus-visible:shadow-[0_0_0_3px_var(--ring)]",
  ].join(" "),

  ghost: [
    "bg-transparent text-[var(--text-muted)]",
    "hover:bg-[var(--surface-2)] hover:text-[var(--text)]",
    "active:bg-[var(--border)]",
    "disabled:opacity-40",
    "focus-visible:shadow-[0_0_0_3px_var(--ring)]",
  ].join(" "),

  outline: [
    "bg-transparent text-[var(--wire)]",
    "border border-[var(--wire)]",
    "hover:bg-[var(--wire-soft)] hover:border-[var(--wire-strong)]",
    "active:bg-[var(--wire-soft-hover)]",
    "disabled:opacity-50",
    "focus-visible:shadow-[0_0_0_3px_var(--ring)]",
  ].join(" "),

  danger: [
    "bg-[var(--danger)] text-white",
    "hover:bg-[var(--danger-hover)]",
    "active:brightness-90",
    "disabled:opacity-50",
    "focus-visible:shadow-[0_0_0_3px_rgb(217_45_32/0.35)]",
  ].join(" "),

  success: [
    "bg-[var(--success)] text-white",
    "hover:brightness-95",
    "active:brightness-90",
    "disabled:opacity-50",
    "focus-visible:shadow-[0_0_0_3px_rgb(18_183_106/0.35)]",
  ].join(" "),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-full",
  md: "h-10 px-4 text-sm gap-2 rounded-full",
  lg: "h-12 px-6 text-base gap-2.5 rounded-full",
};

const iconSizeStyles: Record<ButtonSize, string> = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

// ─── Spinner ────────────────────────────────────────────────────────────────

function Spinner({ size }: { size: ButtonSize }) {
  return (
    <svg
      className={`animate-spin ${iconSizeStyles[size]}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

// ─── Component ─────────────────────────────────────────────────────────────

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    fullWidth = false,
    iconLeft,
    iconRight,
    disabled,
    children,
    className = "",
    type = "button",
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={loading}
      whileHover={isDisabled ? {} : { scale: 1.015 }}
      whileTap={isDisabled ? {} : { scale: 0.975 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className={[
        // base
        "relative inline-flex items-center justify-center font-semibold",
        "select-none whitespace-nowrap",
        "transition-colors duration-150 ease-out",
        "focus-visible:outline-none",
        "disabled:cursor-not-allowed disabled:pointer-events-none",
        // variant + size
        variantStyles[variant],
        sizeStyles[size],
        // full-width
        fullWidth ? "w-full" : "",
        // caller overrides
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...(rest as React.ComponentProps<typeof motion.button>)}
    >
      {/* Loading overlay — fades icon/text out, shows spinner */}
      <AnimatePresence mode="wait" initial={false}>
        {loading && (
          <motion.span
            key="spinner"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <Spinner size={size} />
          </motion.span>
        )}
      </AnimatePresence>

      {/* Content — hidden (invisible) while loading so the button doesn't resize */}
      <span
        className={[
          "flex items-center gap-[inherit]",
          "transition-opacity duration-150",
          loading ? "opacity-0 pointer-events-none" : "opacity-100",
        ].join(" ")}
        aria-hidden={loading}
      >
        {iconLeft && (
          <span className={iconSizeStyles[size]} aria-hidden="true">
            {iconLeft}
          </span>
        )}
        {children}
        {iconRight && (
          <span className={iconSizeStyles[size]} aria-hidden="true">
            {iconRight}
          </span>
        )}
      </span>
    </motion.button>
  );
});

export default Button;
