import { MentionedProject } from "../../types";

export const otherProjects: MentionedProject[] = [
  {
    id: "cpu-simulator",
    title: "8-Bit CPU Assembler & Simulator",
    stack: ["C++", "CMake", "GTest"],
    description: "Simulation of a custom 8-bit CPU architecture, featuring its own assembly instruction set, instruction decoder, and console-based visualization of memory registers and flags.",
    githubUrl: "https://github.com/IralaElbio/8bit-cpu-sim"
  },
  {
    id: "pathfinding-visualizer",
    title: "A* Pathfinding Visualizer",
    stack: ["Python", "Pygame", "Graph Algorithms"],
    description: "Mathematical implementation and real-time visualization of the A* algorithm for graph pathfinding on 2D grids, allowing comparison between Manhattan and Euclidean heuristics.",
    githubUrl: "https://github.com/IralaElbio/pathfinding-visualizer"
  },
  {
    id: "concurrent-kv-store",
    title: "Concurrent Key-Value Cache Store",
    stack: ["Go", "Concurrency", "LRU Cache"],
    description: "A high-performance thread-safe in-memory key-value cache engine in Go, utilizing LRU eviction policies and optimized mutual exclusion mechanisms.",
    githubUrl: "https://github.com/IralaElbio/go-concurrent-cache"
  }
];
