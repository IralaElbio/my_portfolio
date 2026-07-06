import { personalInfo } from "./personalInfo";
import { skills } from "./skills";
import { arenaInteligenteProject } from "./projects/arena-inteligente";
import { duckGameCloneProject } from "./projects/duck-game-clone";
import { bazaarTransactionsProject } from "./projects/bazaar-transactions";
import { PortfolioData } from "./types";

// Re-export all type definitions to maintain backward compatibility
export * from "./types";

export const portfolioData: PortfolioData = {
  personalInfo,
  skills,
  projects: [
    duckGameCloneProject,
    arenaInteligenteProject,
    bazaarTransactionsProject,
  ],
};
