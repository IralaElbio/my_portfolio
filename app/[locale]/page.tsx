import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";
import { getDictionary } from "@/dictionaries";
import { getPortfolioData } from "@/data/portfolio";

interface HomeProps {
  params: Promise<{ locale: string }>;
}

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const portfolioData = getPortfolioData(locale);

  return (
    <div className="flex flex-col min-h-screen bg-[#030712] text-gray-100 overflow-x-hidden">
      {/* Navigation Header */}
      <Header dict={dict.common} personalInfo={portfolioData.personalInfo} />

      {/* Main Sections */}
      <main className="flex-1 flex flex-col">
        {/* Intro & Canvas Simulation */}
        <Hero personalInfo={portfolioData.personalInfo} dict={dict} />

        {/* Selected engineering projects */}
        <Projects
          projects={portfolioData.projects}
          otherProjects={portfolioData.otherProjects}
          dict={dict.projects}
          locale={locale}
        />

        {/* Core engineering technical skills */}
        <Skills skills={portfolioData.skills} dict={dict.skills} />
      </main>

      {/* Footer and Contacts */}
      <Footer personalInfo={portfolioData.personalInfo} dict={dict.common} />
    </div>
  );
}
