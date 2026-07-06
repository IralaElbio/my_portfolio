export interface Project {
  id: string;
  title: string;
  stack: string[];
  summary: string;
  highlights: string[];
  roadmap?: string;
  githubUrl?: string;
  demoUrl?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    title: string;
    subtitles: string[];
    focusText: string;
    resumeUrl: string;
    githubUrl: string;
    linkedinUrl: string;
    email: string;
  };
  projects: Project[];
  skills: SkillCategory[];
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: "Elbio Irala",
    title: "Elbio Irala",
    subtitles: [
      "Estudiante de Ingeniería Informática",
      "Systems & Gameplay Programmer",
      "Backend Developer"
    ],
    focusText: "Desarrollo sistemas complejos mediante modelación numérica, algoritmos de grafos y simulación de agentes. Enfocado en la lógica de backend, arquitectura de software y optimización matemática sin depender de lo visual.",
    resumeUrl: "#", // TODO: Agregar URL del CV
    githubUrl: "https://github.com/IralaElbio",
    linkedinUrl: "https://linkedin.com/in/elbio-irala",
    email: "iralaelbio@gmail.com",
  },
  projects: [
    {
      id: "arena-inteligente",
      title: "Framework de Simulación para Entidades Inteligentes (Arena Inteligente)",
      stack: ["Unity", "C#", "Data-Oriented Logic"],
      summary: "Motor de simulación concurrente y desacoplada para el control de agentes y sistemas de combate en un entorno de cuadrícula (Grid).",
      highlights: [
        "Centralización del bucle de actualización (Update) en un único gestor central (TaskExecutor) usando un HashSet dinámico para optimizar el rendimiento.",
        "Arquitectura modular de tareas mediante interfaces (ICubeActionTask) y procesamiento en paralelo por canales independientes.",
        "Sistema de combate reactivo guiado por eventos, aplicando inyección de dependencias (DamageInfo)."
      ],
      roadmap: "Próxima implementación: Sistema de toma de decisiones mediante Utility AI (Curvas de utilidad).",
      githubUrl: "https://github.com/IralaElbio/arena-inteligente"
    },
    {
      id: "duck-game-clone",
      title: "Core Game Engine Architecture (Clon de Duck Game)",
      stack: ["C++", "SFML", "Custom Physics"],
      summary: "Desarrollo desde cero del backend y core lógico de un juego de plataformas multijugador, prescindiendo de motores comerciales.",
      highlights: [
        "Implementación manual del bucle principal del juego (game loop) y ciclo de ticks fijos.",
        "Gestión e integración del estado lógico de los actores en el backend (físicas básicas, colisiones matemáticas AABB).",
        "Manejo eficiente de memoria y punteros nativos en C++."
      ],
      githubUrl: "https://github.com/IralaElbio/duck-game-clone"
    },
    {
      id: "bazaar-transactions",
      title: "Sistema Transaccional & Microservicios (Bazaar)",
      stack: ["Python", "Pytest", "JSON Schema", "Git"],
      summary: "Diseño e implementación del ciclo de vida del módulo de Órdenes dentro de una arquitectura distribuida.",
      highlights: [
        "Estandarización de respuestas de la API mediante la especificación 'JSON Envelope' para garantizar la extensibilidad entre servicios.",
        "Creación de una suite de pruebas robusta con Pytest, validando la integridad estructural mediante contratos con JSON Schema.",
        "Aislamiento completo en entorno local utilizando configuraciones específicas (.env.test) y técnicas de simulación (mocking) para dependencias externas de pago y catálogo."
      ],
      githubUrl: "https://github.com/IralaElbio/bazaar-orders"
    }
  ],
  skills: [
    {
      title: "Sistemas y Lógica",
      skills: [
        "Arquitectura de software",
        "Diseño dirigido por eventos",
        "Desacoplamiento de componentes",
        "Programación orientada a objetos (POO)"
      ]
    },
    {
      title: "Algoritmos y Modelado",
      skills: [
        "Algoritmos sobre grafos (BFS, DFS)",
        "Modelación numérica y física (Runge-Kutta)",
        "Comportamiento de agentes autónomos",
        "Optimización matemática"
      ]
    },
    {
      title: "Lenguajes y Herramientas",
      skills: [
        "C++",
        "C#",
        "Python",
        "TypeScript",
        "Unity",
        "Git",
        "Linux"
      ]
    }
  ]
};
