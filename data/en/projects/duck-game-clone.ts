import { Project } from "../../types";

export const duckGameCloneProject: Project = {
  id: "duck-game-clone",
  title: "Core Game Engine Architecture",
  stack: ["C++", "SFML", "Custom Physics"],
  summary: "From-scratch development of the backend and logical core of a multiplayer platformer game, bypassing commercial engines and network frameworks. Implementation of a parameterizable physics engine, AABB collision system, multithreaded architecture, and binary messaging for real-time synchronization.",
  imageUrl: "/projects/duck-game-clone-cover.png",
  highlights: [
    "Manual implementation of the main game loop and fixed tick cycle.",
    "Management and integration of actor logical state in the backend (basic physics, AABB mathematical collisions).",
    "Design of a binary messaging system for real-time state synchronization between clients and server.",
    "Multithreaded architecture to manage simultaneous player connections and real-time state synchronization.",
    "Design of a parameterizable physics engine (gravity, friction, and acceleration) to simulate smooth platformer movements.",
  ],
  githubUrl: "https://github.com/IralaElbio/duck-game-clone",
  details: {
    videoUrl: "https://www.youtube.com/embed/cPuMURXMKg0",
    technicalAchievements: [
      "Design and implementation of a multithreaded architecture to manage simultaneous player connections and real-time state synchronization.",
      "Development of a parameterizable, custom physics engine (gravity, friction, and acceleration) to simulate smooth movements on platforms.",
      "Construction of a deterministic AABB (Axis-Aligned Bounding Box) collision manager and resolution via specific events.",
      "Implementation of the Strategy pattern to decouple shooting and projectile behaviors.",
      "Creation of a packet serialization system for state messages, minimizing bandwidth usage.",
      "Extensive use of modern C++ (C++17) and clean multithreaded programming.",
      "Extensible architecture with modular support for adding new weapons and interactive items using factories.",
    ],
    sections: [
      {
        id: "lobby",
        title: "Pre-Game Logic: Sockets & Matchmaking",
        overview: [
          "The lobby infrastructure uses native TCP sockets in C++ under a concurrent client-server architecture.",
          "Each connected player is encapsulated in a dedicated thread of execution ('ClientManager'), allowing asynchronous command reading without blocking global server operations.",
          "Matchmaking and waiting room management are centralized in 'GameManager', structured as a thread-safe monitor to synchronize access to shared resources and prevent race conditions."
        ],
        diagramUrl: "/projects/duck-game-clone/LobbyUML.png",
        challenges: [
          {
            title: "Concurrent Management of N Connections",
            challenge: "Accept and process multiple incoming client connections on a passive socket without stopping or slowing down server execution.",
            solution: "Listening was delegated to a global acceptance thread, which immediately hands off the active socket to a specific client 'ClientManager' worker thread, isolating communication and handling network exceptions."
          },
          {
            title: "Synchronization and Race Conditions in Matchmaking",
            challenge: "Avoid inconsistencies when multiple clients attempt to join, leave, or start the game in the same lobby simultaneously.",
            solution: "Implemented 'GameManager' under the Monitor pattern, encapsulating lobby collections and protecting critical operations using mutual exclusion (std::mutex) and condition variables."
          },
          {
            title: "Clean Transition to Simulation",
            challenge: "Coordinate when a full lobby is ready, stop pre-game threads, and transfer socket descriptors to the active game loop transparently.",
            solution: "When the room is full and all clients are marked as 'ready', the lobby notifies the monitor, which safely destroys the lobby and launches the game instance ('GameInstance'), transferring socket control to it."
          }
        ]
      },
      {
        id: "game-instance",
        title: "Match Initialization & Native Physics",
        overview: [
          "When starting the match, a single 'GameInstance' is spawned as the master container for match data, controlling the lifecycle of players ('PlayerController') and the physics engine ('PhysicsEngine').",
          "Each entity possesses a physical state ('PhysicsState') and is governed by global configurable constants ('PhysicsConfig'), allowing dynamic modification of gravity, inertia, or friction coefficient per match."
        ],
        diagramUrl: "/projects/duck-game-clone/GameUML.png",
        challenges: [
          {
            title: "Input Synchronization & Simultaneous Start",
            challenge: "Ensure all players load the level and begin the simulation at the exact same instant, avoiding unfair advantages.",
            solution: "Designed a logical synchronization barrier in 'GameInstance'. The server waits for a load confirmation message from all clients before unlocking the GameLoop and sending the start signal."
          },
          {
            title: "Smooth Movement Simulation without Commercial Engine",
            challenge: "Achieve smooth physics response for jumps, falls, and platform collisions without relying on built-in engines.",
            solution: "Programmed a modified Euler physical integrator in the 'PhysicsEngine'. Accumulated forces (gravity, ground friction, impulses) are calculated, updating velocity and position in each tick analytically."
          }
        ]
      },
      {
        id: "gameloop-map",
        title: "Fixed-Tick Game Loop & AABB Collisions",
        overview: [
          "To ensure determinism, the server runs a 'GameLoop' with a constant frequency tick cycle.",
          "The stage is represented by 'GameMap', which holds physical platforms, weapon spawners, and the arena boundaries.",
          "Collision detection is delegated to 'CollisionManager' using axis-aligned bounding boxes (AABB), and their resolution is handled by decoupled events in 'CollisionEventManager'.",
          "At the end of each tick, the server packages and serializes the entire state into a compact binary message ('GameStateMessage') to efficiently synchronize all clients."
        ],
        challenges: [
          {
            title: "Collision Detection & Impact Direction",
            challenge: "Determine not only if two entities collide, but from which direction the impact occurs to correct position (e.g., landing on a platform vs. hitting its side).",
            solution: "Structured 'CollisionManager' to return a detailed report containing overlap magnitude and the collision normal vector, allowing the resolver to reposition the actor exactly at the obstacle boundary."
          },
          {
            title: "Execution Flow Consistency",
            challenge: "Avoid network synchronization issues where a frame's collision state depends on the random processing order of player input threads.",
            solution: "The 'GameLoop' follows a strict sequential order in each tick: 1) Processing queued inputs, 2) Preliminary physics update, 3) Collision detection and resolution, 4) Spawning items, and 5) Global state serialization."
          }
        ]
      },
      {
        id: "weapons",
        title: "Arsenal Extensibility & Strategy Pattern",
        overview: [
          "Weapons and usable items implement the 'IActionableItem' interface, unifying trigger, release, and state update actions.",
          "The Strategy pattern was applied to modularize shooting mechanics via the 'ShootingStrategy' abstraction, allowing different projectile types to be coupled without altering the weapons' main flow."
        ],
        challenges: [
          {
            title: "Extensibility without Modifying Core Classes",
            challenge: "Add new weapons with complex mechanics (e.g., shotguns with spread, parabolic grenade launchers) without altering the 'PlayerWeapon' class code.",
            solution: "Implemented the Strategy pattern. Each weapon receives a shooting strategy injected at construction. The strategy encapsulates projectile instantiation and ammo consumption logic."
          },
          {
            title: "Unique Projectile Effects",
            challenge: "Cleanly and polymorphically model bullets with unique physics (bouncy bullets that ricochet, explosive bullets with area damage).",
            solution: "Derived a class hierarchy from a common 'Bullet' base, where each subclass overrides the physical update and collision method to inject its specific behavior."
          }
        ]
      }
    ]
  }
};
