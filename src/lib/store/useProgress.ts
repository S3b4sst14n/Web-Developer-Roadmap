"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CHALLENGES } from "@/lib/data/challenges";
import { PROJECTS } from "@/lib/data/projects";
import { ALL_SKILL_IDS } from "@/lib/data/roadmap";
import { XP, levelFromXp, levelProgress } from "@/lib/gamification";
import { todayKey, daysBetween } from "@/lib/utils";
import type { ProgressSnapshot } from "@/types";

interface DayStat {
  xp: number;
  hours: number;
}

interface ProgressState {
  // identity
  name: string;
  onboarded: boolean;
  // raw progress
  skills: Record<string, boolean>; // skillId -> done
  projectTasks: Record<string, string[]>; // projectId -> done task ids
  challenges: Record<string, string>; // challengeId -> date completed
  studyHours: number;
  // streaks
  streak: number;
  longestStreak: number;
  lastActive: string | null;
  // per-day history for charts
  history: Record<string, DayStat>;
  _hydrated: boolean;

  // actions
  setName: (name: string) => void;
  completeOnboarding: (name: string) => void;
  toggleSkill: (id: string) => void;
  toggleProjectTask: (projectId: string, taskId: string) => void;
  completeChallenge: (id: string) => void;
  logStudy: (hours: number) => void;
  reset: () => void;
}

function bumpStreak(state: ProgressState): Partial<ProgressState> {
  const today = todayKey();
  if (state.lastActive === today) return {};
  let streak = 1;
  if (state.lastActive) {
    const gap = daysBetween(state.lastActive, today);
    if (gap === 1) streak = state.streak + 1;
    else if (gap <= 0) streak = state.streak; // same/clock skew
    else streak = 1; // missed a day -> reset
  }
  return {
    streak,
    longestStreak: Math.max(state.longestStreak, streak),
    lastActive: today,
  };
}

function addHistory(state: ProgressState, xp: number, hours = 0): Record<string, DayStat> {
  const today = todayKey();
  const prev = state.history[today] ?? { xp: 0, hours: 0 };
  return {
    ...state.history,
    [today]: { xp: prev.xp + xp, hours: prev.hours + hours },
  };
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      name: "",
      onboarded: false,
      skills: {},
      projectTasks: {},
      challenges: {},
      studyHours: 0,
      streak: 0,
      longestStreak: 0,
      lastActive: null,
      history: {},
      _hydrated: false,

      setName: (name) => set({ name }),

      completeOnboarding: (name) => set({ name: name.trim() || "Developer", onboarded: true }),

      toggleSkill: (id) =>
        set((state) => {
          const done = !state.skills[id];
          const skills = { ...state.skills, [id]: done };
          if (!done) return { skills };
          return {
            skills,
            ...bumpStreak(state),
            history: addHistory(state, XP.skill),
          };
        }),

      toggleProjectTask: (projectId, taskId) =>
        set((state) => {
          const current = state.projectTasks[projectId] ?? [];
          const had = current.includes(taskId);
          const next = had ? current.filter((t) => t !== taskId) : [...current, taskId];
          const projectTasks = { ...state.projectTasks, [projectId]: next };

          const project = PROJECTS.find((p) => p.id === projectId);
          const justCompleted =
            !!project && !had && next.length === project.checklist.length;

          if (!had && project) {
            // award per-task partial xp + bonus on full completion
            const perTask = Math.round(project.xp / project.checklist.length);
            const bonus = justCompleted ? project.xp - perTask * project.checklist.length : 0;
            return {
              projectTasks,
              ...bumpStreak(state),
              history: addHistory(state, perTask + bonus),
            };
          }
          return { projectTasks };
        }),

      completeChallenge: (id) =>
        set((state) => {
          if (state.challenges[id]) return {};
          const ch = CHALLENGES.find((c) => c.id === id);
          const xp = ch?.xp ?? XP.challengeDaily;
          return {
            challenges: { ...state.challenges, [id]: todayKey() },
            ...bumpStreak(state),
            history: addHistory(state, xp),
          };
        }),

      logStudy: (hours) =>
        set((state) => ({
          studyHours: Math.round((state.studyHours + hours) * 10) / 10,
          ...bumpStreak(state),
          history: addHistory(state, 0, hours),
        })),

      reset: () =>
        set({
          skills: {},
          projectTasks: {},
          challenges: {},
          studyHours: 0,
          streak: 0,
          longestStreak: 0,
          lastActive: null,
          history: {},
        }),
    }),
    {
      name: "wdr-progress",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (state) state._hydrated = true;
      },
    }
  )
);

// ---------- Derived selectors ----------

export function computeXp(s: ProgressState): number {
  const skillXp = Object.values(s.skills).filter(Boolean).length * XP.skill;
  const projectXp = PROJECTS.reduce((sum, p) => {
    const done = (s.projectTasks[p.id] ?? []).length;
    const perTask = Math.round(p.xp / p.checklist.length);
    return sum + done * perTask;
  }, 0);
  const challengeXp = Object.keys(s.challenges).reduce((sum, id) => {
    const ch = CHALLENGES.find((c) => c.id === id);
    return sum + (ch?.xp ?? 0);
  }, 0);
  return skillXp + projectXp + challengeXp;
}

export function projectIsComplete(s: ProgressState, projectId: string): boolean {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return false;
  return (s.projectTasks[projectId] ?? []).length === project.checklist.length;
}

export function snapshot(s: ProgressState): ProgressSnapshot {
  const xp = computeXp(s);
  const completedSkills = Object.values(s.skills).filter(Boolean).length;
  const completedProjects = PROJECTS.filter((p) => projectIsComplete(s, p.id)).length;
  const completedChallenges = Object.keys(s.challenges).length;
  return {
    xp,
    level: levelFromXp(xp),
    completedSkills,
    completedProjects,
    completedChallenges,
    streak: s.streak,
    studyHours: s.studyHours,
  };
}

export function overallPercent(s: ProgressState): number {
  const totalSkills = ALL_SKILL_IDS.length;
  const doneSkills = Object.values(s.skills).filter(Boolean).length;
  const totalProjects = PROJECTS.length;
  const doneProjects = PROJECTS.filter((p) => projectIsComplete(s, p.id)).length;
  // weighted: skills 70%, projects 30%
  const skillPart = totalSkills ? (doneSkills / totalSkills) * 70 : 0;
  const projPart = totalProjects ? (doneProjects / totalProjects) * 30 : 0;
  return Math.round(skillPart + projPart);
}

export { levelProgress };
