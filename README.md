# 🚀 Web Developer Roadmap

Plataforma web tipo **SaaS premium** para aprender desarrollo web desde cero hasta nivel profesional: roadmap interactivo, sistema de XP/logros, proyectos, retos, recursos, preparación laboral, estadísticas y un **Mentor IA** con Claude.

![Stack](https://img.shields.io/badge/Next.js-15-black) ![TS](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06b6d4)

---

## ✨ Funcionalidades

| Sección | Descripción |
|---|---|
| **Roadmap** | 20 niveles guiados (de fundamentos de internet al nivel profesional). Cada nivel: descripción, habilidades, tiempo estimado, recursos y proyectos. Marca habilidades y gana XP. |
| **Dashboard** | Hub central: nivel, XP, racha, progreso general, "continúa aprendiendo", reto del día, registro de horas y logros. |
| **Proyectos** | Centro de proyectos con objetivos, requisitos, tecnologías y checklist de completado. Filtros por categoría y dificultad. |
| **Retos** | Retos diarios, semanales y mensuales por categoría (HTML, CSS, JS, React, Backend, Algoritmos, BD). |
| **Recursos** | Documentación, cursos, libros, artículos y canales curados, con búsqueda y filtrado. |
| **Preparación laboral** | Guías de CV/LinkedIn/portafolio, simulador de entrevistas, preguntas frecuentes y retos tipo LeetCode. |
| **Estadísticas** | Gráficas de horas estudiadas, XP ganada y distribución de completado (Recharts). |
| **Mentor IA** | Chat con un mentor experto (API de Claude). Explica conceptos, resuelve errores y crea planes de estudio. |

### Gamificación
- **XP** por habilidades (+50), proyectos (+200), retos (+30/+100/+300).
- **Niveles** con curva progresiva y rangos (Novato → Profesional).
- **Rachas** de estudio y **10 logros** desbloqueables.
- Todo el progreso se guarda automáticamente en `localStorage` (sin backend, sin registro).

---

## 🏗️ Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** (modo oscuro premium, tokens de diseño)
- **Zustand** + persistencia en `localStorage`
- **Recharts** para gráficas · **Lucide** para iconos
- **@anthropic-ai/sdk** para el Mentor IA (Claude)

---

## 🚀 Empezar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Activar el Mentor IA (opcional)

Sin clave, el mentor funciona en **modo demo**. Para conectarlo a Claude:

```bash
# crea .env.local en la raíz
ANTHROPIC_API_KEY=tu_clave_de_console.anthropic.com
ANTHROPIC_MODEL=claude-opus-4-8   # opcional
```

Reinicia el servidor. Consulta `.env.example`.

---

## 📁 Estructura

```
src/
├── app/
│   ├── (app)/                # Rutas con layout (sidebar + topbar)
│   │   ├── dashboard/  roadmap/[level]/  proyectos/[id]/
│   │   ├── retos/  recursos/  preparacion/  estadisticas/  mentor/
│   ├── api/mentor/route.ts   # Endpoint del Mentor IA (Claude)
│   ├── page.tsx              # Landing page
│   └── layout.tsx
├── components/
│   ├── ui/                   # Button, Card, Badge, ProgressBar, Ring, Icon...
│   ├── layout/               # Sidebar, Topbar, AppShell, Onboarding
│   ├── dashboard/  roadmap/  jobprep/  mentor/
├── lib/
│   ├── data/                 # roadmap, projects, challenges, resources, interview
│   ├── store/                # useProgress (Zustand) + useHydrated
│   ├── gamification.ts       # XP, niveles, logros, rangos
│   ├── nav.ts  utils.ts
└── types/                    # Tipos del dominio
```

---

## 📜 Scripts

```bash
npm run dev      # desarrollo
npm run build    # build de producción
npm run start    # servidor de producción
npm run lint     # linter
```

---

Construido con Next.js, TypeScript y Tailwind CSS. El progreso vive en tu navegador.
