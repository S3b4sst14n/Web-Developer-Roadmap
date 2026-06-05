"use client";

import { useMemo } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { StatTile } from "@/components/dashboard/StatTile";
import {
  useProgress,
  computeXp,
  snapshot,
  levelProgress,
} from "@/lib/store/useProgress";
import { useHydrated } from "@/lib/store/useHydrated";
import { ROADMAP, ALL_SKILL_IDS } from "@/lib/data/roadmap";
import { PROJECTS } from "@/lib/data/projects";
import { CHALLENGES } from "@/lib/data/challenges";
import { rankFor } from "@/lib/gamification";

function lastNDays(n: number): string[] {
  const out: string[] = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

const PIE_COLORS = ["#6366f1", "#22d3ee", "#a855f7", "#34d399"];

export default function StatsPage() {
  const hydrated = useHydrated();
  const state = useProgress();
  const snap = useMemo(() => snapshot(state), [state]);
  const xp = hydrated ? computeXp(state) : 0;
  const lp = levelProgress(xp);
  const rank = rankFor(lp.level);

  const days = useMemo(() => lastNDays(14), []);
  const chartData = useMemo(
    () =>
      days.map((d) => ({
        day: d.slice(5), // MM-DD
        horas: hydrated ? state.history[d]?.hours ?? 0 : 0,
        xp: hydrated ? state.history[d]?.xp ?? 0 : 0,
      })),
    [days, state.history, hydrated]
  );

  const completedLevels = hydrated
    ? ROADMAP.filter((l) => l.skills.every((s) => state.skills[s.id])).length
    : 0;

  const pieData = [
    { name: "Habilidades", value: snap.completedSkills, total: ALL_SKILL_IDS.length },
    { name: "Proyectos", value: snap.completedProjects, total: PROJECTS.length },
    { name: "Retos", value: snap.completedChallenges, total: CHALLENGES.length },
    { name: "Niveles", value: completedLevels, total: ROADMAP.length },
  ];

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Panel de estadísticas"
        description="Visualiza tu progreso real: horas, XP, proyectos, retos y tendencias en el tiempo."
        icon={<Icon name="BarChart3" className="h-6 w-6" />}
      />

      <div className="mb-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile icon="Clock" tone="cyan" label="Horas estudiadas" value={snap.studyHours} />
        <StatTile icon="GraduationCap" tone="brand" label="Habilidades" value={`${snap.completedSkills}/${ALL_SKILL_IDS.length}`} />
        <StatTile icon="FolderKanban" tone="violet" label="Proyectos" value={`${snap.completedProjects}/${PROJECTS.length}`} />
        <StatTile icon="Swords" tone="amber" label="Retos" value={`${snap.completedChallenges}/${CHALLENGES.length}`} />
      </div>

      <div className="mb-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile icon="Trophy" tone="amber" label="Nivel actual" value={lp.level} sub={rank.name} />
        <StatTile icon="Zap" tone="brand" label="XP acumulada" value={xp.toLocaleString()} />
        <StatTile icon="Flame" tone="rose" label="Racha actual" value={`${snap.streak} d`} sub={`Récord ${state.longestStreak} d`} />
        <StatTile icon="Map" tone="emerald" label="Niveles" value={`${completedLevels}/${ROADMAP.length}`} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* hours area chart */}
        <Card>
          <CardHeader className="pb-0">
            <h3 className="font-semibold text-white">Horas de estudio (14 días)</h3>
          </CardHeader>
          <CardBody className="pt-4">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={chartData} margin={{ left: -20, right: 5, top: 5 }}>
                <defs>
                  <linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: "#13131d", border: "1px solid #23232f", borderRadius: 12, color: "#fff" }}
                  labelStyle={{ color: "#94a3b8" }}
                />
                <Area type="monotone" dataKey="horas" stroke="#22d3ee" strokeWidth={2} fill="url(#hg)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        {/* xp bar chart */}
        <Card>
          <CardHeader className="pb-0">
            <h3 className="font-semibold text-white">XP ganada (14 días)</h3>
          </CardHeader>
          <CardBody className="pt-4">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={chartData} margin={{ left: -20, right: 5, top: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  cursor={{ fill: "rgba(99,102,241,0.08)" }}
                  contentStyle={{ background: "#13131d", border: "1px solid #23232f", borderRadius: 12, color: "#fff" }}
                  labelStyle={{ color: "#94a3b8" }}
                />
                <Bar dataKey="xp" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* completion donut */}
      <Card className="mt-4">
        <CardHeader className="pb-0">
          <h3 className="font-semibold text-white">Distribución de completado</h3>
        </CardHeader>
        <CardBody className="grid items-center gap-6 pt-4 sm:grid-cols-2">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3}>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#13131d", border: "1px solid #23232f", borderRadius: 12, color: "#fff" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-3">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full" style={{ background: PIE_COLORS[i] }} />
                <span className="flex-1 text-sm text-slate-300">{d.name}</span>
                <span className="text-sm font-semibold text-white">{d.value}<span className="text-slate-500">/{d.total}</span></span>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
