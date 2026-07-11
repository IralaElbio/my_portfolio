import { Project } from "../../types";

export const bazaarTransactionsProject: Project = {
  id: "bazaar-transactions",
  title: "Sistema Transaccional & Microservicios (Bazaar)",
  stack: ["Python", "Pytest", "JSON Schema", "Git"],
  summary: "Diseño e implementación del ciclo de vida del módulo de Órdenes dentro de una arquitectura distribuida.",
  imageUrl: "/projects/bazaar-transactions-cover.png",
  highlights: [
    "Estandarización de respuestas de la API mediante la especificación 'JSON Envelope' para garantizar la extensibilidad entre servicios.",
    "Creación de una suite de pruebas robusta con Pytest, validando la integridad estructural mediante contratos con JSON Schema.",
    "Aislamiento completo en entorno local utilizando configuraciones específicas (.env.test) y técnicas de simulación (mocking) para dependencias externas de pago y catálogo."
  ],
  githubUrl: "https://github.com/IralaElbio/bazaar-orders",
  details: {
    technicalAchievements: [
      "Estandarización de respuestas de la API mediante la especificación 'JSON Envelope' para garantizar la extensibilidad entre servicios y simplificar la integración con el cliente.",
      "Creación de una suite de pruebas automatizadas y robustas con Pytest, asegurando cobertura sobre flujos críticos de facturación y estados.",
      "Validación rigurosa de la integridad estructural y contratos de datos mediante la integración activa de JSON Schema en la capa de transporte HTTP.",
      "Aislamiento completo en entorno local de desarrollo utilizando configuraciones específicas (.env.test) y técnicas de simulación (mocking) para aislar dependencias externas.",
      "Diseño de la lógica transaccional de órdenes previniendo transiciones de estado ilegibles o inválidas del ciclo de vida de compras."
    ],
    sections: [
      {
        id: "order-lifecycle",
        title: "Ciclo de Vida de Órdenes & Consistencia Transaccional",
        overview: [
          "El módulo de Órdenes (Orders) es el núcleo transaccional de Bazaar. Se encarga de gestionar la transición de estados de una compra (Creada, Pagada, Enviada, Cancelada) garantizando la consistencia y la fiabilidad de las operaciones del negocio.",
          "Para evitar estados inconsistentes en la base de datos debido a caídas de red o errores lógicos, se implementó un flujo controlado y validado en cada cambio de estado, utilizando transacciones ACID y verificando la disponibilidad en el servicio de catálogo.",
          "Además, las respuestas de error y éxito de la API se estandarizaron utilizando un formato JSON Envelope global, asegurando que todos los microservicios y clientes consuman una interfaz predecible y homogénea."
        ],
        challenges: [
          {
            title: "Condiciones de Carrera en la Reserva de Stock",
            challenge: "Múltiples transacciones simultáneas del mismo producto podían agotar el stock por debajo del límite permitido si no se controlaba el acceso concurrente de forma adecuada.",
            solution: "Se aplicó bloqueo pesimista en las consultas SQL durante la fase de validación de la orden, garantizando que el stock se verifique y reserve de forma exclusiva hasta confirmar el pago."
          },
          {
            title: "Transiciones de Estado Inválidas del Negocio",
            challenge: "Evitar que una orden salte de un estado inicial directamente a un estado final (ej. de 'Creada' a 'Enviada' sin haber sido pagada), lo que causaría pérdidas económicas y desorden de inventario.",
            solution: "Se encapsuló la máquina de estados lógicos mediante un validador que comprueba que el estado destino sea un paso subsiguiente válido del estado actual basándose en una matriz de transición estricta."
          }
        ],
        subSections: [
          {
            title: "JSON Envelope (Estandarización)",
            description: "Esquema JSON unificado que encapsula datos, códigos de error específicos del negocio y metadatos de paginación para todas las respuestas HTTP."
          },
          {
            title: "OrderState (Máquina de Estados)",
            description: "Clase encargada de validar y mutar el estado de las órdenes basándose en reglas preestablecidas de negocio."
          }
        ]
      },
      {
        id: "testing-contracts",
        title: "Testing Riguroso & Validación con JSON Schema",
        overview: [
          "Para asegurar la estabilidad del microservicio frente a cambios futuros, se estructuró una suite de pruebas robusta con Pytest.",
          "En lugar de depender de integraciones reales costosas de configurar y lentas de ejecutar, se implementó un entorno aislado usando variables de configuración (.env.test) y mockeando las llamadas HTTP externas al catálogo de productos y pasarelas de pago.",
          "Además, cada endpoint HTTP expuesto valida que el cuerpo del request y del response cumpla con un contrato estricto definido mediante JSON Schema, evitando la regresión de APIs y rotura de contratos con el frontend."
        ],
        challenges: [
          {
            title: "Dependencia de Servicios de Terceros en Testing",
            challenge: "Las pruebas fallaban o tardaban demasiado si la pasarela de pagos externa estaba caída o lenta.",
            solution: "Se implementaron fixtures de Pytest que interceptan las peticiones salientes (usando requests-mock) y devuelven respuestas predefinidas simulando éxito, error de fondos, o timeout."
          },
          {
            title: "Cambios Silenciosos en la Estructura de Datos",
            challenge: "Cambios en el backend que eliminaban o modificaban campos esperados por otros servicios pasaban desapercibidos en los tests unitarios.",
            solution: "Se integró validación activa de JSON Schema en los tests de integración de endpoints. Cada respuesta del endpoint se valida contra el esquema correspondiente, levantando alertas si hay discrepancias de estructura."
          }
        ],
        subSections: [
          {
            title: "Pytest Fixtures (Aislamiento)",
            description: "Configuración automatizada del entorno de pruebas y base de datos en memoria para asegurar tests rápidos y reproducibles."
          },
          {
            title: "JSON Schema Contracts (Validación)",
            description: "Esquemas declarativos que definen el contrato exacto de datos de entrada y salida para cada operación del servicio."
          }
        ]
      }
    ]
  }
};
