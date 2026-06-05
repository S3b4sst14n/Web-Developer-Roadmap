"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { PROJECTS } from "@/lib/data/projects";
import { useProgress } from "@/lib/store/useProgress";
import { useHydrated } from "@/lib/store/useHydrated";
import { cn } from "@/lib/utils";
import type { Category, Difficulty } from "@/types";

const CATEGORIES: (Category | "Todos")[] = ["Todos", "HTML", "CSS", "JavaScript", "React", "Backend"];
const DIFFS: (Difficulty | "Todas")[] = ["Todas", "Principiante", "Intermedio", "Avanzado"];

export default function ProjectsPage() {
  const hydrated = useHydrated();
  const projectTasks = useProgress((s) => s.projectTasks);
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("Todos");
  const [diff, setDiff] = useState<(typeof DIFFS)[number]>("Todas");

  const filtered = PROJECTS.filter(
    (p) => (cat === "Todos" || p.category === cat) && (diff === "Todas" || p.difficulty === diff)
  );

  const completedCount = hydrated
    ? PROJECTS.filter((p) => (projectTasks[p.id]?.length ?? 0) === p.checklist.length).length
    : 0;

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Centro de proyectos"
        description="Aprende construyendo. Cada proyecto tiene objetivos, requisitos y un checklist que suma XP."
        icon={<Icon name="FolderKanban" className="h-6 w-6" />}
        actions={<Badge tone="emerald">{completedCount}/{PROJECTS.length} completados</Badge>}
      />

      {/* filters */}
      <div className="mb-6 space-y-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                cat === c ? "border-brand-500 bg-brand-500/15 text-brand-200" : "border-border text-slate-400 hover:text-white"
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {DIFFS.map((d) => (
            <button
              key={d}
              onClick={() => setDiff(d)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs transition",
                diff === d ? "border-accent-cyan/60 bg-accent-cyan/10 text-accent-cyan" : "border-border text-slate-500 hover:text-white"
              )}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => {
          const done = hydrated ? (projectTasks[p.id]?.length ?? 0) : 0;
          const pct = Math.round((done / p.checklist.length) * 100);
          const complete = pct === 100;
          return (
            <Link key={p.id} href={`/proyectos/${p.id}`}>
              <Card hover className="flex h-full flex-col p-5">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <Badge tone="violet">{p.category}</Badge>
                  <DifficultyBadge level={p.difficulty} />
                </div>
                <h3 className="font-semibold text-white">{p.title}</h3>
                <p className="mt-1 line-clamp-2 flex-1 text-sm text-slate-400">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.technologies.slice(0, 3).map((t) => (
                    <span key={t} className="chip text-[10px]">{t}</span>
                  ))}
                </div>
                <div className="mt-4">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className={complete ? "text-accent-emerald" : "text-slate-500"}>
                      {complete ? "✓ Completado" : `${done}/${p.checklist.length} tareas`}
                    </span>
                    <span className="text-brand-300">+{p.xp} XP</span>
                  </div>
                  <ProgressBar size="sm" value={pct} />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
