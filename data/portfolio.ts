import { portfolioData as esData } from "./es/portfolio";
import { portfolioData as enData } from "./en/portfolio";
import { PortfolioData } from "./types";

// Re-export all type definitions to maintain backward compatibility
export * from "./types";

export const getPortfolioData = (locale: string): PortfolioData => {
  return locale === "en" ? enData : esData;
};

export const portfolioData = esData;

