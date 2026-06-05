"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CHALLENGES, challengesByFrequency } from "@/lib/data/challenges";
import { useProgress } from "@/lib/store/useProgress";
import { useHydrated } from "@/lib/store/useHydrated";
import { cn } from "@/lib/utils";
import type { ChallengeFrequency, Category } from "@/types";

const TABS: { key: ChallengeFrequency; icon: string; desc: string }[] = [
  { key: "Diario", icon: "Sun", desc: "Retos rápidos para cada día" },
  { key: "Semanal", icon: "CalendarDays", desc: "Proyectos cortos cada semana" },
  { key: "Mensual", icon: "CalendarRange", desc: "Grandes retos mensuales" },
];

const catTone: Record<string, Parameters<typeof Badge>[0]["tone"]> = {
  HTML: "amber", CSS: "violet", JavaScript: "amber", React: "cyan",
  Backend: "emerald", Algoritmos: "rose", "Bases de datos": "emerald", General: "slate",
};

export default function ChallengesPage() {
  const hydrated = useHydrated();
  const challenges = useProgress((s) => s.challenges);
  const completeChallenge = useProgress((s) => s.completeChallenge);
  const [tab, setTab] = useState<ChallengeFrequency>("Diario");

  const list = challengesByFrequency(tab);
  const completedTotal = hydrated ? Object.keys(challenges).length : 0;

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Sistema de retos"
        description="Mantén el ritmo con retos diarios, semanales y mensuales. Cada uno suma XP y alimenta tu racha."
        icon={<Icon name="Swords" className="h-6 w-6" />}
        actions={<Badge tone="amber">{completedTotal}/{CHALLENGES.length} completados</Badge>}
      />

      {/* tabs */}
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "flex items-center gap-3 rounded-2xl border p-4 text-left transition",
              tab === t.key ? "border-brand-500 bg-brand-500/10" : "border-border bg-bg-card hover:border-brand-600/40"
            )}
          >
            <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", tab === t.key ? "bg-brand-500/20 text-brand-300" : "bg-white/5 text-slate-400")}>
              <Icon name={t.icon} className="h-5 w-5" />
            </span>
            <div>
              <div className="text-sm font-semibold text-white">{t.key}</div>
              <div className="text-xs text-slate-500">{t.desc}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {list.map((c) => {
          const done = hydrated && !!challenges[c.id];
          return (
            <Card key={c.id} className={cn("p-5", done && "border-accent-emerald/30")}>
              <div className="mb-2 flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge tone={catTone[c.category] ?? "slate"}>{c.category}</Badge>
                  <DifficultyBadge level={c.difficulty} />
                </div>
                <span className="shrink-0 text-sm font-semibold text-brand-300">+{c.xp} XP</span>
              </div>
              <h3 className="font-semibold text-white">{c.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{c.description}</p>
              <Button
                variant={done ? "secondary" : "primary"}
                size="sm"
                disabled={done}
                onClick={() => completeChallenge(c.id)}
                className="mt-4"
              >
                {done ? (
                  <><Icon name="CheckCircle2" className="h-4 w-4 text-accent-emerald" /> Completado</>
                ) : (
                  <>Marcar completado</>
                )}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
