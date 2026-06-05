import type { Achievement, ProgressSnapshot } from "@/types";

// XP awarded per action
export const XP = {
  skill: 50,
  project: 200,
  challengeDaily: 30,
  challengeWeekly: 100,
  challengeMonthly: 300,
} as const;

/** Total XP required to *reach* a given level (cumulative). */
export function xpForLevel(level: number): number {
  // Smooth curve: level 1 = 0, then ~100 * (n-1)^1.5
  if (level <= 1) return 0;
  return Math.floor(100 * Math.pow(level - 1, 1.5));
}

/** Derive the user level from total XP. */
export function levelFromXp(xp: number): number {
  let level = 1;
  while (xpForLevel(level + 1) <= xp) level++;
  return level;
}

/** Progress (0..1) toward the next level and the raw numbers. */
export function levelProgress(xp: number) {
  const level = levelFromXp(xp);
  const current = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const span = next - current || 1;
  return {
    level,
    current,
    next,
    intoLevel: xp - current,
    needed: next - current,
    ratio: Math.min(1, (xp - current) / span),
  };
}

export const ranks = [
  { min: 1, name: "Novato", color: "text-slate-300" },
  { min: 5, name: "Aprendiz", color: "text-accent-cyan" },
  { min: 10, name: "Junior", color: "text-brand-400" },
  { min: 18, name: "Competente", color: "text-accent-violet" },
  { min: 28, name: "Avanzado", color: "text-accent-emerald" },
  { min: 40, name: "Profesional", color: "text-accent-amber" },
];

export function rankFor(level: number) {
  return [...ranks].reverse().find((r) => level >= r.min) ?? ranks[0];
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-step",
    title: "Primer paso",
    description: "Completa tu primera habilidad",
    icon: "Footprints",
    condition: (s) => s.completedSkills >= 1,
  },
  {
    id: "builder",
    title: "Constructor",
    description: "Completa tu primer proyecto",
    icon: "Hammer",
    condition: (s) => s.completedProjects >= 1,
  },
  {
    id: "project-machine",
    title: "Máquina de proyectos",
    description: "Completa 5 proyectos",
    icon: "Rocket",
    condition: (s) => s.completedProjects >= 5,
  },
  {
    id: "challenger",
    title: "Retador",
    description: "Completa 10 retos",
    icon: "Swords",
    condition: (s) => s.completedChallenges >= 10,
  },
  {
    id: "streak-7",
    title: "Constancia",
    description: "Racha de 7 días",
    icon: "Flame",
    condition: (s) => s.streak >= 7,
  },
  {
    id: "streak-30",
    title: "Imparable",
    description: "Racha de 30 días",
    icon: "Zap",
    condition: (s) => s.streak >= 30,
  },
  {
    id: "level-10",
    title: "Junior Dev",
    description: "Alcanza el nivel 10",
    icon: "Award",
    condition: (s) => s.level >= 10,
  },
  {
    id: "scholar",
    title: "Erudito",
    description: "Domina 25 habilidades",
    icon: "GraduationCap",
    condition: (s) => s.completedSkills >= 25,
  },
  {
    id: "centurion",
    title: "Centurión del tiempo",
    description: "Acumula 100 horas de estudio",
    icon: "Clock",
    condition: (s) => s.studyHours >= 100,
  },
  {
    id: "pro",
    title: "Nivel profesional",
    description: "Alcanza el rango Profesional",
    icon: "Crown",
    condition: (s) => s.level >= 40,
  },
];

export function unlockedAchievements(s: ProgressSnapshot): Achievement[] {
  return ACHIEVEMENTS.filter((a) => a.condition(s));
}
