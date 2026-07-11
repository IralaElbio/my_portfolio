import { Project } from "../../types";

export const duckGameCloneProject: Project = {
  id: "duck-game-clone",
  title: "Core Game Engine Architecture ",
  stack: ["C++", "SFML", "Custom Physics"],
  summary: "Desarrollo desde cero del backend y core lógico de un juego de plataformas multijugador, prescindiendo de motores comerciales y frameworks de red. Implementación de un motor de físicas parametrizable, sistema de colisiones AABB, arquitectura multihilo y mensajería binaria para sincronización en tiempo real.",
  imageUrl: "/projects/duck-game-clone-cover.png",
  highlights: [
    "Implementación manual del bucle principal del juego (game loop) y ciclo de ticks fijos.",
    "Gestión e integración del estado lógico de los actores en el backend (físicas básicas, colisiones matemáticas AABB).",
    "Diseño de un sistema de mensajería binaria para sincronización de estado en tiempo real entre clientes y servidor.",
    "Arquitectura multihilo para la gestión de conexiones simultáneas de jugadores y sincronización del estado en tiempo real.",
    "Diseño de un motor de físicas parametrizable (gravedad, fricción y aceleración) para simular movimientos fluidos en plataformas.",
  ],
  githubUrl: "https://github.com/IralaElbio/duck-game-clone",
  details: {
    videoUrl: "https://www.youtube.com/embed/cPuMURXMKg0",
    technicalAchievements: [
      "Diseño e implementación de una arquitectura multihilo para gestionar conexiones simultáneas de jugadores y sincronización del estado en tiempo real.",
      "Desarrollo de un motor de físicas personalizado (gravedad, fricción y aceleración) parametrizable para simular movimientos fluidos en plataformas.",
      "Construcción de un gestor de colisiones AABB (Axis-Aligned Bounding Box) determinista y resolución mediante eventos específicos.",
      "Implementación del patrón Strategy para desacoplar el comportamiento de los disparos y proyectiles.",
      "Creación de un sistema de empaquetado y serialización de mensajes de estado minimizando el uso de ancho de banda.",
      "Uso extensivo de C++ moderno (C++17) y programación multihilo limpia.",
      "Arquitectura extensible con soporte modular para la adición de nuevas armas y objetos interactivos mediante fábricas.",
    ],
    sections: [
      {
        id: "lobby",
        title: "Lógica de Pre-Juego: Sockets & Matchmaking",
        overview: [
          "La infraestructura del lobby utiliza sockets TCP nativos en C++ bajo una arquitectura cliente-servidor concurrente.",
          "Cada jugador conectado se encapsula en un hilo de ejecución dedicado ('ClientManager'), permitiendo la lectura asíncrona de comandos sin bloquear las operaciones globales del servidor.",
          "El emparejamiento y la contención de salas de espera se centralizan en 'GameManager', estructurado como un monitor thread-safe para sincronizar el acceso a recursos compartidos y prevenir condiciones de carrera (race conditions)."
        ],
        diagramUrl: "/projects/duck-game-clone/LobbyUML.png",
        challenges: [
          {
            title: "Gestión Concurrente de N Conexiones",
            challenge: "Aceptar y procesar múltiples conexiones entrantes del cliente en un socket pasivo sin detener ni ralentizar la ejecución del servidor.",
            solution: "Se delegó la recepción a un hilo de aceptación global, el cual delega inmediatamente el socket activo a un hilo de trabajo 'ClientManager' específico por cliente, aislando la comunicación y controlando las excepciones de red."
          },
          {
            title: "Sincronización y Race Conditions en el Matchmaking",
            challenge: "Evitar inconsistencias cuando varios clientes intentan unirse, salir o iniciar la partida en el mismo lobby simultáneamente.",
            solution: "Se implementó 'GameManager' bajo el patrón de Monitor, encapsulando las colecciones de lobbies y protegiendo las operaciones críticas mediante exclusión mutua (std::mutex) y variables de condición."
          },
          {
            title: "Transición Limpia a la Simulación",
            challenge: "Coordinar cuándo un lobby completo está listo, detener los hilos de pre-juego y transferir los descriptores de sockets al bucle de juego activo de forma transparente.",
            solution: "Al completarse la sala y marcarse todos los clientes como 'listos', el lobby notifica al monitor, el cual destruye el lobby de forma segura y lanza la instancia del juego ('GameInstance') transfiriéndole el control de los sockets."
          }
        ]
      },
      {
        id: "game-instance",
        title: "Inicialización de la Partida & Física Nativa",
        overview: [
          "Al iniciar el match, se genera una 'GameInstance' única que sirve como contenedor maestro de datos de la partida, controlando el ciclo de vida de los jugadores ('PlayerController') y el motor de físicas ('PhysicsEngine').",
          "Cada entidad posee un estado físico ('PhysicsState') y se rige por constantes configurables globales ('PhysicsConfig') permitiendo modificar dinámicamente la gravedad, la inercia o el coeficiente de fricción por partida."
        ],
        diagramUrl: "/projects/duck-game-clone/GameUML.png",
        challenges: [
          {
            title: "Sincronización de Entrada y Arranque Simultáneo",
            challenge: "Garantizar que todos los jugadores carguen el escenario y comiencen la simulación en el mismo instante exacto, evitando ventajas injustas.",
            solution: "Se diseñó una barrera de sincronización lógica en 'GameInstance'. El servidor espera el mensaje de confirmación de carga de todos los clientes antes de desbloquear el GameLoop y emitir la señal de inicio."
          },
          {
            title: "Simulación de Movimiento Suave sin Motor Comercial",
            challenge: "Lograr una respuesta física fluida para saltos, caídas y colisiones de plataformas sin depender de engines integrados.",
            solution: "Se programó un integrador físico de Euler modificado en el 'PhysicsEngine'. Se calculan fuerzas acumuladas (gravedad, fricción del suelo, impulsos) actualizando velocidad y posición en cada tick de forma analítica."
          }
        ]
      },
      {
        id: "gameloop-map",
        title: "Game Loop de Ticks Fijos & Colisiones AABB",
        overview: [
          "Para asegurar el determinismo, el servidor ejecuta un 'GameLoop' con un ciclo de ticks de frecuencia constante.",
          "El escenario se representa en el 'GameMap', que aloja las plataformas físicas, generadores de armas y los límites de la arena.",
          "La detección de colisiones se delega a 'CollisionManager' mediante cajas alineadas a los ejes (AABB), y la resolución de las mismas se maneja por eventos desacoplados en 'CollisionEventManager'.",
          "Al finalizar cada tick, el servidor empaqueta y serializa el estado completo en un mensaje binario compacto ('GameStateMessage') para sincronizar a todos los clientes de forma eficiente."
        ],
        challenges: [
          {
            title: "Detección de Colisión y Dirección de Impacto",
            challenge: "Determinar no solo si dos entidades colisionan, sino desde qué dirección ocurre el impacto para corregir la posición (ej. pisar una plataforma vs golpear su lateral).",
            solution: "Se estructuró el 'CollisionManager' para devolver un reporte detallado conteniendo la magnitud de la superposición (overlap) y el vector normal de colisión, lo que permite al resolutor reposicionar al actor exactamente en el borde del obstáculo."
          },
          {
            title: "Consistencia del Flujo de Ejecución",
            challenge: "Evitar desincronizaciones en red donde el estado de colisiones de un frame dependa del orden de procesamiento aleatorio de los hilos de entrada de los jugadores.",
            solution: "El 'GameLoop' sigue un orden secuencial estricto en cada tick: 1) Procesamiento de inputs encolados, 2) Actualización física preliminar, 3) Detección y resolución de colisiones, 4) Spawn de items, y 5) Serialización global del estado."
          }
        ]
      },
      {
        id: "weapons",
        title: "Extensibilidad del Arsenal y Patrón Strategy",
        overview: [
          "Las armas y objetos utilizables implementan la interfaz 'IActionableItem', unificando las acciones de presionar gatillo, soltar y actualización de estado.",
          "Se aplicó el patrón Strategy para modular las mecánicas de disparo mediante la abstracción 'ShootingStrategy', permitiendo acoplar diferentes tipos de proyectiles sin alterar el flujo principal de las armas."
        ],
        challenges: [
          {
            title: "Extensibilidad sin Modificación de Clases Core",
            challenge: "Añadir nuevas armas con mecánicas complejas (ej. escopetas con dispersión, lanzagranadas parabólicos) sin alterar el código de la clase 'PlayerWeapon'.",
            solution: "Se implementó el patrón Strategy. Cada arma recibe una estrategia de disparo inyectada en su construcción. La estrategia encapsula la lógica de instanciación del proyectil y consumo de munición."
          },
          {
            title: "Efectos Singulares de Proyectiles",
            challenge: "Modelar balas con físicas particulares (balas elásticas que rebotan, explosivas con daño de área) de forma limpia y polimórfica.",
            solution: "Se derivó una jerarquía de clases desde una base común 'Bullet', donde cada subclase sobreescribe el método de actualización física y colisión para inyectar su comportamiento específico."
          }
        ]
      }
    ]
  }
};
