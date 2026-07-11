import { Project } from "../../types";

export const bazaarTransactionsProject: Project = {
  id: "bazaar-transactions",
  title: "Transactional & Microservices System (Bazaar)",
  stack: ["Python", "Pytest", "JSON Schema", "Git"],
  summary: "Design and implementation of the Orders module lifecycle within a distributed architecture.",
  imageUrl: "/projects/bazaar-transactions-cover.png",
  highlights: [
    "Standardization of API responses using the 'JSON Envelope' specification to ensure extensibility between services.",
    "Creation of a robust test suite with Pytest, validating structural integrity through JSON Schema contracts.",
    "Complete isolation in the local environment using specific configurations (.env.test) and simulation techniques (mocking) for external payment and catalog dependencies."
  ],
  githubUrl: "https://github.com/IralaElbio/bazaar-orders",
  details: {
    technicalAchievements: [
      "Standardization of API responses via the 'JSON Envelope' specification to ensure service extensibility and simplify client consumption.",
      "Creation of a robust automated test suite with Pytest, securing coverage over critical checkout and payment flows.",
      "Rigorous validation of structural integrity and data contracts using active JSON Schema integration in the HTTP transport layer.",
      "Complete local development isolation utilizing specific configuration files (.env.test) and mocking techniques for external services.",
      "Design of orders transaction logic preventing illegal or invalid state transitions during the purchase lifecycle."
    ],
    sections: [
      {
        id: "order-lifecycle",
        title: "Orders Lifecycle & Transactional Consistency",
        overview: [
          "The Orders module is the transactional core of Bazaar. It is responsible for managing purchase state transitions (Created, Paid, Shipped, Cancelled), ensuring operation consistency and business logic reliability.",
          "To avoid inconsistent database states from network failure or logic bugs, a highly controlled flow was implemented, utilizing ACID transactions and checking availability with the catalog service.",
          "Furthermore, success and error API responses were standardized using a global JSON Envelope format, making sure all microservices and clients consume a uniform, predictable interface."
        ],
        challenges: [
          {
            title: "Race Conditions in Stock Reservation",
            challenge: "Multiple simultaneous checkout transactions of the same item could deplete stock below zero if concurrent access was not properly handled.",
            solution: "Pessimistic locking was applied to SQL queries during the order validation phase, guaranteeing stock check and reservation are done exclusively until payment confirmation."
          },
          {
            title: "Invalid Business State Transitions",
            challenge: "Preventing orders from jumping from an initial state directly to a final state (e.g. from 'Created' to 'Shipped' without payment), which would result in economic loss and stock discrepancy.",
            solution: "The state machine transitions were encapsulated in a validator that verifies if the target state is a valid subsequent step of the current state, based on a strict transition matrix."
          }
        ],
        subSections: [
          {
            title: "JSON Envelope (Standardization)",
            description: "A unified JSON schema encapsulating data, business-specific error codes, and pagination metadata for all HTTP responses."
          },
          {
            title: "OrderState (State Machine)",
            description: "A manager class responsible for validating and mutating order states based on pre-defined business rules."
          }
        ]
      },
      {
        id: "testing-contracts",
        title: "Rigorous Testing & JSON Schema Validation",
        overview: [
          "To guarantee microservice stability against future changes, a robust test suite was developed using Pytest.",
          "Instead of relying on slow, expensive real integrations, an isolated local test environment was set up via configuration files (.env.test) and mocking external HTTP requests to catalog and payment gateways.",
          "Additionally, every exposed HTTP endpoint validates its request and response bodies against strict JSON Schemas, avoiding API regressions and broken frontend contracts."
        ],
        challenges: [
          {
            title: "Third-Party Service Dependency in Testing",
            challenge: "Tests failed or ran too slowly when external payment gateways were down or experienced latency.",
            solution: "Pytest fixtures were written to intercept outgoing HTTP calls (using requests-mock), returning pre-determined mock payloads for success, insufficient funds, or timeout."
          },
          {
            title: "Silent Changes in Data Structure",
            challenge: "Backend changes that removed or modified fields expected by other services could go undetected by normal unit tests.",
            solution: "Active JSON Schema validation was integrated directly into endpoint integration tests. Every response payload is verified against its schema, throwing immediate alerts upon structural mismatch."
          }
        ],
        subSections: [
          {
            title: "Pytest Fixtures (Isolation)",
            description: "Automated configuration of the test environment and in-memory database to ensure fast and repeatable test execution."
          },
          {
            title: "JSON Schema Contracts (Validation)",
            description: "Declarative schemas defining the exact input and output data structure for each service endpoint."
          }
        ]
      }
    ]
  }
};
