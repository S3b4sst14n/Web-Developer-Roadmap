import type { Resource } from "@/types";

export const RESOURCES: Resource[] = [
  // Documentación
  { id: "res-mdn-http", title: "MDN — Cómo funciona la web", type: "Documentación", category: "General", url: "https://developer.mozilla.org/es/docs/Learn/Getting_started_with_the_web/How_the_Web_works", description: "Explicación clara del ciclo petición-respuesta y la infraestructura web.", free: true },
  { id: "res-mdn-html", title: "MDN — HTML", type: "Documentación", category: "HTML", url: "https://developer.mozilla.org/es/docs/Web/HTML", description: "La referencia definitiva de HTML, con guías y ejemplos.", free: true },
  { id: "res-mdn-css", title: "MDN — CSS", type: "Documentación", category: "CSS", url: "https://developer.mozilla.org/es/docs/Web/CSS", description: "Todo sobre CSS: propiedades, layout, animaciones.", free: true },
  { id: "res-mdn-js", title: "MDN — JavaScript", type: "Documentación", category: "JavaScript", url: "https://developer.mozilla.org/es/docs/Web/JavaScript", description: "La biblia de JavaScript en la web.", free: true },
  { id: "res-mdn-fetch", title: "MDN — Fetch API", type: "Documentación", category: "JavaScript", url: "https://developer.mozilla.org/es/docs/Web/API/Fetch_API", description: "Cómo hacer peticiones HTTP desde el navegador.", free: true },
  { id: "res-ts-docs", title: "TypeScript — Docs oficiales", type: "Documentación", category: "JavaScript", url: "https://www.typescriptlang.org/docs/", description: "Documentación oficial de TypeScript.", free: true },
  { id: "res-ts-handbook", title: "TypeScript Handbook", type: "Documentación", category: "JavaScript", url: "https://www.typescriptlang.org/docs/handbook/intro.html", description: "Guía completa para aprender el sistema de tipos.", free: true },
  { id: "res-react-docs", title: "React — Documentación", type: "Documentación", category: "React", url: "https://react.dev/", description: "Docs modernas de React con ejemplos interactivos.", free: true },
  { id: "res-react-beta", title: "React — Learn", type: "Documentación", category: "React", url: "https://react.dev/learn", description: "Tutorial oficial paso a paso de React.", free: true },
  { id: "res-next-docs", title: "Next.js — Docs", type: "Documentación", category: "React", url: "https://nextjs.org/docs", description: "Documentación oficial del framework Next.js.", free: true },
  { id: "res-node-docs", title: "Node.js — Docs", type: "Documentación", category: "Backend", url: "https://nodejs.org/docs/latest/api/", description: "Referencia de la API de Node.js.", free: true },
  { id: "res-express-docs", title: "Express — Guía", type: "Documentación", category: "Backend", url: "https://expressjs.com/es/", description: "El framework web minimalista para Node.js.", free: true },
  { id: "res-prisma-docs", title: "Prisma — Docs", type: "Documentación", category: "Bases de datos", url: "https://www.prisma.io/docs", description: "ORM moderno para Node.js y TypeScript.", free: true },
  { id: "res-tailwind-docs", title: "Tailwind CSS — Docs", type: "Documentación", category: "CSS", url: "https://tailwindcss.com/docs", description: "Framework de utilidades para diseño rápido.", free: true },
  { id: "res-github-docs", title: "GitHub Docs", type: "Documentación", category: "General", url: "https://docs.github.com/es", description: "Todo sobre Git y GitHub.", free: true },
  { id: "res-docker-docs", title: "Docker — Get Started", type: "Documentación", category: "General", url: "https://docs.docker.com/get-started/", description: "Introducción oficial a contenedores.", free: true },
  { id: "res-gh-actions", title: "GitHub Actions — Docs", type: "Documentación", category: "General", url: "https://docs.github.com/es/actions", description: "Automatiza tus flujos de CI/CD.", free: true },
  { id: "res-anthropic-docs", title: "Anthropic — Claude Docs", type: "Documentación", category: "General", url: "https://docs.anthropic.com/", description: "Cómo integrar la API de Claude en tus apps.", free: true },
  { id: "res-owasp", title: "OWASP Top 10", type: "Documentación", category: "Backend", url: "https://owasp.org/www-project-top-ten/", description: "Las vulnerabilidades web más críticas.", free: true },

  // Cursos / plataformas
  { id: "res-freecodecamp", title: "freeCodeCamp", type: "Curso", category: "General", url: "https://www.freecodecamp.org/espanol/", description: "Currículo completo y gratuito de desarrollo web.", free: true },
  { id: "res-roadmapsh", title: "roadmap.sh", type: "Curso", category: "General", url: "https://roadmap.sh/frontend", description: "Rutas de aprendizaje visuales para developers.", free: true },
  { id: "res-javascript-info", title: "The Modern JavaScript Tutorial", type: "Curso", category: "JavaScript", url: "https://javascript.info/", description: "Tutorial profundo y moderno de JavaScript.", free: true },
  { id: "res-sqlbolt", title: "SQLBolt", type: "Curso", category: "Bases de datos", url: "https://sqlbolt.com/", description: "Aprende SQL con ejercicios interactivos.", free: true },
  { id: "res-web-dev", title: "web.dev — Learn", type: "Curso", category: "CSS", url: "https://web.dev/learn", description: "Cursos de Google sobre web moderna y responsive.", free: true },
  { id: "res-prompt-guide", title: "Prompt Engineering Guide", type: "Curso", category: "General", url: "https://www.promptingguide.ai/es", description: "Guía completa de ingeniería de prompts.", free: true },

  // Artículos / referencias
  { id: "res-css-tricks", title: "CSS-Tricks", type: "Artículo", category: "CSS", url: "https://css-tricks.com/", description: "Artículos y guías sobre todo lo relacionado con CSS.", free: true },
  { id: "res-public-apis", title: "Public APIs", type: "Artículo", category: "JavaScript", url: "https://github.com/public-apis/public-apis", description: "Lista enorme de APIs públicas para practicar.", free: true },
  { id: "res-auth-jwt", title: "Introducción a JWT", type: "Artículo", category: "Backend", url: "https://jwt.io/introduction", description: "Qué son los JSON Web Tokens y cómo funcionan.", free: true },
  { id: "res-refactoring-guru", title: "Refactoring Guru", type: "Artículo", category: "General", url: "https://refactoring.guru/es/design-patterns", description: "Patrones de diseño explicados con ejemplos visuales.", free: true },

  // Libros
  { id: "res-pro-git", title: "Pro Git (libro)", type: "Libro", category: "General", url: "https://git-scm.com/book/es/v2", description: "El libro de referencia de Git, gratis online.", free: true },
  { id: "res-clean-code", title: "Clean Code — R. C. Martin", type: "Libro", category: "General", url: "https://www.oreilly.com/library/view/clean-code-a/9780136083238/", description: "Principios para escribir código limpio y mantenible.", free: false },
  { id: "res-pragmatic", title: "The Pragmatic Programmer", type: "Libro", category: "General", url: "https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/", description: "Clásico sobre la mentalidad del ingeniero profesional.", free: false },

  // Vídeo / YouTube
  { id: "res-vitest", title: "Vitest — Docs", type: "Documentación", category: "JavaScript", url: "https://vitest.dev/", description: "Framework de testing rápido para proyectos modernos.", free: true },
  { id: "res-testing-library", title: "Testing Library", type: "Documentación", category: "React", url: "https://testing-library.com/", description: "Testea componentes como lo haría un usuario.", free: true },
  { id: "res-leetcode", title: "LeetCode", type: "Canal de YouTube", category: "Algoritmos", url: "https://leetcode.com/", description: "La plataforma de referencia para practicar algoritmos.", free: true },
  { id: "res-neetcode", title: "NeetCode", type: "Canal de YouTube", category: "Algoritmos", url: "https://www.youtube.com/@NeetCode", description: "Explicaciones claras de problemas de entrevistas.", free: true },
];

export const getResource = (id: string) => RESOURCES.find((r) => r.id === id);
