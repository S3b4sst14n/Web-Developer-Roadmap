"use client";

import Link from "next/link";
import { ROADMAP } from "@/lib/data/roadmap";
import { useProgress } from "@/lib/store/useProgress";
import { useHydrated } from "@/lib/store/useHydrated";
import { Icon } from "@/components/ui/Icon";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";

export function RoadmapTimeline() {
  const hydrated = useHydrated();
  const skills = useProgress((s) => s.skills);

  return (
    <div className="relative">
      {/* vertical line */}
      <div className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-brand-500/50 via-border to-transparent sm:left-[31px]" />

      <ol className="space-y-3">
        {ROADMAP.map((lvl, i) => {
          const done = hydrated ? lvl.skills.filter((s) => skills[s.id]).length : 0;
          const total = lvl.skills.length;
          const pct = Math.round((done / total) * 100);
          const complete = pct === 100;
          const started = done > 0;

          return (
            <li key={lvl.id} className="relative animate-fade-up" style={{ animationDelay: `${i * 25}ms` }}>
              <Link
                href={`/roadmap/${lvl.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-bg-card p-4 transition-all hover:border-brand-600/50 hover:shadow-glow sm:gap-5 sm:p-5"
              >
                {/* node */}
                <div
                  className={cn(
                    "relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 transition",
                    complete
                      ? "border-accent-emerald/50 bg-accent-emerald/15 text-accent-emerald"
                      : started
                      ? "border-brand-500/50 bg-brand-500/15 text-brand-300"
                      : "border-border bg-bg-soft text-slate-500"
                  )}
                >
                  <Icon name={complete ? "Check" : lvl.icon} className="h-6 w-6" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-bg-elevated text-[10px] font-bold text-slate-300 ring-1 ring-border">
                    {lvl.id}
                  </span>
                </div>

                {/* content */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-semibold text-white group-hover:text-brand-200">{lvl.title}</h3>
                    {complete && <Icon name="BadgeCheck" className="h-4 w-4 shrink-0 text-accent-emerald" />}
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-sm text-slate-400">{lvl.description}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <ProgressBar size="sm" value={pct} className="max-w-[200px]" />
                    <span className="text-xs text-slate-500">{done}/{total}</span>
                    <span className="hidden text-xs text-slate-600 sm:inline">· {lvl.estimatedTime}</span>
                  </div>
                </div>

                <Icon name="ChevronRight" className="h-5 w-5 shrink-0 text-slate-600 transition group-hover:translate-x-0.5 group-hover:text-brand-300" />
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
