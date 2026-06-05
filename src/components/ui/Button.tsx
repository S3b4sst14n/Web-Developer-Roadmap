"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-glow hover:from-brand-500 hover:to-brand-400",
  secondary: "bg-bg-elevated text-slate-100 border border-border hover:border-brand-600/50",
  ghost: "text-slate-300 hover:bg-white/5 hover:text-white",
  outline: "border border-border text-slate-200 hover:bg-white/5 hover:border-brand-600/60",
  danger: "bg-accent-rose/15 text-accent-rose border border-accent-rose/30 hover:bg-accent-rose/25",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4",
  lg: "h-12 px-6 text-base",
  icon: "h-10 w-10",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn("btn", variants[variant], sizes[size], className)}
      {...props}
    />
  )
);
Button.displayName = "Button";
