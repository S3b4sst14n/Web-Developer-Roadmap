"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Badge, DifficultyBadge } from "@/components/ui/Badge";
import { InterviewSimulator } from "@/components/jobprep/InterviewSimulator";
import { INTERVIEW_QUESTIONS, LEET_PROBLEMS } from "@/lib/data/interview";
import { cn } from "@/lib/utils";

type Tab = "guias" | "simulador" | "preguntas" | "leetcode";

const TABS: { key: Tab; label: string; icon: string }[] = [
  { key: "guias", label: "Guías", icon: "BookMarked" },
  { key: "simulador", label: "Simulador", icon: "Mic" },
  { key: "preguntas", label: "Preguntas frecuentes", icon: "MessagesSquare" },
  { key: "leetcode", label: "Retos LeetCode", icon: "Code2" },
];

const toneClass: Record<string, string> = {
  brand: "bg-brand-500/10 text-brand-300",
  cyan: "bg-accent-cyan/10 text-accent-cyan",
  violet: "bg-accent-violet/10 text-accent-violet",
  emerald: "bg-accent-emerald/10 text-accent-emerald",
};

const GUIDES = [
  {
    icon: "FileText",
    title: "Creación de CV",
    tone: "brand",
    points: [
      "Una sola página, escaneable en 6 segundos.",
      "Empieza con un resumen de 2-3 líneas orientado a impacto.",
      "Verbos de acción + métricas: 'Reduje el tiempo de carga un 40%'.",
      "Optimizado para ATS: palabras clave de la oferta, sin tablas raras.",
      "Sección de proyectos con enlaces a demo y repositorio.",
    ],
  },
  {
    icon: "Linkedin",
    title: "Optimización de LinkedIn",
    tone: "cyan",
    points: [
      "Titular con rol + stack: 'Frontend Developer | React · TypeScript'.",
      "Foto profesional y banner personalizado.",
      "Sección 'Acerca de' en primera persona, con tu propuesta de valor.",
      "Destaca proyectos y publica sobre lo que aprendes.",
      "Pide recomendaciones y conecta con tu sector.",
    ],
  },
  {
    icon: "BriefcaseBusiness",
    title: "Portafolio profesional",
    tone: "violet",
    points: [
      "3-5 proyectos de calidad > muchos a medias.",
      "Cada proyecto: problema, solución, stack, demo y código.",
      "Diseño limpio, rápido y 100% responsive.",
      "Incluye un 'Sobre mí' y forma clara de contactarte.",
      "Despliega en producción (Vercel) con dominio propio.",
    ],
  },
  {
    icon: "Target",
    title: "Estrategia de búsqueda",
    tone: "emerald",
    points: [
      "Aplica a roles donde cumplas ~60% de los requisitos.",
      "Personaliza el CV para cada oferta importante.",
      "Practica hablar en voz alta de tus proyectos.",
      "Lleva registro de aplicaciones y haz seguimiento.",
      "Prepara preguntas para el entrevistador.",
    ],
  },
] as const;

export default function JobPrepPage() {
  const [tab, setTab] = useState<Tab>("guias");

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Preparación laboral"
        description="Conviértete en un candidato sólido: CV, LinkedIn, portafolio y práctica de entrevistas técnicas."
        icon={<Icon name="BriefcaseBusiness" className="h-6 w-6" />}
      />

      {/* tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition",
              tab === t.key ? "border-brand-500 bg-brand-500/10 text-white" : "border-border text-slate-400 hover:text-white"
            )}
          >
            <Icon name={t.icon} className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === "guias" && (
        <div className="grid gap-4 md:grid-cols-2">
          {GUIDES.map((g) => (
            <Card key={g.title}>
              <CardHeader className="pb-0">
                <h3 className="flex items-center gap-2 font-semibold text-white">
                  <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", toneClass[g.tone])}>
                    <Icon name={g.icon} className="h-4 w-4" />
                  </span>
                  {g.title}
                </h3>
              </CardHeader>
              <CardBody className="pt-3">
                <ul className="space-y-2">
                  {g.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-slate-300">
                      <Icon name="Check" className="mt-0.5 h-4 w-4 shrink-0 text-accent-emerald" /> {p}
                    </li>
                  ))}
                </ul>
              </CardBody>
            </Card>
          ))}
        </div>
      )}

      {tab === "simulador" && (
        <div className="mx-auto max-w-2xl">
          <p className="mb-4 text-center text-sm text-slate-400">
            Practica responder en voz alta antes de revelar la respuesta sugerida. Recorre las {INTERVIEW_QUESTIONS.length} preguntas.
          </p>
          <InterviewSimulator />
        </div>
      )}

      {tab === "preguntas" && (
        <div className="grid gap-3">
          {INTERVIEW_QUESTIONS.map((q) => (
            <details key={q.id} className="group rounded-2xl border border-border bg-bg-card p-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-medium text-white">
                  <Badge tone="brand">{q.category}</Badge>
                  {q.question}
                </span>
                <Icon name="ChevronDown" className="h-4 w-4 shrink-0 text-slate-500 transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-slate-300">{q.answer}</p>
            </details>
          ))}
        </div>
      )}

      {tab === "leetcode" && (
        <Card>
          <CardHeader className="pb-0">
            <h3 className="flex items-center gap-2 font-semibold text-white">
              <Icon name="Code2" className="h-5 w-5 text-accent-amber" /> Retos tipo LeetCode
            </h3>
            <p className="mt-1 text-sm text-slate-400">Problemas clásicos de entrevistas, ordenados por dificultad.</p>
          </CardHeader>
          <CardBody className="space-y-2 pt-4">
            {LEET_PROBLEMS.map((p, i) => (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-border bg-bg-soft p-3 transition hover:border-brand-600/40"
              >
                <span className="w-6 text-center text-xs font-mono text-slate-500">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-white">{p.title}</div>
                  <div className="text-[11px] text-slate-500">{p.topic}</div>
                </div>
                <DifficultyBadge level={p.difficulty} />
                <Icon name="ExternalLink" className="h-4 w-4 shrink-0 text-slate-600" />
              </a>
            ))}
          </CardBody>
        </Card>
      )}
    </div>
  );
}
