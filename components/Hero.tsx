"use client";

import React from "react";
import { portfolioData } from "../data/portfolio";

export default function Hero() {
  const { name, subtitles, focusText, githubUrl, linkedinUrl } = portfolioData.personalInfo;

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-[#030712]">
      {/* Cybernetic ambient glow highlights - Indigo and Purple blurs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 left-1/3 -translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[130px] pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 w-full text-center flex flex-col items-center animate-fade-in-up">
        
        {/* Academic & Tech Status Badge */}
        <span className="text-xs md:text-sm font-semibold tracking-wide text-indigo-400 mb-4 px-4 py-1.5 rounded-full border border-indigo-500/10 bg-indigo-950/20 backdrop-blur-sm">
          Estudiante de Ingeniería & Desarrollador de Software
        </span>
        
        {/* Name Title */}
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          {name}
        </h1>
        
        {/* Focus Subtitles list */}
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 mb-8 text-sm text-gray-300">
          {subtitles.map((sub, index) => (
            <React.Fragment key={index}>
              {index > 0 && <span className="text-gray-600 hidden sm:inline">•</span>}
              <span className={index === 1 ? "text-indigo-400 font-medium" : "text-gray-400"}>
                {sub}
              </span>
            </React.Fragment>
          ))}
        </div>
        
        {/* Bio Focus Text */}
        <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl mb-10">
          {focusText}
        </p>

        {/* Dynamic metadata status card showing the student-professional balance */}
        <div className="w-full max-w-xl p-6 mb-10 rounded-2xl glass-card text-left text-sm text-gray-400">
          <div className="flex justify-between items-center mb-4 border-b border-gray-800/60 pb-3">
            <span className="text-gray-200 font-bold tracking-tight">Detalles de Perfil</span>
            <span className="text-xs text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded-full border border-indigo-500/15 font-medium">
              En curso
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <span className="text-gray-500 font-semibold block text-xs mb-1 uppercase tracking-wider">Formación Académica</span>
              <span className="text-gray-300">Ingeniería Informática (UBA)</span>
            </div>
            <div>
              <span className="text-gray-500 font-semibold block text-xs mb-1 uppercase tracking-wider">Especialidad</span>
              <span className="text-gray-300">Gameplay & Systems Programming</span>
            </div>
            <div>
              <span className="text-gray-500 font-semibold block text-xs mb-1 uppercase tracking-wider">Lenguajes de Interés</span>
              <span className="text-gray-300">C++, C#, Python, TypeScript</span>
            </div>
            <div>
              <span className="text-gray-500 font-semibold block text-xs mb-1 uppercase tracking-wider">Intereses de Desarrollo</span>
              <span className="text-gray-300">Sistemas Lógicos, Motores y Backend</span>
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <a
            href="#projects"
            className="w-full sm:w-auto text-center px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold tracking-wide transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]"
          >
            Ver Proyectos
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center px-6 py-3 rounded-xl border border-gray-800 bg-gray-900/30 hover:bg-gray-800 text-gray-300 hover:text-white font-medium hover:border-gray-700 transition-all text-sm"
          >
            GitHub
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center px-6 py-3 rounded-xl border border-gray-800 bg-gray-900/30 hover:bg-gray-800 text-gray-300 hover:text-white font-medium hover:border-gray-700 transition-all text-sm"
          >
            LinkedIn
          </a>
        </div>

      </div>
    </section>
  );
}
