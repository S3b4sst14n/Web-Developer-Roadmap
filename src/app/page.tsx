import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ROADMAP } from "@/lib/data/roadmap";
import { PROJECTS } from "@/lib/data/projects";
import { CHALLENGES } from "@/lib/data/challenges";
import { RESOURCES } from "@/lib/data/resources";

const FEATURES = [
  { icon: "Map", title: "Roadmap interactivo", desc: "20 niveles guiados, de los fundamentos de internet al nivel profesional." },
  { icon: "Zap", title: "Sistema de XP", desc: "Gana experiencia, sube de nivel, desbloquea logros y mantén tu racha." },
  { icon: "FolderKanban", title: "Centro de proyectos", desc: "Proyectos reales con objetivos, requisitos y checklist de avance." },
  { icon: "Swords", title: "Retos diarios", desc: "Retos diarios, semanales y mensuales por categoría." },
  { icon: "Library", title: "Centro de recursos", desc: "Documentación, cursos, libros y canales curados y filtrables." },
  { icon: "BriefcaseBusiness", title: "Preparación laboral", desc: "CV, LinkedIn, simulador de entrevistas y retos tipo LeetCode." },
  { icon: "BarChart3", title: "Estadísticas", desc: "Horas, proyectos, retos y gráficas de tu progreso real." },
  { icon: "Sparkles", title: "Mentor IA", desc: "Un chat experto que explica, corrige errores y crea planes de estudio." },
];

const stats = [
  { value: ROADMAP.length, label: "niveles" },
  { value: PROJECTS.length, label: "proyectos" },
  { value: CHALLENGES.length, label: "retos" },
  { value: RESOURCES.length, label: "recursos" },
];

export default function Landing() {
  return (
    <div className="relative overflow-hidden">
      {/* faint grid bg */}
      <div className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:42px_42px] opacity-[0.4] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      {/* Nav */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-cyan shadow-glow">
            <Icon name="CodeXml" className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-white">DevRoadmap</span>
        </div>
        <Link
          href="/dashboard"
          className="btn h-9 bg-bg-elevated px-4 text-sm text-white border border-border hover:border-brand-600/50"
        >
          Entrar
        </Link>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-4xl px-5 pb-16 pt-16 text-center sm:pt-24">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-medium text-brand-200">
          <Icon name="Sparkles" className="h-3.5 w-3.5" />
          Tu plataforma todo-en-uno para aprender desarrollo web
        </div>
        <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
          De <span className="gradient-text">cero a desarrollador</span> web profesional
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base text-slate-400 sm:text-lg">
          Aprende, practica, mide tu progreso y construye un portafolio que impresione.
          Un camino claro, gamificado y con un mentor IA a tu lado.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/dashboard" className="btn h-12 bg-gradient-to-r from-brand-600 to-brand-500 px-7 text-base text-white shadow-glow hover:from-brand-500 hover:to-brand-400">
            Empezar gratis
            <Icon name="ArrowRight" className="h-5 w-5" />
          </Link>
          <Link href="/roadmap" className="btn h-12 border border-border px-7 text-base text-slate-200 hover:bg-white/5">
            Ver el roadmap
          </Link>
        </div>

        {/* stats */}
        <div className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="card p-4">
              <div className="text-2xl font-bold text-white">{s.value}+</div>
              <div className="text-xs uppercase tracking-wide text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-24">
        <h2 className="mb-2 text-center text-2xl font-bold text-white sm:text-3xl">
          Todo lo que necesitas, en un solo lugar
        </h2>
        <p className="mb-10 text-center text-sm text-slate-400">
          Una experiencia premium pensada para llevarte hasta el nivel profesional.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="card card-hover p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-300">
                <Icon name={f.icon} className="h-5 w-5" />
              </div>
              <h3 className="mb-1 font-semibold text-white">{f.title}</h3>
              <p className="text-sm text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-brand-600/15 via-bg-card to-accent-cyan/10 p-8 text-center sm:p-12">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">¿Listo para empezar?</h3>
          <p className="mx-auto mt-2 max-w-xl text-slate-400">
            Tu progreso se guarda automáticamente en tu navegador. Sin registros, sin fricción.
          </p>
          <Link href="/dashboard" className="btn mt-6 h-12 bg-gradient-to-r from-brand-600 to-brand-500 px-7 text-base text-white shadow-glow hover:from-brand-500 hover:to-brand-400">
            Ir a mi dashboard
            <Icon name="ArrowRight" className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <footer className="relative z-10 border-t border-border py-6 text-center text-xs text-slate-600">
        Web Developer Roadmap · Construido con Next.js, TypeScript y Tailwind CSS
      </footer>
    </div>
  );
}
