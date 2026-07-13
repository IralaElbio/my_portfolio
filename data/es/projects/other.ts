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
];
