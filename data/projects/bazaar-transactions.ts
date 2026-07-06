import { Project } from "@/data/types";

export const bazaarTransactionsProject: Project = {
  id: "bazaar-transactions",
  title: "Sistema Transaccional & Microservicios (Bazaar)",
  stack: ["Python", "Pytest", "JSON Schema", "Git"],
  summary: "Diseño e implementación del ciclo de vida del módulo de Órdenes dentro de una arquitectura distribuida.",
  highlights: [
    "Estandarización de respuestas de la API mediante la especificación 'JSON Envelope' para garantizar la extensibilidad entre servicios.",
    "Creación de una suite de pruebas robusta con Pytest, validando la integridad estructural mediante contratos con JSON Schema.",
    "Aislamiento completo en entorno local utilizando configuraciones específicas (.env.test) y técnicas de simulación (mocking) para dependencias externas de pago y catálogo."
  ],
  githubUrl: "https://github.com/IralaElbio/bazaar-orders"
};
