import { MentionedProject } from "../../types";

export const otherProjects: MentionedProject[] = [
  {
    id: "kaggle-vpn",
    title: "Clasificación de VPN/Proxy - Kaggle",
    stack: ["Python", "XGBoost", "Pandas", "Machine Learning"],
    description: "Optimización y entrenamiento de clasificadores (Random Forest, XGBoost) para segmentación de IPs, procesando un dataset masivo de 8 GB (60 millones de registros) bajo restricciones estrictas de rendimiento de memoria en disco y CPU. Puesto 9 en la competencia.",
    githubUrl: "https://github.com/IralaElbio"
  },
  {
    id: "multithreaded-server-sim",
    title: "Servidor de Juegos Multihilo",
    stack: ["C++", "Sockets POSIX", "Multithreading", "Concurrency"],
    description: "Simulador cliente-servidor multihilo en C++ con sockets POSIX y un protocolo de red propio para la gestión concurrente de jugadores y replicación de cajas coleccionables.",
    githubUrl: "https://github.com/IralaElbio"
  },
  {
    id: "marketplace-simulator",
    title: "Simulador de Tienda de Armas",
    stack: ["C++", "Binary Protocol", "Sockets", "CLI"],
    description: "Sistema cliente-servidor con protocolo binario propio y CLI para gestionar compras, equipamiento de armas y municiones de forma transaccional.",
    githubUrl: "https://github.com/IralaElbio"
  },
  {
    id: "lambda-interpreter",
    title: "Intérprete de Cálculo Lambda",
    stack: ["Scala", "Functional Programming", "Parsers", "AST"],
    description: "Intérprete funcional en Scala con estrategias de reducción Call-by-Name y Call-by-Value. Desarrollé el parser descendente recursivo para generar el AST de expresiones λ.",
    githubUrl: "https://github.com/IralaElbio"
  },
  {
    id: "monopoly-cli",
    title: "Juego Monopoly por Consola",
    stack: ["Java", "OOP", "CLI", "Software Design"],
    description: "Juego Monopoly completo desarrollado en Java desde cero aplicando POO. Diseñé la interfaz de consola (CLI) para la visualización del estado del tablero y comandos de acción.",
    githubUrl: "https://github.com/IralaElbio"
  },
  {
    id: "fox-and-geese-assembly",
    title: "Juego Zorro y Ocas en Assembler",
    stack: ["Assembly", "Low-Level", "Game Logic"],
    description: "Implementación en lenguaje ensamblador del juego de tablero Zorro y Ocas. Desarrollo del renderizado en consola del tablero, estadísticas y lógica de validación de movimientos.",
    githubUrl: "https://github.com/IralaElbio"
  }
];
