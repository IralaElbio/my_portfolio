import { MentionedProject } from "../../types";

export const otherProjects: MentionedProject[] = [
  {
    id: "cpu-simulator",
    title: "Ensamblador & Simulador de CPU de 8 bits",
    stack: ["C++", "CMake", "GTest"],
    description: "Simulador de una arquitectura de CPU de 8 bits personalizada con su propio conjunto de instrucciones ensamblador, decodificador de instrucciones y visualización en consola del registro de memoria y flags.",
    githubUrl: "https://github.com/IralaElbio/8bit-cpu-sim"
  },
  {
    id: "pathfinding-visualizer",
    title: "Visualizador de Pathfinding A*",
    stack: ["Python", "Pygame", "Algoritmos de Grafos"],
    description: "Implementación matemática y visualización en tiempo real del algoritmo A* para la búsqueda de caminos en grillas bidimensionales, permitiendo comparar heurísticas de Manhattan y Euclídea.",
    githubUrl: "https://github.com/IralaElbio/pathfinding-visualizer"
  },
  {
    id: "concurrent-kv-store",
    title: "Almacenamiento Clave-Valor Concurrente",
    stack: ["Go", "Concurrencia", "LRU Cache"],
    description: "Motor de base de datos clave-valor en memoria de alto rendimiento y thread-safe, implementando políticas de expiración LRU y mecanismos de exclusión mutua optimizados.",
    githubUrl: "https://github.com/IralaElbio/go-concurrent-cache"
  }
];
