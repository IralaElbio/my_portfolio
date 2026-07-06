"use client";

import React from "react";
import { portfolioData, SkillCategory } from "../data/portfolio";

export default function Skills() {
  const { skills } = portfolioData;

  const getCategoryStyles = (index: number) => {
    switch (index) {
      case 0: // Systems
        return {
          label: "Arquitectura",
          textClass: "text-indigo-400",
          borderClass: "hover:border-indigo-500/30"
        };
      case 1: // Algorithms
        return {
          label: "Algoritmia",
          textClass: "text-purple-400",
          borderClass: "hover:border-purple-500/30"
        };
      default: // Languages
        return {
          label: "Tecnologías",
          textClass: "text-emerald-400",
          borderClass: "hover:border-emerald-500/30"
        };
    }
  };

  return (
    <section id="skills" className="relative py-24 bg-[#030712] border-t border-gray-900/40">
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16 max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-indigo-400 uppercase mb-2">
            Habilidades Técnicas
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            Competencias Core
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            Especialización técnica enfocada en la resolución de problemas lógicos complejos, la optimización de algoritmos y el diseño de bases arquitectónicas sólidas.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((category: SkillCategory, idx: number) => {
            const style = getCategoryStyles(idx);
            
            return (
              <div
                key={category.title}
                className={`glass-card glass-card-hover rounded-2xl p-6 md:p-8 flex flex-col justify-between border border-gray-800/30 ${style.borderClass}`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-gray-800/50">
                    <span className={`text-xs font-semibold uppercase tracking-wider ${style.textClass}`}>
                      {style.label}
                    </span>
                    <span className="text-xs text-gray-500 font-medium">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-white mb-6">
                    {category.title}
                  </h3>

                  {/* Skills List */}
                  <ul className="flex flex-col gap-4 text-sm text-gray-300">
                    {category.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-3 group">
                        <svg
                          className={`w-4 h-4 ${style.textClass} shrink-0`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="group-hover:text-white transition-colors">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
