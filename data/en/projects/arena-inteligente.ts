import { Project } from "../../types";

export const arenaInteligenteProject: Project = {
  id: "arena-inteligente",
  title: "Simulation Framework for Intelligent Entities (Smart Arena)",
  stack: ["Unity", "C#", "Data-Oriented Logic"],
  summary: "Concurrent and decoupled simulation engine for agent control and combat systems in a grid environment.",
  imageUrl: "/projects/arena-inteligente-cover.png",
  highlights: [
    "Centralization of the update loop (Update) in a single central manager (TaskExecutor) using a dynamic HashSet to optimize performance.",
    "Modular task architecture using interfaces (ICubeActionTask) and parallel processing through independent channels.",
    "Event-driven reactive combat system, applying dependency injection (DamageInfo)."
  ],
  roadmap: "Next implementation: Decision-making system using Utility AI (Utility curves).",
  githubUrl: "https://github.com/IralaElbio/arena-inteligente",
  details: {
    technicalAchievements: [
      "Centralization of Unity's Update loop to improve cache locality and reduce the overhead of native-to-managed (C++ to C#) calls using a Singleton pattern and optimized collections.",
      "Task-based architecture built on the ICubeActionTask interface, allowing modular and sequential scheduling of logical, mechanical, and visual actions.",
      "Decoupled task delegation to agents via parallel TaskChannelProcessor instances, enabling concurrent execution of actions on a single entity.",
      "Abstract coordinate-based grid system using IPatternGridGenerator to define AoE strategies and dynamic attack layouts decoupled from the physical 3D space.",
      "Event-driven combat combo engine using ScriptableObjects (PlayerAttackData) to inject dynamic payloads into standalone VFX hazard prefabs.",
      "Reactive health tracking (HealthComponent) built on top of interfaces (IDamageable) and events (Action), allowing seamless extension of damage and death behaviors."
    ],
    sections: [
      {
        id: "task-system",
        title: "Concurrent Scheduling: Central Loop & Parallel Channels",
        overview: [
          "The simulation system is designed to support hundreds of active agents operating independently. Instead of giving each agent its own native Unity Update loop—which would cause massive CPU overhead due to native-to-managed context switching—we developed a centralized TaskExecutor.",
          "The TaskExecutor maintains a dynamic HashSet of active cubes and runs a single update loop. Cubes delegate their internal tasks to an array of TaskChannelProcessor instances classified by type (Movement, Visual, Logic, etc.).",
          "This allows a single agent to execute physical movement, light blinking, and logical processing concurrently without blocking other execution channels, significantly optimizing global performance."
        ],
        challenges: [
          {
            title: "Overhead from Multiple MonoBehaviour Update Calls",
            challenge: "Having multiple independent cube instances in the scene executing logic every frame via Unity's native Update() quickly degrades CPU performance due to native-to-managed context switching.",
            solution: "Removed the Update() method from the cubes. Created a central TaskExecutor Singleton that only processes (ExecuteTasks) cubes registered in its active HashSet, removing them from the update list once idle."
          },
          {
            title: "Concurrent Execution without Thread Blocking",
            challenge: "Enabling a cube to move to a coordinate while flashing a warning color and charging a logic-based spell concurrently, without tasks overriding or blocking each other.",
            solution: "Designed independent task channels. CubeBrain initializes a distinct TaskChannelProcessor for each TaskType. Tasks are enqueued and run within their specific channel, allowing clean, parallel entity execution."
          }
        ],
        subSections: [
          {
            title: "ICubeActionTask (The Contract)",
            description: "Generic interface defining the lifecycle of any task (Init, Update, Complete), enabling modular creation of physical, visual, or offensive actions."
          },
          {
            title: "TaskChannelProcessor (The Channel)",
            description: "Internal manager that enqueues and sequentially processes tasks of a specific channel on a cube, ensuring no conflicting tasks are active on the same channel."
          }
        ]
      },
      {
        id: "grid-logic",
        title: "Spatial Coordination: Pattern Generators & GridManager",
        overview: [
          "To avoid coupling the tactical intelligence of the Boss with the physical 3D GameObjects in the scene, we implemented a coordinate-based architecture using virtual Vector2Int grid spaces.",
          "The strategist (Boss) designs its intents in purely logical and spatial terms using the IPatternGridGenerator contract. This generator calculates a list of relative or absolute coordinates (lines, paths tracked to the player, or broad areas).",
          "The GridManager receives this logical pattern alongside a task factory function. It maps the coordinates to the active CubeBrain instances and injects the physical tasks to be executed with controlled delays."
        ],
        challenges: [
          {
            title: "Coupling Between Attack Patterns and GameObjects",
            challenge: "Modifying the spatial layout of the arena or introducing new combat behaviors would require rewriting substantial portions of the Boss or individual cube code if they were coupled.",
            solution: "Abstracted attack layouts using the IPatternGridGenerator (e.g., LinePattern, PathToTargetPattern). The Boss only determines which pattern to use, while the GridManager dynamically maps coordinates to physical cubes."
          },
          {
            title: "Grid Task Sequencing with Propagation Delays",
            challenge: "Creating wave-based attacks that propagate through the arena (domino effect) requires precise timing control of task initialization for each cube based on grid distance.",
            solution: "The GridManager processes the coordinate layers returned by the pattern generator and applies an incremental delay factor during task injection, queuing actions with asynchronous delays."
          }
        ],
        subSections: [
          {
            title: "IPatternGridGenerator (The Strategist)",
            description: "Contract that calculates sets of 2D grid coordinates completely decoupled from the physical 3D space."
          },
          {
            title: "GridManager (El Operator)",
            description: "Central component that registers and indexes all CubeBrains by grid coordinates, translating logical positions to real game entities."
          }
        ]
      },
      {
        id: "combat-engine",
        title: "Combat System: Damage Pipeline & Game Feel",
        overview: [
          "The combat and damage pipeline is structured around reactive, event-driven design to eliminate tight dependencies between attackers and targets.",
          "Any destructible entity implements IDamageable, delegating state tracking to a reusable HealthComponent that exposes events like OnDamageTaken and OnDeath.",
          "The player does not apply damage directly: the CombatManager uses combos configured via ScriptableObjects (PlayerAttackData) to spawn a visual effect prefab (Slash). This VFX prefab carries the DamageInfo payload and evaluates physical triggers. Upon impact, the prefab applies damage to the target's IDamageable and invokes a HitStopManager to trigger micro frame freezes, amplifying combat feedback."
        ],
        challenges: [
          {
            title: "Code Tight Coupling During Damage Application",
            challenge: "Directly linking player attack scripts to enemy health classes prevents the addition of new destructible hazards or enemy types without refactoring multiple combat logic files.",
            solution: "Created the IDamageable interface and a DamageInfo data container. Targets only need to implement the interface, and damage dealers only interact with IDamageable, establishing a clean dependency injection flow."
          },
          {
            title: "Handling Impact Micro-Pauses (Hit-Stop)",
            challenge: "Creating a brief pause in game time to give weight to attacks without stopping background system tasks or causing jerky engine frame interpolation.",
            solution: "Developed a standalone HitStopManager that temporarily scales down the physics engine time scale (Time.timeScale) and uses structured coroutines to smoothly restore standard speed after a fraction of a second."
          }
        ],
        subSections: [
          {
            title: "PlayerAttackData (ScriptableObjects)",
            description: "Configuration data containers for attacks defining damage values, ranges, combo timings, and visual references in a decoupled asset format."
          },
          {
            title: "Slash VFX (The Physical Emitter)",
            description: "Prefabs that manage physical 3D collision and trigger overlap checks, isolating the character from the damage resolution step."
          }
        ]
      }
    ]
  }
};
