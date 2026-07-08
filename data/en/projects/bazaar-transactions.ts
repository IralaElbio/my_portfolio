import { Project } from "../../types";

export const bazaarTransactionsProject: Project = {
  id: "bazaar-transactions",
  title: "Transactional & Microservices System (Bazaar)",
  stack: ["Python", "Pytest", "JSON Schema", "Git"],
  summary: "Design and implementation of the Orders module lifecycle within a distributed architecture.",
  highlights: [
    "Standardization of API responses using the 'JSON Envelope' specification to ensure extensibility between services.",
    "Creation of a robust test suite with Pytest, validating structural integrity through JSON Schema contracts.",
    "Complete isolation in the local environment using specific configurations (.env.test) and simulation techniques (mocking) for external payment and catalog dependencies."
  ],
  githubUrl: "https://github.com/IralaElbio/bazaar-orders"
};
