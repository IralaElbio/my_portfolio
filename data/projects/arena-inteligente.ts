import { Project } from "@/data/types";

export const arenaInteligenteProject: Project = {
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
};
