"use client";

import React from "react";
import { SkillCategory } from "@/data/portfolio";

interface HeroProps {
  personalInfo: {
    name: string;
    subtitles: string[];
    focusText: string;
    githubUrl: string;
    linkedinUrl: string;
  };
  skills: SkillCategory[];
  dict: any;
}

export default function Hero({ personalInfo, skills, dict }: HeroProps) {
  const { name, subtitles, focusText, githubUrl, linkedinUrl } = personalInfo;

  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-[#030712]">
      {/* Cybernetic ambient glow highlights - Indigo and Purple blurs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 w-full flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-12 lg:gap-16 animate-fade-in-up">
        
        {/* Left Column: Info & Main Actions */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left justify-center">
          {/* Academic & Tech Status Badge */}
          <span className="text-xs md:text-sm font-semibold tracking-wide text-indigo-400 mb-6 px-4 py-1.5 rounded-full border border-indigo-500/10 bg-indigo-950/20 backdrop-blur-sm">
            {dict.home.badge}
          </span>
          
          {/* Name Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-none">
            {name}
          </h1>
          
          {/* Focus Subtitles list */}
          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-3 gap-y-1.5 mb-8 text-sm text-gray-400">
            {subtitles.map((sub, index) => (
              <React.Fragment key={index}>
                {index > 0 && <span className="text-gray-700 hidden sm:inline">•</span>}
                <span className={index === 1 ? "text-indigo-400 font-medium" : "text-gray-300"}>
                  {sub}
                </span>
              </React.Fragment>
            ))}
          </div>
          
          {/* Bio Focus Text */}
          <p className="text-base md:text-lg text-gray-400 leading-relaxed max-w-xl mb-10">
            {focusText}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto">
            <a
              href="#projects"
              className="w-full sm:w-auto text-center px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold tracking-wide transition-all duration-300 shadow-md hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]"
            >
              {dict.home.viewProjects}
            </a>
            <div className="flex gap-3 w-full sm:w-auto justify-center">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial text-center px-5 py-3 rounded-xl border border-gray-800 bg-gray-900/30 hover:bg-gray-800 text-gray-300 hover:text-white font-medium hover:border-gray-700 transition-all duration-300 text-sm"
              >
                GitHub
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial text-center px-5 py-3 rounded-xl border border-gray-800 bg-gray-900/30 hover:bg-gray-800 text-gray-300 hover:text-white font-medium hover:border-gray-700 transition-all duration-300 text-sm"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Profile details & Tech skills (Borderless & Integrated) */}
        <div className="flex-1 w-full max-w-xl lg:max-w-[500px] flex flex-col justify-center gap-10">
          
          {/* Section: Profile Metadata */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-8 bg-indigo-500/30"></span>
              <h3 className="text-xs font-bold tracking-widest text-indigo-400 uppercase">
                {dict.common.profileDetails}
              </h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              <div className="border-l-2 border-indigo-500/20 pl-4 hover:border-indigo-400 transition-colors duration-300">
                <span className="text-gray-500 font-semibold block text-[10px] mb-1 uppercase tracking-wider">{dict.home.profileFields.education}</span>
                <span className="text-gray-200 font-medium text-sm leading-relaxed">{dict.home.profileFields.educationVal}</span>
              </div>
              
              <div className="border-l-2 border-indigo-500/20 pl-4 hover:border-indigo-400 transition-colors duration-300">
                <span className="text-gray-500 font-semibold block text-[10px] mb-1 uppercase tracking-wider">{dict.home.profileFields.specialty}</span>
                <span className="text-gray-200 font-medium text-sm leading-relaxed">{dict.home.profileFields.specialtyVal}</span>
              </div>
              
              <div className="border-l-2 border-indigo-500/20 pl-4 hover:border-indigo-400 transition-colors duration-300">
                <span className="text-gray-500 font-semibold block text-[10px] mb-1 uppercase tracking-wider">{dict.home.profileFields.languages}</span>
                <span className="text-gray-200 font-medium text-sm leading-relaxed">{dict.home.profileFields.languagesVal}</span>
              </div>
              
              <div className="border-l-2 border-indigo-500/20 pl-4 hover:border-indigo-400 transition-colors duration-300">
                <span className="text-gray-500 font-semibold block text-[10px] mb-1 uppercase tracking-wider">{dict.home.profileFields.interests}</span>
                <span className="text-gray-200 font-medium text-sm leading-relaxed">{dict.home.profileFields.interestsVal}</span>
              </div>
            </div>
          </div>

          {/* Section: Technical Skills */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-[1px] w-8 bg-purple-500/30"></span>
              <h3 className="text-xs font-bold tracking-widest text-purple-400 uppercase">
                {dict.skills.tag}
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-1.5">
              {skills.flatMap((cat) => cat.skills).map((skill) => (
                <span
                  key={skill}
                  className="text-xs text-gray-300 px-3 py-1.5 rounded-xl border border-gray-800/40 bg-gray-950/20 hover:border-indigo-500/30 hover:text-white transition-all duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
