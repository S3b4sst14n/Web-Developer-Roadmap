import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Web Developer Roadmap — De cero a profesional",
  description:
    "Plataforma para aprender desarrollo web desde cero hasta nivel profesional: roadmap interactivo, proyectos, retos, XP, mentor IA y preparación laboral.",
  keywords: ["desarrollo web", "roadmap", "aprender a programar", "react", "next.js", "frontend", "backend"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${mono.variable} dark`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
