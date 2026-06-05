import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number; // 0..100
  className?: string;
  barClassName?: string;
  size?: "sm" | "md";
}

export function ProgressBar({ value, className, barClassName, size = "md" }: ProgressBarProps) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-full bg-white/5",
        size === "sm" ? "h-1.5" : "h-2.5",
        className
      )}
      role="progressbar"
      aria-valuenow={v}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          "h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-cyan transition-all duration-700 ease-out",
          barClassName
        )}
        style={{ width: `${v}%` }}
      />
    </div>
  );
}
