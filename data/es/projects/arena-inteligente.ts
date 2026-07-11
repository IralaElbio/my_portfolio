import { Project } from "../../types";

export const arenaInteligenteProject: Project = {
  id: "arena-inteligente",
  title: "Framework de Simulación para Entidades Inteligentes (Arena Inteligente)",
  stack: ["Unity", "C#", "Data-Oriented Logic"],
  summary: "Motor de simulación concurrente y desacoplada para el control de agentes y sistemas de combate en un entorno de cuadrícula (Grid).",
  imageUrl: "/projects/arena-inteligente-cover.png",
  highlights: [
    "Centralización del bucle de actualización (Update) en un único gestor central (TaskExecutor) usando un HashSet dinámico para optimizar el rendimiento.",
    "Arquitectura modular de tareas mediante interfaces (ICubeActionTask) y procesamiento en paralelo por canales independientes.",
    "Sistema de combate reactivo guiado por eventos, aplicando inyección de dependencias (DamageInfo)."
  ],
  roadmap: "Próxima implementación: Sistema de toma de decisiones mediante Utility AI (Curvas de utilidad).",
  githubUrl: "https://github.com/IralaElbio/arena-inteligente",
  details: {
    technicalAchievements: [
      "Centralización del Update de Unity para mejorar la localidad de caché y reducir la sobrecarga de llamadas nativas (C++ a C#) mediante el patrón Singleton y colecciones optimizadas.",
      "Arquitectura de tareas basada en la interfaz ICubeActionTask, que permite la programación modular y secuencial de acciones lógicas, mecánicas y visuales.",
      "Desacoplamiento de la asignación de tareas a los cubos gracias a procesadores de canales paralelos (TaskChannelProcessor), permitiendo la ejecución concurrente de acciones en un mismo agente.",
      "Sistema de cuadrícula abstracto mediante IPatternGridGenerator para definir estrategias de área de efecto y patrones de ataque dinámicos desacoplados de los objetos físicos.",
      "Motor de combos de combate guiado por eventos, utilizando ScriptableObjects (PlayerAttackData) para la inyección de datos dinámicos en prefabs de efectos visuales independientes.",
      "Componente de salud reactivo (HealthComponent) basado en interfaces (IDamageable) y eventos (Action), facilitando la extensión de comportamientos al recibir daño o morir."
    ],
    sections: [
      {
        id: "task-system",
        title: "Planificación Concurrente: Bucle Central y Canales Paralelos",
        overview: [
          "El sistema de simulación está diseñado para soportar cientos de cubos activos operando de manera independiente. En lugar de dotar a cada cubo con el ciclo Update nativo de Unity, lo cual generaría una sobrecarga masiva de CPU debido a la transición constante de contexto nativo-managed, se desarrolló un TaskExecutor centralizado.",
          "El TaskExecutor mantiene un HashSet dinámico con los cubos activos y ejecuta un único bucle de actualización. Los cubos delegan sus tareas internas a un array de TaskChannelProcessor clasificados por su tipo (Movement, Visual, Logic, etc.).",
          "Esto permite que un mismo agente pueda realizar movimientos físicos, parpadeos de luces y ejecuciones lógicas en paralelo sin bloquear los demás canales de ejecución, optimizando el rendimiento global del procesador."
        ],
        challenges: [
          {
            title: "Sobrecarga por Múltiples Actualizaciones de MonoBehaviour",
            challenge: "Tener múltiples instancias independientes de cubos en el escenario ejecutando lógica en cada frame a través del Update() de Unity degrada rápidamente la CPU debido al overhead de llamadas nativas.",
            solution: "Se eliminó el Update() de los cubos. Se implementó TaskExecutor como un Singleton central que solo actualiza (ExecuteTasks) a los cubos registrados en su HashSet de actividad, retirándolos del bucle cuando terminan sus tareas."
          },
          {
            title: "Ejecución Concurrente sin Bloqueo de Hilos",
            challenge: "Lograr que un cubo pueda moverse a una coordenada mientras realiza un parpadeo visual de advertencia y carga un hechizo lógico, sin que las tareas colisionen o se sobreescriban.",
            solution: "Se diseñaron canales de tareas independientes. CubeBrain inicializa un procesador (TaskChannelProcessor) por cada TaskType. La solicitud de tarea se encola y ejecuta en el canal específico, permitiendo concurrencia modular."
          }
        ],
        subSections: [
          {
            title: "ICubeActionTask (El Contrato)",
            description: "Interfaz genérica que define el ciclo de vida de cualquier tarea (Init, Update, Complete), permitiendo crear acciones físicas, visuales o de ataque modulares."
          },
          {
            title: "TaskChannelProcessor (El Canal)",
            description: "Gestor interno que encola y procesa secuencialmente las tareas de un canal específico del cubo, garantizando que un canal no tenga tareas en conflicto."
          }
        ]
      },
      {
        id: "grid-logic",
        title: "Coordinación Espacial: Generadores de Patrones y GridManager",
        overview: [
          "Para evitar acoplar la inteligencia táctica del Boss con los componentes físicos tridimensionales de la escena, se implementó una arquitectura basada en un grid de coordenadas virtuales Vector2Int.",
          "El estratega (Boss) genera sus intenciones en términos puramente lógicos y espaciales usando el contrato IPatternGridGenerator. Este generador calcula un listado de coordenadas relativas o absolutas (líneas, caminos guiados hacia el jugador, áreas completas).",
          "El GridManager recibe este patrón lógico junto a una fábrica de tareas, localiza las instancias reales de CubeBrain correspondientes a esas coordenadas, y les inyecta las tareas físicas para que inicien su ejecución con retrasos controlados."
        ],
        challenges: [
          {
            title: "Acoplamiento entre Patrones de Ataque y GameObjects",
            challenge: "Modificar la disposición espacial de la arena o añadir nuevos patrones de combate requeriría reescribir gran parte del código del Boss y de los cubos individuales si estuvieran fuertemente acoplados.",
            solution: "Se abstrayeron los patrones de ataque mediante IPatternGridGenerator (ej. LinePattern, PathToTargetPattern). El Boss solo decide qué patrón usar, mientras que el GridManager realiza el mapeo dinámico a los cubos físicos."
          },
          {
            title: "Secuenciación de Tareas con Delays en Cuadrícula",
            challenge: "Ejecutar ataques que se propagan en ola por la arena (efecto dominó) requiere controlar de forma precisa el tiempo de inicio de cada cubo individual según su posición en el grid.",
            solution: "El GridManager procesa las capas de coordenadas devueltas por el generador de patrones y aplica un temporizador incremental en la instanciación de tareas físicas, encolando acciones con delays asíncronos."
          }
        ],
        subSections: [
          {
            title: "IPatternGridGenerator (El Estratega)",
            description: "Contrato que calcula conjuntos de posiciones bidimensionales en la cuadrícula lógicamente desacoplada del espacio de físicas."
          },
          {
            title: "GridManager (El Operador)",
            description: "Componente central que mantiene el registro indexado de todos los CubeBrains por coordenada, traduciendo el espacio lógico a entidades de juego reales."
          }
        ]
      },
      {
        id: "combat-engine",
        title: "Sistema de Combate: Pipeline de Daño y Game Feel",
        overview: [
          "El sistema de combate y daño se estructuró de forma reactiva y guiada por eventos para evitar la comunicación directa entre atacante y agredido.",
          "Cualquier entidad destructible implementa IDamageable, delegando la lógica interna a un HealthComponent reutilizable que expone eventos como OnDamageTaken y OnDeath.",
          "El jugador no inflige daño directamente: su CombatManager utiliza combos definidos mediante ScriptableObjects (PlayerAttackData) para instanciar un prefab VFX (Slash). Este prefab porta el contenedor de datos de daño (DamageInfo) y evalúa la colisión física. Al impactar, el prefab aplica el daño al IDamageable del objetivo y llama a HitStopManager para congelar momentáneamente la pantalla, intensificando el impacto."
        ],
        challenges: [
          {
            title: "Interdependencia de Código al Aplicar Daño",
            challenge: "Acoplar los scripts de ataque del jugador a las clases de vida de los enemigos impide crear nuevos tipos de enemigos u obstáculos destructibles sin modificar múltiples archivos de lógica de combate.",
            solution: "Se definió la interfaz IDamageable y una estructura de datos DamageInfo. Cualquier objeto que deba recibir daño solo implementa IDamageable, y el emisor solo conoce la interfaz, permitiendo inyección de dependencias limpia."
          },
          {
            title: "Gestión de Pausa de Impacto (Hit-Stop)",
            challenge: "Generar una micro-pausa en el tiempo del juego para dar peso al golpe sin congelar procesos del sistema ni romper la interpolación de movimiento del motor.",
            solution: "Se desarrolló un HitStopManager independiente que altera temporalmente la escala de tiempo física (Time.timeScale) y ejecuta corrutinas dedicadas para restaurar gradualmente el flujo de tiempo tras una fracción de segundo de impacto."
          }
        ],
        subSections: [
          {
            title: "PlayerAttackData (ScriptableObjects)",
            description: "Contenedores de datos de configuración de ataques que definen el daño, rangos, ventanas de combos y referencias visuales de forma desacoplada."
          },
          {
            title: "Slash VFX (El Emisor Físico)",
            description: "Prefabs que gestionan la colisión tridimensional y la lógica del trigger de impacto, aislando al personaje de la responsabilidad del cálculo de daño."
          }
        ]
      }
    ]
  }
};
