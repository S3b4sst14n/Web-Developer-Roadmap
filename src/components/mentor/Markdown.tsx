"use client";

import React from "react";

/** Escape HTML to avoid injection before applying our minimal markdown. */
function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderInline(text: string) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code class="rounded bg-white/10 px-1.5 py-0.5 text-[0.85em] text-accent-cyan">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-white">$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

/** Minimal, safe markdown renderer: code fences, headings, lists, bold, inline code. */
export function Markdown({ content }: { content: string }) {
  const blocks: React.ReactNode[] = [];
  const lines = content.split("\n");
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith("```")) {
      const lang = line.trim().slice(3).trim();
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        code.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      blocks.push(
        <pre key={key++} className="my-2 overflow-x-auto rounded-xl border border-border bg-[#0b0b12] p-3 text-xs">
          {lang && <div className="mb-1 text-[10px] uppercase tracking-wide text-slate-500">{lang}</div>}
          <code className="font-mono text-slate-200">{code.join("\n")}</code>
        </pre>
      );
      continue;
    }

    // Headings
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      blocks.push(
        <p key={key++} className="mt-2 font-semibold text-white" dangerouslySetInnerHTML={{ __html: renderInline(h[2]) }} />
      );
      i++;
      continue;
    }

    // List items (collect consecutive)
    if (/^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && (/^\s*[-*]\s+/.test(lines[i]) || /^\s*\d+\.\s+/.test(lines[i]))) {
        items.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={key++} className="my-1.5 ml-4 list-disc space-y-1">
          {items.map((it, idx) => (
            <li key={idx} dangerouslySetInnerHTML={{ __html: renderInline(it) }} />
          ))}
        </ul>
      );
      continue;
    }

    // Blank line
    if (line.trim() === "") {
      i++;
      continue;
    }

    // Paragraph
    blocks.push(<p key={key++} className="my-1" dangerouslySetInnerHTML={{ __html: renderInline(line) }} />);
    i++;
  }

  return <div className="text-sm leading-relaxed text-slate-200">{blocks}</div>;
}
