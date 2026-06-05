"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { ROADMAP, getLevel } from "@/lib/data/roadmap";
import { getResource } from "@/lib/data/resources";
import { getProject } from "@/lib/data/projects";
import { useProgress } from "@/lib/store/useProgress";
import { useHydrated } from "@/lib/store/useHydrated";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { XP } from "@/lib/gamification";

export default function LevelDetailPage() {
  const params = useParams<{ level: string }>();
  const hydrated = useHydrated();
  const skills = useProgress((s) => s.skills);
  const toggleSkill = useProgress((s) => s.toggleSkill);

  const level = getLevel(params.level);
  if (!level) return notFound();

  const prev = ROADMAP.find((l) => l.id === level.id - 1);
  const next = ROADMAP.find((l) => l.id === level.id + 1);
  const done = hydrated ? level.skills.filter((s) => skills[s.id]).length : 0;
  const pct = Math.round((done / level.skills.length) * 100);

  const resources = level.resources.map(getResource).filter(Boolean);
  const projects = level.suggestedProjects.map(getProject).filter(Boolean);

  return (
    <div className="animate-fade-up">
      {/* breadcrumb */}
      <Link href="/roadmap" className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white">
        <Icon name="ChevronLeft" className="h-4 w-4" /> Volver al roadmap
      </Link>

      {/* hero */}
      <Card className="mb-6 overflow-hidden">
        <div className="flex flex-col gap-4 bg-gradient-to-br from-brand-600/15 to-transparent p-6 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-cyan text-white shadow-glow">
            <Icon name={level.icon} className="h-8 w-8" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Badge tone="brand">Nivel {level.id}</Badge>
              <span className="text-xs text-slate-400">
                <Icon name="Clock" className="mr-1 inline h-3 w-3" />
                {level.estimatedTime}
              </span>
            </div>
            <h1 className="mt-1.5 text-2xl font-bold text-white">{level.title}</h1>
            <p className="mt-1 text-sm text-slate-400">{level.description}</p>
          </div>
        </div>
        <CardBody>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Avance del nivel</span>
            <span className="font-semibold text-white">{done}/{level.skills.length} · {pct}%</span>
          </div>
          <ProgressBar value={pct} className="mt-2" />
        </CardBody>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* skills checklist */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-0">
              <h2 className="flex items-center gap-2 font-semibold text-white">
                <Icon name="ListChecks" className="h-5 w-5 text-brand-300" />
                Habilidades a dominar
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Marca cada habilidad al dominarla. Cada una suma +{XP.skill} XP.
              </p>
            </CardHeader>
            <CardBody className="space-y-2 pt-4">
              {level.skills.map((skill) => {
                const checked = hydrated && !!skills[skill.id];
                return (
                  <button
                    key={skill.id}
                    onClick={() => toggleSkill(skill.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                      checked
                        ? "border-accent-emerald/40 bg-accent-emerald/5"
                        : "border-border bg-bg-soft hover:border-brand-600/40"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                        checked
                          ? "border-accent-emerald bg-accent-emerald text-bg"
                          : "border-slate-600"
                      }`}
                    >
                      {checked && <Icon name="Check" className="h-3.5 w-3.5" />}
                    </span>
                    <span className={`text-sm ${checked ? "text-slate-400 line-through" : "text-slate-200"}`}>
                      {skill.label}
                    </span>
                  </button>
                );
              })}
            </CardBody>
          </Card>

          {/* suggested projects */}
          {projects.length > 0 && (
            <Card className="mt-6">
              <CardHeader className="pb-0">
                <h2 className="flex items-center gap-2 font-semibold text-white">
                  <Icon name="FolderKanban" className="h-5 w-5 text-accent-violet" />
                  Proyectos sugeridos
                </h2>
              </CardHeader>
              <CardBody className="grid gap-3 pt-4 sm:grid-cols-2">
                {projects.map((p) => (
                  <Link
                    key={p!.id}
                    href={`/proyectos/${p!.id}`}
                    className="group rounded-xl border border-border bg-bg-soft p-4 transition hover:border-brand-600/40"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-white group-hover:text-brand-200">{p!.title}</span>
                      <DifficultyBadge level={p!.difficulty} />
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-400">{p!.description}</p>
                  </Link>
                ))}
              </CardBody>
            </Card>
          )}
        </div>

        {/* sidebar: resources + nav */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-0">
              <h2 className="flex items-center gap-2 font-semibold text-white">
                <Icon name="Library" className="h-5 w-5 text-accent-cyan" />
                Recursos recomendados
              </h2>
            </CardHeader>
            <CardBody className="space-y-2 pt-4">
              {resources.length === 0 && (
                <p className="text-sm text-slate-500">Sin recursos específicos para este nivel.</p>
              )}
              {resources.map((r) => (
                <a
                  key={r!.id}
                  href={r!.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border bg-bg-soft p-3 transition hover:border-brand-600/40"
                >
                  <Icon name="ExternalLink" className="h-4 w-4 shrink-0 text-slate-500" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-white">{r!.title}</div>
                    <div className="text-[11px] text-slate-500">{r!.type}</div>
                  </div>
                </a>
              ))}
            </CardBody>
          </Card>

          {/* prev/next */}
          <div className="flex gap-3">
            {prev ? (
              <Link href={`/roadmap/${prev.slug}`} className="flex-1">
                <Button variant="outline" className="w-full justify-start">
                  <Icon name="ChevronLeft" className="h-4 w-4" /> {prev.shortTitle}
                </Button>
              </Link>
            ) : (
              <div className="flex-1" />
            )}
            {next && (
              <Link href={`/roadmap/${next.slug}`} className="flex-1">
                <Button className="w-full justify-end">
                  {next.shortTitle} <Icon name="ChevronRight" className="h-4 w-4" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
