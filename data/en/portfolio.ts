import { personalInfo } from "./personalInfo";
import { skills } from "./skills";
import { arenaInteligenteProject } from "./projects/arena-inteligente";
import { duckGameCloneProject } from "./projects/duck-game-clone";
import { bazaarTransactionsProject } from "./projects/bazaar-transactions";
import { otherProjects } from "./projects/other";
import { PortfolioData } from "../types";

export const portfolioData: PortfolioData = {
  personalInfo,
  skills,
  projects: [
    duckGameCloneProject,
    arenaInteligenteProject,
    bazaarTransactionsProject,
  ],
  otherProjects,
};
