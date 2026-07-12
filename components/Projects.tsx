"use client";

import React from "react";
import { Project, MentionedProject } from "@/data/portfolio";
import Link from "next/link";

interface ProjectsProps {
  projects: Project[];
  otherProjects: MentionedProject[];
  dict: any;
  locale: string;
}

export default function Projects({ projects, otherProjects, dict, locale }: ProjectsProps) {
  const getStackBadgeColor = (tech: string) => {
    const t = tech.toLowerCase();
    if (t.includes("c++")) return "bg-indigo-950/30 border-indigo-500/20 text-indigo-300";
    if (t.includes("c#") || t.includes("unity")) return "bg-purple-950/30 border-purple-500/20 text-purple-300";
    if (t.includes("python") || t.includes("pytest") || t.includes("pygame")) return "bg-emerald-950/30 border-emerald-500/20 text-emerald-300";
    if (t.includes("go") || t.includes("concurrency")) return "bg-cyan-950/30 border-cyan-500/20 text-cyan-300";
    return "bg-gray-800/30 border-gray-700/40 text-gray-300";
  };

  const getOtherProjectIcon = (stack: string[]) => {
    const combined = stack.join(" ").toLowerCase();
    if (combined.includes("c++") || combined.includes("cmake")) {
      // Terminal icon for systems / CPU sim
      return (
        <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <polyline points="4 17 10 11 4 5" />
            <line x1="12" y1="19" x2="20" y2="19" />
          </svg>
        </div>
      );
    }
    if (combined.includes("go") || combined.includes("concurrency") || combined.includes("cache")) {
      // Database/Cache icon
      return (
        <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
          </svg>
        </div>
      );
    }
    // Share/Network/Graph icon for algorithms / py
    return (
      <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
      </div>
    );
  };

  return (
    <section id="projects" className="relative py-24 bg-[#030712] border-t border-gray-900/40">
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-start mb-16 max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-indigo-400 uppercase mb-2">
            {dict.tag}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            {dict.title}
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            {dict.subtitle}
          </p>
        </div>

        {/* Featured Projects Stack */}
        <div className="flex flex-col gap-16">
          {projects.map((project: Project, index: number) => {
            const isReversed = index % 2 !== 0;
            return (
              <div
                key={project.id}
                className={`group relative glass-card rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row gap-8 lg:gap-12 overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(99,102,241,0.15)] hover:border-gray-800/80 ${
                  isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
              >
                {/* Project Image Column */}
                {project.imageUrl && (
                  <div className="flex-1 lg:max-w-[42%] w-full aspect-video lg:aspect-auto lg:h-[340px] rounded-xl overflow-hidden border border-gray-900 bg-gray-950 relative">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-950/20 to-transparent pointer-events-none" />
                  </div>
                )}

                {/* Project Details Column */}
                <div className="flex-1 flex flex-col justify-between z-10">
                  <div>
                    {/* Tech stack badges */}
                    <div className="flex flex-wrap gap-2 mb-4 text-[11px]">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`px-2.5 py-0.5 rounded-full border ${getStackBadgeColor(tech)} font-medium`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3 hover:text-indigo-400 transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      {project.summary}
                    </p>

                    {/* Integrated Key Highlights */}
                    <div className="mb-6">
                      <div className="text-xs text-gray-400 font-semibold tracking-wide mb-3 border-b border-gray-900 pb-2">
                        {dict.highlightsHeader}
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] text-gray-300">
                        {project.highlights.map((highlight, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2 leading-relaxed">
                            <span className="text-indigo-400 select-none font-bold">•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Optional Roadmap */}
                    {project.roadmap && (
                      <div className="mt-4 pt-3 border-t border-gray-900/60">
                        <div className="text-[11px] font-semibold text-purple-400 mb-1 flex items-center gap-1.5">
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          {dict.roadmapHeader}
                        </div>
                        <p className="text-[11px] text-gray-400 leading-relaxed italic">
                          {project.roadmap}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Links */}
                  <div className="mt-6 pt-4 border-t border-gray-900/60 flex flex-wrap gap-4 items-center">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors group/link"
                      >
                        <span>{dict.codeLink}</span>
                        <svg
                          className="w-3.5 h-3.5 transform group-hover/link:translate-x-0.5 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </a>
                    )}

                    {project.details && (
                      <Link
                        href={`/${locale}/proyectos/${project.id}`}
                        className="inline-flex items-center gap-1.5 text-xs bg-indigo-650 hover:bg-indigo-600 border border-indigo-500/30 hover:border-indigo-500/50 text-white px-3.5 py-2 rounded-xl font-semibold transition-all duration-300 shadow-md shadow-indigo-950/10 hover:shadow-indigo-555/25 group/btn cursor-pointer"
                      >
                        <span>{dict.studyCaseLink}</span>
                        <svg
                          className="w-3.5 h-3.5 transform group-hover/btn:translate-x-0.5 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Link>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Other Mentioned Projects Grid */}
        {otherProjects && otherProjects.length > 0 && (
          <div className="mt-28 border-t border-gray-900/60 pt-16">
            <div className="flex flex-col items-start mb-12 max-w-2xl">
              <h3 className="text-2xl font-bold text-white tracking-tight mb-3">
                {dict.otherProjectsTitle}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {dict.otherProjectsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project: MentionedProject) => (
                <div
                  key={project.id}
                  className="glass-card glass-card-hover rounded-xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-gray-800/80 hover:shadow-[0_0_20px_-5px_rgba(99,102,241,0.1)] group"
                >
                  <div>
                    {/* Top Row: Icon & GitHub link */}
                    <div className="flex items-center justify-between mb-5">
                      {getOtherProjectIcon(project.stack)}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-white transition-colors duration-300"
                          title={dict.codeLink}
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                          </svg>
                        </a>
                      )}
                    </div>

                    <h4 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors duration-300">
                      {project.title}
                    </h4>

                    <p className="text-gray-400 text-xs leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mt-4 text-[10px]">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2 py-0.5 rounded-full border ${getStackBadgeColor(tech)} font-medium`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
