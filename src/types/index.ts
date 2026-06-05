// ============================================================
//  Domain types — Web Developer Roadmap
// ============================================================

export type Difficulty = "Principiante" | "Intermedio" | "Avanzado";

export type ResourceType =
  | "Documentación"
  | "Video"
  | "Curso"
  | "Artículo"
  | "Libro"
  | "Canal de YouTube";

export type ChallengeFrequency = "Diario" | "Semanal" | "Mensual";

export type Category =
  | "HTML"
  | "CSS"
  | "JavaScript"
  | "React"
  | "Backend"
  | "Algoritmos"
  | "Bases de datos"
  | "General";

// ---------- Roadmap ----------
export interface Skill {
  id: string;
  label: string;
}

export interface RoadmapLevel {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  icon: string; // lucide icon name
  color: string; // tailwind accent
  description: string;
  skills: Skill[];
  estimatedTime: string;
  resources: string[]; // resource ids
  suggestedProjects: string[]; // project ids
}

// ---------- Projects ----------
export interface ProjectTask {
  id: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  description: string;
  objectives: string[];
  requirements: string[];
  technologies: string[];
  checklist: ProjectTask[];
  xp: number;
}

// ---------- Challenges ----------
export interface Challenge {
  id: string;
  title: string;
  frequency: ChallengeFrequency;
  category: Category;
  difficulty: Difficulty;
  description: string;
  xp: number;
}

// ---------- Resources ----------
export interface Resource {
  id: string;
  title: string;
  type: ResourceType;
  category: Category;
  url: string;
  description: string;
  free: boolean;
}

// ---------- Interview prep ----------
export interface InterviewQuestion {
  id: string;
  category: Category | "Comportamental" | "Sistemas";
  question: string;
  answer: string;
}

export interface LeetProblem {
  id: string;
  title: string;
  difficulty: Difficulty;
  topic: string;
  url: string;
}

// ---------- Gamification ----------
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  /** returns true when unlocked, given current progress snapshot */
  condition: (s: ProgressSnapshot) => boolean;
}

export interface ProgressSnapshot {
  xp: number;
  level: number;
  completedSkills: number;
  completedProjects: number;
  completedChallenges: number;
  streak: number;
  studyHours: number;
}
