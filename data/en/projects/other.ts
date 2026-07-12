import { MentionedProject } from "../../types";

export const otherProjects: MentionedProject[] = [
  {
    id: "kaggle-vpn",
    title: "VPN Proxy Classification - Kaggle",
    stack: ["Python", "XGBoost", "Pandas", "Machine Learning"],
    description: "Optimized and trained classifiers (Random Forest, XGBoost) for IP segmentation, processing a massive 8 GB dataset (60 million records) under strict disk memory and CPU performance constraints. Secured 9th place in the Kaggle competition.",
    githubUrl: "https://github.com/IralaElbio"
  },
  {
    id: "multithreaded-server-sim",
    title: "Multi-threaded Game Server",
    stack: ["C++", "POSIX Sockets", "Multithreading", "Concurrency"],
    description: "A multithreaded client-server game simulator in C++ utilizing POSIX sockets and a custom protocol for concurrent player management and item box replication.",
    githubUrl: "https://github.com/IralaElbio"
  },
  {
    id: "marketplace-simulator",
    title: "Weapon Marketplace Simulator",
    stack: ["C++", "Binary Protocol", "Sockets", "CLI"],
    description: "A client-server simulation of a weapons marketplace with a custom binary protocol and command-line interface to process transaction orders and equipment updates.",
    githubUrl: "https://github.com/IralaElbio"
  },
  {
    id: "lambda-interpreter",
    title: "Lambda Calculus Interpreter",
    stack: ["Scala", "Functional Programming", "Parsers", "AST"],
    description: "A functional Lambda Calculus interpreter in Scala supporting Call-by-Name and Call-by-Value reduction. Built the recursive descent parser to generate ASTs from λ-terms.",
    githubUrl: "https://github.com/IralaElbio"
  },
  {
    id: "monopoly-cli",
    title: "Monopoly CLI Game",
    stack: ["Java", "OOP", "CLI", "Software Design"],
    description: "A complete Java command-line Monopoly game built from scratch using OOP. Designed the CLI to render board state, manage properties, and handle player transactions.",
    githubUrl: "https://github.com/IralaElbio"
  },
  {
    id: "fox-and-geese-assembly",
    title: "Fox and Geese Game",
    stack: ["Assembly", "Low-Level", "Game Logic"],
    description: "Assembly language implementation of the Fox and Geese board game. Developed the console display render loop, game statistics tracking, and move validation logic.",
    githubUrl: "https://github.com/IralaElbio"
  }
];
