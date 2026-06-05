"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/nav";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { useProgress, levelProgress } from "@/lib/store/useProgress";
import { rankFor } from "@/lib/gamification";
import { computeXp } from "@/lib/store/useProgress";
import { useHydrated } from "@/lib/store/useHydrated";

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const state = useProgress();
  const xp = hydrated ? computeXp(state) : 0;
  const lp = levelProgress(xp);
  const rank = rankFor(lp.level);

  return (
    <div className="flex h-full flex-col gap-2 p-4">
      {/* Brand */}
      <Link href="/dashboard" onClick={onNavigate} className="mb-4 flex items-center gap-2.5 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-cyan shadow-glow">
          <Icon name="CodeXml" className="h-5 w-5 text-white" />
        </div>
        <div className="leading-tight">
          <div className="text-sm font-bold text-white">DevRoadmap</div>
          <div className="text-[10px] uppercase tracking-wider text-slate-500">de cero a pro</div>
        </div>
      </Link>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-1">
        {NAV.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                active
                  ? "bg-brand-500/10 text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-100"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-gradient-to-b from-brand-400 to-accent-cyan" />
              )}
              <Icon
                name={item.icon}
                className={cn("h-[18px] w-[18px]", active ? "text-brand-300" : "")}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Level card */}
      <div className="card mt-2 p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-white">Nivel {lp.level}</span>
          <span className={cn("font-medium", rank.color)}>{rank.name}</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-cyan transition-all duration-700"
            style={{ width: `${lp.ratio * 100}%` }}
          />
        </div>
        <div className="mt-1.5 text-[11px] text-slate-500">
          {hydrated ? `${xp.toLocaleString()} XP` : "— XP"} · faltan{" "}
          {Math.max(0, lp.needed - lp.intoLevel)} para subir
        </div>
      </div>
    </div>
  );
}
