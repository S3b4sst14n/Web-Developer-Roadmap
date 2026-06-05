import type { InterviewQuestion, LeetProblem } from "@/types";

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  // JavaScript
  {
    id: "iq-js-1",
    category: "JavaScript",
    question: "¿Cuál es la diferencia entre var, let y const?",
    answer:
      "`var` tiene scope de función y hoisting con valor undefined; `let` y `const` tienen scope de bloque. `const` no permite reasignación (aunque el contenido de objetos/arrays sí puede mutar). Hoy se recomienda usar `const` por defecto y `let` cuando necesites reasignar.",
  },
  {
    id: "iq-js-2",
    category: "JavaScript",
    question: "¿Qué es un closure?",
    answer:
      "Un closure es una función que recuerda el entorno léxico donde fue creada, accediendo a variables de su scope externo incluso después de que esa función externa haya terminado. Se usa para datos privados, fábricas de funciones y memoización.",
  },
  {
    id: "iq-js-3",
    category: "JavaScript",
    question: "Explica el event loop.",
    answer:
      "JavaScript es de un solo hilo. El event loop coordina la call stack con las colas de tareas (macrotasks como setTimeout y microtasks como promesas). Cuando la stack está vacía, procesa primero todas las microtasks y luego una macrotask, repitiendo el ciclo.",
  },
  {
    id: "iq-js-4",
    category: "JavaScript",
    question: "¿Diferencia entre == y ===?",
    answer:
      "`==` compara con coerción de tipos (convierte antes de comparar), `===` compara valor y tipo sin coerción. Se recomienda siempre `===` para evitar resultados inesperados.",
  },
  // React
  {
    id: "iq-react-1",
    category: "React",
    question: "¿Qué es el Virtual DOM?",
    answer:
      "Es una representación en memoria del DOM real. React calcula la diferencia (diffing) entre el árbol virtual nuevo y el anterior, y aplica solo los cambios mínimos necesarios al DOM real, mejorando el rendimiento.",
  },
  {
    id: "iq-react-2",
    category: "React",
    question: "¿Para qué sirve el array de dependencias de useEffect?",
    answer:
      "Controla cuándo se vuelve a ejecutar el efecto: vacío `[]` se ejecuta solo al montar; con dependencias se ejecuta cuando alguna cambia; sin array, en cada render. Omitir dependencias necesarias causa bugs de estado obsoleto.",
  },
  {
    id: "iq-react-3",
    category: "React",
    question: "¿Qué son las keys y por qué importan?",
    answer:
      "Las keys ayudan a React a identificar qué elementos de una lista cambiaron, se añadieron o eliminaron. Deben ser estables y únicas. Usar el índice como key puede causar bugs si la lista se reordena.",
  },
  // CSS
  {
    id: "iq-css-1",
    category: "CSS",
    question: "¿Diferencia entre Flexbox y Grid?",
    answer:
      "Flexbox es unidimensional (una fila o columna), ideal para distribuir elementos en un eje. Grid es bidimensional (filas y columnas a la vez), ideal para layouts complejos. A menudo se combinan.",
  },
  {
    id: "iq-css-2",
    category: "CSS",
    question: "¿Cómo funciona la especificidad en CSS?",
    answer:
      "La especificidad determina qué regla gana. Se calcula por: inline > IDs > clases/atributos/pseudo-clases > elementos. `!important` la sobreescribe (evítalo). A igual especificidad, gana la última regla declarada.",
  },
  // Backend / general
  {
    id: "iq-be-1",
    category: "Backend",
    question: "¿Qué hace que una API sea RESTful?",
    answer:
      "Usa recursos identificados por URLs, los verbos HTTP (GET, POST, PUT, DELETE) para operaciones, es sin estado (stateless), devuelve códigos de estado adecuados y representaciones (normalmente JSON).",
  },
  {
    id: "iq-be-2",
    category: "Backend",
    question: "¿Diferencia entre autenticación y autorización?",
    answer:
      "Autenticación verifica quién eres (login). Autorización determina qué puedes hacer (permisos/roles). Primero te autenticas, luego el sistema autoriza tus acciones.",
  },
  // Sistemas
  {
    id: "iq-sys-1",
    category: "Sistemas",
    question: "¿Qué es la complejidad Big-O?",
    answer:
      "Describe cómo crece el tiempo o espacio de un algoritmo en función del tamaño de entrada. Ej: O(1) constante, O(n) lineal, O(log n) logarítmica, O(n²) cuadrática. Sirve para comparar la eficiencia de soluciones.",
  },
  // Comportamental
  {
    id: "iq-beh-1",
    category: "Comportamental",
    question: "Háblame de un reto técnico que superaste.",
    answer:
      "Usa el método STAR: Situación (contexto), Tarea (tu responsabilidad), Acción (qué hiciste), Resultado (impacto medible). Sé concreto y enfócate en tu aporte y aprendizaje.",
  },
  {
    id: "iq-beh-2",
    category: "Comportamental",
    question: "¿Por qué quieres ser desarrollador web?",
    answer:
      "Conecta una motivación genuina (resolver problemas, crear cosas que la gente usa) con evidencia (proyectos que construiste) y tu visión de crecimiento. Autenticidad + ejemplos concretos.",
  },
];

export const LEET_PROBLEMS: LeetProblem[] = [
  { id: "lp-1", title: "Two Sum", difficulty: "Principiante", topic: "Arrays / Hash Map", url: "https://leetcode.com/problems/two-sum/" },
  { id: "lp-2", title: "Valid Parentheses", difficulty: "Principiante", topic: "Stack", url: "https://leetcode.com/problems/valid-parentheses/" },
  { id: "lp-3", title: "Merge Two Sorted Lists", difficulty: "Principiante", topic: "Linked List", url: "https://leetcode.com/problems/merge-two-sorted-lists/" },
  { id: "lp-4", title: "Best Time to Buy and Sell Stock", difficulty: "Principiante", topic: "Arrays / Greedy", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
  { id: "lp-5", title: "Valid Anagram", difficulty: "Principiante", topic: "Strings / Hash Map", url: "https://leetcode.com/problems/valid-anagram/" },
  { id: "lp-6", title: "Group Anagrams", difficulty: "Intermedio", topic: "Strings / Hash Map", url: "https://leetcode.com/problems/group-anagrams/" },
  { id: "lp-7", title: "Top K Frequent Elements", difficulty: "Intermedio", topic: "Heap / Hash Map", url: "https://leetcode.com/problems/top-k-frequent-elements/" },
  { id: "lp-8", title: "Longest Substring Without Repeating Characters", difficulty: "Intermedio", topic: "Sliding Window", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
  { id: "lp-9", title: "Product of Array Except Self", difficulty: "Intermedio", topic: "Arrays / Prefix", url: "https://leetcode.com/problems/product-of-array-except-self/" },
  { id: "lp-10", title: "Number of Islands", difficulty: "Intermedio", topic: "Graphs / BFS-DFS", url: "https://leetcode.com/problems/number-of-islands/" },
  { id: "lp-11", title: "Course Schedule", difficulty: "Avanzado", topic: "Graphs / Topo Sort", url: "https://leetcode.com/problems/course-schedule/" },
  { id: "lp-12", title: "Merge k Sorted Lists", difficulty: "Avanzado", topic: "Heap / Linked List", url: "https://leetcode.com/problems/merge-k-sorted-lists/" },
];
