"use client";

import { useState } from "react";
import { useProgress } from "@/lib/store/useProgress";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";

const PERKS = [
  { icon: "Map", text: "Roadmap de 20 niveles, de cero a profesional" },
  { icon: "Zap", text: "Gana XP, sube de nivel y mantén tu racha" },
  { icon: "FolderKanban", text: "Proyectos reales con checklist de avance" },
  { icon: "Sparkles", text: "Mentor IA disponible 24/7" },
];

export function Onboarding() {
  const completeOnboarding = useProgress((s) => s.completeOnboarding);
  const [name, setName] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 p-4 backdrop-blur-xl">
      <div className="card w-full max-w-md animate-fade-up overflow-hidden">
        <div className="relative bg-gradient-to-br from-brand-600/20 to-accent-cyan/10 p-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-cyan shadow-glow">
            <Icon name="Rocket" className="h-7 w-7 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white">Bienvenido a DevRoadmap</h2>
          <p className="mt-1 text-sm text-slate-400">
            Tu camino para convertirte en desarrollador web profesional empieza aquí.
          </p>
        </div>

        <div className="space-y-3 p-6">
          <ul className="space-y-2.5">
            {PERKS.map((p) => (
              <li key={p.text} className="flex items-center gap-3 text-sm text-slate-300">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10 text-brand-300">
                  <Icon name={p.icon} className="h-4 w-4" />
                </span>
                {p.text}
              </li>
            ))}
          </ul>

          <form
            className="pt-2"
            onSubmit={(e) => {
              e.preventDefault();
              completeOnboarding(name);
            }}
          >
            <label className="mb-1.5 block text-xs font-medium text-slate-400">
              ¿Cómo te llamas?
            </label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              className="input mb-3"
            />
            <Button type="submit" size="lg" className="w-full">
              Empezar mi camino
              <Icon name="ArrowRight" className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
