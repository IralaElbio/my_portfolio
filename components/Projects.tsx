"use client";

import React from "react";
import { portfolioData, Project } from "../data/portfolio";
import Link from "next/link";

export default function Projects() {
  const { projects } = portfolioData;
  
  const getStackBadgeColor = (tech: string) => {
    const t = tech.toLowerCase();
    if (t.includes("c++")) return "bg-indigo-950/30 border-indigo-500/20 text-indigo-300";
    if (t.includes("c#") || t.includes("unity")) return "bg-purple-950/30 border-purple-500/20 text-purple-300";
    if (t.includes("python") || t.includes("pytest")) return "bg-emerald-950/30 border-emerald-500/20 text-emerald-300";
    return "bg-gray-800/30 border-gray-700/40 text-gray-300";
  };

  return (
    <section id="projects" className="relative py-24 bg-[#030712] border-t border-gray-900/40">
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16 max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-indigo-400 uppercase mb-2">
            Proyectos Seleccionados
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            Ingeniería de Software & Arquitectura Lógica
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            Una colección de proyectos enfocados en el rendimiento, la optimización, el desacoplamiento y la concurrencia.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8">
          {projects.map((project: Project) => (
            <div
              key={project.id}
              className="glass-card glass-card-hover rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 relative overflow-hidden"
            >
              {/* Left detail column (Title, stack, summary) */}
              <div className="flex-1 flex flex-col justify-between z-10">
                <div>
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2 mb-4 text-xs">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 rounded-full border ${getStackBadgeColor(tech)} font-medium`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {project.summary}
                  </p>
                </div>

                {/* Links */}
                <div className="mt-4 md:mt-0 pt-4 md:pt-0 border-t border-gray-800/40 md:border-t-0 flex flex-wrap gap-4 items-center">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors group"
                    >
                      <span>Código en GitHub</span>
                      <svg
                        className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  )}

                  {project.details && (
                    <Link
                      href={`/proyectos/${project.id}`}
                      className="inline-flex items-center gap-1.5 text-xs bg-indigo-650 hover:bg-indigo-600 border border-indigo-500/30 hover:border-indigo-500/50 text-white px-3.5 py-2 rounded-xl font-semibold transition-all duration-300 shadow-md shadow-indigo-550/10 hover:shadow-indigo-550/25 group cursor-pointer"
                    >
                      <span>Ver Caso de Estudio</span>
                      <svg
                        className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  )}
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-between bg-gray-950/40 rounded-xl p-5 border border-gray-800/40 z-10">
                <div>
                  <div className="text-xs text-gray-400 font-semibold tracking-wide mb-3 border-b border-gray-800/50 pb-2">
                    Destacados de Ingeniería
                  </div>
                  
                  {/* Highlights list */}
                  <ul className="flex flex-col gap-3 text-xs text-gray-300">
                    {project.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="text-indigo-400 select-none font-bold">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Optional Roadmap */}
                {project.roadmap && (
                  <div className="mt-6 pt-4 border-t border-gray-800/50">
                    <div className="text-xs font-semibold text-purple-400 mb-1 flex items-center gap-1.5">
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Próxima actualización
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed italic">
                      {project.roadmap}
                    </p>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
