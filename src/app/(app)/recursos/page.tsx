"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { RESOURCES } from "@/lib/data/resources";
import { cn } from "@/lib/utils";
import type { ResourceType } from "@/types";

const TYPES: (ResourceType | "Todos")[] = [
  "Todos", "Documentación", "Curso", "Artículo", "Libro", "Video", "Canal de YouTube",
];

const typeIcon: Record<string, string> = {
  Documentación: "FileText",
  Curso: "GraduationCap",
  Artículo: "Newspaper",
  Libro: "BookOpen",
  Video: "PlayCircle",
  "Canal de YouTube": "Youtube",
};

export default function ResourcesPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<(typeof TYPES)[number]>("Todos");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCES.filter((r) => {
      const matchType = type === "Todos" || r.type === type;
      const matchQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [query, type]);

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Centro de recursos"
        description="Documentación oficial, cursos, libros y canales curados. Todo lo que necesitas para profundizar."
        icon={<Icon name="Library" className="h-6 w-6" />}
      />

      {/* search */}
      <div className="mb-4 relative">
        <Icon name="Search" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar recursos por nombre, tema o tecnología..."
          className="input pl-10"
        />
      </div>

      {/* type filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        {TYPES.map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
              type === t ? "border-brand-500 bg-brand-500/15 text-brand-200" : "border-border text-slate-400 hover:text-white"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card className="p-10 text-center text-slate-400">
          <Icon name="SearchX" className="mx-auto mb-3 h-8 w-8 text-slate-600" />
          No se encontraron recursos con esos criterios.
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer">
              <Card hover className="flex h-full flex-col p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500/10 text-brand-300">
                    <Icon name={typeIcon[r.type] ?? "Link"} className="h-4 w-4" />
                  </span>
                  {r.free ? <Badge tone="emerald">Gratis</Badge> : <Badge tone="amber">De pago</Badge>}
                </div>
                <h3 className="flex items-center gap-1.5 font-semibold text-white">
                  {r.title}
                  <Icon name="ExternalLink" className="h-3.5 w-3.5 text-slate-600" />
                </h3>
                <p className="mt-1 flex-1 text-sm text-slate-400">{r.description}</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="chip text-[10px]">{r.type}</span>
                  <span className="chip text-[10px]">{r.category}</span>
                </div>
              </Card>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
