"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { RoadmapTimeline } from "@/components/roadmap/RoadmapTimeline";
import { ROADMAP } from "@/lib/data/roadmap";
import { useProgress, overallPercent } from "@/lib/store/useProgress";
import { useHydrated } from "@/lib/store/useHydrated";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

export default function RoadmapPage() {
  const hydrated = useHydrated();
  const state = useProgress();
  const overall = hydrated ? overallPercent(state) : 0;
  const completedLevels = hydrated
    ? ROADMAP.filter((l) => l.skills.every((s) => state.skills[s.id])).length
    : 0;

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Roadmap"
        description="Tu camino completo de 20 niveles, desde los fundamentos de internet hasta el nivel profesional."
        icon={<Icon name="Map" className="h-6 w-6" />}
      />

      <Card className="mb-6 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm text-slate-400">Progreso del roadmap</div>
            <div className="text-2xl font-bold text-white">
              {completedLevels}<span className="text-slate-500">/{ROADMAP.length}</span>{" "}
              <span className="text-base font-normal text-slate-400">niveles completados</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold gradient-text">{overall}%</div>
            <div className="text-xs text-slate-500">general</div>
          </div>
        </div>
        <ProgressBar value={overall} className="mt-4" />
      </Card>

      <RoadmapTimeline />
    </div>
  );
}
