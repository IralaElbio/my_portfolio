"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";

interface HeaderProps {
  dict: any;
  personalInfo: {
    name: string;
    resumeUrl: string;
  };
}

export default function Header({ dict, personalInfo }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = (params?.locale as string) || "es";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLanguageChange = (newLocale: string) => {
    if (newLocale === currentLocale) return;
    if (!pathname) return;
    const segments = pathname.split("/");
    // segments[0] is "", segments[1] is the locale
    segments[1] = newLocale;
    const newPath = segments.join("/");
    router.push(newPath);
  };

  const navLinks = [
    { name: dict.nav.projects, href: `/${currentLocale}#projects` },
    { name: dict.nav.skills, href: `/${currentLocale}#skills` },
    { name: dict.nav.contact, href: `/${currentLocale}#contact` },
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
          href={`/${currentLocale}`}
          className="text-base font-bold tracking-tight text-white hover:text-indigo-400 transition-colors flex items-center gap-1 group"
        >
          <span>{personalInfo.name}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-400 hover:text-white transition-colors relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg border border-indigo-500/20 bg-indigo-950/10 text-indigo-400 hover:bg-indigo-600 hover:text-white hover:border-indigo-500 font-medium transition-all duration-300 text-xs tracking-wide mr-2"
          >
            {dict.resumeBtn}
          </a>

          {/* Language Switcher */}
          <div className="flex items-center gap-2 border-l border-gray-800 pl-4 h-5">
            <button
              onClick={() => handleLanguageChange("es")}
              className={`text-xs font-bold transition-colors cursor-pointer ${
                currentLocale === "es" ? "text-indigo-400" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              ES
            </button>
            <span className="text-gray-700 text-xs select-none">|</span>
            <button
              onClick={() => handleLanguageChange("en")}
              className={`text-xs font-bold transition-colors cursor-pointer ${
                currentLocale === "en" ? "text-indigo-400" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              EN
            </button>
          </div>
        </nav>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center gap-4">
          {/* Language Switcher Mobile */}
          <div className="flex items-center gap-1.5 border border-gray-850 rounded-lg px-2.5 py-1 bg-gray-900/40 text-xs">
            <button
              onClick={() => handleLanguageChange("es")}
              className={`font-bold transition-colors cursor-pointer ${
                currentLocale === "es" ? "text-indigo-400" : "text-gray-500"
              }`}
            >
              ES
            </button>
            <span className="text-gray-700 select-none">|</span>
            <button
              onClick={() => handleLanguageChange("en")}
              className={`font-bold transition-colors cursor-pointer ${
                currentLocale === "en" ? "text-indigo-400" : "text-gray-500"
              }`}
            >
              EN
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex flex-col justify-center items-center w-8 h-8 rounded-lg border border-gray-800 bg-gray-900/40 text-gray-300"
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
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#030712] border-b border-gray-900 p-6 flex flex-col gap-4 text-sm animate-fade-in shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-300 hover:text-indigo-400 py-2 border-b border-gray-900/50"
            >
              {link.name}
            </Link>
          ))}
          <a
            href={personalInfo.resumeUrl}
            onClick={() => setMobileMenuOpen(false)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center py-2.5 rounded-lg border border-indigo-500/30 bg-indigo-950/20 text-indigo-400 hover:bg-indigo-600 hover:text-white font-medium transition-all mt-2"
          >
            {dict.resumeBtn}
          </a>
        </div>
      )}
    </header>
  );
}
