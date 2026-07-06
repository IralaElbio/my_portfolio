"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { portfolioData } from "../data/portfolio";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Proyectos", href: "#projects" },
    { name: "Habilidades", href: "#skills" },
    { name: "Contacto", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#030712]/85 backdrop-blur-md border-b border-gray-900/40 py-3.5 shadow-lg"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* Name Logo */}
        <Link
          href="/"
          className="text-base font-bold tracking-tight text-white hover:text-indigo-400 transition-colors flex items-center gap-1 group"
        >
          <span>{portfolioData.personalInfo.name}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-400 hover:text-white transition-colors relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <a
            href={portfolioData.personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg border border-indigo-500/20 bg-indigo-950/10 text-indigo-400 hover:bg-indigo-600 hover:text-white hover:border-indigo-500 font-medium transition-all duration-300 text-xs tracking-wide"
          >
            Descargar CV
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 rounded-lg border border-gray-800 bg-gray-900/40 text-gray-300"
          aria-label="Toggle menu"
        >
          <span
            className={`w-4 h-0.5 bg-current transition-transform duration-300 ${
              mobileMenuOpen ? "transform rotate-45 translate-y-1" : "-translate-y-0.5"
            }`}
          ></span>
          <span
            className={`w-4 h-0.5 bg-current transition-opacity duration-300 my-0.5 ${
              mobileMenuOpen ? "opacity-0" : "opacity-100"
            }`}
          ></span>
          <span
            className={`w-4 h-0.5 bg-current transition-transform duration-300 ${
              mobileMenuOpen ? "-transform -rotate-45 -translate-y-1" : "translate-y-0.5"
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#030712] border-b border-gray-900 p-6 flex flex-col gap-4 text-sm animate-fade-in shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-300 hover:text-indigo-400 py-2 border-b border-gray-900/50"
            >
              {link.name}
            </a>
          ))}
          <a
            href={portfolioData.personalInfo.resumeUrl}
            onClick={() => setMobileMenuOpen(false)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center py-2.5 rounded-lg border border-indigo-500/30 bg-indigo-950/20 text-indigo-400 hover:bg-indigo-600 hover:text-white font-medium transition-all mt-2"
          >
            Descargar CV
          </a>
        </div>
      )}
    </header>
  );
}
