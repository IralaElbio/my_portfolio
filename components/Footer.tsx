"use client";

import React from "react";

interface FooterProps {
  personalInfo: {
    email: string;
    githubUrl: string;
    linkedinUrl: string;
  };
  dict: any;
}

export default function Footer({ personalInfo, dict }: FooterProps) {
  const { email, githubUrl, linkedinUrl } = personalInfo;

  return (
    <footer id="contact" className="relative w-full border-t border-gray-900/40 bg-[#030712] py-12 md:py-16">
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-xs font-semibold tracking-wider text-indigo-400 uppercase mb-6">
          {dict.nav.contact}
        </h2>

        {/* Social Icons */}
        <div className="flex justify-center items-center gap-6 mb-10">
          {/* Email */}
          <a
            href={`mailto:${email}`}
            className="flex items-center justify-center w-12 h-12 rounded-xl border border-gray-800 bg-gray-900/30 hover:bg-indigo-950/20 hover:border-indigo-500/30 hover:text-indigo-400 text-gray-300 transition-all duration-300 group"
            title="Email"
            aria-label="Email"
          >
            <svg
              className="w-5 h-5 group-hover:scale-110 transition-transform"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>

          {/* GitHub */}
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-12 h-12 rounded-xl border border-gray-800 bg-gray-900/30 hover:bg-indigo-950/20 hover:border-indigo-500/30 hover:text-indigo-400 text-gray-300 transition-all duration-300 group"
            title="GitHub"
            aria-label="GitHub"
          >
            <svg
              className="w-5 h-5 group-hover:scale-110 transition-transform"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"
              />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-12 h-12 rounded-xl border border-gray-800 bg-gray-900/30 hover:bg-indigo-950/20 hover:border-indigo-500/30 hover:text-indigo-400 text-gray-300 transition-all duration-300 group"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <svg
              className="w-5 h-5 group-hover:scale-110 transition-transform"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
              />
            </svg>
          </a>
        </div>

        {/* Footer base copyright */}
        <div className="text-xs text-gray-500">
          <span>© {new Date().getFullYear()} Elbio Irala. {dict.rights}</span>
        </div>
      </div>
    </footer>
  );
}
