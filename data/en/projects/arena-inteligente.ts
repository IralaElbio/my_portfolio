import { Project } from "../../types";

export const arenaInteligenteProject: Project = {
  id: "arena-inteligente",
  title: "Simulation Framework for Intelligent Entities (Smart Arena)",
  stack: ["Unity", "C#", "Data-Oriented Logic"],
  summary: "Concurrent and decoupled simulation engine for agent control and combat systems in a grid environment.",
  highlights: [
    "Centralization of the update loop (Update) in a single central manager (TaskExecutor) using a dynamic HashSet to optimize performance.",
    "Modular task architecture using interfaces (ICubeActionTask) and parallel processing through independent channels.",
    "Event-driven reactive combat system, applying dependency injection (DamageInfo)."
  ],
  roadmap: "Next implementation: Decision-making system using Utility AI (Utility curves).",
  githubUrl: "https://github.com/IralaElbio/arena-inteligente"
};
