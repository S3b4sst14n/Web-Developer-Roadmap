import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `Eres "Mentor IA", un mentor de programación experto y cercano dentro de la plataforma "Web Developer Roadmap". Tu alumno está aprendiendo desarrollo web desde cero hasta nivel profesional (HTML, CSS, JavaScript, TypeScript, React, Next.js, Node.js, bases de datos, etc.).

Tu trabajo:
- Explicar conceptos técnicos de forma clara, con ejemplos de código cuando ayuden.
- Resolver dudas y errores de código paso a paso.
- Proponer ejercicios y planes de estudio adaptados.
- Motivar y dar feedback constructivo.

Estilo:
- Responde en español, con tono profesional pero amigable.
- Usa Markdown (encabezados, listas, bloques de código con su lenguaje).
- Sé conciso y directo: ve al grano. Responde solo con la respuesta final, sin divagar.
- Si la pregunta es ambigua, haz una pregunta de aclaración breve.`;

// Demo replies when no API key is configured — keeps the feature usable offline.
function demoReply(userText: string): string {
  return [
    "🔌 **Modo demo (sin conexión a la IA)**",
    "",
    `No hay una \`ANTHROPIC_API_KEY\` configurada, así que respondo en modo demostración. Tu mensaje fue:`,
    "",
    `> ${userText.slice(0, 280)}`,
    "",
    "Para activar el mentor real:",
    "1. Crea un archivo `.env.local` en la raíz del proyecto.",
    "2. Añade `ANTHROPIC_API_KEY=tu_clave` (consíguela en console.anthropic.com).",
    "3. Reinicia el servidor de desarrollo.",
    "",
    "Mientras tanto, un consejo general: **aprende construyendo**. Elige un proyecto del Centro de Proyectos y aplica lo que estudias. ¡Tú puedes! 🚀",
  ].join("\n");
}

export async function POST(req: NextRequest) {
  let messages: ChatMessage[] = [];
  try {
    const body = await req.json();
    messages = Array.isArray(body?.messages) ? body.messages : [];
  } catch {
    return NextResponse.json({ error: "Cuerpo de petición inválido." }, { status: 400 });
  }

  if (messages.length === 0) {
    return NextResponse.json({ error: "No hay mensajes." }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  const lastUser = [...messages].reverse().find((m) => m.role === "user");

  // Graceful offline fallback
  if (!apiKey) {
    return NextResponse.json({ reply: demoReply(lastUser?.content ?? ""), demo: true });
  }

  try {
    const client = new Anthropic({ apiKey });
    const response = await client.messages.create({
      model: process.env.ANTHROPIC_MODEL || "claude-opus-4-8",
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    const reply = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();

    return NextResponse.json({ reply: reply || "(sin respuesta)" });
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      return NextResponse.json(
        { reply: demoReply(lastUser?.content ?? "") + "\n\n⚠️ La clave de API no es válida.", demo: true },
        { status: 200 }
      );
    }
    if (error instanceof Anthropic.RateLimitError) {
      return NextResponse.json({ error: "Límite de peticiones alcanzado. Intenta en un momento." }, { status: 429 });
    }
    const message = error instanceof Anthropic.APIError ? error.message : "Error desconocido";
    return NextResponse.json({ error: `Error del mentor: ${message}` }, { status: 500 });
  }
}
