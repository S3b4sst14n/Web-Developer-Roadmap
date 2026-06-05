"use client";

import { useRef, useState, useEffect } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { Markdown } from "@/components/mentor/Markdown";
import { cn } from "@/lib/utils";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "Explícame qué es el DOM con un ejemplo",
  "¿Cuál es la diferencia entre let, const y var?",
  "Dame un plan de estudio para aprender React en 4 semanas",
  "Tengo un error 'undefined is not a function', ¿cómo lo depuro?",
];

const GREETING: Msg = {
  role: "assistant",
  content:
    "¡Hola! 👋 Soy tu **Mentor IA**. Puedo explicarte conceptos, resolver errores de código, proponerte ejercicios o crearte un plan de estudio.\n\n¿En qué quieres trabajar hoy?",
};

export default function MentorPage() {
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const next: Msg[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Send conversation without the canned greeting
        body: JSON.stringify({ messages: next.filter((m) => m !== GREETING) }),
      });
      const data = await res.json();
      const reply = data.reply ?? data.error ?? "No pude responder ahora mismo.";
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "⚠️ Error de red. Revisa tu conexión e inténtalo de nuevo." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Mentor IA"
        description="Tu mentor de programación disponible 24/7. Pregunta, depura errores y diseña tu plan de estudio."
        icon={<Icon name="Sparkles" className="h-6 w-6" />}
      />

      <div className="flex h-[calc(100vh-15rem)] min-h-[500px] flex-col overflow-hidden rounded-2xl border border-border bg-bg-card">
        {/* messages */}
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {messages.map((m, i) => (
            <div key={i} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                  m.role === "assistant"
                    ? "bg-gradient-to-br from-brand-500 to-accent-cyan text-white"
                    : "bg-bg-elevated text-slate-300"
                )}
              >
                <Icon name={m.role === "assistant" ? "Sparkles" : "User"} className="h-4 w-4" />
              </div>
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2.5",
                  m.role === "assistant"
                    ? "border border-border bg-bg-soft"
                    : "bg-brand-600/20 border border-brand-500/30"
                )}
              >
                <Markdown content={m.content} />
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-cyan text-white">
                <Icon name="Sparkles" className="h-4 w-4" />
              </div>
              <div className="flex items-center gap-1.5 rounded-2xl border border-border bg-bg-soft px-4 py-3">
                <span className="h-2 w-2 animate-bounce rounded-full bg-slate-500 [animation-delay:-0.3s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-slate-500 [animation-delay:-0.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-slate-500" />
              </div>
            </div>
          )}
        </div>

        {/* suggestions (only before first user message) */}
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 px-4 pb-3 sm:px-6">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-full border border-border bg-bg-soft px-3 py-1.5 text-xs text-slate-300 transition hover:border-brand-600/50 hover:text-white"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-end gap-2 border-t border-border p-3 sm:p-4"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            placeholder="Escribe tu pregunta... (Enter para enviar, Shift+Enter para nueva línea)"
            rows={1}
            className="input max-h-32 flex-1 resize-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="btn h-11 w-11 shrink-0 bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-glow disabled:opacity-40"
            aria-label="Enviar"
          >
            <Icon name="Send" className="h-5 w-5" />
          </button>
        </form>
      </div>

      <p className="mt-3 text-center text-xs text-slate-600">
        El Mentor IA usa la API de Claude. Sin una clave configurada, responde en modo demo.
      </p>
    </div>
  );
}
