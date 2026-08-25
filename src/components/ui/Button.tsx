import Link from "next/link";
import { clsx } from "clsx";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";

type ButtonProps = {
  href?: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  external?: boolean;
} & ComponentPropsWithoutRef<"button">;

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-blue text-white shadow-glow hover:opacity-90",
  outline:
    "border border-border text-text-primary hover:border-border-hover hover:bg-white/[0.03]",
  ghost: "text-text-secondary hover:text-text-primary"
};

export default function Button({
  href,
  variant = "primary",
  children,
  className,
  external,
  ...props
}: ButtonProps) {
  const classes = clsx(
    "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition duration-200",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary",
    variants[variant],
    className
  );

  if (href) {
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
