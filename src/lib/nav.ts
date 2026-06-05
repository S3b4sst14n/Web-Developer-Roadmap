export interface NavItem {
  href: string;
  label: string;
  icon: string; // lucide name
}

export const NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/roadmap", label: "Roadmap", icon: "Map" },
  { href: "/proyectos", label: "Proyectos", icon: "FolderKanban" },
  { href: "/retos", label: "Retos", icon: "Swords" },
  { href: "/recursos", label: "Recursos", icon: "Library" },
  { href: "/preparacion", label: "Preparación laboral", icon: "BriefcaseBusiness" },
  { href: "/estadisticas", label: "Estadísticas", icon: "BarChart3" },
  { href: "/mentor", label: "Mentor IA", icon: "Sparkles" },
];
