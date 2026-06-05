"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { getProject } from "@/lib/data/projects";
import { useProgress } from "@/lib/store/useProgress";
import { useHydrated } from "@/lib/store/useHydrated";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const hydrated = useHydrated();
  const projectTasks = useProgress((s) => s.projectTasks);
  const toggleProjectTask = useProgress((s) => s.toggleProjectTask);

  const project = getProject(params.id);
  if (!project) return notFound();

  const doneTasks = hydrated ? projectTasks[project.id] ?? [] : [];
  const pct = Math.round((doneTasks.length / project.checklist.length) * 100);
  const complete = pct === 100;

  return (
    <div className="animate-fade-up">
      <Link href="/proyectos" className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white">
        <Icon name="ChevronLeft" className="h-4 w-4" /> Volver a proyectos
      </Link>

      <Card className="mb-6 overflow-hidden">
        <div className="bg-gradient-to-br from-accent-violet/15 to-transparent p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="violet">{project.category}</Badge>
            <DifficultyBadge level={project.difficulty} />
            <Badge tone="brand">+{project.xp} XP</Badge>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-white">{project.title}</h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">{project.description}</p>
        </div>
        <CardBody>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Progreso</span>
            <span className={`font-semibold ${complete ? "text-accent-emerald" : "text-white"}`}>
              {complete ? "✓ Completado" : `${doneTasks.length}/${project.checklist.length}`}
            </span>
          </div>
          <ProgressBar value={pct} className="mt-2" />
        </CardBody>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* checklist */}
          <Card>
            <CardHeader className="pb-0">
              <h2 className="flex items-center gap-2 font-semibold text-white">
                <Icon name="ListChecks" className="h-5 w-5 text-brand-300" /> Checklist de completado
              </h2>
            </CardHeader>
            <CardBody className="space-y-2 pt-4">
              {project.checklist.map((task) => {
                const checked = doneTasks.includes(task.id);
                return (
                  <button
                    key={task.id}
                    onClick={() => toggleProjectTask(project.id, task.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                      checked ? "border-accent-emerald/40 bg-accent-emerald/5" : "border-border bg-bg-soft hover:border-brand-600/40"
                    }`}
                  >
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${checked ? "border-accent-emerald bg-accent-emerald text-bg" : "border-slate-600"}`}>
                      {checked && <Icon name="Check" className="h-3.5 w-3.5" />}
                    </span>
                    <span className={`text-sm ${checked ? "text-slate-400 line-through" : "text-slate-200"}`}>{task.label}</span>
                  </button>
                );
              })}
            </CardBody>
          </Card>

          {/* requirements */}
          <Card>
            <CardHeader className="pb-0">
              <h2 className="flex items-center gap-2 font-semibold text-white">
                <Icon name="ClipboardList" className="h-5 w-5 text-accent-amber" /> Requisitos
              </h2>
            </CardHeader>
            <CardBody className="pt-4">
              <ul className="space-y-2">
                {project.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-2 text-sm text-slate-300">
                    <Icon name="Dot" className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /> {r}
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-0">
              <h2 className="flex items-center gap-2 font-semibold text-white">
                <Icon name="Target" className="h-5 w-5 text-accent-emerald" /> Objetivos
              </h2>
            </CardHeader>
            <CardBody className="pt-4">
              <ul className="space-y-2">
                {project.objectives.map((o) => (
                  <li key={o} className="flex items-start gap-2 text-sm text-slate-300">
                    <Icon name="Check" className="mt-0.5 h-4 w-4 shrink-0 text-accent-emerald" /> {o}
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>

          <Card>
            <CardHeader className="pb-0">
              <h2 className="flex items-center gap-2 font-semibold text-white">
                <Icon name="Cpu" className="h-5 w-5 text-accent-cyan" /> Tecnologías
              </h2>
            </CardHeader>
            <CardBody className="pt-4">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
