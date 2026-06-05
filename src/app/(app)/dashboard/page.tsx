"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Ring } from "@/components/ui/Ring";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { StatTile } from "@/components/dashboard/StatTile";
import { Badge } from "@/components/ui/Badge";
import {
  useProgress,
  computeXp,
  snapshot,
  overallPercent,
  levelProgress,
} from "@/lib/store/useProgress";
import { useHydrated } from "@/lib/store/useHydrated";
import { ROADMAP } from "@/lib/data/roadmap";
import { challengesByFrequency } from "@/lib/data/challenges";
import { rankFor, unlockedAchievements, ACHIEVEMENTS } from "@/lib/gamification";

export default function DashboardPage() {
  const hydrated = useHydrated();
  const state = useProgress();
  const logStudy = useProgress((s) => s.logStudy);
  const completeChallenge = useProgress((s) => s.completeChallenge);
  const [hours, setHours] = useState("1");

  const snap = useMemo(() => snapshot(state), [state]);
  const xp = hydrated ? computeXp(state) : 0;
  const lp = levelProgress(xp);
  const rank = rankFor(lp.level);
  const overall = hydrated ? overallPercent(state) : 0;
  const unlocked = hydrated ? unlockedAchievements(snap) : [];

  // Next level to work on
  const nextLevel = useMemo(() => {
    return (
      ROADMAP.find((lvl) => lvl.skills.some((sk) => !state.skills[sk.id])) ?? ROADMAP[ROADMAP.length - 1]
    );
  }, [state.skills]);

  const nextLevelDone = nextLevel.skills.filter((s) => state.skills[s.id]).length;

  // Daily challenge (first uncompleted daily)
  const dailies = challengesByFrequency("Diario");
  const todayChallenge = dailies.find((c) => !state.challenges[c.id]) ?? dailies[0];
  const challengeDone = hydrated && !!state.challenges[todayChallenge.id];

  const name = hydrated && state.name ? state.name : "Developer";

  return (
    <div className="animate-fade-up">
      <PageHeader
        title={`Hola, ${name} 👋`}
        description="Este es tu centro de mando. Sigue avanzando, un paso a la vez."
        icon={<Icon name="LayoutDashboard" className="h-6 w-6" />}
      />

      {/* Hero row: level + overall + streak */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Level card */}
        <Card className="flex items-center gap-5 p-6 lg:col-span-1">
          <Ring
            value={lp.ratio * 100}
            label={<span className="text-2xl font-extrabold text-white">{lp.level}</span>}
            sub={<span className="text-[10px] uppercase tracking-wider text-slate-500">nivel</span>}
          />
          <div>
            <div className={`text-sm font-semibold ${rank.color}`}>{rank.name}</div>
            <div className="mt-0.5 text-xs text-slate-400">{xp.toLocaleString()} XP totales</div>
            <div className="mt-2 text-xs text-slate-500">
              {Math.max(0, lp.needed - lp.intoLevel)} XP para nivel {lp.level + 1}
            </div>
          </div>
        </Card>

        {/* Overall progress */}
        <Card className="p-6 lg:col-span-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-semibold text-white">Progreso general</span>
            <span className="text-2xl font-bold gradient-text">{overall}%</span>
          </div>
          <ProgressBar value={overall} />
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="text-lg font-bold text-white">{snap.completedSkills}</div>
              <div className="text-[11px] text-slate-500">habilidades</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">{snap.completedProjects}</div>
              <div className="text-[11px] text-slate-500">proyectos</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">{snap.completedChallenges}</div>
              <div className="text-[11px] text-slate-500">retos</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Stat tiles */}
      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile icon="Flame" tone="amber" label="Racha actual" value={`${snap.streak} ${snap.streak === 1 ? "día" : "días"}`} sub={`Récord: ${state.longestStreak} días`} />
        <StatTile icon="Clock" tone="cyan" label="Horas estudiadas" value={snap.studyHours} sub="Sigue sumando" />
        <StatTile icon="Trophy" tone="violet" label="Logros" value={`${unlocked.length}/${ACHIEVEMENTS.length}`} sub="Desbloqueados" />
        <StatTile icon="Zap" tone="brand" label="XP total" value={xp.toLocaleString()} sub={`Nivel ${lp.level}`} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Continue learning */}
        <Card className="p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-white">Continúa aprendiendo</h3>
            <Badge tone="brand">Nivel {nextLevel.id}</Badge>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-300">
              <Icon name={nextLevel.icon} className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-white">{nextLevel.title}</div>
              <p className="mt-0.5 line-clamp-2 text-sm text-slate-400">{nextLevel.description}</p>
              <div className="mt-3">
                <div className="mb-1 flex justify-between text-xs text-slate-500">
                  <span>{nextLevelDone}/{nextLevel.skills.length} habilidades</span>
                  <span>{Math.round((nextLevelDone / nextLevel.skills.length) * 100)}%</span>
                </div>
                <ProgressBar size="sm" value={(nextLevelDone / nextLevel.skills.length) * 100} />
              </div>
            </div>
          </div>
          <Link href={`/roadmap/${nextLevel.slug}`}>
            <Button className="mt-4 w-full sm:w-auto">
              Continuar nivel <Icon name="ArrowRight" className="h-4 w-4" />
            </Button>
          </Link>
        </Card>

        {/* Daily challenge + study logger */}
        <div className="space-y-4">
          <Card className="p-5">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
              <Icon name="Swords" className="h-4 w-4 text-accent-amber" /> Reto del día
            </div>
            <div className="text-sm font-medium text-white">{todayChallenge.title}</div>
            <p className="mt-1 line-clamp-2 text-xs text-slate-400">{todayChallenge.description}</p>
            <Button
              variant={challengeDone ? "secondary" : "primary"}
              size="sm"
              disabled={challengeDone}
              onClick={() => completeChallenge(todayChallenge.id)}
              className="mt-3 w-full"
            >
              {challengeDone ? (
                <>
                  <Icon name="Check" className="h-4 w-4" /> Completado (+{todayChallenge.xp} XP)
                </>
              ) : (
                <>Completar (+{todayChallenge.xp} XP)</>
              )}
            </Button>
          </Card>

          <Card className="p-5">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
              <Icon name="Clock" className="h-4 w-4 text-accent-cyan" /> Registrar estudio
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0.5}
                step={0.5}
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                className="input flex-1"
              />
              <span className="text-sm text-slate-400">h</span>
              <Button
                size="sm"
                onClick={() => {
                  const h = parseFloat(hours);
                  if (h > 0) logStudy(h);
                }}
              >
                Sumar
              </Button>
            </div>
            <p className="mt-2 text-[11px] text-slate-500">Mantén tu racha registrando actividad diaria.</p>
          </Card>
        </div>
      </div>

      {/* Achievements preview */}
      <Card className="mt-4 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-white">Logros</h3>
          <span className="text-xs text-slate-500">{unlocked.length} de {ACHIEVEMENTS.length}</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {ACHIEVEMENTS.map((a) => {
            const got = unlocked.some((u) => u.id === a.id);
            return (
              <div
                key={a.id}
                className={`flex flex-col items-center rounded-xl border p-3 text-center transition ${
                  got ? "border-brand-500/40 bg-brand-500/5" : "border-border bg-bg-soft opacity-50"
                }`}
                title={a.description}
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${got ? "bg-gradient-to-br from-brand-500 to-accent-cyan text-white" : "bg-white/5 text-slate-500"}`}>
                  <Icon name={got ? a.icon : "Lock"} className="h-5 w-5" />
                </div>
                <div className="mt-2 text-xs font-medium text-white">{a.title}</div>
                <div className="text-[10px] text-slate-500">{a.description}</div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
