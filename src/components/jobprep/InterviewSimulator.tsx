"use client";

import { useState } from "react";
import { INTERVIEW_QUESTIONS } from "@/lib/data/interview";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";

export function InterviewSimulator() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const q = INTERVIEW_QUESTIONS[index];

  const next = (step: number) => {
    setRevealed(false);
    setIndex((i) => (i + step + INTERVIEW_QUESTIONS.length) % INTERVIEW_QUESTIONS.length);
  };

  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <Badge tone="brand">{q.category}</Badge>
        <span className="text-xs text-slate-500">
          Pregunta {index + 1} de {INTERVIEW_QUESTIONS.length}
        </span>
      </div>

      <div className="min-h-[180px] rounded-2xl border border-border bg-bg-soft p-6">
        <div className="flex items-start gap-3">
          <Icon name="MessageCircleQuestion" className="mt-0.5 h-5 w-5 shrink-0 text-brand-300" />
          <p className="text-lg font-medium text-white">{q.question}</p>
        </div>

        {revealed ? (
          <div className="mt-4 animate-fade-up border-t border-border pt-4">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-accent-emerald">
              <Icon name="Lightbulb" className="h-3.5 w-3.5" /> Respuesta sugerida
            </div>
            <p className="text-sm leading-relaxed text-slate-300">{q.answer}</p>
          </div>
        ) : (
          <button
            onClick={() => setRevealed(true)}
            className="mt-6 flex items-center gap-2 text-sm font-medium text-brand-300 hover:text-brand-200"
          >
            <Icon name="Eye" className="h-4 w-4" /> Mostrar respuesta
          </button>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => next(-1)}>
          <Icon name="ChevronLeft" className="h-4 w-4" /> Anterior
        </Button>
        <Button variant="ghost" size="sm" onClick={() => next(1)}>
          Siguiente <Icon name="ChevronRight" className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}
