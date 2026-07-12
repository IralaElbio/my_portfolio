"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Project } from "@/data/portfolio";

interface ProjectDetailClientProps {
  project: Project;
  dict: any;
  locale: string;
}

export default function ProjectDetailClient({ project, dict, locale }: ProjectDetailClientProps) {
  // State for active tab in architecture details
  const [activeTab, setActiveTab] = useState<string>(project?.details?.sections[0]?.id || "lobby");
  // State for active challenge index within the selected section
  const [expandedChallenge, setExpandedChallenge] = useState<number | null>(0);
  // State for modal image viewer (lightbox)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  if (!project || !project.details) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#030712] text-gray-100 px-6">
        <h1 className="text-3xl font-bold text-red-400 mb-4">{dict.projectDetail.notFound}</h1>
        <p className="text-gray-400 mb-8">{dict.projectDetail.notFoundText}</p>
        <Link
          href={`/${locale}`}
          className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-300 shadow-lg shadow-indigo-500/20"
        >
          {dict.projectDetail.backHome}
        </Link>
      </div>
    );
  }

  const { details } = project;
  const activeSection = details.sections.find((s) => s.id === activeTab) || details.sections[0];

  const getStackBadgeColor = (tech: string) => {
    const t = tech.toLowerCase();
    if (t.includes("c++")) return "bg-indigo-950/30 border-indigo-500/20 text-indigo-300";
    if (t.includes("c#") || t.includes("unity")) return "bg-purple-950/30 border-purple-500/20 text-purple-300";
    if (t.includes("python") || t.includes("pytest")) return "bg-emerald-950/30 border-emerald-500/20 text-emerald-300";
    return "bg-gray-800/30 border-gray-700/40 text-gray-300";
  };

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 font-sans selection:bg-indigo-500/30 selection:text-white pb-24">
      {/* Top Header / Nav Bar */}
      <header className="sticky top-0 z-40 w-full bg-[#030712]/70 backdrop-blur-md border-b border-gray-900/40 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link
            href={`/${locale}#projects`}
            className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors duration-300 font-medium"
          >
            <svg
              className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            <span>{dict.common.backToProjects}</span>
          </Link>
          <div className="text-xs text-indigo-400 font-semibold tracking-wider uppercase">
            {locale === "en" ? "Software Engineering • Case Study" : "Ingeniería de Software • Caso de Estudio"}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 md:px-8 mt-12 animate-fade-in-up">
        {/* Project Title & Stack */}
        <section className="mb-12">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className={`px-3 py-1 rounded-full border ${getStackBadgeColor(tech)} text-xs font-semibold`}
              >
                {tech}
              </span>
            ))}
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            {project.title}
          </h1>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-4xl">
            {project.summary}
          </p>

          {project.githubUrl && (
            <div className="mt-6">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 border border-gray-800 hover:border-indigo-500/50 hover:bg-gray-850 text-sm text-gray-200 hover:text-white transition-all duration-300 group shadow-md"
              >
                <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
                <span>{locale === "en" ? "Explore source code on GitHub" : "Explorar código fuente en GitHub"}</span>
              </a>
            </div>
          )}
        </section>

        {/* Video & Logros Clave Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Video Player Column */}
          {details.videoUrl && (
            <div className="lg:col-span-7 flex flex-col justify-start">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-gray-800 bg-black shadow-2xl">
                <iframe
                  width="100%"
                  height="100%"
                  src={details.videoUrl}
                  title="Demostración del Proyecto"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="border-0"
                ></iframe>
              </div>
              <span className="text-xs text-gray-500 mt-2.5 text-center italic">
                {locale === "en" 
                  ? "Demo video: Real-time gameplay and client-server synchronization." 
                  : "Video demostrativo: Jugabilidad y sincronización en tiempo real cliente-servidor."}
              </span>
            </div>
          )}

          {/* Technical Achievements Column */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-gray-950/40 border border-gray-800/40 rounded-2xl p-6 backdrop-blur-sm">
            <div>
              <h3 className="text-sm font-semibold tracking-wider text-indigo-400 uppercase mb-4 pb-2 border-b border-gray-900">
                {dict.projectDetail.achievements}
              </h3>
              <ul className="space-y-3.5 text-xs text-gray-300 leading-relaxed">
                {details.technicalAchievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5"></span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Tabbed Architecture Analysis Section */}
        <section className="mb-12">
          <div className="mb-8">
            <span className="text-xs font-semibold tracking-wider text-indigo-400 uppercase mb-2 block">
              {dict.projectDetail.breakdown}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              {dict.projectDetail.deepAnalysis}
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              {dict.projectDetail.deepAnalysisText}
            </p>
          </div>

          {/* Tabs bar */}
          <div className="flex overflow-x-auto border-b border-gray-900 gap-1 pb-px scrollbar-none mb-8">
            {details.sections.map((section) => (
              <button
                key={section.id}
                onClick={() => {
                  setActiveTab(section.id);
                  setExpandedChallenge(0);
                }}
                className={`flex-shrink-0 px-5 py-3.5 text-xs font-bold transition-all duration-300 relative border-b-2 -mb-px outline-none ${
                  activeTab === section.id
                    ? "text-indigo-400 border-indigo-500 bg-indigo-950/10"
                    : "text-gray-400 border-transparent hover:text-gray-200 hover:bg-gray-900/40"
                }`}
              >
                {section.title.split(":")[0]} {/* Main title before colon for shorter buttons */}
              </button>
            ))}
          </div>

          {/* Active Tab Content Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Overview & UML diagram */}
            <div className="lg:col-span-6 space-y-6">
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">
                  {activeSection.title}
                </h3>
                <div className="space-y-3.5 text-sm text-gray-400 leading-relaxed">
                  {activeSection.overview.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {activeSection.diagramUrl && (
                <div className="glass-card rounded-2xl p-4 overflow-hidden border border-gray-800/60 bg-gray-950/20 group">
                  <div className="text-xs font-semibold text-gray-400 mb-3 flex items-center justify-between">
                    <span>{dict.projectDetail.technicalDiagram}</span>
                    <button
                      onClick={() => setLightboxImage(activeSection.diagramUrl || null)}
                      className="text-indigo-400 hover:text-indigo-300 transition-colors text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                      </svg>
                      {dict.projectDetail.maximize}
                    </button>
                  </div>
                  <div
                    onClick={() => setLightboxImage(activeSection.diagramUrl || null)}
                    className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-gray-900 border border-gray-800/80 cursor-zoom-in transition-all group-hover:border-indigo-500/20"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeSection.diagramUrl}
                      alt={activeSection.title}
                      className="object-contain w-full h-full p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Challenges & Sub-components */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Challenges & Solutions Accordion */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-sm font-semibold tracking-wider text-indigo-400 uppercase mb-4 pb-2 border-b border-gray-900">
                  {dict.projectDetail.resolvedChallenges}
                </h3>
                
                <div className="space-y-3">
                  {activeSection.challenges.map((challenge, cIdx) => (
                    <div
                      key={cIdx}
                      className="border border-gray-900 rounded-xl overflow-hidden bg-[#050b18]/40"
                    >
                      <button
                        onClick={() => setExpandedChallenge(expandedChallenge === cIdx ? null : cIdx)}
                        className="w-full flex items-center justify-between p-4 text-left text-xs font-bold text-gray-200 hover:text-white hover:bg-gray-900/30 transition-colors"
                      >
                        <span>{challenge.title}</span>
                        <svg
                          className={`w-4 h-4 text-indigo-400 transform transition-transform duration-300 ${
                            expandedChallenge === cIdx ? "rotate-180" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                      </button>

                      {expandedChallenge === cIdx && (
                        <div className="p-4 border-t border-gray-900 bg-gray-950/20 text-xs space-y-3 animate-fade-in-up">
                          <div className="p-3 rounded-lg bg-red-950/10 border border-red-500/10">
                            <span className="font-extrabold text-red-400 block mb-1">{dict.projectDetail.challengeLabel}</span>
                            <p className="text-gray-400 leading-relaxed">{challenge.challenge}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-indigo-950/15 border border-indigo-500/10">
                            <span className="font-extrabold text-indigo-400 block mb-1">{dict.projectDetail.solutionLabel}</span>
                            <p className="text-gray-300 leading-relaxed">{challenge.solution}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Subcomponents Showcase */}
              {activeSection.subSections && activeSection.subSections.length > 0 && (
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="text-sm font-semibold tracking-wider text-purple-400 uppercase mb-4 pb-2 border-b border-gray-900">
                    {dict.projectDetail.keyComponents}
                  </h3>

                  <div className="space-y-4">
                    {activeSection.subSections.map((sub, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-gray-900/60 bg-gray-950/30"
                      >
                        {sub.imageUrl && (
                          <div
                            onClick={() => setLightboxImage(sub.imageUrl || null)}
                            className="w-full sm:w-28 h-20 flex-shrink-0 rounded-lg overflow-hidden border border-gray-900 bg-gray-950 relative cursor-zoom-in group/sub"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={sub.imageUrl}
                              alt={sub.title}
                              className="object-cover w-full h-full transition-transform duration-300 group-hover/sub:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/sub:opacity-100 transition-opacity flex items-center justify-center">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                              </svg>
                            </div>
                          </div>
                        )}
                        <div className="flex-1 flex flex-col justify-center">
                          <h4 className="text-xs font-bold text-white mb-1.5">{sub.title}</h4>
                          <p className="text-gray-400 text-xs leading-relaxed">{sub.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 cursor-zoom-out animate-fade-in-up"
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-900/60"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative max-w-5xl max-h-[85vh] w-full h-full flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxImage}
              alt="UML ampliado"
              className="object-contain max-w-full max-h-full rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
}
