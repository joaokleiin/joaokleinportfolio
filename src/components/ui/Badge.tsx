import { clsx } from "clsx";
import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export default function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-md border border-border bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-text-secondary",
        className
      )}
    >
      {children}
    </span>
  );
}
