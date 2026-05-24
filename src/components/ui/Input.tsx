"use client";

import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const baseClass =
  "w-full rounded-xl bg-ink-950/60 border border-mystic-700/40 text-mystic-50 placeholder-mystic-400/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-mystic-400 focus:border-transparent transition";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return <input ref={ref} className={cn(baseClass, className)} {...props} />;
  }
);

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(function Textarea({ className, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(baseClass, "min-h-[100px] resize-y", className)}
      {...props}
    />
  );
});

export function Label({
  htmlFor,
  children,
  className
}: {
  htmlFor?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn("text-sm font-medium text-mystic-200 mb-1.5 block", className)}
    >
      {children}
    </label>
  );
}
