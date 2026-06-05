import { cn } from "@/lib/utils";
import type { Difficulty } from "@/types";

const tones = {
  brand: "bg-brand-500/15 text-brand-300 border-brand-500/30",
  cyan: "bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30",
  violet: "bg-accent-violet/15 text-accent-violet border-accent-violet/30",
  emerald: "bg-accent-emerald/15 text-accent-emerald border-accent-emerald/30",
  amber: "bg-accent-amber/15 text-accent-amber border-accent-amber/30",
  rose: "bg-accent-rose/15 text-accent-rose border-accent-rose/30",
  slate: "bg-white/5 text-slate-300 border-white/10",
} as const;

export type BadgeTone = keyof typeof tones;

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ tone = "slate", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className
      )}
      {...props}
    />
  );
}

const difficultyTone: Record<Difficulty, BadgeTone> = {
  Principiante: "emerald",
  Intermedio: "amber",
  Avanzado: "rose",
};

export function DifficultyBadge({ level }: { level: Difficulty }) {
  return <Badge tone={difficultyTone[level]}>{level}</Badge>;
}
