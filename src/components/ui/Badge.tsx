import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type Variant = "default" | "premium" | "success" | "warning";

const VARIANTS: Record<Variant, string> = {
  default: "bg-mystic-900/60 text-mystic-200 border-mystic-700/40",
  premium: "bg-gradient-to-r from-gold-500 to-gold-600 text-ink-950 border-transparent",
  success: "bg-emerald-900/40 text-emerald-300 border-emerald-700/40",
  warning: "bg-amber-900/40 text-amber-200 border-amber-700/40"
};

interface Props extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
}

export function Badge({ className, variant = "default", ...props }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-full border",
        VARIANTS[variant],
        className
      )}
      {...props}
    />
  );
}
