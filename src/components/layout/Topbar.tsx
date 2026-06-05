"use client";

import { Icon } from "@/components/ui/Icon";
import { useProgress, computeXp } from "@/lib/store/useProgress";
import { useHydrated } from "@/lib/store/useHydrated";
import { cn } from "@/lib/utils";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const hydrated = useHydrated();
  const state = useProgress();
  const xp = hydrated ? computeXp(state) : 0;
  const streak = hydrated ? state.streak : 0;
  const name = hydrated && state.name ? state.name : "Developer";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-bg/80 px-4 backdrop-blur-xl sm:px-6">
      <button
        onClick={onMenu}
        className="btn h-9 w-9 text-slate-300 hover:bg-white/5 lg:hidden"
        aria-label="Abrir menú"
      >
        <Icon name="Menu" className="h-5 w-5" />
      </button>

      <div className="hidden sm:block">
        <p className="text-sm text-slate-400">
          ¡Hola de nuevo, <span className="font-semibold text-white">{name}</span>! 👋
        </p>
      </div>

      <div className="ml-auto flex items-center gap-2.5">
        <div
          className={cn(
            "chip",
            streak > 0 && "border-accent-amber/40 bg-accent-amber/10 text-accent-amber"
          )}
          title="Racha de estudio"
        >
          <Icon name="Flame" className="h-4 w-4" />
          {streak} {streak === 1 ? "día" : "días"}
        </div>
        <div className="chip border-brand-500/40 bg-brand-500/10 text-brand-300" title="Experiencia">
          <Icon name="Zap" className="h-4 w-4" />
          {xp.toLocaleString()} XP
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-accent-violet text-sm font-bold text-white">
          {name.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}
